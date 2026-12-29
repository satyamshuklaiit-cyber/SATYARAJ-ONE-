import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Languages,
  Layers,
  Loader2,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CbseLanguage,
  CbseStream,
  CbseSyllabusRecord,
  ChapterContentRecord,
  buildChapterDocId,
  fetchCbseSyllabusByClass,
  fetchChapterContent,
  generateAndCacheChapterContent,
  getStarterSyllabusForClass,
  listCachedChapterContentIds,
} from '@/lib/cbseCmsService';
import { useAuth } from '@/contexts/AuthContext';
import { RouteState } from '@/types/platform';

type WorkspaceTab = 'brief' | 'revision' | 'questions' | 'quiz';

const STREAMS: Array<{ id: CbseStream; label: string; labelHi: string }> = [
  { id: 'science', label: 'Science (PCM / PCB)', labelHi: 'विज्ञान (PCM / PCB)' },
  { id: 'commerce', label: 'Commerce & Finance', labelHi: 'वाणिज्य एवं वित्त' },
  { id: 'humanities', label: 'Humanities & Law', labelHi: 'मानविकी एवं विधि' },
];

export function CbseCmsPage({
  navigate,
  onOpenAuth,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, isAdmin } = useAuth();

  // 4-level selector state
  const [classLevel, setClassLevel] = useState<number>(12);
  const [stream, setStream] = useState<CbseStream>('science');
  const [language, setLanguage] = useState<CbseLanguage>('en');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('brief');

  // Syllabus records (Firestore merged with starter CBSE catalog)
  const [firestoreSubjects, setFirestoreSubjects] = useState<CbseSyllabusRecord[]>([]);
  const [cachedDocIds, setCachedDocIds] = useState<Set<string>>(new Set());
  const [loadingSyllabus, setLoadingSyllabus] = useState(false);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [selectedChapterIdx, setSelectedChapterIdx] = useState<number>(0);

  // Chapter content + Auto-Generate & Cache state
  const [chapterRecord, setChapterRecord] = useState<ChapterContentRecord | null>(null);
  const [loadingChapter, setLoadingChapter] = useState(false);
  const [generationStatus, setGenerationStatus] = useState<string>('');
  const [chapterError, setChapterError] = useState<string | null>(null);

  // Important Questions toggle state
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  // Practice Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Load Firestore syllabus & cached chapter IDs when class changes
  useEffect(() => {
    let active = true;
    setLoadingSyllabus(true);
    Promise.all([
      fetchCbseSyllabusByClass(classLevel),
      listCachedChapterContentIds(classLevel),
    ])
      .then(([subs, ids]) => {
        if (!active) return;
        setFirestoreSubjects(subs);
        setCachedDocIds(ids);
      })
      .finally(() => {
        if (active) setLoadingSyllabus(false);
      });
    return () => {
      active = false;
    };
  }, [classLevel]);

  const effectiveStream: CbseStream = classLevel >= 11 ? stream : 'none';

  // Merge Firestore subjects over starter CBSE subjects (matching by subjectName)
  const availableSubjects = useMemo(() => {
    const starter = getStarterSyllabusForClass(classLevel, effectiveStream);
    const fsFiltered = firestoreSubjects.filter((s) => {
      if (classLevel < 11) return true;
      return s.stream === effectiveStream || s.stream === 'none';
    });
    const map = new Map<string, CbseSyllabusRecord>();
    for (const s of starter) {
      map.set(s.subjectName.toLowerCase(), s);
    }
    for (const s of fsFiltered) {
      map.set(s.subjectName.toLowerCase(), s);
    }
    return Array.from(map.values());
  }, [classLevel, effectiveStream, firestoreSubjects]);

  // Keep valid subject selected
  useEffect(() => {
    if (availableSubjects.length === 0) {
      setSelectedSubjectId('');
      return;
    }
    if (!availableSubjects.some((s) => s.syllabusId === selectedSubjectId)) {
      setSelectedSubjectId(availableSubjects[0].syllabusId);
      setSelectedChapterIdx(0);
    }
  }, [availableSubjects, selectedSubjectId]);

  const selectedSubject = useMemo(
    () => availableSubjects.find((s) => s.syllabusId === selectedSubjectId) || availableSubjects[0] || null,
    [availableSubjects, selectedSubjectId],
  );

  const selectedChapter = useMemo(() => {
    if (!selectedSubject || selectedSubject.chapters.length === 0) return null;
    return selectedSubject.chapters[Math.min(selectedChapterIdx, selectedSubject.chapters.length - 1)];
  }, [selectedSubject, selectedChapterIdx]);

  const currentDocId = useMemo(() => {
    if (!selectedSubject || !selectedChapter) return '';
    return buildChapterDocId(
      classLevel,
      effectiveStream,
      selectedSubject.subjectName,
      selectedChapter.title,
      language,
    );
  }, [classLevel, effectiveStream, selectedSubject, selectedChapter, language]);

  // Auto-check Firestore cache when chapter or language changes; generate only on explicit or first-open
  const loadOrGenerateChapter = useCallback(
    async (forceRegenerate = false) => {
      if (!selectedSubject || !selectedChapter) return;
      setChapterError(null);
      setLoadingChapter(true);
      setRevealedAnswers({});
      setShowAllAnswers(false);
      setQuizAnswers({});
      setQuizSubmitted(false);

      const docId = buildChapterDocId(
        classLevel,
        effectiveStream,
        selectedSubject.subjectName,
        selectedChapter.title,
        language,
      );

      try {
        if (!forceRegenerate) {
          setGenerationStatus(
            language === 'hi'
              ? `Firestore कैश (chapter_content/${docId.slice(0, 22)}...) की जाँच हो रही है…`
              : `Checking Firestore cache (chapter_content/${docId.slice(0, 22)}…)`,
          );
          const cached = await fetchChapterContent(docId);
          if (cached) {
            setChapterRecord(cached);
            setCachedDocIds((prev) => new Set(prev).add(cached.docId));
            setLoadingChapter(false);
            setGenerationStatus('');
            return;
          }
        }

        setGenerationStatus(
          language === 'hi'
            ? 'Gemini API से नवीनतम NCERT नोट्स, रिवीज़न शीट, प्रश्न व 10-प्रश्न क्विज़ तैयार हो रहे हैं…'
            : 'Generating NCERT-aligned Brief Notes, 1-Page Revision, Board Questions & 10-Q Quiz via Gemini API…',
        );

        const fresh = await generateAndCacheChapterContent({
          classLevel,
          stream: effectiveStream,
          subjectName: selectedSubject.subjectName,
          chapterTitle: selectedChapter.title,
          topics: selectedChapter.topics,
          language,
          firebaseUid: firebaseUser?.uid || null,
          isEmailVerified: Boolean(firebaseUser?.emailVerified),
          isAdmin,
          forceRegenerate,
        });

        setChapterRecord(fresh);
        if (fresh.cacheLocation === 'firestore') {
          setCachedDocIds((prev) => new Set(prev).add(fresh.docId));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to load chapter package.';
        setChapterError(msg);
      } finally {
        setLoadingChapter(false);
        setGenerationStatus('');
      }
    },
    [classLevel, effectiveStream, selectedSubject, selectedChapter, language, firebaseUser, isAdmin],
  );

  // Trigger cache check automatically when chapter or language changes
  useEffect(() => {
    if (!selectedSubject || !selectedChapter) return;
    let cancelled = false;
    setChapterRecord(null);
    setChapterError(null);
    setRevealedAnswers({});
    setShowAllAnswers(false);
    setQuizAnswers({});
    setQuizSubmitted(false);

    (async () => {
      const docId = buildChapterDocId(
        classLevel,
        effectiveStream,
        selectedSubject.subjectName,
        selectedChapter.title,
        language,
      );
      const cached = await fetchChapterContent(docId);
      if (cancelled) return;
      if (cached) {
        setChapterRecord(cached);
        if (cached.cacheLocation === 'firestore') {
          setCachedDocIds((prev) => new Set(prev).add(cached.docId));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [classLevel, effectiveStream, selectedSubject, selectedChapter, language]);

  const toggleAnswerKey = (key: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isAnswerOpen = (key: string) => Boolean(showAllAnswers || revealedAnswers[key]);

  const quizScore = useMemo(() => {
    const qs = chapterRecord?.payload.practiceQuiz || [];
    return qs.reduce((acc, q, idx) => acc + (quizAnswers[idx] === q.correctIndex ? 1 : 0), 0);
  }, [chapterRecord, quizAnswers]);

  const isHi = language === 'hi';

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Page Header */}
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B88A24] dark:text-[#E0B44A]">
            SatyaRaj ONE · CBSE Class 1–12 AI + Firestore Learning System
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
            {isHi ? 'CBSE स्मार्ट अध्ययन कार्यक्षेत्र' : 'CBSE Smart Study Workspace'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
            {isHi
              ? 'कक्षा, संकाय (11–12), विषय और अध्याय चुनें। हर अध्याय में संक्षिप्त नोट्स, 1-पृष्ठ रिवीज़न शीट, बोर्ड-पैटर्न प्रश्न और 10-प्रश्न अभ्यास क्विज़ शामिल हैं।'
              : 'Select Class (1–12), Stream (11–12), Subject, and Chapter. Content is checked in Firestore chapter_content first and auto-generated via Gemini API using NCERT guidelines when missing.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
          {/* Bilingual Toggle */}
          <div className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                language === 'hi'
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              हिन्दी
            </button>
          </div>

          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => navigate({ page: 'cbse-factory' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Content Factory
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'admin-cbse' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Uploader
              </button>
            </>
          )}
        </div>
      </div>

      {/* 4-Level Selector Panel */}
      <section className="no-print bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        {/* Level 1: Class 1 to 12 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0C1322] dark:text-white">
              {isHi ? '1. कक्षा चुनें (1 से 12)' : '1. Select Class (1 to 12)'}
            </label>
            {loadingSyllabus && (
              <span className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" /> Syncing Firestore…
              </span>
            )}
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
            {Array.from({ length: 12 }, (_, idx) => idx + 1).map((lvl) => {
              const active = classLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setClassLevel(lvl);
                    setSelectedChapterIdx(0);
                  }}
                  className={`py-2 rounded-lg text-xs font-mono font-bold tabular-nums border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] border-transparent'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Level 2: Stream (Class 11–12 only) */}
        {classLevel >= 11 && (
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#0C1322] dark:text-white">
              {isHi ? '2. संकाय चुनें (कक्षा 11–12)' : '2. Select Stream (Class 11–12)'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {STREAMS.map((st) => {
                const active = stream === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setStream(st.id);
                      setSelectedChapterIdx(0);
                    }}
                    className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left ${
                      active
                        ? 'bg-[#1B4D89] dark:bg-[#E0B44A]/20 border-[#1B4D89] dark:border-[#E0B44A] text-white dark:text-[#E0B44A]'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {isHi ? st.labelHi : st.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Level 3: Subject */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#0C1322] dark:text-white">
            {classLevel >= 11 ? '3.' : '2.'}{' '}
            {isHi ? 'विषय चुनें' : 'Select Subject'} ({availableSubjects.length})
          </label>
          <div className="flex flex-wrap gap-2">
            {availableSubjects.map((sub) => {
              const active = selectedSubject?.syllabusId === sub.syllabusId;
              return (
                <button
                  key={sub.syllabusId}
                  type="button"
                  onClick={() => {
                    setSelectedSubjectId(sub.syllabusId);
                    setSelectedChapterIdx(0);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] border-transparent'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1B4D89]'
                  }`}
                >
                  <span>{isHi && sub.subjectNameHi ? sub.subjectNameHi : sub.subjectName}</span>
                  {sub.source === 'firestore' && (
                    <Database className="w-3 h-3 opacity-80" aria-label="Uploaded via Admin CMS" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Split: Level 4 Chapter & Topic Sidebar + Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Level 4: Chapter & Topic List */}
        <aside className="no-print lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {classLevel >= 11 ? '4.' : '3.'}{' '}
              {isHi ? 'अध्याय व विषय सूची' : 'Chapters & Topics'}
            </h2>
            <span className="text-[11px] font-mono text-slate-500">
              {selectedSubject?.chapters.length || 0} Ch
            </span>
          </div>

          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {selectedSubject?.chapters.map((ch, idx) => {
              const active = idx === selectedChapterIdx;
              const docId = buildChapterDocId(
                classLevel,
                effectiveStream,
                selectedSubject.subjectName,
                ch.title,
                language,
              );
              const isCached = cachedDocIds.has(docId);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedChapterIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                    active
                      ? 'border-[#1B4D89] dark:border-[#E0B44A] bg-[#1B4D89]/6 dark:bg-[#E0B44A]/10'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                      Ch {ch.number}
                    </span>
                    <span
                      className={`font-medium ${
                        isCached
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {isCached ? 'Cached ✓' : 'On-demand'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#0C1322] dark:text-white leading-snug">
                    {ch.title}
                  </p>
                  {ch.topics.length > 0 && (
                    <ul className="pt-1 space-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {ch.topics.slice(0, 4).map((t, i) => (
                        <li key={i} className="truncate">
                          • {t}
                        </li>
                      ))}
                      {ch.topics.length > 4 && (
                        <li className="italic">+{ch.topics.length - 4} more topics</li>
                      )}
                    </ul>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Chapter Study Workspace */}
        <main className="lg:col-span-8 space-y-5">
          {selectedSubject && selectedChapter && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
                    Class {classLevel}
                    {classLevel >= 11 ? ` · ${stream.charAt(0).toUpperCase() + stream.slice(1)}` : ''} ·{' '}
                    {selectedSubject.subjectName} · Chapter {selectedChapter.number}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
                    {selectedChapter.title}
                  </h2>
                </div>

                {chapterRecord && (
                  <div className="no-print flex items-center gap-2 shrink-0">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      {chapterRecord.cacheLocation === 'firestore' ? 'Firestore Cached' : 'Browser Cached'}
                    </span>
                    {isAdmin && (
                      <button
                        type="button"
                        disabled={loadingChapter}
                        onClick={() => loadOrGenerateChapter(true)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        title="Regenerate and overwrite Firestore cache"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Regenerate
                      </button>
                    )}
                    {activeTab === 'revision' && (
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* 4 Clean Tabs */}
              <div className="no-print flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
                {(
                  [
                    ['brief', BookOpen, isHi ? 'विषय एवं संक्षिप्त नोट्स' : 'Topics & Brief Notes'],
                    ['revision', FileText, isHi ? '1-पृष्ठ रिवीज़न नोट्स' : '1-Page Revision Notes'],
                    ['questions', HelpCircle, isHi ? 'महत्वपूर्ण प्रश्न (CBSE)' : 'Important Questions'],
                    ['quiz', Layers, isHi ? 'अभ्यास क्विज़ (10 Qs)' : 'Topic Practice Quiz'],
                  ] as Array<[WorkspaceTab, typeof BookOpen, string]>
                ).map(([tabId, Icon, label]) => {
                  const active = activeTab === tabId;
                  return (
                    <button
                      key={tabId}
                      type="button"
                      onClick={() => {
                        setActiveTab(tabId);
                        if (!chapterRecord && !loadingChapter) {
                          loadOrGenerateChapter(false);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Missing Content -> Generate CTA */}
              {!chapterRecord && !loadingChapter && !chapterError && (
                <div className="py-10 px-6 text-center space-y-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                  <Sparkles className="w-8 h-8 mx-auto text-[#B88A24] dark:text-[#E0B44A]" />
                  <div className="space-y-1 max-w-lg mx-auto">
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      {isHi
                        ? 'यह अध्याय अभी कैश में उपलब्ध नहीं है'
                        : 'Chapter package not cached yet'}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isHi
                        ? `Gemini API द्वारा नवीनतम NCERT दिशानिर्देशों के आधार पर संक्षिप्त नोट्स, 1-पृष्ठ रिवीज़न शीट, बोर्ड-पैटर्न प्रश्न और 10-प्रश्न क्विज़ तैयार करें।`
                        : `Click below to generate structured Brief Notes, 1-Page Revision Notes, CBSE Important Questions, and a 10-question Quiz using the Gemini API — and cache it at chapter_content/${currentDocId.slice(0, 28)}….`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadOrGenerateChapter(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold hover:bg-[#1B4D89] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isHi ? 'NCERT अध्याय नोट्स तैयार करें' : 'Generate & Cache Chapter Notes'}
                  </button>
                  {!firebaseUser && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Browsing as guest — notes save to your browser.{' '}
                      <button type="button" onClick={onOpenAuth} className="underline text-[#1B4D89] dark:text-[#E0B44A] cursor-pointer">
                        Sign in
                      </button>{' '}
                      to cache directly to Firestore for all students.
                    </p>
                  )}
                </div>
              )}

              {/* Loading State */}
              {loadingChapter && (
                <div className="py-12 px-6 text-center space-y-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <Loader2 className="w-7 h-7 animate-spin mx-auto text-[#1B4D89] dark:text-[#E0B44A]" />
                  <p className="text-sm font-medium text-[#0C1322] dark:text-white">
                    {generationStatus || 'Loading chapter package…'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Structured JSON generation for all 4 tabs typically completes once and is cached for instant reloads.
                  </p>
                </div>
              )}

              {/* Error State */}
              {chapterError && !loadingChapter && (
                <div className="p-5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 space-y-3">
                  <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                    Could not generate chapter content
                  </p>
                  <p className="text-xs text-red-700 dark:text-red-400">{chapterError}</p>
                  <button
                    type="button"
                    onClick={() => loadOrGenerateChapter(false)}
                    className="px-4 py-1.5 rounded-lg bg-red-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Retry Generation
                  </button>
                </div>
              )}

              {/* TAB 1: TOPICS & BRIEF NOTES */}
              {chapterRecord && !loadingChapter && activeTab === 'brief' && (
                <div className="space-y-5">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border-l-4 border-[#1B4D89] dark:border-[#E0B44A]">
                    {chapterRecord.payload.chapterOverview}
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    {chapterRecord.payload.topics.map((t, idx) => (
                      <article
                        key={idx}
                        className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-7 h-7 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white leading-snug">
                            {t.title}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {t.simpleExplanation}
                        </p>
                        <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900 rounded-lg p-3.5 text-xs text-slate-700 dark:text-slate-200">
                          <strong className="text-[#1B4D89] dark:text-blue-300">
                            {isHi ? 'उदाहरण: ' : 'Example: '}
                          </strong>
                          {t.example}
                        </div>
                        <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                          {isHi ? 'मुख्य बिंदु: ' : 'Key Point: '}
                          {t.keyPoint}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: 1-PAGE REVISION NOTES */}
              {chapterRecord && !loadingChapter && activeTab === 'revision' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                      <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
                        {isHi ? 'सूत्र / नियम / सिद्धांत' : 'Formulas, Rules & Frameworks'}
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                        {chapterRecord.payload.revisionSheet.formulasOrRules.map((f, i) => (
                          <li key={i} className="font-mono text-xs bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-lg">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                      <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
                        {isHi ? 'प्रमुख तिथियाँ / तथ्य' : 'Important Dates, Constants & Facts'}
                      </h3>
                      <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">
                        {chapterRecord.payload.revisionSheet.importantDatesOrFacts.map((fact, i) => (
                          <li key={i} className="leading-relaxed">
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                    <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
                      {isHi ? 'महत्वपूर्ण परिभाषाएँ' : 'Core Definitions'}
                    </h3>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {chapterRecord.payload.revisionSheet.definitions.map((d, i) => (
                        <div key={i} className="py-2.5 text-sm">
                          <span className="font-semibold text-[#0C1322] dark:text-white">
                            {d.term}:{' '}
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">{d.meaning}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="p-5 rounded-xl bg-[#0C1322] text-white space-y-2.5">
                    <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#E0B44A]">
                      {isHi ? 'अंतिम समय के मुख्य बिंदु' : 'Last-Minute Board Takeaways'}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-200 list-disc pl-5">
                      {chapterRecord.payload.revisionSheet.keyTakeaways.map((kt, i) => (
                        <li key={i} className="leading-relaxed">
                          {kt}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              )}

              {/* TAB 3: IMPORTANT QUESTIONS (CBSE PATTERN) */}
              {chapterRecord && !loadingChapter && activeTab === 'questions' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isHi
                        ? 'MCQ, कथन-कारण, केस-आधारित, लघु एवं दीर्घ उत्तरीय प्रश्न'
                        : 'CBSE Pattern: MCQs, Assertion–Reason, Case-Based, Short & Long Answers'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAllAnswers((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white cursor-pointer"
                    >
                      {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {showAllAnswers ? 'Hide All Answers' : 'Show All Model Answers'}
                    </button>
                  </div>

                  {/* MCQs */}
                  <div className="space-y-3">
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      A. Multiple Choice Questions (1 Mark each)
                    </h3>
                    {chapterRecord.payload.importantQuestions.mcqs.map((m, idx) => {
                      const key = `mcq_${idx}`;
                      return (
                        <div key={key} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                          <p className="text-sm font-medium text-[#0C1322] dark:text-white">
                            {idx + 1}. {m.question}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                            {m.options.map((opt, oi) => (
                              <div key={oi} className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                ({String.fromCharCode(65 + oi)}) {opt}
                              </div>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleAnswerKey(key)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                          >
                            {isAnswerOpen(key) ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            {isAnswerOpen(key) ? 'Hide Answer' : 'Show Model Answer'}
                          </button>
                          {isAnswerOpen(key) && (
                            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                              <p><strong>Answer:</strong> {m.correctAnswer}</p>
                              <p>{m.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Assertion-Reason */}
                  <div className="space-y-3">
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      B. Assertion–Reason Questions
                    </h3>
                    {chapterRecord.payload.importantQuestions.assertionReason.map((ar, idx) => {
                      const key = `ar_${idx}`;
                      return (
                        <div key={key} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5 text-sm">
                          <p><strong>Assertion (A):</strong> {ar.assertion}</p>
                          <p><strong>Reason (R):</strong> {ar.reason}</p>
                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-4 list-disc">
                            {ar.options.map((opt, oi) => (
                              <li key={oi}>{opt}</li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => toggleAnswerKey(key)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                          >
                            {isAnswerOpen(key) ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            {isAnswerOpen(key) ? 'Hide Answer' : 'Show Model Answer'}
                          </button>
                          {isAnswerOpen(key) && (
                            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                              <p><strong>Answer:</strong> {ar.correctAnswer}</p>
                              <p>{ar.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Case-Based */}
                  <div className="space-y-3">
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      C. Case-Based Study Question
                    </h3>
                    {chapterRecord.payload.importantQuestions.caseBased.map((cb, idx) => (
                      <div key={idx} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
                        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                          {cb.caseStudy}
                        </p>
                        <div className="space-y-3">
                          {cb.subQuestions.map((sq, si) => {
                            const key = `cb_${idx}_${si}`;
                            return (
                              <div key={key} className="space-y-1.5">
                                <p className="text-sm font-medium text-[#0C1322] dark:text-white">
                                  ({String.fromCharCode(105 + si)}) {sq.question}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => toggleAnswerKey(key)}
                                  className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                                >
                                  {isAnswerOpen(key) ? 'Hide Model Answer' : 'Show Model Answer'}
                                </button>
                                {isAnswerOpen(key) && (
                                  <p className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200">
                                    {sq.modelAnswer}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Short & Long Answers */}
                  <div className="space-y-3">
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      D. Short &amp; Long Answer Questions
                    </h3>
                    {[
                      ...chapterRecord.payload.importantQuestions.shortAnswers.map((q) => ({ ...q, kind: 'Short' })),
                      ...chapterRecord.payload.importantQuestions.longAnswers.map((q) => ({ ...q, kind: 'Long' })),
                    ].map((qa, idx) => {
                      const key = `sl_${idx}`;
                      return (
                        <div key={key} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium text-[#0C1322] dark:text-white">
                              {idx + 1}. {qa.question}
                            </p>
                            <span className="text-[11px] font-mono text-[#B88A24] dark:text-[#E0B44A] shrink-0">
                              {qa.marks}M · {qa.kind}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleAnswerKey(key)}
                            className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                          >
                            {isAnswerOpen(key) ? 'Hide Model Answer' : 'Show Model Answer'}
                          </button>
                          {isAnswerOpen(key) && (
                            <p className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed whitespace-pre-line">
                              {qa.modelAnswer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 4: TOPIC PRACTICE QUIZ (10 QUESTIONS) */}
              {chapterRecord && !loadingChapter && activeTab === 'quiz' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0C1322] dark:text-white">
                        {isHi ? '10-प्रश्न इंटरैक्टिव अभ्यास परीक्षण' : 'Interactive 10-Question Practice Quiz'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {Object.keys(quizAnswers).length}/{chapterRecord.payload.practiceQuiz.length} answered
                        {quizSubmitted && (
                          <strong className="ml-2 text-emerald-700 dark:text-emerald-400">
                            · Score: {quizScore}/{chapterRecord.payload.practiceQuiz.length}
                          </strong>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {quizSubmitted ? (
                        <button
                          type="button"
                          onClick={() => {
                            setQuizAnswers({});
                            setQuizSubmitted(false);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Retake Quiz
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setQuizSubmitted(true)}
                          className="px-4 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
                        >
                          Submit &amp; Check Score
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {chapterRecord.payload.practiceQuiz.map((q, qIdx) => {
                      const chosen = quizAnswers[qIdx];
                      const isRight = chosen === q.correctIndex;
                      return (
                        <div
                          key={qIdx}
                          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium text-[#0C1322] dark:text-white leading-snug">
                              Q{qIdx + 1}. {q.question}
                            </p>
                            <span className="text-[11px] capitalize text-slate-500 shrink-0">
                              {q.difficulty}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, oi) => {
                              const picked = chosen === oi;
                              let cls =
                                'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1B4D89]';
                              if (quizSubmitted) {
                                if (oi === q.correctIndex) {
                                  cls =
                                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200';
                                } else if (picked) {
                                  cls =
                                    'border-red-400 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200';
                                }
                              } else if (picked) {
                                cls =
                                  'border-[#1B4D89] dark:border-[#E0B44A] bg-[#1B4D89]/10 dark:bg-[#E0B44A]/15 text-[#0C1322] dark:text-white';
                              }
                              return (
                                <button
                                  key={oi}
                                  type="button"
                                  disabled={quizSubmitted}
                                  onClick={() =>
                                    setQuizAnswers((prev) => ({ ...prev, [qIdx]: oi }))
                                  }
                                  className={`text-left p-3 rounded-lg border text-xs transition-colors flex items-center gap-2 cursor-pointer ${cls}`}
                                >
                                  <span className="font-mono font-bold shrink-0">
                                    {String.fromCharCode(65 + oi)}.
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {quizSubmitted && (
                            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1">
                              <p
                                className={`font-semibold inline-flex items-center gap-1 ${
                                  isRight
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-red-600 dark:text-red-400'
                                }`}
                              >
                                {isRight ? (
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                ) : (
                                  <XCircle className="w-3.5 h-3.5" />
                                )}
                                {isRight
                                  ? 'Correct!'
                                  : `Incorrect — Answer is (${String.fromCharCode(65 + q.correctIndex)})`}
                              </p>
                              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                {q.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Quick bilingual info hint */}
      <div className="no-print text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
        <Languages className="w-3.5 h-3.5" />
        <span>
          English and Hindi chapter caches are stored separately in Firestore under{' '}
          <code className="font-mono">chapter_content/&#123;docId&#125;</code>.
        </span>
      </div>
    </div>
  );
}
