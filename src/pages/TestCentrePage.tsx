import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flag,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { VERIFIED_QUESTION_BANK, selectQuestionsForTest } from '@/data/questionBank';
import { findSubjectById, findTopicLocation, getSubjectsForClass } from '@/data/cbseSyllabus';
import {
  listFirestoreQuestions,
  logActivity,
  saveTestAttempt,
  upsertWeakTopic,
} from '@/lib/firestoreService';
import { useAuth } from '@/contexts/AuthContext';
import {
  QuestionItem,
  RouteState,
  TestAttemptRecord,
  TestType,
  sanitizeId,
} from '@/types/platform';
import { BrandMark } from '@/components/BrandMark';

const DURATION_OPTIONS = [
  { minutes: 5, label: '5-Min Sprint', defaultQs: 5 },
  { minutes: 10, label: '10-Min Quick Check', defaultQs: 10 },
  { minutes: 30, label: '30-Min Practice Test', defaultQs: 20 },
  { minutes: 60, label: '60-Min Subject Paper', defaultQs: 30 },
  { minutes: 120, label: '120-Min Full Mock', defaultQs: 48 },
];

const TEST_TYPES: Array<{ id: TestType; label: string }> = [
  { id: 'topic', label: 'Topic-wise Test' },
  { id: 'chapter', label: 'Chapter Test' },
  { id: 'subject', label: 'Subject Test' },
  { id: 'full_syllabus', label: 'Full Syllabus Test' },
  { id: 'daily', label: 'Daily Challenge' },
  { id: 'practice', label: 'Practice Test' },
  { id: 'pyq', label: 'Verified PYQ Practice' },
  { id: 'mock', label: 'Mock Examination' },
  { id: 'weak_topic', label: 'Weak-Topic Assessment' },
  { id: 'revision', label: 'Revision Test' },
];

