import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  googleProvider,
  isTransientOfflineError,
  testFirestoreConnection,
} from '@/lib/firebase';
import {
  commitTopicProgressBatch,
  createUserProfile,
  fetchUserActivity,
  fetchUserBookmarks,
  fetchUserProfile,
  fetchUserProgress,
  fetchUserTestAttempts,
  fetchWeakTopics,
  logActivity,
  saveBookmark,
  deleteBookmark,
  updateUserProfile,
} from '@/lib/firestoreService';
import { hydrateUniversalRecordsFromLoaded } from '@/lib/universalCloudSync';
import {
  ActivityRecord,
  BookmarkRecord,
  StudyLanguage,
  TestAttemptRecord,
  TopicProgressRecord,
  UserProfile,
  WeakTopicRecord,
} from '@/types/platform';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  progress: Record<string, TopicProgressRecord>;
  bookmarks: BookmarkRecord[];
  attempts: TestAttemptRecord[];
  weakTopics: WeakTopicRecord[];
  activity: ActivityRecord[];
  authError: string | null;
  signingIn: boolean;
  guestLanguage: StudyLanguage;
  setGuestLanguage: (lang: StudyLanguage) => void;
  activeLanguage: StudyLanguage;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfileState: (
    updates: Partial<
      Pick<
        UserProfile,
        | 'displayName'
        | 'selectedClass'
        | 'stream'
        | 'selectedSubjects'
        | 'language'
        | 'dailyTargetMinutes'
        | 'streakDays'
        | 'totalStudyMinutes'
        | 'academicSession'
        | 'onboardingComplete'
        | 'lastActiveDate'
      >
    >,
  ) => Promise<void>;
  markTopicProgress: (
    record: Omit<TopicProgressRecord, 'ownerId'>,
    activityTitle?: string,
  ) => Promise<void>;
  toggleBookmarkItem: (
    item: Omit<BookmarkRecord, 'id' | 'ownerId' | 'createdAtMs'>,
  ) => Promise<boolean>;
  refreshStudentData: () => Promise<void>;
  addAttemptLocal: (attempt: TestAttemptRecord) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [progress, setProgress] = useState<Record<string, TopicProgressRecord>>({});
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>([]);
  const [weakTopics, setWeakTopics] = useState<WeakTopicRecord[]>([]);
  const [activity, setActivity] = useState<ActivityRecord[]>([]);
  const [guestLanguage, setGuestLanguageState] = useState<StudyLanguage>(() => {
    const saved = localStorage.getItem('sr1_guest_lang');
    if (saved === 'hi' || saved === 'hinglish' || saved === 'en') return saved;
    return 'en';
  });

  const setGuestLanguage = useCallback((lang: StudyLanguage) => {
    setGuestLanguageState(lang);
    localStorage.setItem('sr1_guest_lang', lang);
  }, []);

  const loadStudentData = useCallback(async (uid: string) => {
    try {
      const [prog, bms, att, wt, act] = await Promise.all([
        fetchUserProgress(uid).catch(() => ({})),
        fetchUserBookmarks(uid).catch(() => []),
        fetchUserTestAttempts(uid).catch(() => []),
        fetchWeakTopics(uid).catch(() => []),
        fetchUserActivity(uid).catch(() => []),
      ]);
      setProgress(prog);
      setBookmarks(bms);
      setAttempts(att);
      setWeakTopics(wt);
      setActivity(act);
      hydrateUniversalRecordsFromLoaded(prog, bms);
    } catch (err) {
      console.error('Failed loading student data:', err);
    }
  }, []);

  useEffect(() => {
    testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthError(null);
      if (user) {
        try {
          let existing = await fetchUserProfile(user.uid);
          if (!existing) {
            existing = await createUserProfile(
              user.uid,
              user.email || '',
              user.displayName || 'Student',
            );
          } else {
            // Update daily streak honestly on real date change
            const today = new Date().toISOString().slice(0, 10);
            if (existing.lastActiveDate !== today) {
              const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
              const nextStreak =
                existing.lastActiveDate === yesterday ? existing.streakDays + 1 : 1;
              await updateUserProfile(user.uid, {
                streakDays: nextStreak,
                lastActiveDate: today,
              });
              existing = { ...existing, streakDays: nextStreak, lastActiveDate: today };
            }
          }
          setProfile(existing);
          await loadStudentData(user.uid);
        } catch (err) {
          if (isTransientOfflineError(err)) {
            console.warn('Firestore profile sync deferred while offline:', err);
            const fallbackLang = (localStorage.getItem('sr1_guest_lang') as StudyLanguage) || 'en';
            setProfile((prev) =>
              prev ?? {
                uid: user.uid,
                email: user.email || '',
                displayName: user.displayName || user.email?.split('@')[0] || 'Student',
                role: 'student',
                selectedClass: 12,
                stream: 'science',
                selectedSubjects: ['c12-eng-core', 'c12-phy', 'c12-chem', 'c12-math', 'c12-cs'],
                language: fallbackLang === 'hi' || fallbackLang === 'hinglish' ? fallbackLang : 'en',
                dailyTargetMinutes: 90,
                streakDays: 0,
                totalStudyMinutes: 0,
                academicSession: '2026-27',
                onboardingComplete: true,
              },
            );
            setAuthError(
              'You appear to be offline or behind a restricted network. Signed in locally; cloud sync will resume once connected.',
            );
          } else {
            console.error('Profile sync error:', err);
            setAuthError('Could not synchronize your account profile. Please try again.');
          }
        }
      } else {
        setProfile(null);
        setProgress({});
        setBookmarks([]);
        setAttempts([]);
        setWeakTopics([]);
        setActivity([]);
      }
      setAuthReady(true);
    });
    return unsub;
  }, [loadStudentData]);

  const signInWithGoogle = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled or failed.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    await firebaseSignOut(auth);
  }, []);

  const updateProfileState = useCallback(
    async (
      updates: Partial<
        Pick<
          UserProfile,
          | 'displayName'
          | 'selectedClass'
          | 'stream'
          | 'selectedSubjects'
          | 'language'
          | 'dailyTargetMinutes'
          | 'streakDays'
          | 'totalStudyMinutes'
          | 'academicSession'
          | 'onboardingComplete'
          | 'lastActiveDate'
        >
      >,
    ) => {
      if (!firebaseUser || !profile) {
        if (updates.language) setGuestLanguage(updates.language);
        return;
      }
      await updateUserProfile(firebaseUser.uid, updates);
      setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
    },
    [firebaseUser, profile, setGuestLanguage],
  );

  const markTopicProgress = useCallback(
    async (record: Omit<TopicProgressRecord, 'ownerId'>, activityTitle?: string) => {
      if (!firebaseUser) return;
      const prev = progress[record.topicId];
      const merged: TopicProgressRecord = {
        ownerId: firebaseUser.uid,
        topicId: record.topicId,
        subjectId: record.subjectId,
        chapterId: record.chapterId,
        topicTitle: record.topicTitle,
        classLevel: record.classLevel,
        detailedRead: Boolean(prev?.detailedRead || record.detailedRead),
        revisionRead: Boolean(prev?.revisionRead || record.revisionRead),
        mindMapExplored: Boolean(prev?.mindMapExplored || record.mindMapExplored),
        practiceAttempted: Boolean(prev?.practiceAttempted || record.practiceAttempted),
        completed: Boolean(
          record.completed ||
            prev?.completed ||
            ((prev?.detailedRead || record.detailedRead) &&
              (prev?.revisionRead || record.revisionRead) &&
              (prev?.mindMapExplored || record.mindMapExplored)),
        ),
        timeSpentMinutes: (prev?.timeSpentMinutes || 0) + (record.timeSpentMinutes || 0),
      };
      const mergedWithTime: TopicProgressRecord = { ...merged, updatedAtMs: Date.now() };
      setProgress((p) => ({ ...p, [record.topicId]: mergedWithTime }));
      const deltaMinutes = Math.max(0, Math.round(record.timeSpentMinutes || 0));
      if (deltaMinutes > 0 && profile) {
        const nextTotal = profile.totalStudyMinutes + deltaMinutes;
        setProfile((p) => (p ? { ...p, totalStudyMinutes: nextTotal } : p));
      }
      const createdActivity = await commitTopicProgressBatch({
        uid: firebaseUser.uid,
        record: mergedWithTime,
        isExistingProgress: Boolean(prev),
        deltaStudyMinutes: deltaMinutes,
        updateProfileMinutes: Boolean(profile && deltaMinutes > 0),
        activityEntry: activityTitle
          ? {
              kind: record.mindMapExplored && !prev?.mindMapExplored
                ? 'mindmap'
                : record.revisionRead && !prev?.revisionRead
                  ? 'revision'
                  : record.practiceAttempted && !prev?.practiceAttempted
                    ? 'practice'
                    : 'note',
              title: activityTitle,
              subtitle: `Class ${record.classLevel} · ${record.topicTitle}`,
              durationMinutes: deltaMinutes || 5,
            }
          : undefined,
      });
      if (createdActivity) {
        setActivity((prevAct) => [createdActivity, ...prevAct].slice(0, 25));
      }
    },
    [firebaseUser, progress, profile],
  );

  const toggleBookmarkItem = useCallback(
    async (item: Omit<BookmarkRecord, 'id' | 'ownerId' | 'createdAtMs'>) => {
      if (!firebaseUser) return false;
      const existing = bookmarks.find(
        (b) => b.itemType === item.itemType && b.itemId === item.itemId,
      );
      if (existing) {
        await deleteBookmark(firebaseUser.uid, existing.id);
        setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
        return false;
      }
      const id = await saveBookmark(firebaseUser.uid, item);
      setBookmarks((prev) => [
        {
          id,
          ownerId: firebaseUser.uid,
          ...item,
          createdAtMs: Date.now(),
        },
        ...prev,
      ]);
      await logActivity(firebaseUser.uid, {
        kind: 'bookmark',
        title: `Saved ${item.title}`,
        subtitle: `Class ${item.classLevel} · ${item.itemType}`,
        durationMinutes: 0,
      }).catch(() => undefined);
      return true;
    },
    [firebaseUser, bookmarks],
  );

  const refreshStudentData = useCallback(async () => {
    if (!firebaseUser) return;
    await loadStudentData(firebaseUser.uid);
  }, [firebaseUser, loadStudentData]);

  const addAttemptLocal = useCallback((attempt: TestAttemptRecord) => {
    setAttempts((prev) => {
      const idx = prev.findIndex((a) => a.id === attempt.id);
      if (idx >= 0) {
        const clone = [...prev];
        clone[idx] = attempt;
        return clone;
      }
      return [attempt, ...prev];
    });
  }, []);

  const isAdmin = Boolean(
    firebaseUser?.emailVerified &&
      (firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL || profile?.role === 'admin'),
  );

  const activeLanguage: StudyLanguage = profile?.language || guestLanguage;

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        authReady,
        isAdmin,
        progress,
        bookmarks,
        attempts,
        weakTopics,
        activity,
        authError,
        signingIn,
        guestLanguage,
        setGuestLanguage,
        activeLanguage,
        signInWithGoogle,
        signOut,
        updateProfileState,
        markTopicProgress,
        toggleBookmarkItem,
        refreshStudentData,
        addAttemptLocal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
