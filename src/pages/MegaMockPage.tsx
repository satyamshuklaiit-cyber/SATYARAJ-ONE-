import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Delete,
  Flag,
  Languages,
  Printer,
  RotateCcw,
  Timer,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import {
  MEGA_MOCK_CATEGORIES,
  MEGA_MOCK_SCHEDULES,
  MegaMockCategory,
  MegaMockSchedule,
  MegaMockScorecard,
  buildMegaMockScorecard,
  buildSampleScorecard,
  computeCategoryRank,
  formatMmSs,
  formatScore,
  formatSundayDateLabel,
  getMegaMockQuestions,
  getNextSundayDate,
} from '@/data/megaMockData';
import {
  JEE_NUMERICAL_BANK,
  getLocalizedQuestion,
  isNumericalQuestion,
} from '@/data/examPresets';
import { VERIFIED_QUESTION_BANK } from '@/data/questionBank';
import { QuestionItem, RouteState } from '@/types/platform';

const REG_KEY = 'sr1_mega_mock_registered';
const HISTORY_KEY = 'sr1_mega_mock_history';
const CAT_KEY = 'sr1_mega_mock_category';

type ViewMode = 'schedule' | 'runner' | 'scorecard';
type QFilter = 'all' | 'correct' | 'wrong' | 'skipped' | 'slower';

const QUESTION_LOOKUP = new Map<string, QuestionItem>();
for (const q of VERIFIED_QUESTION_BANK) QUESTION_LOOKUP.set(q.id, q);
for (const q of JEE_NUMERICAL_BANK) QUESTION_LOOKUP.set(q.id, q);

