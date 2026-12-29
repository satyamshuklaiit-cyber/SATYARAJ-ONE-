import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ExamPortalId, StreamType } from '@/types/platform';

export interface RecentStudyItem {
  topicId: string;
  subjectId: string;
  chapterId: string;
  classLevel: number;
  title: string;
  subjectName: string;
  lastMode: 'learn' | 'revision' | 'practice';
  visitedAtMs: number;
}

export interface StudyGoalItem {
  id: string;
  title: string;
  targetDate?: string;
  completed: boolean;
  createdAtMs: number;
}

interface StoredFocusState {
  activeExam: ExamPortalId | null;
  activeClass: number;
  activeStream: StreamType;
}

interface FocusContextValue {
  activeExam: ExamPortalId | null;
  activeClass: number;
  activeStream: StreamType;
  recentlyStudied: RecentStudyItem[];
  studyGoals: StudyGoalItem[];
  lockExam: (exam: ExamPortalId, classLevel?: number) => void;
  setActiveClass: (classLevel: number) => void;
  setActiveStream: (stream: StreamType) => void;
  unlockExam: () => void;
  recordRecentStudy: (item: Omit<RecentStudyItem, 'visitedAtMs'>) => void;
  addStudyGoal: (title: string, targetDate?: string) => void;
  toggleStudyGoal: (id: string) => void;
  removeStudyGoal: (id: string) => void;
}

const FOCUS_KEY = 'sr1_focus_context_v1';
const RECENT_KEY = 'sr1_recent_study_v1';
const GOALS_KEY = 'sr1_study_goals_v1';

const FocusContext = createContext<FocusContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function FocusProvider({ children }: { children: React.ReactNode }) {
  const [focus, setFocus] = useState<StoredFocusState>(() =>
    readJson<StoredFocusState>(FOCUS_KEY, {
      activeExam: null,
      activeClass: 12,
      activeStream: 'none',
    }),
  );

  const [recentlyStudied, setRecentlyStudied] = useState<RecentStudyItem[]>(() =>
    readJson<RecentStudyItem[]>(RECENT_KEY, []),
  );

  const [studyGoals, setStudyGoals] = useState<StudyGoalItem[]>(() =>
    readJson<StudyGoalItem[]>(GOALS_KEY, []),
  );

  useEffect(() => {
    try {
      localStorage.setItem(FOCUS_KEY, JSON.stringify(focus));
    } catch {
      // Ignore storage quota errors
    }
  }, [focus]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyStudied));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyStudied]);

  useEffect(() => {
    try {
      localStorage.setItem(GOALS_KEY, JSON.stringify(studyGoals));
    } catch {
      // Ignore storage quota errors
    }
  }, [studyGoals]);

  const lockExam = useCallback((exam: ExamPortalId, classLevel?: number) => {
    setFocus((prev) => ({
      ...prev,
      activeExam: exam,
      activeClass: classLevel !== undefined ? classLevel : prev.activeClass,
    }));
  }, []);

  const setActiveClass = useCallback((classLevel: number) => {
    setFocus((prev) => ({
      ...prev,
      activeExam: 'cbse',
      activeClass: classLevel,
      activeStream: classLevel >= 11 ? prev.activeStream : 'none',
    }));
  }, []);

  const setActiveStream = useCallback((stream: StreamType) => {
    setFocus((prev) => ({
      ...prev,
      activeStream: stream,
    }));
  }, []);

  const unlockExam = useCallback(() => {
    setFocus((prev) => ({
      ...prev,
      activeExam: null,
    }));
  }, []);

  const recordRecentStudy = useCallback((item: Omit<RecentStudyItem, 'visitedAtMs'>) => {
    setRecentlyStudied((prev) => {
      const nextEntry: RecentStudyItem = { ...item, visitedAtMs: Date.now() };
      const deduped = prev.filter((r) => r.topicId !== item.topicId);
      return [nextEntry, ...deduped].slice(0, 10);
    });
  }, []);

  const addStudyGoal = useCallback((title: string, targetDate?: string) => {
    const clean = title.trim();
    if (!clean) return;
    const item: StudyGoalItem = {
      id: `goal_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: clean.slice(0, 120),
      targetDate: targetDate || undefined,
      completed: false,
      createdAtMs: Date.now(),
    };
    setStudyGoals((prev) => [item, ...prev].slice(0, 20));
  }, []);

  const toggleStudyGoal = useCallback((id: string) => {
    setStudyGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)),
    );
  }, []);

  const removeStudyGoal = useCallback((id: string) => {
    setStudyGoals((prev) => prev.filter((g) => g.id !== id));
  }, []);

  return (
    <FocusContext.Provider
      value={{
        activeExam: focus.activeExam,
        activeClass: focus.activeClass,
        activeStream: focus.activeStream,
        recentlyStudied,
        studyGoals,
        lockExam,
        setActiveClass,
        setActiveStream,
        unlockExam,
        recordRecentStudy,
        addStudyGoal,
        toggleStudyGoal,
        removeStudyGoal,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}

export function useFocus() {
  const ctx = useContext(FocusContext);
  if (!ctx) throw new Error('useFocus must be used inside FocusProvider');
  return ctx;
}