function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TestCentrePage({
  initialClassLevel,
  initialSubjectId,
  initialTopicId,
  navigate,
}: {
  initialClassLevel?: number;
  initialSubjectId?: string;
  initialTopicId?: string;
  navigate: (next: RouteState) => void;
}) {
  const { firebaseUser, profile, attempts, weakTopics, addAttemptLocal, refreshStudentData } = useAuth();
  const [extraQuestions, setExtraQuestions] = useState<QuestionItem[]>([]);

  // Config state
  const [selectedClass, setSelectedClass] = useState<number>(initialClassLevel || profile?.selectedClass || 12);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(initialSubjectId || 'c12-phy');
  const [selectedDuration, setSelectedDuration] = useState<number>(10);
  const [selectedType, setSelectedType] = useState<TestType>(initialTopicId ? 'topic' : 'practice');

  // Active exam session state
  const [activeAttempt, setActiveAttempt] = useState<TestAttemptRecord | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [reportAttempt, setReportAttempt] = useState<TestAttemptRecord | null>(null);
  const [reportQuestions, setReportQuestions] = useState<QuestionItem[]>([]);
  const [syncError, setSyncError] = useState<string | null>(null);
  const submitLockRef = useRef(false);

  const classSubjects = useMemo(() => getSubjectsForClass(selectedClass), [selectedClass]);

  const draftStorageKey = firebaseUser ? `sr1_active_test_${firebaseUser.uid}` : 'sr1_active_test_guest';

  useEffect(() => {
    listFirestoreQuestions()
      .then((qs) => setExtraQuestions(qs))
      .catch(() => undefined);
  }, []);

  // Recover in-progress test automatically on mount or refresh
  useEffect(() => {
    const allPool = [...VERIFIED_QUESTION_BANK, ...extraQuestions];
    const qMap = new Map(allPool.map((q) => [q.id, q]));

    const tryRecover = (att: TestAttemptRecord) => {
      if (att.status !== 'in_progress') return false;
      const qs = att.questionIds.map((id) => qMap.get(id)).filter((q): q is QuestionItem => Boolean(q));
      if (qs.length === 0) return false;
      const secsLeft = Math.max(0, Math.floor((att.endsAtMs - Date.now()) / 1000));
      setActiveAttempt(att);
      setActiveQuestions(qs);
      setRemainingSeconds(secsLeft);
      setCurrentIndex(0);
      return true;
    };

    const inProgCloud = attempts.find((a) => a.status === 'in_progress');
    if (inProgCloud && !activeAttempt && !reportAttempt) {
      tryRecover(inProgCloud);
      return;
    }

    const raw = localStorage.getItem(draftStorageKey);
    if (raw && !activeAttempt && !reportAttempt) {
      try {
        const parsed = JSON.parse(raw) as TestAttemptRecord;
        tryRecover(parsed);
      } catch {
        localStorage.removeItem(draftStorageKey);
      }
    }
  }, [attempts, extraQuestions, draftStorageKey, activeAttempt, reportAttempt]);

  const persistProgress = useCallback(
    async (nextAttempt: TestAttemptRecord, isNew = false) => {
      if (nextAttempt.status === 'in_progress') {
        localStorage.setItem(draftStorageKey, JSON.stringify(nextAttempt));
      } else {
        localStorage.removeItem(draftStorageKey);
      }
      addAttemptLocal(nextAttempt);
      if (firebaseUser) {
        try {
          await saveTestAttempt(firebaseUser.uid, nextAttempt, isNew);
        } catch (err) {
          setSyncError(err instanceof Error ? err.message : 'Unable to sync test progress to cloud right now.');
        }
      }
    },
    [draftStorageKey, firebaseUser, addAttemptLocal],
  );

  const finalizeSubmission = useCallback(
    async (reason: 'submitted' | 'auto_submitted') => {
      if (!activeAttempt || submitLockRef.current) return;
      submitLockRef.current = true;
      setShowConfirmSubmit(false);

      let correct = 0;
      let wrong = 0;
      let unanswered = 0;
      const topicStats: Record<string, { attempts: number; wrong: number; subjectId: string; title: string; chapter: string }> = {};

      for (const q of activeQuestions) {
        const picked = activeAttempt.answersMap[q.id];
        if (!topicStats[q.topicId]) {
          const loc = findTopicLocation(q.topicId);
          topicStats[q.topicId] = {
            attempts: 0,
            wrong: 0,
            subjectId: q.subjectId,
            title: loc?.topic.title || q.topicId,
            chapter: loc?.chapter.title || q.chapterId,
          };
        }
        topicStats[q.topicId].attempts += 1;
        if (picked === undefined) {
          unanswered += 1;
          topicStats[q.topicId].wrong += 1;
        } else if (picked === q.correctIndex) {
          correct += 1;
        } else {
          wrong += 1;
          topicStats[q.topicId].wrong += 1;
        }
      }

      const maxScore = activeQuestions.length * 4;
      const score = Math.max(0, correct * 4 - wrong);
      const percentage = activeQuestions.length > 0 ? Math.round((correct / activeQuestions.length) * 100) : 0;

      const completedAttempt: TestAttemptRecord = {
        ...activeAttempt,
        status: reason,
        remainingSeconds: Math.max(0, remainingSeconds),
        answeredCount: correct + wrong,
        correctCount: correct,
        wrongCount: wrong,
        unansweredCount: unanswered,
        score,
        maxScore,
        percentage,
      };

      await persistProgress(completedAttempt, false);

      if (firebaseUser) {
        await logActivity(firebaseUser.uid, {
          kind: 'test',
          title: `Completed ${completedAttempt.title}`,
          subtitle: `${completedAttempt.correctCount}/${completedAttempt.totalQuestions} correct · ${completedAttempt.percentage}%`,
          durationMinutes: Math.max(1, Math.round((Date.now() - completedAttempt.startedAtMs) / 60000)),
        }).catch(() => undefined);

        for (const [tid, st] of Object.entries(topicStats)) {
          const acc = Math.round(((st.attempts - st.wrong) / st.attempts) * 100);
          if (acc < 75) {
            await upsertWeakTopic(firebaseUser.uid, {
              ownerId: firebaseUser.uid,
              topicId: tid,
              subjectId: st.subjectId,
              chapterTitle: st.chapter,
              topicTitle: st.title,
              accuracy: acc,
              attempts: st.attempts,
              wrongCount: st.wrong,
            }).catch(() => undefined);
          }
        }
        refreshStudentData().catch(() => undefined);
      }

      setReportAttempt(completedAttempt);
      setReportQuestions(activeQuestions);
      setActiveAttempt(null);
      setActiveQuestions([]);
      submitLockRef.current = false;
    },
    [activeAttempt, activeQuestions, remainingSeconds, persistProgress, firebaseUser, refreshStudentData],
  );

  // Live countdown timer & auto-submission
  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'in_progress') return;
    const id = window.setInterval(() => {
      const next = Math.max(0, Math.floor((activeAttempt.endsAtMs - Date.now()) / 1000));
      setRemainingSeconds(next);
      if (next <= 0) {
        window.clearInterval(id);
        finalizeSubmission('auto_submitted');
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeAttempt, finalizeSubmission]);

  const startNewTest = async () => {
    setSyncError(null);
    const durSpec = DURATION_OPTIONS.find((d) => d.minutes === selectedDuration) || DURATION_OPTIONS[1];
    const targetSubjectId =
      selectedType === 'full_syllabus' || selectedType === 'daily'
        ? undefined
        : selectedSubjectId;

    const { questions } = selectQuestionsForTest({
      classLevel: selectedClass,
      subjectId: targetSubjectId,
      topicId: selectedType === 'topic' ? initialTopicId : undefined,
      desiredCount: durSpec.defaultQs,
      extraQuestions,
    });

    if (questions.length === 0) {
      setSyncError('No unique verified questions available for this filter.');
      return;
    }

    const now = Date.now();
    const subjectName = findSubjectById(selectedSubjectId)?.name || `Class ${selectedClass}`;
    const typeLabel = TEST_TYPES.find((t) => t.id === selectedType)?.label || 'Assessment';
    const attempt: TestAttemptRecord = {
      id: sanitizeId(`att_${now}_${Math.random().toString(36).slice(2, 6)}`),
      ownerId: firebaseUser?.uid || 'guest',
      testId: sanitizeId(`${selectedType}_${selectedDuration}m_c${selectedClass}`),
      title: `${typeLabel} — ${selectedDuration} Min (${selectedType === 'full_syllabus' ? `Class ${selectedClass}` : subjectName})`,
      testType: selectedType,
      durationMinutes: selectedDuration,
      classLevel: selectedClass,
      subjectId: targetSubjectId || `c${selectedClass}-all`,
      status: 'in_progress',
      startedAtMs: now,
      endsAtMs: now + selectedDuration * 60 * 1000,
      remainingSeconds: selectedDuration * 60,
      totalQuestions: questions.length,
      answeredCount: 0,
      correctCount: 0,
      wrongCount: 0,
      unansweredCount: questions.length,
      score: 0,
      maxScore: questions.length * 4,
      percentage: 0,
      questionIds: questions.map((q) => q.id),
      markedIds: [],
      answersMap: {},
    };

    submitLockRef.current = false;
    setReportAttempt(null);
    setActiveQuestions(questions);
    setActiveAttempt(attempt);
    setRemainingSeconds(selectedDuration * 60);
    setCurrentIndex(0);
    await persistProgress(attempt, true);
  };

  const selectOption = async (questionId: string, optionIdx: number) => {
    if (!activeAttempt) return;
    const nextAnswers = { ...activeAttempt.answersMap, [questionId]: optionIdx };
    const answeredCount = Object.keys(nextAnswers).length;
    const next: TestAttemptRecord = {
      ...activeAttempt,
      answersMap: nextAnswers,
      answeredCount,
      unansweredCount: Math.max(0, activeAttempt.totalQuestions - answeredCount),
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false);
  };

  const clearOption = async (questionId: string) => {
    if (!activeAttempt) return;
    const nextAnswers = { ...activeAttempt.answersMap };
    delete nextAnswers[questionId];
    const answeredCount = Object.keys(nextAnswers).length;
    const next: TestAttemptRecord = {
      ...activeAttempt,
      answersMap: nextAnswers,
      answeredCount,
      unansweredCount: Math.max(0, activeAttempt.totalQuestions - answeredCount),
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false);
  };

  const toggleReviewMark = async (questionId: string) => {
    if (!activeAttempt) return;
    const exists = activeAttempt.markedIds.includes(questionId);
    const nextMarked = exists
      ? activeAttempt.markedIds.filter((id) => id !== questionId)
      : [...activeAttempt.markedIds, questionId];
    const next: TestAttemptRecord = {
      ...activeAttempt,
      markedIds: nextMarked,
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false);
  };

  const viewPastReport = (att: TestAttemptRecord) => {
    const pool = [...VERIFIED_QUESTION_BANK, ...extraQuestions];
    const qMap = new Map(pool.map((q) => [q.id, q]));
    const qs = att.questionIds.map((id) => qMap.get(id)).filter((q): q is QuestionItem => Boolean(q));
    setReportAttempt(att);
    setReportQuestions(qs);
    setActiveAttempt(null);
  };

  // =========================================================================
  // REPORT CARD VIEW
  // =========================================================================
  if (reportAttempt) {
    return (
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="bg-[#0C1322] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <BrandMark inverted size="md" />
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold">
                Official Examination Report Card
              </h1>
              <p className="text-sm text-slate-300">{reportAttempt.title}</p>
            </div>
            <div className="text-left sm:text-right font-mono tabular-nums">
              <p className="text-xs text-[#E0B44A]">
                {reportAttempt.status === 'auto_submitted' ? 'Auto-Submitted on Time' : 'Submitted'}
              </p>
              <p className="text-4xl font-semibold mt-1">{reportAttempt.percentage}%</p>
              <p className="text-xs text-slate-300 mt-1">
                Score {reportAttempt.score} / {reportAttempt.maxScore}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
              {[
                ['Total Questions', reportAttempt.totalQuestions],
                ['Correct (+4)', reportAttempt.correctCount],
                ['Incorrect (−1)', reportAttempt.wrongCount],
                ['Unanswered', reportAttempt.unansweredCount],
              ].map(([label, val]) => (
                <div key={String(label)} className="bg-[#F8F9FB] dark:bg-slate-800/60 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="font-mono text-2xl font-semibold text-[#0C1322] dark:text-white mt-1">
                    {val}
                  </p>
                </div>
              ))}
            </div>

            <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print Report Card
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'dashboard' })}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  View Analytics
                </button>
              </div>
              <button
                type="button"
                onClick={() => setReportAttempt(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Back to Test Centre
              </button>
            </div>
          </div>
        </div>

        {/* Solution Review */}
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            Question-by-Question Review &amp; Explanations
          </h2>
          {reportQuestions.map((q, idx) => {
            const picked = reportAttempt.answersMap[q.id];
            const isCorrect = picked === q.correctIndex;
            const skipped = picked === undefined;
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    Question {idx + 1} · {q.examTag}
                  </span>
                  <span
                    className={
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                        : skipped
                          ? 'text-amber-700 dark:text-amber-400 font-semibold'
                          : 'text-red-700 dark:text-red-400 font-semibold'
                    }
                  >
                    {isCorrect ? 'Correct' : skipped ? 'Unanswered' : 'Incorrect'}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-[#0C1322] dark:text-white">
                  {q.prompt}
                </p>
                <div className="text-xs sm:text-sm space-y-1 text-slate-700 dark:text-slate-300">
                  <p>
                    Your answer:{' '}
                    <strong>
                      {skipped ? 'None' : `${String.fromCharCode(65 + picked)}. ${q.options[picked]}`}
                    </strong>
                  </p>
                  <p>
                    Correct answer:{' '}
                    <strong className="text-emerald-700 dark:text-emerald-400">
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </strong>
                  </p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE EXAM INTERFACE
  // =========================================================================
  if (activeAttempt && activeQuestions.length > 0) {
    const q = activeQuestions[currentIndex];
    const picked = activeAttempt.answersMap[q.id];
    const marked = activeAttempt.markedIds.includes(q.id);
    const lowTime = remainingSeconds < 60;

    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top Exam Control Bar */}
        <div className="bg-[#0C1322] text-white rounded-xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#E0B44A]">Live Examination Session · Auto-Saved</p>
            <h1 className="font-sans text-sm sm:text-base font-semibold truncate">{activeAttempt.title}</h1>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-base font-semibold tabular-nums ${
                lowTime ? 'bg-red-600 text-white' : 'bg-white/10 text-[#E0B44A]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(remainingSeconds)}
            </div>
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#E0B44A] text-[#0C1322] hover:bg-[#d1a236] cursor-pointer"
            >
              Submit Test
            </button>
          </div>
        </div>

        {syncError && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-800">
            {syncError} (Progress remains safely backed up locally in this browser.)
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Question {currentIndex + 1} of {activeQuestions.length} · {q.examTag} · {q.difficulty} · +4 / −1
              </p>
              <button
                type="button"
                onClick={() => toggleReviewMark(q.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  marked
                    ? 'border-violet-600 bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {marked ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <p className="text-lg font-medium text-[#0C1322] dark:text-white leading-relaxed">
              {q.prompt}
            </p>

            <div className="space-y-3">
              {q.options.map((opt, idx) => {
                const selected = picked === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(q.id, idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-colors cursor-pointer flex items-start gap-3 ${
                      selected
                        ? 'border-[#1B4D89] bg-[#1B4D89]/8 dark:bg-[#1B4D89]/25 text-[#0C1322] dark:text-white font-medium'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span className="font-mono font-semibold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                {picked !== undefined && (
                  <button
                    type="button"
                    onClick={() => clearOption(q.id)}
                    className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    Clear Response
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  currentIndex < activeQuestions.length - 1
                    ? setCurrentIndex((i) => i + 1)
                    : setShowConfirmSubmit(true)
                }
                className="px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] cursor-pointer"
              >
                {currentIndex < activeQuestions.length - 1 ? 'Save & Next' : 'Review & Submit'}
              </button>
            </div>
          </div>

          {/* Question Palette */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
              Question Palette
            </h2>
            <div className="grid grid-cols-5 gap-2 tabular-nums">
              {activeQuestions.map((item, idx) => {
                const isAns = activeAttempt.answersMap[item.id] !== undefined;
                const isRev = activeAttempt.markedIds.includes(item.id);
                const isCurr = idx === currentIndex;
                let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent';
                if (isRev) cls = 'bg-violet-600 text-white border-violet-600';
                else if (isAns) cls = 'bg-emerald-600 text-white border-emerald-600';
                if (isCurr) cls += ' ring-2 ring-[#B88A24] ring-offset-1';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-10 rounded-lg border text-xs font-mono font-semibold cursor-pointer ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs space-y-1.5 text-slate-600 dark:text-slate-400 tabular-nums">
              <p>Answered: <strong>{activeAttempt.answeredCount}</strong></p>
              <p>Unanswered: <strong>{activeAttempt.unansweredCount}</strong></p>
              <p>Marked for Review: <strong>{activeAttempt.markedIds.length}</strong></p>
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Modal */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4" role="dialog" aria-modal="true">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  Confirm test submission
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                You have answered <strong>{activeAttempt.answeredCount}</strong> of{' '}
                <strong>{activeAttempt.totalQuestions}</strong> questions with{' '}
                <strong>{formatTimer(remainingSeconds)}</strong> remaining. Once submitted, this attempt generates your official report card.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  Continue Test
                </button>
                <button
                  type="button"
                  onClick={() => finalizeSubmission('submitted')}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
                >
                  Submit &amp; View Report
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // TEST CENTRE LAUNCHER
  // =========================================================================
  const completedHistory = attempts.filter((a) => a.status !== 'in_progress');
  const availableUniqueCount = VERIFIED_QUESTION_BANK.length + extraQuestions.length;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
          Browser Examination Centre · Recovery Enabled
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
          Timed Tests &amp; Mock Examinations
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
          Every question in your session is unique—never duplicated filler. Your verified question bank currently holds{' '}
          <strong className="tabular-nums">{availableUniqueCount}</strong> unique questions. Progress saves continuously for automatic recovery if your page refreshes.
        </p>
      </div>

      {/* Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-7">
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
              1. Choose Duration
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.minutes}
                  type="button"
                  onClick={() => setSelectedDuration(opt.minutes)}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedDuration === opt.minutes
                      ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                      : 'border-slate-200 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 hover:border-slate-400'
                  }`}
                >
                  <p className="font-mono text-lg font-semibold tabular-nums">{opt.minutes}m</p>
                  <p className={`text-[11px] mt-0.5 tabular-nums ${selectedDuration === opt.minutes ? 'text-slate-300' : 'text-slate-500'}`}>
                    up to {opt.defaultQs} Qs
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
              2. Assessment Type
            </h2>
            <div className="flex flex-wrap gap-2">
              {TEST_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedType(t.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    selectedType === t.id
                      ? 'bg-[#1B4D89] border-[#1B4D89] text-white'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold text-[#0C1322] dark:text-white">CBSE Class</span>
              <select
                value={selectedClass}
                onChange={(e) => {
                  const lvl = Number(e.target.value);
                  setSelectedClass(lvl);
                  const subjs = getSubjectsForClass(lvl);
                  if (subjs[0]) setSelectedSubjectId(subjs[0].id);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Class {lvl}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold text-[#0C1322] dark:text-white">Focus Subject</span>
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                disabled={selectedType === 'full_syllabus' || selectedType === 'daily'}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-50"
              >
                {classSubjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {syncError && (
            <p className="text-xs text-red-600 dark:text-red-400">{syncError}</p>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Marking scheme: +4 correct · −1 incorrect · 0 unanswered
            </p>
            <button
              type="button"
              onClick={startNewTest}
              className="px-6 py-3 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
            >
              Launch {selectedDuration}-Minute Test
            </button>
          </div>
        </section>

        {/* Weak Topics & Recent Attempts */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Past Report Cards
            </h3>
            {completedHistory.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No completed test attempts yet. Complete a timed assessment to generate your first report card.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {completedHistory.slice(0, 6).map((att) => (
                  <button
                    key={att.id}
                    type="button"
                    onClick={() => viewPastReport(att)}
                    className="w-full py-3 first:pt-0 last:pb-0 text-left flex items-center justify-between gap-3 hover:opacity-80 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0C1322] dark:text-white truncate">
                        {att.title}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {att.correctCount}/{att.totalQuestions} correct · {att.durationMinutes} min
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A] shrink-0 tabular-nums">
                      {att.percentage}%
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {weakTopics.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                Flagged Weak Topics
              </h3>
              <ul className="space-y-2.5 text-sm">
                {weakTopics.slice(0, 4).map((wt) => (
                  <li key={wt.topicId} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'topic', topicId: wt.topicId })}
                      className="text-left text-slate-700 dark:text-slate-300 hover:underline truncate cursor-pointer"
                    >
                      {wt.topicTitle}
                    </button>
                    <span className="font-mono text-xs text-red-700 dark:text-red-400 tabular-nums shrink-0">
                      {wt.accuracy}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!firebaseUser && (
            <div className="bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p className="font-semibold flex items-center gap-1.5 text-[#0C1322] dark:text-white">
                <CheckCircle2 className="w-4 h-4 text-[#B88A24]" />
                Guest Test Mode Active
              </p>
              <p>
                Sign in with Google to sync test attempts, weak topics, and report cards across both website and mobile app.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
