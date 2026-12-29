import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Briefcase, Check, Landmark, SlidersHorizontal } from 'lucide-react';
import {
  getClassStageLabel,
  getSubjectsForClass,
  STREAM_PRESETS,
} from '@/data/cbseSyllabus';
import { getFlagshipContent } from '@/data/flagshipContent';
import { RouteState, StreamType } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';
import { useFocus } from '@/contexts/FocusContext';

const STREAM_CARDS: Array<{
  id: 'science' | 'commerce' | 'humanities';
  title: string;
  subtitle: string;
  subjectsHint: string;
  icon: typeof BookOpen;
}> = [
  {
    id: 'science',
    title: 'Science',
    subtitle: 'PCM / PCB',
    subjectsHint: 'Physics, Chemistry, Mathematics, Biology, Computer Science',
    icon: BookOpen,
  },
  {
    id: 'commerce',
    title: 'Commerce',
    subtitle: 'Accounts & Economics',
    subjectsHint: 'Accountancy, Business Studies, Economics, Applied Maths',
    icon: Briefcase,
  },
  {
    id: 'humanities',
    title: 'Humanities',
    subtitle: 'Arts subjects',
    subjectsHint: 'History, Political Science, Geography, Economics, Sociology',
    icon: Landmark,
  },
];

export function CbseHubPage({
  classLevel,
  navigate,
}: {
  classLevel?: number;
  navigate: (next: RouteState) => void;
}) {
  const { profile, firebaseUser, updateProfileState, activeLanguage } = useAuth();
  const {
    activeClass: focusClass,
    activeStream: focusStream,
    setActiveClass,
    setActiveStream,
  } = useFocus();

  const activeClass = classLevel || profile?.selectedClass || focusClass || 12;
  const isSenior = activeClass === 11 || activeClass === 12;
  const subjects = useMemo(() => getSubjectsForClass(activeClass), [activeClass]);

  const initialStream = useMemo<StreamType | 'all'>(() => {
    if (!isSenior) return 'all';
    if (focusStream && focusStream !== 'none') return focusStream;
    if (profile?.selectedClass === activeClass && profile.stream && profile.stream !== 'none') {
      return profile.stream;
    }
    return 'science';
  }, [isSenior, focusStream, profile?.selectedClass, profile?.stream, activeClass]);

  const [streamFilter, setStreamFilter] = useState<StreamType | 'all'>(initialStream);
  const [showCustomControls, setShowCustomControls] = useState(initialStream === 'custom');
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (profile?.selectedClass === activeClass && profile.selectedSubjects.length > 0) {
      return profile.selectedSubjects;
    }
    if (isSenior && (initialStream === 'science' || initialStream === 'commerce' || initialStream === 'humanities')) {
      const codes = STREAM_PRESETS[initialStream].subjectCodes12;
      const matched = subjects.filter((s) => codes.includes(s.code)).map((s) => s.id);
      if (matched.length > 0) return matched;
    }
    return subjects.slice(0, 5).map((s) => s.id);
  });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    setActiveClass(activeClass);
  }, [activeClass, setActiveClass]);

  const { coreSubjects, optionalSubjects } = useMemo(() => {
    if (showCustomControls) return { coreSubjects: subjects, optionalSubjects: [] as typeof subjects };
    if (isSenior) {
      const seniorCore: Record<string, string[]> = {
        science: ['301', '042', '043', '041', '044', '083'],
        commerce: ['301', '055', '054', '030', '241', '041'],
        humanities: ['301', '027', '028', '029', '030', '037', '039', '074'],
      };
      const key =
        streamFilter === 'commerce' || streamFilter === 'humanities'
          ? streamFilter
          : 'science';
      const codes = seniorCore[key];
      const core = codes
        .map((code) => subjects.find((s) => s.code === code))
        .filter((s): s is (typeof subjects)[number] => Boolean(s));
      const coreIdSet = new Set(core.map((c) => c.id));
      const optional = subjects.filter((s) => !coreIdSet.has(s.id));
      return { coreSubjects: core, optionalSubjects: optional };
    }
    const juniorCore =
      activeClass >= 9
        ? ['041', '086', '087', '184', '002']
        : activeClass >= 6
          ? ['MID-ENG', 'MID-HIN', 'MID-MATH', 'MID-SCI', 'MID-SST']
          : ['PRI-ENG', 'PRI-HIN', 'PRI-MATH', 'PRI-EVS'];
    return {
      coreSubjects: subjects.filter((s) => juniorCore.includes(s.code)),
      optionalSubjects: subjects.filter((s) => !juniorCore.includes(s.code)),
    };
  }, [subjects, isSenior, streamFilter, showCustomControls, activeClass]);

  const applyStreamPreset = (stream: 'science' | 'commerce' | 'humanities') => {
    setStreamFilter(stream);
    setActiveStream(stream);
    setShowCustomControls(false);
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
      const nextStream: StreamType = isSenior
        ? streamFilter === 'all'
          ? 'custom'
          : streamFilter
        : 'none';
      setActiveStream(nextStream);
      await updateProfileState({
        selectedClass: activeClass,
        stream: nextStream,
        selectedSubjects: selectedIds,
        onboardingComplete: true,
      });
      setSaveMessage(
        firebaseUser
          ? `Saved Class ${activeClass} with ${selectedIds.length} subjects to your account.`
          : 'Saved locally for this browser. Sign in to sync across devices.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Focused Class Header */}
      <header className="space-y-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#B88A24] dark:text-[#E0B44A] tabular-nums">
              CBSE 2026–27 · {getClassStageLabel(activeClass)} · Digital Textbook Workspace
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
              Welcome to Class {activeClass} Learning Hub
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {isSenior
                ? 'Choose your stream below to see only the subjects relevant to your board preparation. Every subject keeps the full syllabus visible with clear note readiness.'
                : 'Select a subject below to study chapter notes, 1-page revision sheets, mind maps, and practice questions in one clean workspace.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ page: 'tests', classLevel: activeClass })}
              className="px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors whitespace-nowrap cursor-pointer"
            >
              Class {activeClass} Mock Tests
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'cbse-hub', classLevel: activeClass })}
              className="px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              Quick Revision Hub
            </button>
          </div>
        </div>

        {/* Clean Class 1-12 Switcher */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select CBSE Class">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => {
            const active = lvl === activeClass;
            return (
              <button
                key={lvl}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSaveMessage(null);
                  setShowCustomControls(false);
                  setActiveClass(lvl);
                  const nextSubjs = getSubjectsForClass(lvl);
                  if (lvl >= 11) {
                    const targetStream =
                      streamFilter === 'science' ||
                      streamFilter === 'commerce' ||
                      streamFilter === 'humanities'
                        ? streamFilter
                        : 'science';
                    setStreamFilter(targetStream);
                    const codes = STREAM_PRESETS[targetStream].subjectCodes12;
                    setSelectedIds(nextSubjs.filter((s) => codes.includes(s.code)).map((s) => s.id));
                  } else {
                    setStreamFilter('all');
                    setSelectedIds(nextSubjs.slice(0, 5).map((s) => s.id));
                  }
                  navigate({ page: 'class', classLevel: lvl });
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                  active
                    ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                Class {lvl}
              </button>
            );
          })}
        </div>
      </header>

      {/* Class 11-12 Stream Selection */}
      {isSenior && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                Choose your stream
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Only subjects for your selected stream appear below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !showCustomControls;
                setShowCustomControls(next);
                if (next) {
                  setStreamFilter('custom');
                  setActiveStream('custom');
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {showCustomControls ? 'Hide Custom Electives' : 'Custom Electives / All Subjects'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STREAM_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = streamFilter === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => applyStreamPreset(card.id)}
                  className={`text-left p-6 rounded-xl border transition-colors cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-[#1B4D89]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      className={`w-5 h-5 ${
                        isSelected ? 'text-[#E0B44A]' : 'text-[#1B4D89] dark:text-[#E0B44A]'
                      }`}
                    />
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E0B44A]">
                        <Check className="w-3.5 h-3.5" />
                        Active Stream
                      </span>
                    )}
                  </div>
                  <div>
                    <h3
                      className={`font-editorial text-2xl font-semibold ${
                        isSelected ? 'text-white' : 'text-[#0C1322] dark:text-white'
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        isSelected ? 'text-[#E0B44A]' : 'text-[#B88A24] dark:text-[#E0B44A]'
                      }`}
                    >
                      {card.subtitle}
                    </p>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {card.subjectsHint}
                  </p>
                </button>
              );
            })}
          </div>

          {showCustomControls && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                Showing all CBSE Class {activeClass} subjects · Selected for my plan:{' '}
                <strong>{selectedIds.length}</strong> / 12
                {saveMessage && (
                  <span className="ml-3 text-emerald-700 dark:text-emerald-400 font-medium">
                    {saveMessage}
                  </span>
                )}
              </p>
              <button
                type="button"
                disabled={saving || selectedIds.length === 0}
                onClick={savePlan}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'Saving…' : 'Save My Subjects'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Core Subject Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            {isSenior && streamFilter !== 'all' && streamFilter !== 'custom' && streamFilter !== 'none'
              ? `${streamFilter.charAt(0).toUpperCase()}${streamFilter.slice(1)} Core Subjects · Class ${activeClass}`
              : `Class ${activeClass} Core Subjects`}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {coreSubjects.length} core subjects · CBSE 2026–27
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreSubjects.map((subject) => {
            const isSelected = selectedIds.includes(subject.id);
            const allTopics = subject.chapters.flatMap((c) => c.topics);
            const totalTopics = allTopics.length;
            const readyCount = allTopics.filter(
              (t) => Boolean(getFlagshipContent(t.id, activeLanguage) || getFlagshipContent(t.id, 'en')),
            ).length;

            return (
              <div
                key={subject.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-[#1B4D89] transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Code {subject.code} · {subject.category}
                    </p>
                    {isSenior && showCustomControls && (
                      <button
                        type="button"
                        onClick={() => toggleSubjectSelection(subject.id)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                            : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-500'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                        {isSelected ? 'Added' : 'Add'}
                      </button>
                    )}
                  </div>

                  <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                    {subject.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                    {subject.description}
                  </p>
                  <p className="text-xs tabular-nums pt-1">
                    {readyCount > 0 ? (
                      <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                        {readyCount} of {totalTopics} topics complete · PDF Ready
                      </span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-400 font-medium">
                        Syllabus live · Notes under preparation
                      </span>
                    )}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {subject.chapters.length} chapters · {totalTopics} topics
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
                    Open Textbook
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Optional & Elective Subjects Section — ALWAYS VISIBLE */}
      {optionalSubjects.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                Optional &amp; Elective Subjects · Class {activeClass}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isSenior
                  ? 'Fifth & sixth subject electives, skill courses, languages, and creative arts available in CBSE Senior Secondary.'
                  : 'Additional languages, skill courses, art education, and well-being subjects.'}
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {optionalSubjects.length} optional {optionalSubjects.length === 1 ? 'subject' : 'subjects'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {optionalSubjects.map((subject) => {
              const allTopics = subject.chapters.flatMap((c) => c.topics);
              const totalTopics = allTopics.length;
              return (
                <div
                  key={subject.id}
                  className="bg-slate-50/70 dark:bg-slate-900/60 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-6 flex flex-col justify-between space-y-4 hover:border-[#1B4D89] transition-colors"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Optional · Code {subject.code} · {subject.category}
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      {subject.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {subject.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {subject.chapters.length} chapters · {totalTopics} topics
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
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open Textbook
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
