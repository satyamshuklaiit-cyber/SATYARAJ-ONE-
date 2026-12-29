import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Languages,
  Loader2,
  Newspaper,
  Search,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import {
  CURATED_CURRENT_AFFAIRS,
  CURRENT_AFFAIRS_CATEGORIES,
  CurrentAffairsCategory,
  CurrentAffairsItem,
  CurrentAffairsMcq,
} from '@/data/currentAffairsData';
import { RouteState } from '@/types/platform';

type ViewMode = 'bilingual' | 'en' | 'hi';

const BOOKMARKS_KEY = 'sr1_ca_bookmarks';
const ANSWERS_KEY = 'sr1_ca_answers';
const CUSTOM_ITEMS_KEY = 'sr1_ca_custom_items';

export function CurrentAffairsPage({
  navigate,
}: {
  navigate: (next: RouteState) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<CurrentAffairsCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('bilingual');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(ANSWERS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [customItems, setCustomItems] = useState<CurrentAffairsItem[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_ITEMS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [openMcqPanels, setOpenMcqPanels] = useState<Record<string, boolean>>({
    [CURATED_CURRENT_AFFAIRS[0].id]: true,
  });

  // Custom Gemini Briefing Generator state
  const [showGenerator, setShowGenerator] = useState(false);
  const [genTopic, setGenTopic] = useState('');
  const [genCategory, setGenCategory] = useState<CurrentAffairsCategory>('Polity & Governance');
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    localStorage.setItem(CUSTOM_ITEMS_KEY, JSON.stringify(customItems));
  }, [customItems]);

  const allItems = useMemo(
    () => [...customItems, ...CURATED_CURRENT_AFFAIRS],
    [customItems],
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (onlyBookmarked && !bookmarks.includes(item.id)) return false;
      if (!q) return true;
      const hay = [
        item.headlineEn,
        item.headlineHi,
        item.category,
        item.syllabusLink.upscGs,
        item.syllabusLink.upscTopic,
        item.syllabusLink.sscTopic,
        item.syllabusLink.ncertLink,
        ...item.syllabusLink.keyRefs,
        ...item.summaryEn,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allItems, selectedCategory, searchQuery, onlyBookmarked, bookmarks]);

  const quizStats = useMemo(() => {
    let totalMcqs = 0;
    let attempted = 0;
    let correct = 0;
    for (const item of allItems) {
      for (const mcq of item.mcqs) {
        totalMcqs += 1;
        const picked = answers[mcq.id];
        if (picked !== undefined) {
          attempted += 1;
          if (picked === mcq.correctIndex) correct += 1;
        }
      }
    }
    return {
      totalMcqs,
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  }, [allItems, answers]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const selectMcqAnswer = (mcqId: string, optionIdx: number) => {
    if (answers[mcqId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [mcqId]: optionIdx }));
  };

  const handleGenerateBriefing = async () => {
    if (genTopic.trim().length < 4) {
      setGenError('Enter at least 4 characters describing an India-focused news topic.');
      return;
    }
    setGenLoading(true);
    setGenError(null);
    try {
      const resp = await fetch('/api/current-affairs/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: genTopic.trim(),
          category: genCategory,
        }),
      });
      const json = await resp.json();
      if (!resp.ok) {
        throw new Error(json?.error || `Request failed (${resp.status})`);
      }
      const raw = json?.item;
      if (!raw || !Array.isArray(raw.mcqs) || raw.mcqs.length < 3) {
        throw new Error('Incomplete briefing returned. Please try again.');
      }
      const id = `ca_gen_${Date.now()}`;
      const mcqs = raw.mcqs.slice(0, 3).map((m: Record<string, unknown>, idx: number): CurrentAffairsMcq => ({
        id: `${id}_q${idx + 1}`,
        examTag: idx === 2 ? 'SSC CGL' : 'UPSC Prelims',
        promptEn: String(m.promptEn || ''),
        promptHi: String(m.promptHi || ''),
        optionsEn: [
          String((m.optionsEn as string[])?.[0] || ''),
          String((m.optionsEn as string[])?.[1] || ''),
          String((m.optionsEn as string[])?.[2] || ''),
          String((m.optionsEn as string[])?.[3] || ''),
        ],
        optionsHi: [
          String((m.optionsHi as string[])?.[0] || ''),
          String((m.optionsHi as string[])?.[1] || ''),
          String((m.optionsHi as string[])?.[2] || ''),
          String((m.optionsHi as string[])?.[3] || ''),
        ],
        correctIndex: Math.max(0, Math.min(3, Number(m.correctIndex || 0))),
        explanationEn: String(m.explanationEn || ''),
        explanationHi: String(m.explanationHi || ''),
      })) as [CurrentAffairsMcq, CurrentAffairsMcq, CurrentAffairsMcq];

      const newItem: CurrentAffairsItem = {
        id,
        dateLabel: 'Custom AI Briefing',
        category: genCategory,
        sourceLabel: 'Generated via Gemini API',
        headlineEn: String(raw.headlineEn || genTopic.trim()),
        headlineHi: String(raw.headlineHi || genTopic.trim()),
        summaryEn: Array.isArray(raw.summaryEn) ? raw.summaryEn.map(String) : [],
        summaryHi: Array.isArray(raw.summaryHi) ? raw.summaryHi.map(String) : [],
        syllabusLink: {
          upscGs: String(raw.syllabusLink?.upscGs || 'GS Paper II / III'),
          upscTopic: String(raw.syllabusLink?.upscTopic || ''),
          sscTopic: String(raw.syllabusLink?.sscTopic || ''),
          ncertLink: String(raw.syllabusLink?.ncertLink || ''),
          keyRefs: Array.isArray(raw.syllabusLink?.keyRefs)
            ? raw.syllabusLink.keyRefs.map(String)
            : [],
        },
        mcqs,
        isGenerated: true,
      };

      setCustomItems((prev) => [newItem, ...prev]);
      setSelectedCategory('All');
      setOnlyBookmarked(false);
      setOpenMcqPanels((prev) => ({ ...prev, [id]: true }));
      setGenTopic('');
      setShowGenerator(false);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Could not generate briefing right now.');
    } finally {
      setGenLoading(false);
    }
  };

  const showEn = viewMode === 'bilingual' || viewMode === 'en';
  const showHi = viewMode === 'bilingual' || viewMode === 'hi';

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header Banner */}
      <section className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-[#B88A24] dark:text-[#E0B44A]">
            SatyaRaj ONE · India Daily Revision Desk · UPSC, SSC &amp; CUET
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
            India Current Affairs Portal
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Structured revision briefings across Polity &amp; Governance, Indian Economy, Science &amp; Tech, Environment, and International Relations — each paired with a bilingual English/Hindi summary, exact static syllabus linkage, and 3 Prelims-level MCQs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowGenerator((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {showGenerator ? 'Hide Custom Briefing' : 'Brief Any News Topic'}
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'ncert' })}
            className="px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            NCERT Mastery →
          </button>
        </div>
      </section>

      {/* Summary Stats Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        {[
          ['Briefing Items', allItems.length, '5 core India GS categories'],
          ['Prelims MCQs', quizStats.totalMcqs, '3 MCQs per news update'],
          ['Attempted Today', `${quizStats.attempted}/${quizStats.totalMcqs}`, `${quizStats.correct} correct answers`],
          ['Prelims Accuracy', `${quizStats.accuracy}%`, `${bookmarks.length} bookmarked items`],
        ].map(([label, val, sub]) => (
          <div
            key={String(label)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            <p className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-1">
              {val}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </section>

      {/* Collapsible Gemini Custom Briefing Analyzer */}
      {showGenerator && (
        <section className="bg-white dark:bg-slate-900 border border-[#1B4D89]/40 dark:border-[#E0B44A]/40 rounded-2xl p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
              Convert Any Headline or Topic into an Exam Briefing
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Powered by Gemini API — creates a bilingual English &amp; Hindi summary, static GS/SSC/NCERT linkage, and 3 Prelims-level MCQs added right to your feed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-6 space-y-1.5">
              <label
                htmlFor="ca-gen-topic"
                className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
              >
                News Headline or Topic
              </label>
              <input
                id="ca-gen-topic"
                type="text"
                value={genTopic}
                onChange={(e) => setGenTopic(e.target.value)}
                placeholder="e.g., Digital Personal Data Protection Rules & Right to Privacy"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
              />
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label
                htmlFor="ca-gen-cat"
                className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
              >
                Category
              </label>
              <select
                id="ca-gen-cat"
                value={genCategory}
                onChange={(e) => setGenCategory(e.target.value as CurrentAffairsCategory)}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white"
              >
                {CURRENT_AFFAIRS_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <button
                type="button"
                disabled={genLoading}
                onClick={handleGenerateBriefing}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] disabled:opacity-60 cursor-pointer"
              >
                {genLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Drafting…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Briefing
                  </>
                )}
              </button>
            </div>
          </div>
          {genError && (
            <p className="text-xs text-red-600 dark:text-red-400">{genError}</p>
          )}
        </section>
      )}

      {/* Filter & Language Bar */}
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {(['All', ...CURRENT_AFFAIRS_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === 'All'
                ? allItems.length
                : allItems.filter((i) => i.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                }`}
              >
                {cat} <span className="font-mono opacity-75 ml-1">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, GS papers, terms, RBI, ISRO, Ramsar…"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyBookmarked((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                onlyBookmarked
                  ? 'border-[#B88A24] bg-[#B88A24]/10 text-[#8F6812] dark:text-[#E0B44A]'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Saved ({bookmarks.length})
            </button>

            <div className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs font-semibold bg-white dark:bg-slate-900">
              <Languages className="w-3.5 h-3.5 text-slate-500 ml-2.5 mr-1.5" />
              {(
                [
                  ['bilingual', 'EN + हिन्दी'],
                  ['en', 'EN'],
                  ['hi', 'हिन्दी'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-2.5 py-2 transition-colors cursor-pointer ${
                    viewMode === mode
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Items List */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-12 text-center space-y-2">
          <Newspaper className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
            No matching briefings found
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Clear your search or filter, or generate a custom briefing with Gemini AI above.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredItems.map((item) => {
            const isSaved = bookmarks.includes(item.id);
            const mcqOpen = Boolean(openMcqPanels[item.id]);
            const itemAttempted = item.mcqs.filter((m) => answers[m.id] !== undefined).length;
            const itemCorrect = item.mcqs.filter((m) => answers[m.id] === m.correctIndex).length;

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-6 sm:p-7 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                        {item.category}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {item.dateLabel}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {item.sourceLabel}
                      </span>
                    </div>
                    {showEn && (
                      <h2 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#0C1322] dark:text-white leading-snug">
                        {item.headlineEn}
                      </h2>
                    )}
                    {showHi && (
                      <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 leading-snug">
                        {item.headlineHi}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(item.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark briefing'}
                    className={`p-2 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                      isSaved
                        ? 'border-[#B88A24] bg-[#B88A24]/10 text-[#B88A24] dark:text-[#E0B44A]'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#0C1322] dark:hover:text-white'
                    }`}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="p-6 sm:p-7 space-y-6">
                  {/* 1) Quick Summary in English & Hindi */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold tracking-wide text-[#0C1322] dark:text-white uppercase">
                      1. Quick Summary · संक्षिप्त सार
                    </p>
                    <div
                      className={`grid gap-6 ${
                        viewMode === 'bilingual' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {showEn && (
                        <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {item.summaryEn.map((line, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1B4D89] dark:bg-[#E0B44A] shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {showHi && (
                        <ul
                          className={`space-y-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed ${
                            viewMode === 'bilingual'
                              ? 'md:border-l md:border-slate-200 dark:md:border-slate-800 md:pl-6'
                              : ''
                          }`}
                        >
                          {item.summaryHi.map((line, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B88A24] dark:bg-[#E0B44A] shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* 2) Static Syllabus Link */}
                  <div className="rounded-xl bg-[#F8F9FB] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#1B4D89] dark:text-[#E0B44A] uppercase">
                      <BookOpen className="w-4 h-4" />
                      2. Static Syllabus Link · पाठ्यक्रम संयोजन
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          UPSC Mains &amp; Prelims
                        </p>
                        <p className="font-semibold text-[#0C1322] dark:text-white mt-0.5">
                          {item.syllabusLink.upscGs}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                          {item.syllabusLink.upscTopic}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          SSC CGL / CHSL Link
                        </p>
                        <p className="text-xs sm:text-sm text-[#0C1322] dark:text-slate-100 mt-0.5 leading-relaxed">
                          {item.syllabusLink.sscTopic}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          NCERT Foundation
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'ncert' })}
                          className="text-left text-xs sm:text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline mt-0.5 leading-relaxed cursor-pointer"
                        >
                          {item.syllabusLink.ncertLink} →
                        </button>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-[#0C1322] dark:text-white">
                        Key References:{' '}
                      </span>
                      {item.syllabusLink.keyRefs.join(' · ')}
                    </div>
                  </div>

                  {/* 3) 3 Prelims-Level MCQs */}
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMcqPanels((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="w-full flex items-center justify-between gap-4 py-2 text-left border-b border-slate-200 dark:border-slate-800 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0C1322] dark:text-white uppercase">
                          <Target className="w-4 h-4 text-[#B88A24] dark:text-[#E0B44A]" />
                          3. Practice 3 Prelims-Level MCQs
                        </span>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {itemAttempted > 0
                            ? `${itemCorrect}/${itemAttempted} Correct (${itemAttempted}/3 Attempted)`
                            : '0/3 Attempted'}
                        </span>
                      </div>
                      {mcqOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500" />
                      )}
                    </button>

                    {mcqOpen && (
                      <div className="space-y-5 pt-1">
                        {item.mcqs.map((mcq, qIdx) => {
                          const picked = answers[mcq.id];
                          const isAnswered = picked !== undefined;
                          const isCorrect = picked === mcq.correctIndex;
                          const letters = ['A', 'B', 'C', 'D'];

                          return (
                            <div
                              key={mcq.id}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-mono font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                                  Q{qIdx + 1} · {mcq.examTag}
                                </span>
                                {isAnswered && (
                                  <span
                                    className={`inline-flex items-center gap-1 font-semibold ${
                                      isCorrect
                                        ? 'text-emerald-700 dark:text-emerald-400'
                                        : 'text-red-700 dark:text-red-400'
                                    }`}
                                  >
                                    {isCorrect ? (
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    ) : (
                                      <XCircle className="w-3.5 h-3.5" />
                                    )}
                                    {isCorrect ? 'Correct' : 'Incorrect'}
                                  </span>
                                )}
                              </div>

                              <div className="space-y-1.5 text-sm leading-relaxed">
                                {showEn && (
                                  <p className="font-medium text-[#0C1322] dark:text-white whitespace-pre-line">
                                    {mcq.promptEn}
                                  </p>
                                )}
                                {showHi && (
                                  <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line">
                                    {mcq.promptHi}
                                  </p>
                                )}
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {mcq.optionsEn.map((optEn, oIdx) => {
                                  const optHi = mcq.optionsHi[oIdx] || '';
                                  const selected = picked === oIdx;
                                  const right = oIdx === mcq.correctIndex;
                                  let cls =
                                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-[#1B4D89]';
                                  if (isAnswered) {
                                    if (right) {
                                      cls =
                                        'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30';
                                    } else if (selected && !right) {
                                      cls = 'border-red-400 bg-red-50/70 dark:bg-red-950/30';
                                    }
                                  }

                                  return (
                                    <button
                                      key={oIdx}
                                      type="button"
                                      disabled={isAnswered}
                                      onClick={() => selectMcqAnswer(mcq.id, oIdx)}
                                      className={`text-left rounded-lg border p-3 text-xs sm:text-sm flex items-start gap-2 transition-colors ${cls} ${
                                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                                      }`}
                                    >
                                      <span className="font-mono font-bold text-[#0C1322] dark:text-white shrink-0">
                                        ({letters[oIdx]})
                                      </span>
                                      <span className="space-y-0.5">
                                        {showEn && (
                                          <span className="block text-[#0C1322] dark:text-slate-100">
                                            {optEn}
                                          </span>
                                        )}
                                        {showHi && optHi && (
                                          <span className="block text-[11px] text-slate-600 dark:text-slate-300">
                                            {optHi}
                                          </span>
                                        )}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>

                              {isAnswered && (
                                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs leading-relaxed space-y-1">
                                  <p className="font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                                    Explanation · व्याख्या (Ans: {letters[mcq.correctIndex]})
                                  </p>
                                  {showEn && (
                                    <p className="text-slate-700 dark:text-slate-200">
                                      {mcq.explanationEn}
                                    </p>
                                  )}
                                  {showHi && (
                                    <p className="text-slate-600 dark:text-slate-300">
                                      {mcq.explanationHi}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
