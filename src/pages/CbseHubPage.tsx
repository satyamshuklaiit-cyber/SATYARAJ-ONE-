import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  getClassStageLabel,
  getSubjectsForClass,
  STREAM_PRESETS,
} from '@/data/cbseSyllabus';
import { RouteState, StreamType } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';

export function CbseHubPage({
  classLevel,
  navigate,
}: {
  classLevel?: number;
  navigate: (next: RouteState) => void;
}) {
  const { profile, firebaseUser, updateProfileState } = useAuth();
  const activeClass = classLevel || profile?.selectedClass || 12;
  const isSenior = activeClass === 11 || activeClass === 12;
  const subjects = useMemo(() => getSubjectsForClass(activeClass), [activeClass]);

  const [streamFilter, setStreamFilter] = useState<StreamType | 'all'>(
    isSenior && profile?.selectedClass === activeClass ? profile.stream : 'all',
  );
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (profile?.selectedClass === activeClass && profile.selectedSubjects.length > 0) {
      return profile.selectedSubjects;
    }
    return subjects.slice(0, 5).map((s) => s.id);
  });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const visibleSubjects = useMemo(() => {
    if (!isSenior || streamFilter === 'all' || streamFilter === 'custom' || streamFilter === 'none') {
      return subjects;
    }
    return subjects.filter((s) => !s.streams || s.streams.includes(streamFilter));
  }, [subjects, isSenior, streamFilter]);

  const applyStreamPreset = (stream: Exclude<StreamType, 'none' | 'custom'>) => {
    setStreamFilter(stream);
    const presetCodes = STREAM_PRESETS[stream].subjectCodes12;
    const ids = subjects.filter((s) => presetCodes.includes(s.code)).map((s) => s.id);
    setSelectedIds(ids);
    setSaveMessage(null);
  };

  const toggleSubjectSelection = (id: string) => {
    setSaveMessage(null);
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 12) return prev;
      return [...prev, id];
    });
  };

  const savePlan = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      await updateProfileState({
        selectedClass: activeClass,
        stream: isSenior ? (streamFilter === 'all' ? 'custom' : streamFilter) : 'none',
        selectedSubjects: selectedIds,
        onboardingComplete: true,
      });
      setSaveMessage(
        firebaseUser
          ? `Saved Class ${activeClass} with ${selectedIds.length} subjects to your synced account.`
          : 'Sign in to save your subject plan permanently across web and mobile.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header & Class Selector */}
      <div className="space-y-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
              CBSE Learning Hub · {getClassStageLabel(activeClass)}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1 tabular-nums">
              Class {activeClass} Curriculum Dashboard
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              Select any class from 1 to 12. For Senior Secondary classes (11 &amp; 12), choose Science, Commerce, Humanities, or assemble your own valid subject combination including Applied Mathematics, Physical Education, Computer Science, Legal Studies, Psychology, and more.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'tests', classLevel: activeClass })}
            className="px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Class {activeClass} Test Centre
          </button>
        </div>

        {/* Interactive Class Selector Bar */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => {
            const active = lvl === activeClass;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setSaveMessage(null);
                  setStreamFilter('all');
                  const nextSubjs = getSubjectsForClass(lvl);
                  setSelectedIds(nextSubjs.slice(0, 5).map((s) => s.id));
                  navigate({ page: 'class', classLevel: lvl });
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                  active
                    ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                Class {lvl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Senior Secondary Stream Selector & Custom Picker */}
      {isSenior && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                Flexible Stream &amp; Subject Combination
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Pick a preset stream or toggle individual core, elective, and skill subjects below (up to 12).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['all', 'All Subjects'],
                  ['science', 'Science'],
                  ['commerce', 'Commerce'],
                  ['humanities', 'Humanities'],
                  ['custom', 'Custom Mix'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    if (key === 'science' || key === 'commerce' || key === 'humanities') {
                      applyStreamPreset(key);
                    } else {
                      setStreamFilter(key);
                    }
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    streamFilter === key
                      ? 'bg-[#1B4D89] border-[#1B4D89] text-white'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Selected subjects: <strong>{selectedIds.length}</strong> / 12
              {saveMessage && <span className="ml-3 text-emerald-700 dark:text-emerald-400 font-medium">{saveMessage}</span>}
            </p>
            <button
              type="button"
              disabled={saving || selectedIds.length === 0}
              onClick={savePlan}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Saving…' : 'Save Class & Subjects'}
            </button>
          </div>
        </section>
      )}

      {/* Subject Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleSubjects.map((subject) => {
          const isSelected = selectedIds.includes(subject.id);
          const flagshipCount = subject.chapters
            .flatMap((c) => c.topics)
            .filter((t) => t.hasFlagshipContent).length;
          const totalTopics = subject.chapters.reduce((sum, c) => sum + c.topics.length, 0);

          return (
            <div
              key={subject.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-[#1B4D89] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Code {subject.code} · {subject.category}
                  </p>
                  {isSenior && (
                    <button
                      type="button"
                      onClick={() => toggleSubjectSelection(subject.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                          : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                      {isSelected ? 'Selected' : 'Add'}
                    </button>
                  )}
                </div>

                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  {subject.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {subject.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {subject.chapters.length} units · {totalTopics} topics
                  {flagshipCount > 0 ? ` · ${flagshipCount} full depth` : ''}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      page: 'subject',
                      classLevel: activeClass,
                      subjectId: subject.id,
                    })
                  }
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
