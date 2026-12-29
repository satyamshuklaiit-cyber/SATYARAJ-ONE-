import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Bell,
  BellOff,
  BookmarkPlus,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import {
  CALCULATOR_EXAMS,
  CalculatorExamId,
  RESERVATION_CATEGORIES,
  ReservationCategory,
  UPCOMING_EXAMS,
  evaluateTargetScore,
} from '@/data/examTrackerData';
import { RouteState } from '@/types/platform';

interface SavedSnapshot {
  id: string;
  examId: CalculatorExamId;
  examName: string;
  score: number;
  maxScore: number;
  category: ReservationCategory;
  percentile: number;
  bandLabel: string;
  savedAt: string;
}

const ALERTS_KEY = 'sr1_exam_alerts';
const SNAPSHOTS_KEY = 'sr1_target_snapshots';

function getTimeRemaining(targetIso: string, nowMs: number) {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: diff <= 0 };
}

export function ExamTrackerPage({
  navigate,
}: {
  navigate: (next: RouteState) => void;
}) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [alertsEnabled, setAlertsEnabled] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(ALERTS_KEY);
      return raw ? JSON.parse(raw) : ['jee-main-2027-s1', 'cbse-boards-2027'];
    } catch {
      return ['jee-main-2027-s1', 'cbse-boards-2027'];
    }
  });
  const [notifNotice, setNotifNotice] = useState<string | null>(null);
  const [expandedChecklist, setExpandedChecklist] = useState<string | null>(null);

  // Target Score Calculator state
  const [calcExamId, setCalcExamId] = useState<CalculatorExamId>('jee');
  const [category, setCategory] = useState<ReservationCategory>('General');
  const [mockScore, setMockScore] = useState<number>(172);
  const [snapshots, setSnapshots] = useState<SavedSnapshot[]>(() => {
    try {
      const raw = localStorage.getItem(SNAPSHOTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alertsEnabled));
  }, [alertsEnabled]);

  useEffect(() => {
    localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(snapshots));
  }, [snapshots]);

  const examSpec = CALCULATOR_EXAMS[calcExamId];

  const handleExamSwitch = (id: CalculatorExamId) => {
    setCalcExamId(id);
    const defaultScores: Record<CalculatorExamId, number> = {
      jee: 172,
      neet: 620,
      cuet: 710,
      upsc: 98,
      ssc: 156,
    };
    setMockScore(defaultScores[id]);
  };

  const toggleAlert = async (examId: string, examName: string) => {
    const isCurrentlyOn = alertsEnabled.includes(examId);
    if (isCurrentlyOn) {
      setAlertsEnabled((prev) => prev.filter((id) => id !== examId));
      setNotifNotice(`Alert muted for ${examName}.`);
      return;
    }

    setAlertsEnabled((prev) => [...prev, examId]);
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        if (Notification.permission === 'default') {
          const perm = await Notification.requestPermission();
          if (perm === 'granted') {
            setNotifNotice(`Alert active for ${examName} (browser reminders enabled).`);
            return;
          }
        } else if (Notification.permission === 'granted') {
          setNotifNotice(`Alert active for ${examName}.`);
          return;
        }
      } catch {
        // Safe fallback inside restricted iframe contexts
      }
    }
    setNotifNotice(`In-app alert enabled for ${examName}.`);
  };

  const outcome = useMemo(
    () => evaluateTargetScore(calcExamId, mockScore, category),
    [calcExamId, mockScore, category],
  );

  const chartData = useMemo(() => {
    return RESERVATION_CATEGORIES.map((cat) => ({
      category: cat,
      Qualifying: examSpec.categoryCutoffs[cat].qualifying,
      Competitive: examSpec.categoryCutoffs[cat].good,
      TopTier: examSpec.categoryCutoffs[cat].elite,
    }));
  }, [examSpec]);

  const activeAlertsList = useMemo(
    () =>
      UPCOMING_EXAMS.filter((e) => alertsEnabled.includes(e.id)).map((e) => ({
        exam: e,
        left: getTimeRemaining(e.targetDateIso, nowMs),
      })),
    [alertsEnabled, nowMs],
  );

  const saveSnapshot = () => {
    const next: SavedSnapshot = {
      id: `snap_${Date.now()}`,
      examId: calcExamId,
      examName: examSpec.shortName,
      score: mockScore,
      maxScore: examSpec.maxScore,
      category,
      percentile: outcome.percentile,
      bandLabel: outcome.bandLabel,
      savedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSnapshots((prev) => [next, ...prev].slice(0, 12));
  };

  const bandStyle =
    outcome.band === 'elite'
      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
      : outcome.band === 'good'
        ? 'border-[#1B4D89]/40 dark:border-[#E0B44A]/50 bg-[#1B4D89]/5 dark:bg-[#E0B44A]/10 text-[#0C1322] dark:text-white'
        : outcome.band === 'qualifying'
          ? 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 text-amber-900 dark:text-amber-200'
          : 'border-red-300 dark:border-red-800 bg-red-50/70 dark:bg-red-950/25 text-red-900 dark:text-red-200';

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      {/* Header */}
      <section className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-[#B88A24] dark:text-[#E0B44A]">
            SatyaRaj ONE · 2027 Examination Readiness Desk
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
            Exam Tracker &amp; Target Score Calculator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Monitor live countdown timers for CBSE Boards, JEE, NEET, CUET, UPSC, and SSC with customizable alerts, and estimate your percentile and target colleges or posts from your latest mock score.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href="#target-calculator"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors"
          >
            <Calculator className="w-4 h-4" />
            Jump to Target Calculator
          </a>
          <button
            type="button"
            onClick={() => navigate({ page: 'tests' })}
            className="px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Take Timed Mock →
          </button>
        </div>
      </section>

      {/* Active Notification Alerts Bar */}
      {activeAlertsList.length > 0 && (
        <section className="bg-[#0C1322] text-white rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#E0B44A]">
              <Bell className="w-4 h-4" />
              Active Exam Alerts ({activeAlertsList.length})
            </p>
            {notifNotice && (
              <p className="text-xs text-slate-300">{notifNotice}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm tabular-nums">
            {activeAlertsList.map(({ exam, left }) => (
              <div key={exam.id} className="inline-flex items-center gap-2">
                <span className="font-semibold text-white">{exam.examTag}:</span>
                <span
                  className={`font-mono font-semibold ${
                    left.days <= 30 ? 'text-amber-300' : 'text-[#E0B44A]'
                  }`}
                >
                  {left.expired ? 'Window Active' : `${left.days}d ${left.hours}h left`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 1) Live Countdown Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white flex items-center gap-2.5">
              <CalendarClock className="w-6 h-6 text-[#B88A24] dark:text-[#E0B44A]" />
              1. Upcoming Exam Countdowns
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Tentative 2027 cycle windows calibrated from previous NTA, CBSE, UPSC, and SSC calendars — always verify final dates on the official portal.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {UPCOMING_EXAMS.map((exam) => {
            const left = getTimeRemaining(exam.targetDateIso, nowMs);
            const isAlertOn = alertsEnabled.includes(exam.id);
            const urgent = !left.expired && left.days <= 50;
            const isOpen = expandedChecklist === exam.id;

            return (
              <article
                key={exam.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#1B4D89] dark:text-[#E0B44A]">
                        {exam.conductingBody} · {exam.windowLabel}
                      </p>
                      <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white leading-snug">
                        {exam.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAlert(exam.id, exam.name)}
                      aria-label={isAlertOn ? `Mute alert for ${exam.name}` : `Enable alert for ${exam.name}`}
                      className={`p-2 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                        isAlertOn
                          ? 'border-[#B88A24] bg-[#B88A24]/10 text-[#B88A24] dark:text-[#E0B44A]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#0C1322] dark:hover:text-white'
                      }`}
                    >
                      {isAlertOn ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Live 4-Unit Countdown */}
                  <div
                    className={`grid grid-cols-4 gap-2 rounded-xl p-3 text-center tabular-nums border ${
                      urgent
                        ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-300/80 dark:border-amber-800/60'
                        : 'bg-[#F8F9FB] dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70'
                    }`}
                  >
                    {[
                      [left.days, 'Days'],
                      [String(left.hours).padStart(2, '0'), 'Hrs'],
                      [String(left.minutes).padStart(2, '0'), 'Min'],
                      [String(left.seconds).padStart(2, '0'), 'Sec'],
                    ].map(([val, lbl]) => (
                      <div key={String(lbl)}>
                        <p
                          className={`font-mono text-xl font-semibold ${
                            urgent
                              ? 'text-amber-900 dark:text-amber-300'
                              : 'text-[#0C1322] dark:text-white'
                          }`}
                        >
                          {val}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                          {lbl}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {exam.statusNote}
                  </p>

                  {isOpen && (
                    <ul className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {exam.keyChecklist.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setExpandedChecklist(isOpen ? null : exam.id)}
                    className="font-medium text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                  >
                    {isOpen ? 'Hide Checklist' : 'Prep Checklist'}
                  </button>
                  <div className="flex items-center gap-3">
                    <a
                      href={exam.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-[#1B4D89] dark:hover:text-[#E0B44A]"
                    >
                      Official
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'tests' })}
                      className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                    >
                      Mock →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2) Target Score Calculator */}
      <section id="target-calculator" className="space-y-6 scroll-mt-24">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white flex items-center gap-2.5">
            <Calculator className="w-6 h-6 text-[#B88A24] dark:text-[#E0B44A]" />
            2. Target Score &amp; College / Post Calculator
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl">
            Enter your latest mock score and reservation category to see an indicative percentile estimate alongside target colleges (IITs, AIIMS, DU/BHU) or central services &amp; SSC posts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
            {/* Exam Picker */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0C1322] dark:text-white">
                Select Examination
              </p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(CALCULATOR_EXAMS) as CalculatorExamId[]).map((id) => {
                  const active = calcExamId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleExamSwitch(id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                      }`}
                    >
                      {CALCULATOR_EXAMS[id].shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Picker */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0C1322] dark:text-white">
                Category
              </p>
              <div className="grid grid-cols-5 gap-1.5">
                {RESERVATION_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1B4D89] border-[#1B4D89] text-white'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Score Input & Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="target-mock-score"
                  className="text-xs font-bold text-[#0C1322] dark:text-white"
                >
                  Your Mock Score ({examSpec.unitLabel})
                </label>
                <input
                  id="target-mock-score"
                  type="number"
                  min={0}
                  max={examSpec.maxScore}
                  step={examSpec.step}
                  value={mockScore}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (Number.isFinite(v)) {
                      setMockScore(Math.max(0, Math.min(examSpec.maxScore, v)));
                    }
                  }}
                  className="w-24 px-2.5 py-1.5 text-right font-mono text-base font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-[#F8F9FB] dark:bg-slate-950 text-[#0C1322] dark:text-white"
                />
              </div>
              <input
                type="range"
                min={0}
                max={examSpec.maxScore}
                step={examSpec.step}
                value={mockScore}
                onChange={(e) => setMockScore(Number(e.target.value))}
                className="w-full accent-[#1B4D89] dark:accent-[#E0B44A] cursor-pointer"
                aria-label="Mock score slider"
              />
              <div className="flex justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                <span>0</span>
                <span>Qualify ~{examSpec.categoryCutoffs[category].qualifying}</span>
                <span>Target ~{examSpec.categoryCutoffs[category].good}</span>
                <span>{examSpec.maxScore}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong>Note:</strong> {examSpec.note} Actual cutoffs &amp; percentiles fluctuate annually by shift normalization and applicant volume.
              </p>
              <button
                type="button"
                onClick={saveSnapshot}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-[#0C1322] dark:border-[#E0B44A] text-[#0C1322] dark:text-[#E0B44A] hover:bg-[#0C1322] hover:text-white dark:hover:bg-[#E0B44A] dark:hover:text-[#0C1322] transition-colors cursor-pointer"
              >
                <BookmarkPlus className="w-4 h-4" />
                Save This Target Snapshot
              </button>
            </div>
          </div>

          {/* Right Results Panel */}
          <div className="lg:col-span-7 space-y-5">
            {/* Key Estimate Banner */}
            <div className={`rounded-2xl border p-6 space-y-5 ${bandStyle}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold opacity-80">
                    {examSpec.name} · {category} Category
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold">
                    {outcome.bandLabel}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-90">{outcome.headline}</p>
                </div>
                <div className="text-left sm:text-right shrink-0 font-mono tabular-nums">
                  <p className="text-[11px] opacity-75">Est. Percentile</p>
                  <p className="text-4xl font-bold leading-none mt-1">
                    {outcome.percentile.toFixed(1)}%
                  </p>
                  <p className="text-[11px] opacity-80 mt-1.5">
                    {outcome.gapToNext > 0
                      ? `+${outcome.gapToNext} marks to ${outcome.nextLabel}`
                      : outcome.nextLabel}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-current/15 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wide opacity-80">
                  Target Colleges / Posts Outlook
                </p>
                <ul className="space-y-1.5 text-sm">
                  {outcome.targets.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 opacity-85" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-current/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <p>
                  <strong>Recommended Move:</strong> {outcome.nextAction}
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'tests' })}
                  className="inline-flex items-center gap-1 font-bold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Practice Mock
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Category Cutoff Benchmark Chart */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                  {examSpec.shortName} Category Trend Bands vs Your Score ({mockScore})
                </h3>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Dashed line = your mock score
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 12, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.25} />
                    <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, examSpec.maxScore]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="Qualifying" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Competitive" fill="#1B4D89" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="TopTier" fill="#B88A24" radius={[4, 4, 0, 0]} />
                    <ReferenceLine
                      y={mockScore}
                      stroke="#dc2626"
                      strokeDasharray="5 4"
                      strokeWidth={2}
                      label={{ value: `${mockScore}`, position: 'insideTopRight', fill: '#dc2626', fontSize: 11 }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Target Snapshots */}
        {snapshots.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
              Saved Mock Target History
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-4 font-semibold">Date</th>
                    <th className="py-2 pr-4 font-semibold">Exam</th>
                    <th className="py-2 pr-4 font-semibold">Category</th>
                    <th className="py-2 pr-4 font-semibold">Score</th>
                    <th className="py-2 pr-4 font-semibold">Est. Percentile</th>
                    <th className="py-2 pr-4 font-semibold">Outlook</th>
                    <th className="py-2 text-right font-semibold">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {snapshots.map((snap) => (
                    <tr key={snap.id}>
                      <td className="py-3 pr-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {snap.savedAt}
                      </td>
                      <td className="py-3 pr-4 font-semibold text-[#0C1322] dark:text-white">
                        {snap.examName}
                      </td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                        {snap.category}
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-[#0C1322] dark:text-white">
                        {snap.score} / {snap.maxScore}
                      </td>
                      <td className="py-3 pr-4 font-mono text-[#1B4D89] dark:text-[#E0B44A] font-semibold">
                        {snap.percentile.toFixed(1)}%
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-300">
                        {snap.bandLabel}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setSnapshots((prev) => prev.filter((s) => s.id !== snap.id))
                          }
                          aria-label="Delete snapshot"
                          className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
