import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, Bookmark, Clock, Flame, Target, Trash2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { findSubjectById, getSubjectsForClass } from '@/data/cbseSyllabus';
import { deleteBookmark } from '@/lib/firestoreService';
import { RouteState } from '@/types/platform';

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

  if (!firebaseUser || !profile) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
        <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
          Personalized Learning Workspace
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
          Sign in to access your real Student Dashboard
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          SatyaRaj ONE never displays fabricated scores or fake streaks. Sign in with Google to view your actual class progress, bookmarks, weak topics, test report cards, and synced activity.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-6 py-3 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
          >
            Sign In with Google
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse' })}
            className="px-6 py-3 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer"
          >
            Continue Browsing CBSE
          </button>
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
    Math.round(((profile.totalStudyMinutes % profile.dailyTargetMinutes) / Math.max(1, profile.dailyTargetMinutes)) * 100),
  );

  const handleRemoveBookmark = async (bookmarkId: string) => {
    await deleteBookmark(firebaseUser.uid, bookmarkId);
    await refreshStudentData();
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
            Academic Session {profile.academicSession} · Class {profile.selectedClass}
            {profile.stream !== 'none' ? ` · ${profile.stream.charAt(0).toUpperCase()}${profile.stream.slice(1)}` : ''}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
            Welcome back, {profile.displayName.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
            All metrics below come directly from your synchronized Firestore academic record.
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
            Take a Timed Test
          </button>
        </div>
      </div>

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
          <p className="text-[11px] text-slate-500">{profile.totalStudyMinutes} total logged ({targetPct}% cycle)</p>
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

          {/* My Subjects — Continue Learning */}
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
              Continue learning your subjects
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
                      navigate({ page: 'subject', classLevel: profile.selectedClass, subjectId: subj.id })
                    }
                    className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 hover:border-[#1B4D89] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-slate-500">Code {subj.code} · {subj.category}</p>
                        <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white mt-0.5">
                          {subj.name}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    </div>
                    <div className="space-y-1.5 tabular-nums">
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-[#1B4D89] dark:bg-[#E0B44A]" style={{ width: `${pct}%` }} />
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
                Complete at least one timed test to populate your real performance chart.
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

        {/* Right Sidebar: Weak Topics, Bookmarks, Recent Activity */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Weak Topics &amp; Revision Queue
            </h2>
            {weakTopics.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                No weak topics recorded yet. Topics scoring below 75% accuracy in timed tests appear here automatically.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {weakTopics.slice(0, 6).map((wt) => (
                  <li key={wt.topicId} className="py-2.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'topic', topicId: wt.topicId, topicTab: 'revision' })}
                      className="text-left text-sm text-[#0C1322] dark:text-slate-200 hover:underline truncate cursor-pointer"
                    >
                      {wt.topicTitle}
                    </button>
                    <span className="font-mono text-xs text-red-700 dark:text-red-400 tabular-nums shrink-0">
                      {wt.accuracy}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Saved Bookmarks ({bookmarks.length})
            </h2>
            {bookmarks.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bookmark any topic while studying to jump straight back here.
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
