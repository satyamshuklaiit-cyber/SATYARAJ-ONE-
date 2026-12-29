import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getCountFromServer,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type QueryDocumentSnapshot,
  Timestamp,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  isTransientOfflineError,
  OperationType,
  waitAndReconnectFirestore,
} from './firebase';
import {
  ActivityRecord,
  BookmarkRecord,
  ContentStatus,
  MindMapData,
  QuestionItem,
  StoredTopicContent,
  StudyLanguage,
  TestAttemptRecord,
  TopicProgressRecord,
  UserProfile,
  WeakTopicRecord,
  sanitizeId,
} from '@/types/platform';

export interface FirestorePageResult<T> {
  items: T[];
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  hasMore: boolean;
}

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  return Date.now();
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    let snap;
    try {
      snap = await getDoc(doc(db, 'users', uid));
    } catch (firstError) {
      if (!isTransientOfflineError(firstError)) throw firstError;
      await waitAndReconnectFirestore(1500);
      snap = await getDoc(doc(db, 'users', uid));
    }
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      uid: String(d.uid),
      email: String(d.email),
      displayName: String(d.displayName),
      role: d.role === 'admin' ? 'admin' : 'student',
      selectedClass: Number(d.selectedClass || 12),
      stream: d.stream || 'science',
      selectedSubjects: Array.isArray(d.selectedSubjects) ? d.selectedSubjects.slice(0, 12) : [],
      language: d.language || 'en',
      dailyTargetMinutes: Number(d.dailyTargetMinutes || 90),
      streakDays: Number(d.streakDays || 0),
      totalStudyMinutes: Number(d.totalStudyMinutes || 0),
      academicSession: String(d.academicSession || '2026-27'),
      onboardingComplete: Boolean(d.onboardingComplete),
      lastActiveDate: d.lastActiveDate ? String(d.lastActiveDate) : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createUserProfile(
  uid: string,
  email: string,
  displayName: string,
): Promise<UserProfile> {
  const path = `users/${uid}`;
  const today = new Date().toISOString().slice(0, 10);
  const profile: UserProfile = {
    uid,
    email: email.slice(0, 160),
    displayName: (displayName || email.split('@')[0] || 'Student').slice(0, 100),
    role: 'student',
    selectedClass: 12,
    stream: 'science',
    selectedSubjects: ['c12-eng-core', 'c12-phy', 'c12-chem', 'c12-math', 'c12-cs'],
    language: 'en',
    dailyTargetMinutes: 90,
    streakDays: 1,
    totalStudyMinutes: 0,
    academicSession: '2026-27',
    onboardingComplete: false,
    lastActiveDate: today,
  };
  try {
    await setDoc(doc(db, 'users', uid), {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserProfile(
  uid: string,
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
): Promise<void> {
  const path = `users/${uid}`;
  const safe: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.displayName !== undefined) safe.displayName = updates.displayName.trim().slice(0, 100);
  if (updates.selectedClass !== undefined)
    safe.selectedClass = Math.max(1, Math.min(12, Math.round(updates.selectedClass)));
  if (updates.stream !== undefined) safe.stream = updates.stream;
  if (updates.selectedSubjects !== undefined)
    safe.selectedSubjects = updates.selectedSubjects.slice(0, 12);
  if (updates.language !== undefined) safe.language = updates.language;
  if (updates.dailyTargetMinutes !== undefined)
    safe.dailyTargetMinutes = Math.max(10, Math.min(600, Math.round(updates.dailyTargetMinutes)));
  if (updates.streakDays !== undefined)
    safe.streakDays = Math.max(0, Math.min(5000, Math.round(updates.streakDays)));
  if (updates.totalStudyMinutes !== undefined)
    safe.totalStudyMinutes = Math.max(0, Math.min(1000000, Math.round(updates.totalStudyMinutes)));
  if (updates.academicSession !== undefined)
    safe.academicSession = updates.academicSession.slice(0, 20);
  if (updates.onboardingComplete !== undefined)
    safe.onboardingComplete = Boolean(updates.onboardingComplete);
  if (updates.lastActiveDate !== undefined)
    safe.lastActiveDate = updates.lastActiveDate.slice(0, 20);

  try {
    await updateDoc(doc(db, 'users', uid), safe);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

function mapUserProfileDoc(d: DocumentData): UserProfile {
  return {
    uid: String(d.uid),
    email: String(d.email),
    displayName: String(d.displayName),
    role: d.role === 'admin' ? 'admin' : 'student',
    selectedClass: Number(d.selectedClass || 12),
    stream: d.stream || 'none',
    selectedSubjects: Array.isArray(d.selectedSubjects) ? d.selectedSubjects : [],
    language: d.language || 'en',
    dailyTargetMinutes: Number(d.dailyTargetMinutes || 90),
    streakDays: Number(d.streakDays || 0),
    totalStudyMinutes: Number(d.totalStudyMinutes || 0),
    academicSession: String(d.academicSession || '2026-27'),
    onboardingComplete: Boolean(d.onboardingComplete),
    lastActiveDate: d.lastActiveDate ? String(d.lastActiveDate) : undefined,
  };
}

export async function listStudentsPageForAdmin(
  pageSize = 25,
  cursor?: QueryDocumentSnapshot<DocumentData> | null,
): Promise<FirestorePageResult<UserProfile>> {
  const path = 'users';
  try {
    const safeLimit = Math.max(1, Math.min(100, pageSize));
    const q = cursor
      ? query(
          collection(db, 'users'),
          orderBy(documentId()),
          startAfter(cursor),
          limit(safeLimit + 1),
        )
      : query(
          collection(db, 'users'),
          orderBy(documentId()),
          limit(safeLimit + 1),
        );
    const snap = await getDocs(q);
    const hasMore = snap.docs.length > safeLimit;
    const docs = hasMore ? snap.docs.slice(0, safeLimit) : snap.docs;
    return {
      items: docs.map((docSnap) => mapUserProfileDoc(docSnap.data())),
      lastDoc: docs.length > 0 ? docs[docs.length - 1] : null,
      hasMore,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listAllStudentsForAdmin(): Promise<UserProfile[]> {
  const page = await listStudentsPageForAdmin(50);
  return page.items;
}

export async function fetchUserProgress(uid: string): Promise<Record<string, TopicProgressRecord>> {
  const path = `users/${uid}/progress`;
  try {
    const q = query(collection(db, 'users', uid, 'progress'), where('ownerId', '==', uid), limit(200));
    const snap = await getDocs(q);
    const map: Record<string, TopicProgressRecord> = {};
    snap.docs.forEach((d) => {
      const data = d.data();
      map[String(data.topicId)] = {
        ownerId: String(data.ownerId),
        topicId: String(data.topicId),
        subjectId: String(data.subjectId),
        chapterId: String(data.chapterId),
        topicTitle: String(data.topicTitle),
        classLevel: Number(data.classLevel),
        detailedRead: Boolean(data.detailedRead),
        revisionRead: Boolean(data.revisionRead),
        mindMapExplored: Boolean(data.mindMapExplored),
        practiceAttempted: Boolean(data.practiceAttempted),
        completed: Boolean(data.completed),
        timeSpentMinutes: Number(data.timeSpentMinutes || 0),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertTopicProgress(
  uid: string,
  record: TopicProgressRecord,
): Promise<void> {
  const topicKey = sanitizeId(record.topicId);
  const path = `users/${uid}/progress/${topicKey}`;
  const ref = doc(db, 'users', uid, 'progress', topicKey);
  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        topicId: topicKey,
        subjectId: record.subjectId.slice(0, 100),
        chapterId: record.chapterId.slice(0, 120),
        topicTitle: record.topicTitle.slice(0, 200),
        classLevel: Math.max(1, Math.min(12, record.classLevel)),
        detailedRead: Boolean(record.detailedRead),
        revisionRead: Boolean(record.revisionRead),
        mindMapExplored: Boolean(record.mindMapExplored),
        practiceAttempted: Boolean(record.practiceAttempted),
        completed: Boolean(record.completed),
        timeSpentMinutes: Math.max(0, Math.min(100000, Math.round(record.timeSpentMinutes))),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        detailedRead: Boolean(record.detailedRead),
        revisionRead: Boolean(record.revisionRead),
        mindMapExplored: Boolean(record.mindMapExplored),
        practiceAttempted: Boolean(record.practiceAttempted),
        completed: Boolean(record.completed),
        timeSpentMinutes: Math.max(0, Math.min(100000, Math.round(record.timeSpentMinutes))),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Atomically commits topic progress, study-minute increment on the user profile,
 * and an optional activity log entry in a single writeBatch with zero pre-write reads.
 */
export async function commitTopicProgressBatch(params: {
  uid: string;
  record: TopicProgressRecord;
  isExistingProgress: boolean;
  deltaStudyMinutes: number;
  updateProfileMinutes: boolean;
  activityEntry?: Omit<ActivityRecord, 'id' | 'ownerId' | 'createdAtMs'>;
}): Promise<ActivityRecord | null> {
  const { uid, record, isExistingProgress, deltaStudyMinutes, updateProfileMinutes, activityEntry } = params;
  const topicKey = sanitizeId(record.topicId);
  const path = `users/${uid}/progress/${topicKey}`;
  try {
    const batch = writeBatch(db);
    const progRef = doc(db, 'users', uid, 'progress', topicKey);

    if (!isExistingProgress) {
      batch.set(progRef, {
        ownerId: uid,
        topicId: topicKey,
        subjectId: record.subjectId.slice(0, 100),
        chapterId: record.chapterId.slice(0, 120),
        topicTitle: record.topicTitle.slice(0, 200),
        classLevel: Math.max(1, Math.min(12, record.classLevel)),
        detailedRead: Boolean(record.detailedRead),
        revisionRead: Boolean(record.revisionRead),
        mindMapExplored: Boolean(record.mindMapExplored),
        practiceAttempted: Boolean(record.practiceAttempted),
        completed: Boolean(record.completed),
        timeSpentMinutes: Math.max(0, Math.min(100000, Math.round(record.timeSpentMinutes))),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.update(progRef, {
        detailedRead: Boolean(record.detailedRead),
        revisionRead: Boolean(record.revisionRead),
        mindMapExplored: Boolean(record.mindMapExplored),
        practiceAttempted: Boolean(record.practiceAttempted),
        completed: Boolean(record.completed),
        timeSpentMinutes: Math.max(0, Math.min(100000, Math.round(record.timeSpentMinutes))),
        updatedAt: serverTimestamp(),
      });
    }

    const safeDelta = Math.max(0, Math.min(600, Math.round(deltaStudyMinutes)));
    if (updateProfileMinutes && safeDelta > 0) {
      batch.update(doc(db, 'users', uid), {
        totalStudyMinutes: increment(safeDelta),
        updatedAt: serverTimestamp(),
      });
    }

    let createdActivity: ActivityRecord | null = null;
    if (activityEntry) {
      const actId = sanitizeId(`act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
      batch.set(doc(db, 'users', uid, 'activity', actId), {
        ownerId: uid,
        kind: activityEntry.kind,
        title: activityEntry.title.slice(0, 200),
        subtitle: activityEntry.subtitle.slice(0, 240),
        durationMinutes: Math.max(0, Math.min(600, Math.round(activityEntry.durationMinutes))),
        createdAt: serverTimestamp(),
      });
      createdActivity = {
        id: actId,
        ownerId: uid,
        kind: activityEntry.kind,
        title: activityEntry.title.slice(0, 200),
        subtitle: activityEntry.subtitle.slice(0, 240),
        durationMinutes: Math.max(0, Math.min(600, Math.round(activityEntry.durationMinutes))),
        createdAtMs: Date.now(),
      };
    }

    await batch.commit();
    return createdActivity;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserBookmarks(uid: string): Promise<BookmarkRecord[]> {
  const path = `users/${uid}/bookmarks`;
  try {
    const q = query(
      collection(db, 'users', uid, 'bookmarks'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId),
        itemType: data.itemType,
        itemId: String(data.itemId),
        title: String(data.title),
        subjectId: String(data.subjectId || ''),
        classLevel: Number(data.classLevel || 0),
        personalNote: String(data.personalNote || ''),
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBookmark(
  uid: string,
  item: Omit<BookmarkRecord, 'id' | 'ownerId' | 'createdAtMs'>,
): Promise<string> {
  const id = sanitizeId(`${item.itemType}_${item.itemId}`);
  const path = `users/${uid}/bookmarks/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'bookmarks', id), {
      ownerId: uid,
      itemType: item.itemType,
      itemId: item.itemId.slice(0, 128),
      title: item.title.slice(0, 200),
      subjectId: item.subjectId.slice(0, 100),
      classLevel: Math.max(0, Math.min(12, item.classLevel)),
      personalNote: item.personalNote.slice(0, 1200),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteBookmark(uid: string, bookmarkId: string): Promise<void> {
  const id = sanitizeId(bookmarkId);
  const path = `users/${uid}/bookmarks/${id}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserTestAttempts(uid: string): Promise<TestAttemptRecord[]> {
  const path = `users/${uid}/testAttempts`;
  try {
    const q = query(
      collection(db, 'users', uid, 'testAttempts'),
      where('ownerId', '==', uid),
      orderBy('updatedAt', 'desc'),
      limit(60),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId),
        testId: String(data.testId),
        title: String(data.title),
        testType: data.testType,
        durationMinutes: Number(data.durationMinutes),
        classLevel: Number(data.classLevel),
        subjectId: String(data.subjectId || ''),
        status: data.status,
        startedAtMs: Number(data.startedAtMs),
        endsAtMs: Number(data.endsAtMs),
        remainingSeconds: Number(data.remainingSeconds),
        totalQuestions: Number(data.totalQuestions),
        answeredCount: Number(data.answeredCount),
        correctCount: Number(data.correctCount),
        wrongCount: Number(data.wrongCount),
        unansweredCount: Number(data.unansweredCount),
        score: Number(data.score),
        maxScore: Number(data.maxScore),
        percentage: Number(data.percentage),
        questionIds: Array.isArray(data.questionIds) ? data.questionIds : [],
        markedIds: Array.isArray(data.markedIds) ? data.markedIds : [],
        answersMap: (data.answersMap && typeof data.answersMap === 'object') ? data.answersMap : {},
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTestAttempt(
  uid: string,
  attempt: TestAttemptRecord,
  isNew: boolean,
): Promise<void> {
  const id = sanitizeId(attempt.id);
  const path = `users/${uid}/testAttempts/${id}`;
  const ref = doc(db, 'users', uid, 'testAttempts', id);
  try {
    if (isNew) {
      await setDoc(ref, {
        ownerId: uid,
        testId: attempt.testId.slice(0, 128),
        title: attempt.title.slice(0, 200),
        testType: attempt.testType,
        durationMinutes: Math.max(1, Math.min(240, attempt.durationMinutes)),
        classLevel: Math.max(0, Math.min(12, attempt.classLevel)),
        subjectId: attempt.subjectId.slice(0, 100),
        status: attempt.status,
        startedAtMs: Math.round(attempt.startedAtMs),
        endsAtMs: Math.round(attempt.endsAtMs),
        remainingSeconds: Math.max(0, Math.min(14400, Math.round(attempt.remainingSeconds))),
        totalQuestions: Math.max(1, Math.min(120, attempt.totalQuestions)),
        answeredCount: Math.max(0, Math.min(120, attempt.answeredCount)),
        correctCount: Math.max(0, Math.min(120, attempt.correctCount)),
        wrongCount: Math.max(0, Math.min(120, attempt.wrongCount)),
        unansweredCount: Math.max(0, Math.min(120, attempt.unansweredCount)),
        score: attempt.score,
        maxScore: Math.max(1, attempt.maxScore),
        percentage: Math.max(0, Math.min(100, attempt.percentage)),
        questionIds: attempt.questionIds.slice(0, 120),
        markedIds: attempt.markedIds.slice(0, 120),
        answersMap: attempt.answersMap,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        status: attempt.status,
        remainingSeconds: Math.max(0, Math.min(14400, Math.round(attempt.remainingSeconds))),
        answeredCount: Math.max(0, Math.min(120, attempt.answeredCount)),
        correctCount: Math.max(0, Math.min(120, attempt.correctCount)),
        wrongCount: Math.max(0, Math.min(120, attempt.wrongCount)),
        unansweredCount: Math.max(0, Math.min(120, attempt.unansweredCount)),
        score: attempt.score,
        percentage: Math.max(0, Math.min(100, attempt.percentage)),
        markedIds: attempt.markedIds.slice(0, 120),
        answersMap: attempt.answersMap,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function fetchWeakTopics(uid: string): Promise<WeakTopicRecord[]> {
  const path = `users/${uid}/weakTopics`;
  try {
    const q = query(
      collection(db, 'users', uid, 'weakTopics'),
      where('ownerId', '==', uid),
      limit(60),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        ownerId: String(data.ownerId),
        topicId: String(data.topicId),
        subjectId: String(data.subjectId),
        chapterTitle: String(data.chapterTitle || ''),
        topicTitle: String(data.topicTitle || ''),
        accuracy: Number(data.accuracy || 0),
        attempts: Number(data.attempts || 1),
        wrongCount: Number(data.wrongCount || 0),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertWeakTopic(uid: string, record: WeakTopicRecord): Promise<void> {
  const id = sanitizeId(record.topicId);
  const path = `users/${uid}/weakTopics/${id}`;
  const ref = doc(db, 'users', uid, 'weakTopics', id);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        topicId: id,
        subjectId: record.subjectId.slice(0, 100),
        chapterTitle: record.chapterTitle.slice(0, 200),
        topicTitle: record.topicTitle.slice(0, 200),
        accuracy: Math.max(0, Math.min(100, Math.round(record.accuracy))),
        attempts: Math.max(1, Math.round(record.attempts)),
        wrongCount: Math.max(0, Math.round(record.wrongCount)),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        accuracy: Math.max(0, Math.min(100, Math.round(record.accuracy))),
        attempts: Math.max(1, Math.round(record.attempts)),
        wrongCount: Math.max(0, Math.round(record.wrongCount)),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Atomically writes the post-test activity entry and all weak-topic updates in one writeBatch.
 */
export async function commitTestSubmissionEffectsBatch(params: {
  uid: string;
  activityEntry: Omit<ActivityRecord, 'id' | 'ownerId' | 'createdAtMs'>;
  weakTopics: WeakTopicRecord[];
  existingWeakTopicIds: Set<string>;
}): Promise<void> {
  const { uid, activityEntry, weakTopics, existingWeakTopicIds } = params;
  const path = `users/${uid}/weakTopics`;
  try {
    const batch = writeBatch(db);
    const actId = sanitizeId(`act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
    batch.set(doc(db, 'users', uid, 'activity', actId), {
      ownerId: uid,
      kind: activityEntry.kind,
      title: activityEntry.title.slice(0, 200),
      subtitle: activityEntry.subtitle.slice(0, 240),
      durationMinutes: Math.max(0, Math.min(600, Math.round(activityEntry.durationMinutes))),
      createdAt: serverTimestamp(),
    });

    for (const record of weakTopics.slice(0, 50)) {
      const id = sanitizeId(record.topicId);
      const ref = doc(db, 'users', uid, 'weakTopics', id);
      if (existingWeakTopicIds.has(id)) {
        batch.update(ref, {
          accuracy: Math.max(0, Math.min(100, Math.round(record.accuracy))),
          attempts: Math.max(1, Math.round(record.attempts)),
          wrongCount: Math.max(0, Math.round(record.wrongCount)),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(ref, {
          ownerId: uid,
          topicId: id,
          subjectId: record.subjectId.slice(0, 100),
          chapterTitle: record.chapterTitle.slice(0, 200),
          topicTitle: record.topicTitle.slice(0, 200),
          accuracy: Math.max(0, Math.min(100, Math.round(record.accuracy))),
          attempts: Math.max(1, Math.round(record.attempts)),
          wrongCount: Math.max(0, Math.round(record.wrongCount)),
          updatedAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserActivity(uid: string): Promise<ActivityRecord[]> {
  const path = `users/${uid}/activity`;
  try {
    const q = query(
      collection(db, 'users', uid, 'activity'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(25),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId),
        kind: data.kind,
        title: String(data.title),
        subtitle: String(data.subtitle || ''),
        durationMinutes: Number(data.durationMinutes || 0),
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function logActivity(
  uid: string,
  entry: Omit<ActivityRecord, 'id' | 'ownerId' | 'createdAtMs'>,
): Promise<void> {
  const id = sanitizeId(`act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${uid}/activity/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'activity', id), {
      ownerId: uid,
      kind: entry.kind,
      title: entry.title.slice(0, 200),
      subtitle: entry.subtitle.slice(0, 240),
      durationMinutes: Math.max(0, Math.min(600, Math.round(entry.durationMinutes))),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchStoredTopicContent(
  topicId: string,
  language: StudyLanguage,
): Promise<StoredTopicContent | null> {
  const contentId = sanitizeId(`${topicId}__${language}`);
  const path = `topicContents/${contentId}`;
  try {
    const snap = await getDoc(doc(db, 'topicContents', contentId));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      topicId: String(d.topicId),
      subjectId: String(d.subjectId),
      chapterId: String(d.chapterId),
      classLevel: Number(d.classLevel),
      language: d.language as StudyLanguage,
      detailedMarkdown: String(d.detailedMarkdown || ''),
      revisionMarkdown: String(d.revisionMarkdown || ''),
      mindMapData: d.mindMapData as MindMapData | undefined,
      detailedWordCount: Number(d.detailedWordCount || 0),
      revisionWordCount: Number(d.revisionWordCount || 0),
      mindMapWordCount: Number(d.mindMapWordCount || 0),
      status: d.status as ContentStatus,
      updatedBy: String(d.updatedBy || ''),
      source: 'firestore',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveTopicContentAdmin(content: StoredTopicContent): Promise<void> {
  const contentId = sanitizeId(`${content.topicId}__${content.language}`);
  const path = `topicContents/${contentId}`;
  try {
    const payload: Record<string, unknown> = {
      topicId: content.topicId.slice(0, 128),
      subjectId: content.subjectId.slice(0, 100),
      chapterId: content.chapterId.slice(0, 120),
      classLevel: Math.max(1, Math.min(12, content.classLevel)),
      language: content.language,
      detailedMarkdown: content.detailedMarkdown.slice(0, 120000),
      revisionMarkdown: content.revisionMarkdown.slice(0, 100000),
      detailedWordCount: Math.max(0, Math.round(content.detailedWordCount)),
      revisionWordCount: Math.max(0, Math.round(content.revisionWordCount)),
      mindMapWordCount: Math.max(0, Math.round(content.mindMapWordCount)),
      status: content.status,
      updatedBy: content.updatedBy.slice(0, 160),
      updatedAt: serverTimestamp(),
    };
    if (content.mindMapData) {
      payload.mindMapData = content.mindMapData;
    }
    await setDoc(doc(db, 'topicContents', contentId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function mapStoredTopicContentDoc(d: DocumentData): StoredTopicContent {
  return {
    topicId: String(d.topicId),
    subjectId: String(d.subjectId),
    chapterId: String(d.chapterId),
    classLevel: Number(d.classLevel),
    language: d.language as StudyLanguage,
    detailedMarkdown: String(d.detailedMarkdown || ''),
    revisionMarkdown: String(d.revisionMarkdown || ''),
    mindMapData: d.mindMapData as MindMapData | undefined,
    detailedWordCount: Number(d.detailedWordCount || 0),
    revisionWordCount: Number(d.revisionWordCount || 0),
    mindMapWordCount: Number(d.mindMapWordCount || 0),
    status: d.status as ContentStatus,
    updatedBy: String(d.updatedBy || ''),
    source: 'firestore',
  };
}

export async function listStoredTopicContentsPage(
  pageSize = 50,
  cursor?: QueryDocumentSnapshot<DocumentData> | null,
): Promise<FirestorePageResult<StoredTopicContent>> {
  const path = 'topicContents';
  try {
    const safeLimit = Math.max(1, Math.min(200, pageSize));
    const q = cursor
      ? query(
          collection(db, 'topicContents'),
          orderBy(documentId()),
          startAfter(cursor),
          limit(safeLimit + 1),
        )
      : query(
          collection(db, 'topicContents'),
          orderBy(documentId()),
          limit(safeLimit + 1),
        );
    const snap = await getDocs(q);
    const hasMore = snap.docs.length > safeLimit;
    const docs = hasMore ? snap.docs.slice(0, safeLimit) : snap.docs;
    return {
      items: docs.map((docSnap) => mapStoredTopicContentDoc(docSnap.data())),
      lastDoc: docs.length > 0 ? docs[docs.length - 1] : null,
      hasMore,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listStoredTopicContents(): Promise<StoredTopicContent[]> {
  const page = await listStoredTopicContentsPage(100);
  return page.items;
}

function mapQuestionDoc(id: string, data: DocumentData): QuestionItem {
  return {
    id,
    classLevel: Number(data.classLevel),
    subjectId: String(data.subjectId),
    chapterId: String(data.chapterId),
    topicId: String(data.topicId),
    difficulty: data.difficulty,
    examTag: String(data.examTag || 'CBSE'),
    prompt: String(data.prompt),
    options: data.options as [string, string, string, string],
    correctIndex: Number(data.correctIndex),
    explanation: String(data.explanation),
    language: data.language,
    status: data.status,
  };
}

export async function getVerifiedQuestionCount(): Promise<number> {
  const path = 'questionBank';
  try {
    const snap = await getCountFromServer(
      query(collection(db, 'questionBank'), where('status', '==', 'verified')),
    );
    return snap.data().count;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listFirestoreQuestionsPage(
  pageSize = 25,
  cursor?: QueryDocumentSnapshot<DocumentData> | null,
): Promise<FirestorePageResult<QuestionItem>> {
  const path = 'questionBank';
  try {
    const safeLimit = Math.max(1, Math.min(150, pageSize));
    const q = cursor
      ? query(
          collection(db, 'questionBank'),
          where('status', '==', 'verified'),
          orderBy(documentId()),
          startAfter(cursor),
          limit(safeLimit + 1),
        )
      : query(
          collection(db, 'questionBank'),
          where('status', '==', 'verified'),
          orderBy(documentId()),
          limit(safeLimit + 1),
        );
    const snap = await getDocs(q);
    const hasMore = snap.docs.length > safeLimit;
    const docs = hasMore ? snap.docs.slice(0, safeLimit) : snap.docs;
    return {
      items: docs.map((d) => mapQuestionDoc(d.id, d.data())),
      lastDoc: docs.length > 0 ? docs[docs.length - 1] : null,
      hasMore,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listFirestoreQuestions(): Promise<QuestionItem[]> {
  const page = await listFirestoreQuestionsPage(150);
  return page.items;
}

export async function saveQuestionAdmin(
  q: QuestionItem,
  updatedBy: string,
): Promise<void> {
  const id = sanitizeId(q.id || `q_${Date.now()}`);
  const path = `questionBank/${id}`;
  try {
    await setDoc(doc(db, 'questionBank', id), {
      classLevel: Math.max(1, Math.min(12, q.classLevel)),
      subjectId: q.subjectId.slice(0, 100),
      chapterId: q.chapterId.slice(0, 120),
      topicId: q.topicId.slice(0, 128),
      difficulty: q.difficulty,
      examTag: q.examTag.slice(0, 80),
      prompt: q.prompt.slice(0, 1200),
      options: q.options.slice(0, 4),
      correctIndex: Math.max(0, Math.min(3, q.correctIndex)),
      explanation: q.explanation.slice(0, 2000),
      language: q.language,
      status: q.status,
      updatedBy: updatedBy.slice(0, 160),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveAcademicConfigAdmin(config: {
  session: string;
  noticeTitle: string;
  noticeBody: string;
  updatedBy: string;
}): Promise<void> {
  const path = 'academicConfig/current';
  try {
    await setDoc(doc(db, 'academicConfig', 'current'), {
      session: config.session.slice(0, 20),
      noticeTitle: config.noticeTitle.slice(0, 160),
      noticeBody: config.noticeBody.slice(0, 600),
      updatedBy: config.updatedBy.slice(0, 160),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAcademicConfig(): Promise<{
  session: string;
  noticeTitle: string;
  noticeBody: string;
} | null> {
  try {
    const snap = await getDoc(doc(db, 'academicConfig', 'current'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      session: String(d.session || '2026-27'),
      noticeTitle: String(d.noticeTitle || ''),
      noticeBody: String(d.noticeBody || ''),
    };
  } catch {
    return null;
  }
}

export async function createSupportTicket(
  uid: string,
  ticket: {
    name: string;
    email: string;
    category: 'academic' | 'technical' | 'account' | 'content_report';
    subject: string;
    message: string;
  },
): Promise<string> {
  const id = sanitizeId(`tkt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `supportTickets/${id}`;
  try {
    await setDoc(doc(db, 'supportTickets', id), {
      ownerId: uid,
      name: ticket.name.slice(0, 100),
      email: ticket.email.slice(0, 160),
      category: ticket.category,
      subject: ticket.subject.slice(0, 160),
      message: ticket.message.slice(0, 2000),
      status: 'open',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
