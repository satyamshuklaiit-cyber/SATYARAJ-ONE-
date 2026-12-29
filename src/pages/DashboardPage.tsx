import React, { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Plus,
  Target,
  Trash2,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useFocus } from '@/contexts/FocusContext';
import { findSubjectById, getSubjectsForClass } from '@/data/cbseSyllabus';
import { deleteBookmark } from '@/lib/firestoreService';
import { RouteState } from '@/types/platform';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  advanceRevisionStage,
  getQuickResume,
  getSpacedRevisions,
  getStudyStreakStats,
} from '@/lib/studyProgressStore';
import { syncRevisionToCloud } from '@/lib/universalCloudSync';
import { PRELOADED_UNIVERSAL_CHAPTERS } from '@/data/universalChaptersData';

function modeToTopicTab(mode: 'learn' | 'revision' | 'practice') {
  if (mode === 'revision') return 'revision' as const;
  if (mode === 'practice') return 'practice' as const;
  return 'detailed' as const;
}

export function DashboardPage({
  navigate,
  onOpenAuth,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const {
    firebaseUser,
    profile,
    progress,
    bookmarks,
    attempts,
    weakTopics,
    activity,
    refreshStudentData,
  } = useAuth();
  const {
    activeClass,
    activeStream,
    recentlyStudied,
    studyGoals,
    addStudyGoal,
    toggleStudyGoal,
    removeStudyGoal,
  } = useFocus();

  const { lang, t } = useLanguage();
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDate, setNewGoalDate] = useState('');
  const [revisions, setRevisions] = useState(() => getSpacedRevisions());
  const [streakStats, setStreakStats] = useState(() => getStudyStreakStats());
  const [quickResume, setQuickResume] = useState(() => getQuickResume());

  useEffect(() => {
    const syncLocalViews = () => {
      setRevisions(getSpacedRevisions());
      setStreakStats(getStudyStreakStats());
      setQuickResume(getQuickResume());
    };
    window.addEventListener('sr1:progress-updated', syncLocalViews);
    return () => window.removeEventListener('sr1:progress-updated', syncLocalViews);
  }, []);

  const dailyPct = Math.min(
    100,
    Math.round((streakStats.todayMinutes / Math.max(1, streakStats.dailyGoalMinutes)) * 100),
  );

  const handleMarkRevised = (chapterId: string) => {
    advanceRevisionStage(chapterId);
    const updatedList = getSpacedRevisions();
    setRevisions(updatedList);
    const updatedEntry = updatedList.find((x) => x.chapterId === chapterId);
    if (updatedEntry) {
      syncRevisionToCloud(updatedEntry).catch(() => undefined);
    }
  };

  const universalRetentionHub = (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Streak + Daily Goal + Quick Resume */}
      <div className="lg:col-span-5 glass-card p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
              {t('Study Streak', 'अध्ययन स्ट्रीक')}
            </p>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums flex items-center gap-2 mt-0.5">
              <Flame className="w-7 h-7 text-[#F59E0B]" />
              {streakStats.streakDays} {t('days', 'दिन')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
              {t('Daily Goal', 'दैनिक लक्ष्य')}
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {streakStats.todayMinutes}/{streakStats.dailyGoalMinutes}m
            </p>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full bg-[#10B981] transition-all duration-500 rounded-full"
            style={{ width: `${dailyPct}%` }}
          />
        </div>

        {quickResume ? (
          <div className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900/50 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                {t('Quick Resume', 'जहाँ छोड़ा था वहाँ से')}
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {quickResume.chapterTitle}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {quickResume.exam} · {quickResume.subject}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate({ page: 'universal-chapter', universalChapterId: quickResume.chapterId })
              }
              className="shrink-0 px-3.5 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
            >
              {t('Resume', 'खोलें')}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'universal-chapter',
                universalChapterId: PRELOADED_UNIVERSAL_CHAPTERS[0].id,
              })
            }
            className="w-full py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
          >
            {t('Start 7-Tab Class 12 Physics →', '7-टैब कक्षा 12 भौतिकी शुरू करें →')}
          </button>
        )}
      </div>

      {/* Spaced Revision Reminders (Day 1, Day 7, Day 30) */}
      <div className="lg:col-span-7 glass-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
              {t('Spaced Revision Queue', 'स्पेस्ड रिवीज़न रिमाइंडर')}
            </p>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t('Day 1 · Day 7 · Day 30 Retention Plan', 'दिन 1 · दिन 7 · दिन 30 रिवीज़न योजना')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'mistake-bank' })}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            {t('Mistake Bank →', 'मिस्टेक बैंक →')}
          </button>
        </div>

        <div className="space-y-2.5">
          {revisions.slice(0, 4).map((rev) => {
            const stageLabel =
              rev.stage === 'day1'
                ? 'Day 1'
                : rev.stage === 'day7'
                  ? 'Day 7'
                  : rev.stage === 'day30'
                    ? 'Day 30'
                    : 'Mastered';
            const badgeCls =
              rev.stage === 'mastered'
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : rev.stage === 'day1'
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                  : 'bg-indigo-100 dark:bg-indigo-950/60 text-[#4F46E5] dark:text-indigo-300';
            return (
              <div
                key={rev.chapterId}
                className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeCls}`}>
                      {stageLabel}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                      {rev.exam} · {rev.subject}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5">
                    {rev.chapterTitle}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ page: 'universal-chapter', universalChapterId: rev.chapterId })
                    }
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                  >
                    {t('Open', 'पढ़ें')}
                  </button>
                  {rev.stage !== 'mastered' && (
                    <button
                      type="button"
                      onClick={() => handleMarkRevised(rev.chapterId)}
                      className="px-3 py-1.5 rounded-lg bg-[#10B981] text-white text-xs font-bold cursor-pointer"
                    >
                      {lang === 'hi' ? 'पूर्ण' : 'Mark Revised'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addStudyGoal(newGoalTitle, newGoalDate || undefined);
    setNewGoalTitle('');
    setNewGoalDate('');
  };

  const completedAttempts = useMemo(
    () => attempts.filter((a) => a.status !== 'in_progress'),
    [attempts],
  );
  const pendingAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'in_progress'),
    [attempts],
  );
  const avgScore = useMemo(() => {
    if (completedAttempts.length === 0) return null;
    const sum = completedAttempts.reduce((acc, a) => acc + a.percentage, 0);
    return Math.round(sum / completedAttempts.length);
  }, [completedAttempts]);

  const chartData = useMemo(
    () =>
      completedAttempts
        .slice(0, 7)
        .reverse()
        .map((a, idx) => ({
          name: `Test ${idx + 1}`,
          score: a.percentage,
          duration: a.durationMinutes,
        })),
    [completedAttempts],
  );

  const lastVisited = recentlyStudied[0];

  const studyGoalsCard = (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
      <div>
        <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
          Upcoming Study Goals
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Track chapters or mock tests you plan to finish next.
        </p>
      </div>

      <form onSubmit={handleAddGoal} className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder="e.g., Finish Electrostatics formulas"
            className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={!newGoalTitle.trim()}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] disabled:opacity-40 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
        <input
          type="date"
          value={newGoalDate}
          onChange={(e) => setNewGoalDate(e.target.value)}
          className="px-3 py-1.5 text-[11px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300"
          aria-label="Target date (optional)"
        />
      </form>

      {studyGoals.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          No goals added yet. Add one chapter or test target above.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {studyGoals.map((goal) => (
            <li key={goal.id} className="py-2.5 flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleStudyGoal(goal.id)}
                className="flex items-start gap-2 text-left min-w-0 cursor-pointer"
              >
                {goal.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-sm leading-snug ${
                      goal.completed
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-[#0C1322] dark:text-slate-200'
                    }`}
                  >
                    {goal.title}
                  </p>
                  {goal.targetDate && (
                    <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                      Target: {goal.targetDate}
                    </p>
                  )}
                </div>
              </button>
              <button
                type="button"
                onClick={() => removeStudyGoal(goal.id)}
                className="p-1 text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                aria-label="Delete study goal"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  // Guest view: honest local continuity + study goals, zero fake metrics
  if (!firebaseUser || !profile) {
    return (
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="pb-8 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
              Personal Student Dashboard · Class {activeClass}
              {activeStream && activeStream !== 'none'
                ? ` · ${activeStream.charAt(0).toUpperCase()}${activeStream.slice(1)}`
                : ''}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Your Study Workspace
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Your recently studied chapters and study goals stay saved in this browser. Sign in with Google when you want to sync test scores, bookmarks, and weak-topic reports across devices.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
            >
              Sign In to Sync
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'class', classLevel: activeClass })}
              className="px-5 py-2.5 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Open Class {activeClass}
            </button>
          </div>
        </div>

        {universalRetentionHub}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {lastVisited ? (
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
                <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                  Continue Where You Left Off
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                      {lastVisited.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Class {lastVisited.classLevel} · {lastVisited.subjectName} · Last opened in{' '}
                      <span className="capitalize">{lastVisited.lastMode} Mode</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'topic',
                        classLevel: lastVisited.classLevel,
                        subjectId: lastVisited.subjectId,
                        chapterId: lastVisited.chapterId,
                        topicId: lastVisited.topicId,
                        topicTab: modeToTopicTab(lastVisited.lastMode),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Resume Chapter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            ) : (
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
                <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  Recently Studied Chapters
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Chapters you open will appear here automatically so you can jump back in one click.
                </p>
              </section>
            )}

            {recentlyStudied.length > 1 && (
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
                <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                  Recently Studied Chapters
                </h2>
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentlyStudied.slice(1, 7).map((item) => (
                    <li key={item.topicId} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0C1322] dark:text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Class {item.classLevel} · {item.subjectName} · {item.lastMode} mode
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            page: 'topic',
                            classLevel: item.classLevel,
                            subjectId: item.subjectId,
                            chapterId: item.chapterId,
                            topicId: item.topicId,
                            topicTab: modeToTopicTab(item.lastMode),
                          })
                        }
                        className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline shrink-0 cursor-pointer"
                      >
                        Open
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="lg:col-span-5">{studyGoalsCard}</div>
        </div>
      </div>
    );
  }

  const classSubjects = getSubjectsForClass(profile.selectedClass);
  const mySubjects = classSubjects.filter((s) => profile.selectedSubjects.includes(s.id));
  const displayedSubjects = mySubjects.length > 0 ? mySubjects : classSubjects.slice(0, 5);
  const completedTopicsList = Object.values(progress).filter((p) => p.completed);
  const targetPct = Math.min(
    100,
    Math.round(
      ((profile.totalStudyMinutes % profile.dailyTargetMinutes) /
        Math.max(1, profile.dailyTargetMinutes)) *
        100,
    ),
  );

  const handleRemoveBookmark = async (bookmarkId: string) => {
    await deleteBookmark(firebaseUser.uid, bookmarkId);
    await refreshStudentData();
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
            Academic Session {profile.academicSession} · Class {profile.selectedClass}
            {profile.stream !== 'none'
              ? ` · ${profile.stream.charAt(0).toUpperCase()}${profile.stream.slice(1)}`
              : ''}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
            Welcome back, {profile.displayName.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
            Continue where you left off, track your goals, and focus on weak topics from real tests.
          </p>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-2">
            {t(
              'Study record synced to your account — return anytime on any device.',
              'आपका अध्ययन रिकॉर्ड खाते में सुरक्षित है — कभी भी लॉगिन कर देखें।',
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate({ page: 'class', classLevel: profile.selectedClass })}
            className="px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Manage Class &amp; Subjects
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'tests', classLevel: profile.selectedClass })}
            className="px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
          >
            Take 10 / 20 / 50-Q Test
          </button>
        </div>
      </header>

      {universalRetentionHub}

      {/* Continue Where You Left Off */}
      {lastVisited && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
              Continue Where You Left Off
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
              {lastVisited.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Class {lastVisited.classLevel} · {lastVisited.subjectName} · Last opened in{' '}
              <span className="capitalize">{lastVisited.lastMode} Mode</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'topic',
                classLevel: lastVisited.classLevel,
                subjectId: lastVisited.subjectId,
                chapterId: lastVisited.chapterId,
                topicId: lastVisited.topicId,
                topicTab: modeToTopicTab(lastVisited.lastMode),
              })
            }
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume Chapter
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* Real KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <Flame className="w-4 h-4 text-[#B88A24] dark:text-[#E0B44A]" />
          <p className="text-xs text-slate-500 dark:text-slate-400">Learning Streak</p>
          <p className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            {profile.streakDays} {profile.streakDays === 1 ? 'day' : 'days'}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <Target className="w-4 h-4 text-[#1B4D89] dark:text-[#93C5FD]" />
          <p className="text-xs text-slate-500 dark:text-slate-400">Daily Target</p>
          <p className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            {profile.dailyTargetMinutes} min
          </p>
          <p className="text-[11px] text-slate-500">
            {profile.totalStudyMinutes} total logged ({targetPct}% cycle)
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          <p className="text-xs text-slate-500 dark:text-slate-400">Completed Topics</p>
          <p className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            {completedTopicsList.length}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <Bookmark className="w-4 h-4 text-[#1B4D89]" />
          <p className="text-xs text-slate-500 dark:text-slate-400">Average Test Score</p>
          <p className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            {avgScore === null ? '—' : `${avgScore}%`}
          </p>
          <p className="text-[11px] text-slate-500">{completedAttempts.length} submitted tests</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          {/* Pending Test Recovery Banner */}
          {pendingAttempts.length > 0 && (
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  In-Progress Test Waiting
                </p>
                <p className="text-sm font-medium text-[#0C1322] dark:text-white mt-0.5">
                  {pendingAttempts[0].title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ page: 'tests' })}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] text-white cursor-pointer"
              >
                Resume Test
              </button>
            </div>
          )}

          {/* Recommended Practice (from real weakTopics) */}
          {weakTopics.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                  Recommended Practice
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
                  Focus on topics below 75% accuracy
                </h2>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {weakTopics.slice(0, 4).map((wt) => (
                  <div
                    key={wt.topicId}
                    className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0C1322] dark:text-white truncate">
                        {wt.topicTitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {wt.chapterTitle} ·{' '}
                        <span className="text-red-700 dark:text-red-400 font-semibold">
                          {wt.accuracy}% accuracy
                        </span>
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          navigate({ page: 'topic', topicId: wt.topicId, topicTab: 'revision' })
                        }
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Revise
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            page: 'tests',
                            classLevel: profile.selectedClass,
                            subjectId: wt.subjectId,
                            topicId: wt.topicId,
                          })
                        }
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] cursor-pointer"
                      >
                        Practice Test
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* My Subjects */}
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
              My Class {profile.selectedClass} Subjects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {displayedSubjects.map((subj) => {
                const total = subj.chapters.reduce((s, c) => s + c.topics.length, 0);
                const done = subj.chapters
                  .flatMap((c) => c.topics)
                  .filter((t) => progress[t.id]?.completed).length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'subject',
                        classLevel: profile.selectedClass,
                        subjectId: subj.id,
                      })
                    }
                    className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 hover:border-[#1B4D89] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-slate-500">
                          Code {subj.code} · {subj.category}
                        </p>
                        <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white mt-0.5">
                          {subj.name}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    </div>
                    <div className="space-y-1.5 tabular-nums">
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-[#1B4D89] dark:bg-[#E0B44A]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-500">
                        {done} of {total} topics completed ({pct}%)
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Real Performance Chart */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                Test Performance Analytics
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Actual percentage scores across your recent submitted assessments.
              </p>
            </div>
            {chartData.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
                Complete at least one timed test to populate your performance chart.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                    <XAxis dataKey="name" fontSize={12} />
                    <YAxis domain={[0, 100]} fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#1B4D89" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
        </div>

        {/* Right Sidebar: Study Goals, Recently Studied, Bookmarks, Activity */}
        <aside className="lg:col-span-4 space-y-6">
          {studyGoalsCard}

          {recentlyStudied.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                Recently Studied Chapters
              </h2>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentlyStudied.slice(0, 5).map((item) => (
                  <li key={item.topicId} className="py-2.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'topic',
                          classLevel: item.classLevel,
                          subjectId: item.subjectId,
                          chapterId: item.chapterId,
                          topicId: item.topicId,
                          topicTab: modeToTopicTab(item.lastMode),
                        })
                      }
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <p className="text-sm font-medium text-[#0C1322] dark:text-slate-200 truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500 capitalize">
                        Class {item.classLevel} · {item.subjectName} · {item.lastMode}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Saved Bookmarks ({bookmarks.length})
            </h2>
            {bookmarks.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bookmark any chapter while studying to jump straight back here.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {bookmarks.slice(0, 8).map((bm) => (
                  <li key={bm.id} className="py-2.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'topic',
                          classLevel: bm.classLevel,
                          subjectId: bm.subjectId,
                          topicId: bm.itemId,
                        })
                      }
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <p className="text-sm font-medium text-[#0C1322] dark:text-slate-200 truncate">
                        {bm.title}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Class {bm.classLevel} · {findSubjectById(bm.subjectId)?.name || bm.subjectId}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveBookmark(bm.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Remove bookmark"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Recent Activity
            </h2>
            {activity.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your reading sessions and tests will log here chronologically.
              </p>
            ) : (
              <ul className="space-y-3">
                {activity.slice(0, 6).map((act) => (
                  <li key={act.id} className="text-xs space-y-0.5">
                    <p className="font-medium text-[#0C1322] dark:text-white">{act.title}</p>
                    <p className="text-slate-500 dark:text-slate-400">{act.subtitle}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