function getCountdownParts(targetDate: Date, nowMs: number) {
  const diff = Math.max(0, targetDate.getTime() - nowMs);
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export function MegaMockPage({
  navigate,
}: {
  navigate: (next: RouteState) => void;
}) {
  const [view, setView] = useState<ViewMode>('schedule');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [selectedCategory, setSelectedCategory] = useState<MegaMockCategory>(() => {
    try {
      const saved = localStorage.getItem(CAT_KEY) as MegaMockCategory | null;
      return MEGA_MOCK_CATEGORIES.some((c) => c.id === saved) ? (saved as MegaMockCategory) : 'General';
    } catch {
      return 'General';
    }
  });
  const [registeredIds, setRegisteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(REG_KEY);
      return raw ? JSON.parse(raw) : ['sunday-jee-main-01'];
    } catch {
      return ['sunday-jee-main-01'];
    }
  });
  const [history, setHistory] = useState<MegaMockScorecard[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [regNotice, setRegNotice] = useState<string | null>(null);
  const [examFilter, setExamFilter] = useState<string>('All');

  // Active live test runner state
  const [activeMock, setActiveMock] = useState<MegaMockSchedule | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<QuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, number>>({});
  const [numericDrafts, setNumericDrafts] = useState<Record<string, string>>({});
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [timeSpentByQ, setTimeSpentByQ] = useState<Record<string, number>>({});
  const [testLang, setTestLang] = useState<'en' | 'hi'>('en');
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  // Scorecard state
  const [activeScorecard, setActiveScorecard] = useState<MegaMockScorecard | null>(null);
  const [qFilter, setQFilter] = useState<QFilter>('all');
  const [expandedQId, setExpandedQId] = useState<string | null>(null);
  const [scorecardLang, setScorecardLang] = useState<'en' | 'hi'>('en');

  const submitLockRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    localStorage.setItem(REG_KEY, JSON.stringify(registeredIds));
  }, [registeredIds]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 12)));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(CAT_KEY, selectedCategory);
  }, [selectedCategory]);

  // Countdown to the very next Sunday Mega Mock (9:00 AM IST)
  const nextSundayTarget = useMemo(() => getNextSundayDate(0, 9, 0), []);
  const countdown = useMemo(
    () => getCountdownParts(nextSundayTarget, nowMs),
    [nextSundayTarget, nowMs],
  );

  // Total unique registered count displayed across all scheduled mocks
  const totalRegistered = useMemo(() => {
    return MEGA_MOCK_SCHEDULES.reduce(
      (sum, m) => sum + m.baseRegisteredCount + (registeredIds.includes(m.id) ? 1 : 0),
      0,
    );
  }, [registeredIds]);

  // Per-question live stopwatch + overall remaining countdown in runner mode
  useEffect(() => {
    if (view !== 'runner' || !activeMock || activeQuestions.length === 0) return;
    const activeQ = activeQuestions[currentIdx];
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
      if (activeQ) {
        setTimeSpentByQ((prev) => ({
          ...prev,
          [activeQ.id]: (prev[activeQ.id] || 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [view, activeMock, activeQuestions, currentIdx]);

  // Auto-submit when clock reaches zero
  useEffect(() => {
    if (view === 'runner' && activeMock && remainingSeconds === 0 && !submitLockRef.current) {
      finalizeRunner();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, view, activeMock]);

  const toggleRegister = (mock: MegaMockSchedule) => {
    const already = registeredIds.includes(mock.id);
    if (already) {
      setRegisteredIds((prev) => prev.filter((id) => id !== mock.id));
      setRegNotice(`Registration cancelled for ${mock.title}.`);
    } else {
      setRegisteredIds((prev) => [...prev, mock.id]);
      const dateStr = formatSundayDateLabel(
        getNextSundayDate(mock.sundayOffset, mock.startHourIst, mock.startMinuteIst),
      );
      setRegNotice(
        `Registered for ${mock.title} (${dateStr}, ${mock.timeSlotLabel}). Seat confirmed locally.`,
      );
    }
  };

  const launchDemoMock = (mock: MegaMockSchedule) => {
    const questions = getMegaMockQuestions(mock);
    submitLockRef.current = false;
    setActiveMock(mock);
    setActiveQuestions(questions);
    setCurrentIdx(0);
    setAnswersMap({});
    setNumericDrafts({});
    setMarkedIds([]);
    setTimeSpentByQ({});
    setRemainingSeconds(mock.demoDurationMinutes * 60);
    setConfirmSubmit(false);
    setTestLang('en');
    setView('runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalizeRunner = () => {
    if (!activeMock || submitLockRef.current) return;
    submitLockRef.current = true;
    const card = buildMegaMockScorecard({
      mock: activeMock,
      answersMap,
      numericDrafts,
      timeSpentByQ,
      category: selectedCategory,
      isSample: false,
    });
    setHistory((prev) => [card, ...prev].slice(0, 12));
    setActiveScorecard(card);
    setQFilter('all');
    setExpandedQId(null);
    setConfirmSubmit(false);
    setView('scorecard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSampleScorecard = (mockId?: string) => {
    const card = buildSampleScorecard(mockId, selectedCategory);
    setActiveScorecard(card);
    setQFilter('all');
    setExpandedQId(card.questionDetails[3]?.questionId || null);
    setView('scorecard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScorecardCategoryChange = (nextCat: MegaMockCategory) => {
    setSelectedCategory(nextCat);
    if (!activeScorecard) return;
    const { categoryRank, categoryCohortSize } = computeCategoryRank(
      activeScorecard.air,
      activeScorecard.cohortSize,
      nextCat,
    );
    setActiveScorecard({
      ...activeScorecard,
      category: nextCat,
      categoryRank,
      categoryCohortSize,
    });
  };

  const handleNumericKey = (key: string) => {
    const q = activeQuestions[currentIdx];
    if (!q) return;
    setNumericDrafts((prev) => {
      const cur = prev[q.id] || '';
      if (key === 'CLEAR') return { ...prev, [q.id]: '' };
      if (key === 'BACK') return { ...prev, [q.id]: cur.slice(0, -1) };
      if (key === '.' && cur.includes('.')) return prev;
      if (key === '-' && cur.length > 0) return prev;
      if (cur.length >= 10) return prev;
      return { ...prev, [q.id]: cur + key };
    });
  };

  const filteredSchedules = useMemo(() => {
    if (examFilter === 'All') return MEGA_MOCK_SCHEDULES;
    return MEGA_MOCK_SCHEDULES.filter((m) => m.examLabel === examFilter);
  }, [examFilter]);

  // =========================================================================
  // VIEW 1: LIVE TEST RUNNER
  // =========================================================================
  if (view === 'runner' && activeMock && activeQuestions.length > 0) {
    const q = activeQuestions[currentIdx];
    const isNum = isNumericalQuestion(q);
    const localized = getLocalizedQuestion(q, testLang);
    const isMarked = markedIds.includes(q.id);
    const qSeconds = timeSpentByQ[q.id] || 0;
    const isLowTime = remainingSeconds <= 120;

    const answeredCount = activeQuestions.filter((item) => {
      if (isNumericalQuestion(item)) {
        return (numericDrafts[item.id] || '').trim().length > 0;
      }
      return answersMap[item.id] !== undefined;
    }).length;

    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Runner Header */}
        <div className="bg-[#0C1322] text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#E0B44A]">
              {activeMock.seriesCode} · All-India Live Mega Mock Preview · {activeMock.markingLabel}
            </p>
            <h1 className="font-editorial text-lg sm:text-xl font-semibold truncate">
              {activeMock.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setTestLang((l) => (l === 'en' ? 'hi' : 'en'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/25 text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              {testLang === 'en' ? 'Switch to हिन्दी' : 'Switch to English'}
            </button>
            <div
              className={`px-3.5 py-1.5 rounded-lg font-mono text-sm font-bold tabular-nums flex items-center gap-1.5 ${
                isLowTime ? 'bg-red-600 text-white' : 'bg-white/10 text-[#E0B44A]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {String(Math.floor(remainingSeconds / 60)).padStart(2, '0')}:
              {String(remainingSeconds % 60).padStart(2, '0')}
            </div>
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="px-4 py-1.5 rounded-lg bg-[#E0B44A] text-[#0C1322] text-xs font-bold hover:bg-[#d1a236] transition-colors cursor-pointer"
            >
              Submit Mega Mock
            </button>
          </div>
        </div>

        {/* Submit Confirmation Panel */}
        {confirmSubmit && (
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-[#0C1322] dark:text-amber-100">
              <strong>Submit Mega Mock now?</strong> You have answered{' '}
              <span className="font-mono font-semibold tabular-nums">
                {answeredCount}/{activeQuestions.length}
              </span>{' '}
              questions. Your exact per-question time will be compared against the Topper benchmark on your Scorecard.
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={finalizeRunner}
                className="px-4 py-1.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
              >
                Submit &amp; View Scorecard
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Card */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-[#0C1322] dark:text-white tabular-nums">
                  Question {currentIdx + 1} of {activeQuestions.length}
                </span>
                <span>·</span>
                <span>{isNum ? 'Section B · Numerical Value' : 'Section A · Single-Choice MCQ'}</span>
                <span>·</span>
                <span className="capitalize">{q.difficulty}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-[#1B4D89] dark:text-[#E0B44A]">
                  <Timer className="w-3.5 h-3.5" />
                  {qSeconds}s spent
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setMarkedIds((prev) =>
                      prev.includes(q.id) ? prev.filter((x) => x !== q.id) : [...prev, q.id],
                    )
                  }
                  className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                    isMarked ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 hover:text-[#0C1322] dark:hover:text-white'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {isMarked ? 'Marked' : 'Mark for Review'}
                </button>
              </div>
            </div>

            {testLang === 'hi' && !localized.isTranslated && (
              <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
                Official Hindi translation pending for this bank item — displaying original English.
              </p>
            )}

            <p className="text-base sm:text-lg text-[#0C1322] dark:text-slate-100 leading-relaxed font-medium">
              {localized.prompt}
            </p>

            {isNum ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={numericDrafts[q.id] || ''}
                    onChange={(e) =>
                      setNumericDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Enter numerical answer"
                    className="w-full max-w-xs px-4 py-2.5 font-mono text-base rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[#0C1322] dark:text-white"
                  />
                  {q.unitLabel && (
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {q.unitLabel}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-4 gap-2 max-w-xs">
                  {['7', '8', '9', 'BACK', '4', '5', '6', '-', '1', '2', '3', '.', '0', 'CLEAR'].map(
                    (key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleNumericKey(key)}
                        className={`py-2.5 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                          key === 'CLEAR'
                            ? 'col-span-2 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {key === 'BACK' ? <Delete className="w-4 h-4 mx-auto" /> : key}
                      </button>
                    ),
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {localized.options.map((opt, idx) => {
                  const selected = answersMap[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setAnswersMap((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                        selected
                          ? 'border-[#1B4D89] dark:border-[#E0B44A] bg-[#1B4D89]/8 dark:bg-[#E0B44A]/12 text-[#0C1322] dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 shrink-0 rounded-full text-xs font-bold flex items-center justify-center border ${
                          selected
                            ? 'bg-[#1B4D89] dark:bg-[#E0B44A] border-transparent text-white dark:text-[#0C1322]'
                            : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-sm sm:text-base leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (isNum) {
                      setNumericDrafts((prev) => {
                        const copy = { ...prev };
                        delete copy[q.id];
                        return copy;
                      });
                    } else {
                      setAnswersMap((prev) => {
                        const copy = { ...prev };
                        delete copy[q.id];
                        return copy;
                      });
                    }
                  }}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-500 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                >
                  Clear Response
                </button>
              </div>
              {currentIdx < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
                >
                  Save &amp; Next
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#1B4D89] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
                >
                  Review &amp; Submit
                </button>
              )}
            </div>
          </div>

          {/* Question Palette */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                Question Palette
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {answeredCount}/{activeQuestions.length} answered
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-4 gap-2">
              {activeQuestions.map((item, idx) => {
                const isAns = isNumericalQuestion(item)
                  ? (numericDrafts[item.id] || '').trim().length > 0
                  : answersMap[item.id] !== undefined;
                const isMark = markedIds.includes(item.id);
                const isCurr = idx === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-lg text-xs font-mono font-bold tabular-nums border transition-colors cursor-pointer ${
                      isCurr ? 'ring-2 ring-[#1B4D89] dark:ring-[#E0B44A] ring-offset-1' : ''
                    } ${
                      isMark
                        ? 'bg-amber-100 dark:bg-amber-900/40 border-amber-400 text-amber-800 dark:text-amber-200'
                        : isAns
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-600 inline-block" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-amber-300 inline-block" />
                <span>Marked for Review</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700 inline-block" />
                <span>Not Answered</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setView('schedule');
                setActiveMock(null);
              }}
              className="w-full py-2 text-xs font-medium text-slate-500 hover:text-[#0C1322] dark:hover:text-white cursor-pointer"
            >
              Exit back to Sunday Schedules
            </button>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: POST-TEST ALL-INDIA SCORECARD
  // =========================================================================
  if (view === 'scorecard' && activeScorecard) {
    const chartData = activeScorecard.questionDetails.map((d) => ({
      label: `Q${d.questionNumber}`,
      'Your Time (s)': d.yourSeconds,
      'Topper Time (s)': d.topperSeconds,
      'Cohort Avg (s)': d.cohortAvgSeconds,
    }));

    const totalDelta = activeScorecard.yourTotalSeconds - activeScorecard.topperTotalSeconds;
    const avgYourTime = Math.round(
      activeScorecard.yourTotalSeconds / Math.max(1, activeScorecard.totalQuestions),
    );
    const avgTopperTime = Math.round(
      activeScorecard.topperTotalSeconds / Math.max(1, activeScorecard.totalQuestions),
    );

    const visibleQuestions = activeScorecard.questionDetails.filter((d) => {
      if (qFilter === 'correct') return d.verdict === 'correct';
      if (qFilter === 'wrong') return d.verdict === 'wrong';
      if (qFilter === 'skipped') return d.verdict === 'skipped';
      if (qFilter === 'slower') return d.timeDeltaSeconds > 0;
      return true;
    });

    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setView('schedule')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sunday Mega Mock Schedules
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const mock = MEGA_MOCK_SCHEDULES.find((m) => m.id === activeScorecard.mockId);
                if (mock) launchDemoMock(mock);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Live Demo
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:bg-[#1B4D89] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save Scorecard
            </button>
          </div>
        </div>

        {/* Scorecard Hero Header */}
        <section className="bg-[#0C1322] text-white rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#E0B44A]">
                SatyaRaj ONE · Sunday All-India Mega Mock Scorecard{' '}
                {activeScorecard.isSample ? '· Sample Reference Attempt' : '· Recorded Attempt'}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold">
                {activeScorecard.mockTitle}
              </h1>
              <p className="text-xs text-slate-300">
                {activeScorecard.examLabel} · Marking Scheme {activeScorecard.markingLabel} ·
                Completed{' '}
                {new Date(activeScorecard.completedAtIso).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>

            {/* Live Category Rank Switcher */}
            <div className="no-print space-y-1.5 shrink-0">
              <p className="text-[11px] text-slate-300">Recalculate Category Rank:</p>
              <div className="flex flex-wrap gap-1.5">
                {MEGA_MOCK_CATEGORIES.map((c) => {
                  const active = activeScorecard.category === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleScorecardCategoryChange(c.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E0B44A] text-[#0C1322]'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4 Headline Rank & Score KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/15 tabular-nums">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-slate-300">All-India Rank (AIR)</p>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#E0B44A] mt-1">
                #{activeScorecard.air.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                out of {activeScorecard.cohortSize.toLocaleString('en-IN')} students
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-slate-300">All-India Percentile</p>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-white mt-1">
                {activeScorecard.percentile.toFixed(2)}%
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Ahead of {(activeScorecard.cohortSize - activeScorecard.air).toLocaleString('en-IN')} peers
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-slate-300">
                Category Rank ({activeScorecard.category})
              </p>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-white mt-1">
                #{activeScorecard.categoryRank.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                out of {activeScorecard.categoryCohortSize.toLocaleString('en-IN')} in {activeScorecard.category}
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-slate-300">Total Score &amp; Accuracy</p>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-white mt-1">
                {formatScore(activeScorecard.score)}
                <span className="text-base font-normal text-slate-400">
                  {' '}/ {formatScore(activeScorecard.maxScore)}
                </span>
              </p>
              <p className="text-xs text-emerald-300 mt-1">
                {activeScorecard.accuracyPct}% accuracy ({activeScorecard.correctCount}C ·{' '}
                {activeScorecard.wrongCount}W · {activeScorecard.skippedCount}S)
              </p>
            </div>
          </div>
          <p className="text-[11px] text-slate-400">
            Note: AIR, Category Rank, cohort counts, and topper benchmarks reflect an illustrative All-India reference cohort for comparative practice until nationwide live test windows scale.
          </p>
        </section>

        {/* Topper Comparison: Your Time vs Topper Time */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-[#B88A24] dark:text-[#E0B44A]">
                Benchmarking · {activeScorecard.topperName}
              </p>
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
                Topper Comparison: Your Time vs Topper Time
              </h2>
            </div>
            <p
              className={`text-xs font-mono font-semibold tabular-nums ${
                totalDelta <= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              Total Pace Delta:{' '}
              {totalDelta <= 0
                ? `${Math.abs(totalDelta)}s faster than Topper`
                : `+${totalDelta}s slower than Topper`}
            </p>
          </div>

          {/* 4-column head-to-head comparison */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Score Comparison</p>
              <p className="text-lg font-bold text-[#0C1322] dark:text-white">
                {formatScore(activeScorecard.score)}{' '}
                <span className="text-xs font-normal text-slate-500">
                  vs {formatScore(activeScorecard.topperScore)}
                </span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Cohort avg: {formatScore(activeScorecard.cohortAvgScore)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy Comparison</p>
              <p className="text-lg font-bold text-[#0C1322] dark:text-white">
                {activeScorecard.accuracyPct}%{' '}
                <span className="text-xs font-normal text-slate-500">
                  vs {activeScorecard.topperAccuracyPct}%
                </span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Gap: {(activeScorecard.topperAccuracyPct - activeScorecard.accuracyPct).toFixed(1)}%
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Time Taken</p>
              <p className="text-lg font-bold text-[#0C1322] dark:text-white">
                {formatMmSs(activeScorecard.yourTotalSeconds)}{' '}
                <span className="text-xs font-normal text-slate-500">
                  vs {formatMmSs(activeScorecard.topperTotalSeconds)}
                </span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                You vs Topper cumulative
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Avg Time / Question</p>
              <p className="text-lg font-bold text-[#0C1322] dark:text-white">
                {avgYourTime}s{' '}
                <span className="text-xs font-normal text-slate-500">vs {avgTopperTime}s</span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {avgYourTime <= avgTopperTime
                  ? 'Matching or beating topper pace'
                  : `+${avgYourTime - avgTopperTime}s per question gap`}
              </p>
            </div>
          </div>

          {/* Grouped Bar Chart */}
          <div className="h-[300px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 16, left: -8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  unit="s"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    borderColor: '#cbd5e1',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Your Time (s)" fill="#1B4D89" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Topper Time (s)" fill="#E0B44A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Cohort Avg (s)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Question-by-Question Accuracy Breakdown */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                Question-by-Question Accuracy &amp; Timing
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Click any row to inspect the full prompt and step-by-step explanation.
              </p>
            </div>
            <div className="no-print flex flex-wrap items-center gap-2">
              {(
                [
                  ['all', `All (${activeScorecard.questionDetails.length})`],
                  ['correct', `Correct (${activeScorecard.correctCount})`],
                  ['wrong', `Wrong (${activeScorecard.wrongCount})`],
                  ['skipped', `Skipped (${activeScorecard.skippedCount})`],
                  [
                    'slower',
                    `Slower than Topper (${activeScorecard.questionDetails.filter((d) => d.timeDeltaSeconds > 0).length})`,
                  ],
                ] as Array<[QFilter, string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setQFilter(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    qFilter === key
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setScorecardLang((l) => (l === 'en' ? 'hi' : 'en'))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5" />
                {scorecardLang === 'en' ? 'EN' : 'हिन्दी'}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-3 pr-3 font-semibold">Q#</th>
                  <th className="py-3 pr-3 font-semibold">Subject / Level</th>
                  <th className="py-3 pr-3 font-semibold">Result</th>
                  <th className="py-3 pr-3 font-semibold">Your vs Correct</th>
                  <th className="py-3 pr-3 font-semibold">Your vs Topper Time</th>
                  <th className="py-3 pr-3 font-semibold">Cohort Accuracy</th>
                  <th className="py-3 text-right font-semibold">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                {visibleQuestions.map((row) => {
                  const isOpen = expandedQId === row.questionId;
                  const qObj = QUESTION_LOOKUP.get(row.questionId);
                  const localized = qObj ? getLocalizedQuestion(qObj, scorecardLang) : null;
                  return (
                    <tr
                      key={row.questionId}
                      className="group align-top"
                    >
                      <td colSpan={7} className="p-0">
                        <button
                          type="button"
                          onClick={() => setExpandedQId(isOpen ? null : row.questionId)}
                          className="w-full text-left grid grid-cols-12 items-center gap-2 py-3.5 px-1 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                        >
                          <div className="col-span-1 font-mono text-xs font-bold text-[#0C1322] dark:text-white">
                            Q{row.questionNumber}
                          </div>
                          <div className="col-span-3 sm:col-span-2">
                            <p className="text-xs font-semibold text-[#0C1322] dark:text-white truncate">
                              {row.subjectTag}
                            </p>
                            <p className="text-[11px] text-slate-500 capitalize">
                              {row.difficulty}
                              {row.isNumerical ? ' · Num' : ''}
                            </p>
                          </div>
                          <div className="col-span-2">
                            {row.verdict === 'correct' && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Correct
                              </span>
                            )}
                            {row.verdict === 'wrong' && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400">
                                <XCircle className="w-3.5 h-3.5" />
                                Wrong
                              </span>
                            )}
                            {row.verdict === 'skipped' && (
                              <span className="text-xs font-medium text-slate-500">Skipped</span>
                            )}
                          </div>
                          <div className="col-span-3 hidden sm:block text-xs text-slate-600 dark:text-slate-300 truncate">
                            <span className="font-medium">{row.userAnswerDisplay}</span>
                            <span className="text-slate-400 mx-1">/</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                              {row.correctAnswerDisplay}
                            </span>
                          </div>
                          <div className="col-span-3 sm:col-span-2 text-xs">
                            <span className="font-mono font-semibold text-[#0C1322] dark:text-white">
                              {row.yourSeconds}s
                            </span>{' '}
                            <span className="text-slate-400">vs {row.topperSeconds}s</span>
                            <span
                              className={`block text-[11px] font-mono ${
                                row.timeDeltaSeconds <= 0
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              {row.timeDeltaSeconds <= 0
                                ? `${row.timeDeltaSeconds}s faster`
                                : `+${row.timeDeltaSeconds}s slower`}
                            </span>
                          </div>
                          <div className="col-span-2 sm:col-span-1 text-xs">
                            <span className="font-mono text-slate-700 dark:text-slate-300">
                              {row.cohortAccuracyPct}%
                            </span>
                            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                              <div
                                className="h-full bg-[#1B4D89] dark:bg-[#E0B44A]"
                                style={{ width: `${row.cohortAccuracyPct}%` }}
                              />
                            </div>
                          </div>
                          <div className="col-span-1 flex items-center justify-end gap-1 font-mono text-xs font-bold">
                            <span
                              className={
                                row.marksAwarded > 0
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : row.marksAwarded < 0
                                    ? 'text-red-600 dark:text-red-400'
                                    : 'text-slate-400'
                              }
                            >
                              {row.marksAwarded > 0
                                ? `+${formatScore(row.marksAwarded)}`
                                : formatScore(row.marksAwarded)}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                            )}
                          </div>
                        </button>

                        {isOpen && localized && (
                          <div className="px-4 py-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 space-y-2 text-sm">
                            <p className="font-medium text-[#0C1322] dark:text-white leading-relaxed">
                              {localized.prompt}
                            </p>
                            <div className="sm:hidden text-xs text-slate-600 dark:text-slate-300">
                              Your answer: <strong>{row.userAnswerDisplay}</strong> · Correct:{' '}
                              <strong className="text-emerald-700 dark:text-emerald-400">
                                {row.correctAnswerDisplay}
                              </strong>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                              <strong className="text-[#1B4D89] dark:text-[#E0B44A]">
                                Explanation:
                              </strong>{' '}
                              {localized.explanation}
                            </p>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {visibleQuestions.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                      No questions match this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: UPCOMING LIVE SCHEDULES & REGISTRATION HUB
  // =========================================================================
  const examFilters = ['All', 'JEE Main', 'NEET UG', 'CUET UG', 'UPSC Prelims', 'SSC CGL', 'CBSE Class 12'];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Hero */}
      <section className="bg-[#0C1322] text-white rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-[#E0B44A] flex items-center gap-1.5">
              <Trophy className="w-4 h-4" />
              SatyaRaj ONE · Nationwide Benchmark Series
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
              Sunday All-India Mega Mock
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Compete every Sunday in synchronized national slots across JEE Main, NEET UG, CUET UG, UPSC Prelims, SSC CGL, and CBSE Boards. Receive a detailed post-test Scorecard with All-India Rank, Percentile, Category Rank, Topper Time Comparison, and question-by-question accuracy.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => launchDemoMock(MEGA_MOCK_SCHEDULES[0])}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E0B44A] text-[#0C1322] text-sm font-semibold hover:bg-[#d1a236] transition-colors cursor-pointer"
              >
                Launch Live Demo Paper (12 Qs)
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openSampleScorecard(MEGA_MOCK_SCHEDULES[0].id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4" />
                View Sample Scorecard
              </button>
            </div>
          </div>

          {/* Live Next-Sunday Countdown & Total Cohort */}
          <div className="bg-white/5 border border-white/15 rounded-2xl p-5 sm:p-6 space-y-4 shrink-0 lg:min-w-[340px]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#E0B44A] font-medium">Next Live Window</span>
              <span className="text-slate-300">{formatSundayDateLabel(nextSundayTarget)}</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center font-mono tabular-nums">
              {[
                [countdown.days, 'Days'],
                [countdown.hours, 'Hrs'],
                [countdown.minutes, 'Min'],
                [countdown.seconds, 'Sec'],
              ].map(([val, lbl]) => (
                <div key={String(lbl)} className="bg-white/10 rounded-xl py-2.5 px-1">
                  <p className="text-2xl font-bold text-white">
                    {String(val).padStart(2, '0')}
                  </p>
                  <p className="text-[10px] text-slate-300 mt-0.5 uppercase tracking-wide">
                    {lbl}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Users className="w-4 h-4 text-[#E0B44A]" />
                Total Registered Aspirants
              </span>
              <span className="font-mono text-base font-bold text-white tabular-nums">
                {totalRegistered.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 leading-snug">
              Illustrative All-India reference cohort &amp; tentative Sunday schedules. Registrations save directly in your browser.
            </p>
          </div>
        </div>
      </section>

      {regNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-3">
          <span>{regNotice}</span>
          <button
            type="button"
            onClick={() => setRegNotice(null)}
            className="text-xs font-semibold underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Category & Filter Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap gap-2">
          {examFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setExamFilter(f)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                examFilter === f
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Rank Category:
          </span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as MegaMockCategory)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-white font-semibold"
          >
            {MEGA_MOCK_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Upcoming Sunday Schedule Grid */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
          Upcoming Live Sunday Schedules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchedules.map((mock) => {
            const isRegistered = registeredIds.includes(mock.id);
            const liveCount = mock.baseRegisteredCount + (isRegistered ? 1 : 0);
            const slotDate = getNextSundayDate(
              mock.sundayOffset,
              mock.startHourIst,
              mock.startMinuteIst,
            );
            return (
              <article
                key={mock.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                      {mock.examLabel} · {mock.seriesCode}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {mock.markingLabel}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                    {mock.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mock.syllabusFocus}
                  </p>
                  <div className="pt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <p className="flex items-center gap-2">
                      <CalendarDays className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
                      {formatSundayDateLabel(slotDate)}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
                      {mock.timeSlotLabel} · {mock.questionCountFull} Qs full
                    </p>
                    <p className="flex items-center gap-2 font-semibold text-[#0C1322] dark:text-white">
                      <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {liveCount.toLocaleString('en-IN')} registered
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => toggleRegister(mock)}
                    className={`w-full py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isRegistered
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                        : 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89]'
                    }`}
                  >
                    {isRegistered ? 'Registered ✓ · Click to Cancel' : 'Register for Free'}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => launchDemoMock(mock)}
                      className="py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Take Live Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => openSampleScorecard(mock.id)}
                      className="py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Sample Scorecard
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Saved Mega Mock Scorecards */}
      {history.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
            Your Completed Mega Mock Scorecards
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {history.map((item) => (
              <div
                key={item.attemptId}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0C1322] dark:text-white">
                    {item.mockTitle}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Score {formatScore(item.score)}/{formatScore(item.maxScore)} · AIR #
                    {item.air.toLocaleString('en-IN')} · {item.percentile.toFixed(2)}%ile ·{' '}
                    {item.category} Rank #{item.categoryRank.toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveScorecard(item);
                    setQFilter('all');
                    setExpandedQId(null);
                    setView('scorecard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline shrink-0 cursor-pointer"
                >
                  Open Scorecard →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Cross-links */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
        <p className="text-slate-500 dark:text-slate-400">
          Want to practice custom durations or calculate target scores from your mocks?
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate({ page: 'tests' })}
            className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            Open Test Centre →
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'tracker' })}
            className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            Open Target Score Calculator →
          </button>
        </div>
      </div>
    </div>
  );
}
