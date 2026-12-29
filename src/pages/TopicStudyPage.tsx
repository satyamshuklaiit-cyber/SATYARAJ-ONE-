import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Loader2,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { findTopicLocation } from '@/data/cbseSyllabus';
import { getFlagshipContent } from '@/data/flagshipContent';
import { fetchStoredTopicContent, saveTopicContentAdmin } from '@/lib/firestoreService';
import { selectQuestionsForTest } from '@/data/questionBank';
import { useAuth } from '@/contexts/AuthContext';
import { useFocus } from '@/contexts/FocusContext';
import { exportChapterAsPdf } from '@/utils/pdfExport';
import {
  MindMapData,
  RouteState,
  StoredTopicContent,
  StudyLanguage,
  countMeaningfulWords,
  countMindMapWords,
} from '@/types/platform';
import { MindMapExplorer } from '@/components/MindMapExplorer';
import { InteractiveVisuals } from '@/components/InteractiveVisuals';
import { EXAM_THEMES, RevisionDiagramCard } from '@/components/RevisionDiagrams';

type TopicTab = 'detailed' | 'revision' | 'mindmap' | 'visual' | 'books' | 'practice';
type LearningMode = 'learn' | 'revision' | 'practice';

function tabToMode(tab: TopicTab): LearningMode {
  if (tab === 'revision' || tab === 'mindmap') return 'revision';
  if (tab === 'practice') return 'practice';
  return 'learn';
}

export function TopicStudyPage({
  topicId,
  initialTab = 'detailed',
  navigate,
}: {
  topicId: string;
  initialTab?: TopicTab;
  navigate: (next: RouteState) => void;
}) {
  const loc = useMemo(() => findTopicLocation(topicId), [topicId]);
  const {
    firebaseUser,
    isAdmin,
    activeLanguage,
    guestLanguage,
    setGuestLanguage,
    updateProfileState,
    progress,
    markTopicProgress,
    bookmarks,
    toggleBookmarkItem,
  } = useAuth();
  const { setActiveClass, recordRecentStudy } = useFocus();

  const [mode, setMode] = useState<LearningMode>(() => tabToMode(initialTab));
  const [learnSub, setLearnSub] = useState<'detailed' | 'visual' | 'books'>(() =>
    initialTab === 'visual' || initialTab === 'books' ? initialTab : 'detailed',
  );
  const [revSub, setRevSub] = useState<'revision' | 'mindmap'>(() =>
    initialTab === 'mindmap' ? 'mindmap' : 'revision',
  );

  const [lang, setLang] = useState<StudyLanguage>(activeLanguage || guestLanguage);
  const [content, setContent] = useState<StoredTopicContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState<'detailed' | 'revision' | 'mindmap' | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    const nextMode = tabToMode(initialTab);
    setMode(nextMode);
    if (initialTab === 'visual' || initialTab === 'books' || initialTab === 'detailed') {
      setLearnSub(initialTab);
    } else if (initialTab === 'revision' || initialTab === 'mindmap') {
      setRevSub(initialTab);
    }
  }, [initialTab, topicId]);

  const practiceQuestions = useMemo(
    () =>
      loc
        ? selectQuestionsForTest({
            classLevel: loc.classLevel,
            subjectId: loc.subject.id,
            topicId: loc.topic.id,
            desiredCount: 8,
          }).questions
        : [],
    [loc],
  );

  useEffect(() => {
    setLang(activeLanguage);
  }, [activeLanguage]);

  // Keep header locked to CBSE Class & record recent study item
  useEffect(() => {
    if (!loc) return;
    setActiveClass(loc.classLevel);
    recordRecentStudy({
      topicId: loc.topic.id,
      subjectId: loc.subject.id,
      chapterId: loc.chapter.id,
      classLevel: loc.classLevel,
      title: loc.topic.title,
      subjectName: loc.subject.name,
      lastMode: mode,
    });
  }, [loc, mode, setActiveClass, recordRecentStudy]);

  useEffect(() => {
    if (!loc) return;
    let active = true;
    setLoading(true);
    setGenError(null);
    setSaveNotice(null);

    const load = async () => {
      try {
        const remote = await fetchStoredTopicContent(loc.topic.id, lang).catch(() => null);
        if (active && remote) {
          setContent(remote);
          setLoading(false);
          return;
        }
        const flagship = getFlagshipContent(loc.topic.id, lang);
        if (active && flagship) {
          setContent(flagship);
          setLoading(false);
          return;
        }
        if (active) {
          setContent({
            topicId: loc.topic.id,
            subjectId: loc.subject.id,
            chapterId: loc.chapter.id,
            classLevel: loc.classLevel,
            language: lang,
            detailedMarkdown: '',
            revisionMarkdown: '',
            detailedWordCount: 0,
            revisionWordCount: 0,
            mindMapWordCount: 0,
            status: 'incomplete',
            updatedBy: 'Unauthored',
            source: 'generated',
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [loc, lang]);

  if (!loc) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 py-16">
        <p className="text-slate-600 dark:text-slate-300">Topic not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'cbse' })}
          className="mt-4 text-sm font-medium text-[#1B4D89] hover:underline cursor-pointer"
        >
          Return to CBSE Hub
        </button>
      </div>
    );
  }

  const { classLevel, subject, chapter, topic } = loc;
  const topicProg = progress[topic.id];
  const isBookmarked = bookmarks.some((b) => b.itemType === 'topic' && b.itemId === topic.id);

  const handleLangChange = async (next: StudyLanguage) => {
    setLang(next);
    if (firebaseUser) {
      await updateProfileState({ language: next }).catch(() => undefined);
    } else {
      setGuestLanguage(next);
    }
  };

  const handleGenerate = async (section: 'detailed' | 'revision' | 'mindmap') => {
    setGenerating(section);
    setGenError(null);
    setSaveNotice(null);
    try {
      const resp = await fetch('/api/content/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classLevel,
          subjectName: subject.name,
          chapterTitle: chapter.title,
          topicTitle: topic.title,
          language: lang,
          section,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setGenError(data.error || 'Could not generate educational content right now.');
        return;
      }

      setContent((prev) => {
        const base: StoredTopicContent = prev || {
          topicId: topic.id,
          subjectId: subject.id,
          chapterId: chapter.id,
          classLevel,
          language: lang,
          detailedMarkdown: '',
          revisionMarkdown: '',
          detailedWordCount: 0,
          revisionWordCount: 0,
          mindMapWordCount: 0,
          status: 'draft',
          updatedBy: firebaseUser?.email || 'Session Draft',
          source: 'generated',
        };
        const updated: StoredTopicContent = { ...base, source: 'generated' };
        if (section === 'detailed') {
          updated.detailedMarkdown = data.markdown || '';
          updated.detailedWordCount = countMeaningfulWords(updated.detailedMarkdown);
        } else if (section === 'revision') {
          updated.revisionMarkdown = data.markdown || '';
          updated.revisionWordCount = countMeaningfulWords(updated.revisionMarkdown);
        } else if (section === 'mindmap') {
          updated.mindMapData = data.mindMap as MindMapData;
          updated.mindMapWordCount = countMindMapWords(updated.mindMapData);
        }
        updated.status =
          updated.detailedWordCount >= 1000 &&
          updated.revisionWordCount >= 1000 &&
          updated.mindMapWordCount >= 1000
            ? 'draft'
            : 'incomplete';
        return updated;
      });
      setSaveNotice(
        `Generated ${data.wordCount} meaningful words in ${
          lang === 'hi' ? 'Hindi' : lang === 'hinglish' ? 'Hinglish' : 'English'
        }.`,
      );
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Network error during content generation.');
    } finally {
      setGenerating(null);
    }
  };

  const handlePublishToFirestore = async () => {
    if (!content || !isAdmin || !firebaseUser) return;
    try {
      const nextStatus =
        content.detailedWordCount >= 1000 &&
        content.revisionWordCount >= 1000 &&
        content.mindMapWordCount >= 1000
          ? 'approved'
          : 'draft';
      await saveTopicContentAdmin({
        ...content,
        status: nextStatus,
        updatedBy: firebaseUser.email || 'Admin',
      });
      setContent((prev) => (prev ? { ...prev, status: nextStatus, source: 'firestore' } : prev));
      setSaveNotice(`Published to shared database (${nextStatus.toUpperCase()}).`);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Failed saving to Firestore.');
    }
  };

  const markSectionDone = async (
    field: 'detailedRead' | 'revisionRead' | 'mindMapExplored' | 'completed',
  ) => {
    if (!firebaseUser) return;
    await markTopicProgress(
      {
        topicId: topic.id,
        subjectId: subject.id,
        chapterId: chapter.id,
        topicTitle: topic.title,
        classLevel,
        detailedRead: field === 'detailedRead' || field === 'completed',
        revisionRead: field === 'revisionRead' || field === 'completed',
        mindMapExplored: field === 'mindMapExplored' || field === 'completed',
        practiceAttempted: false,
        completed: field === 'completed',
        timeSpentMinutes: 10,
      },
      field === 'completed'
        ? `Completed ${topic.title}`
        : `Studied ${
            field === 'revisionRead'
              ? 'revision notes'
              : field === 'mindMapExplored'
                ? 'mind map'
                : 'detailed notes'
          }`,
    );
  };

  const detailedCount = content?.detailedWordCount || 0;
  const revisionCount = content?.revisionWordCount || 0;
  const mindMapCount = content?.mindMapWordCount || 0;
  const hasAnyNotes = Boolean(content?.detailedMarkdown || content?.revisionMarkdown);
  const isPdfReady = detailedCount >= 400 || revisionCount >= 300;
  const answeredPractice = Object.keys(practiceAnswers).length;
  const correctPractice = practiceQuestions.filter(
    (q) => practiceAnswers[q.id] === q.correctIndex,
  ).length;

  const handleDownloadPdf = () => {
    exportChapterAsPdf(`SatyaRaj-ONE-Class${classLevel}-${subject.name}-${topic.title}`);
  };

  return (
    <>
      {/* SCREEN INTERACTIVE WORKSPACE */}
      <div className="screen-only-chapter max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Textbook Header & Toolbar */}
        <header className="space-y-5 pb-6 border-b border-slate-200 dark:border-slate-800 no-print">
          <button
            type="button"
            onClick={() => navigate({ page: 'subject', classLevel, subjectId: subject.id })}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#0C1322] dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {subject.name} (Class {classLevel})
          </button>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium tabular-nums">
                CBSE Class {classLevel} {subject.name} · Code {subject.code} · Chapter {chapter.number}: {chapter.title} · Updated for 2026–27
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
                {topic.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {topic.summary}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">
                {isPdfReady ? (
                  <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                    Complete · PDF Ready
                  </span>
                ) : (
                  <span className="text-amber-700 dark:text-amber-400 font-medium">
                    Under Preparation
                  </span>
                )}
                {' · '}Learn {detailedCount}w · Revision {revisionCount}w · Mind Map {mindMapCount}w
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                {(
                  [
                    ['en', 'EN'],
                    ['hi', 'हिन्दी'],
                    ['hinglish', 'Hinglish'],
                  ] as const
                ).map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLangChange(code)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      lang === code
                        ? 'bg-white dark:bg-slate-800 text-[#0C1322] dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {firebaseUser && (
                <button
                  type="button"
                  onClick={() =>
                    toggleBookmarkItem({
                      itemType: 'topic',
                      itemId: topic.id,
                      title: topic.title,
                      subjectId: subject.id,
                      classLevel,
                      personalNote: '',
                    })
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'border-[#B88A24] bg-[#B88A24]/10 text-[#B88A24]'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {isBookmarked ? 'Saved' : 'Save'}
                </button>
              )}

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={loading}
                title={
                  hasAnyNotes
                    ? 'Opens A4 print-to-PDF sheet with chapter notes, revision points, and practice answer key'
                    : 'Print syllabus outline & practice questions as A4 PDF'
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>
            </div>
          </div>

          {genError && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
              {genError}
            </div>
          )}
          {saveNotice && (
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-300 flex flex-wrap items-center justify-between gap-2">
              <span>{saveNotice}</span>
              {isAdmin && content?.source === 'generated' && (
                <button
                  type="button"
                  onClick={handlePublishToFirestore}
                  className="px-3 py-1 rounded bg-emerald-700 text-white font-semibold cursor-pointer"
                >
                  Publish to Shared DB
                </button>
              )}
            </div>
          )}

          {/* 3-Mode Learning Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1" role="tablist" aria-label="Learning Modes">
            {(
              [
                {
                  id: 'learn' as const,
                  label: '1. Learn Mode',
                  sub: 'Notes · Diagrams · Textbooks',
                  icon: BookOpen,
                },
                {
                  id: 'revision' as const,
                  label: '2. Revision Mode',
                  sub: 'Short Notes · Formulas · Mind Map',
                  icon: Zap,
                },
                {
                  id: 'practice' as const,
                  label: '3. Practice Mode',
                  sub: 'MCQs · Solutions · Timed Test',
                  icon: ClipboardCheck,
                },
              ]
            ).map((item) => {
              const Icon = item.icon;
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(item.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-slate-200 hover:border-[#1B4D89]'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      active ? 'text-[#E0B44A]' : 'text-[#1B4D89] dark:text-[#E0B44A]'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight">{item.label}</p>
                    <p
                      className={`text-[11px] truncate mt-0.5 ${
                        active ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </header>

        {/* Main Content Surface */}
        {loading ? (
          <div className="py-20 flex items-center justify-center gap-3 text-slate-500">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Loading chapter textbook…</span>
          </div>
        ) : (
          <div className="space-y-6">
            {/* ===============================================================
                MODE 1: LEARN MODE
            =============================================================== */}
            {mode === 'learn' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['detailed', 'Chapter Notes & Explanations'],
                      ['visual', 'Labelled Diagrams & Visuals'],
                      ['books', 'NCERT & Textbook References'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setLearnSub(id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        learnSub === id
                          ? 'bg-[#1B4D89] border-[#1B4D89] text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {learnSub === 'detailed' && (
                  <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10">
                    {content?.detailedMarkdown ? (
                      <>
                        <div className="academic-prose text-[#0C1322] dark:text-slate-200">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {content.detailedMarkdown}
                          </ReactMarkdown>
                        </div>
                        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {detailedCount} words · CBSE Class {classLevel} ({subject.code})
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {firebaseUser && (
                              <button
                                type="button"
                                onClick={() => markSectionDone('detailedRead')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                {topicProg?.detailedRead ? 'Notes Read' : 'Mark Notes Read'}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setMode('revision')}
                              className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              Next: Revision Mode →
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="py-12 max-w-xl mx-auto text-center space-y-4">
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                          Under Preparation
                        </p>
                        <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                          Full {lang === 'hi' ? 'Hindi' : lang === 'hinglish' ? 'Hinglish' : 'English'} Chapter Notes are not yet published
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          We never replace full chapters with placeholder summaries. Generate structured, syllabus-aligned chapter notes now, or switch to Revision / Practice Mode.
                        </p>
                        <button
                          type="button"
                          disabled={generating !== null}
                          onClick={() => handleGenerate('detailed')}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {generating === 'detailed' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <RefreshCw className="w-4 h-4" />
                          )}
                          {generating === 'detailed' ? 'Generating Chapter Notes…' : 'Generate Complete Chapter Notes'}
                        </button>
                      </div>
                    )}
                  </article>
                )}

                {learnSub === 'visual' && <InteractiveVisuals topic={topic} />}

                {learnSub === 'books' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {subject.books.map((book) => (
                      <div
                        key={book.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
                            {book.type}
                          </p>
                          <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                            {book.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {book.description}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                          Publisher: {book.publisher} · {book.chaptersCovered}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ===============================================================
                MODE 2: REVISION MODE
            =============================================================== */}
            {mode === 'revision' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['revision', '1-Page Short Notes & Formulas'],
                      ['mindmap', 'Interactive Mind Map'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setRevSub(id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        revSub === id
                          ? 'bg-[#1B4D89] border-[#1B4D89] text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {revSub === 'revision' && (
                  <div className="space-y-5">
                    <RevisionDiagramCard
                      subject={subject.name}
                      chapter={`${chapter.title}: ${topic.title}`}
                      examTheme={EXAM_THEMES.CBSE}
                    />
                    <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10">
                    {content?.revisionMarkdown ? (
                      <>
                        <div className="academic-prose text-[#0C1322] dark:text-slate-200">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {content.revisionMarkdown}
                          </ReactMarkdown>
                        </div>
                        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {revisionCount} words · Exam-morning revision sheet
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {firebaseUser && (
                              <button
                                type="button"
                                onClick={() => markSectionDone('revisionRead')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                {topicProg?.revisionRead ? 'Revision Done' : 'Mark Revision Done'}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setMode('practice')}
                              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] cursor-pointer"
                            >
                              Next: Practice Mode →
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="py-12 max-w-xl mx-auto text-center space-y-4">
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                          Under Preparation
                        </p>
                        <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                          Formula &amp; Short Revision Sheet not yet authored
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          Generate a crisp exam-morning revision sheet covering definitions, formulas, dates, and common exam traps.
                        </p>
                        <button
                          type="button"
                          disabled={generating !== null}
                          onClick={() => handleGenerate('revision')}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {generating === 'revision' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <RefreshCw className="w-4 h-4" />
                          )}
                          {generating === 'revision' ? 'Generating Revision Sheet…' : 'Generate Revision Sheet'}
                        </button>
                      </div>
                    )}
                  </article>
                  </div>
                )}

                {revSub === 'mindmap' && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                    {content?.mindMapData ? (
                      <div className="space-y-6">
                        <MindMapExplorer data={content.mindMapData} />
                        {firebaseUser && (
                          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                            <button
                              type="button"
                              onClick={() => markSectionDone('mindMapExplored')}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              {topicProg?.mindMapExplored ? 'Mind Map Explored' : 'Mark Mind Map Explored'}
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="py-12 max-w-xl mx-auto text-center space-y-4">
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                          Under Preparation
                        </p>
                        <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                          Interactive Mind Map not yet authored
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          Generate a 6-branch structured Mind Map for quick visual recall before exams.
                        </p>
                        <button
                          type="button"
                          disabled={generating !== null}
                          onClick={() => handleGenerate('mindmap')}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {generating === 'mindmap' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <RefreshCw className="w-4 h-4" />
                          )}
                          {generating === 'mindmap' ? 'Generating Mind Map…' : 'Generate Mind Map'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ===============================================================
                MODE 3: PRACTICE MODE
            =============================================================== */}
            {mode === 'practice' && (
              <div className="space-y-5">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                      Chapter Practice &amp; Board Check
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                      Select an option to check your answer immediately with explanation.
                      {answeredPractice > 0 && (
                        <strong className="ml-2 text-[#1B4D89] dark:text-[#E0B44A]">
                          Score so far: {correctPractice}/{answeredPractice}
                        </strong>
                      )}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      PYQ note: Verified board &amp; exam-pattern tags are shown on every question below.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'tests',
                        classLevel,
                        subjectId: subject.id,
                        topicId: topic.id,
                      })
                    }
                    className="px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Start Timed Test (10 / 20 / 50 Q)
                  </button>
                </div>

                {practiceQuestions.map((q, idx) => {
                  const picked = practiceAnswers[q.id];
                  const answered = picked !== undefined;
                  const correct = picked === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        Question {idx + 1} · {q.examTag} · {q.difficulty}
                      </p>
                      <p className="text-base font-medium text-[#0C1322] dark:text-white leading-relaxed">
                        {q.prompt}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.options.map((opt, oIdx) => {
                          let style =
                            'border-slate-200 dark:border-slate-700 hover:border-[#1B4D89] text-slate-800 dark:text-slate-200';
                          if (answered) {
                            if (oIdx === q.correctIndex) {
                              style =
                                'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                            } else if (oIdx === picked) {
                              style =
                                'border-red-600 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setPracticeAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${style}`}
                            >
                              <span className="font-mono font-semibold mr-2">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-sm">
                          <p
                            className={
                              correct
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : 'text-red-700 dark:text-red-400 font-semibold'
                            }
                          >
                            {correct
                              ? 'Correct Answer'
                              : `Incorrect — Correct option is ${String.fromCharCode(65 + q.correctIndex)}`}
                          </p>
                          <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {firebaseUser && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => markSectionDone('completed')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {topicProg?.completed ? 'Chapter Topic Marked Complete' : 'Mark Topic Complete'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PRINT-ONLY CLEAN A4 CHAPTER PDF SHEET (used by Download PDF) */}
      <div className="print-only-sheet text-slate-900">
        <div className="border-b-2 border-[#0C1322] pb-4 mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            SATYARAJ ONE · One Nation. One Lakshya. One Future. · satyarajone.in
          </p>
          <h1 className="font-editorial text-2xl font-bold mt-1">{topic.title}</h1>
          <p className="text-xs text-slate-600 mt-1">
            CBSE Class {classLevel} {subject.name} (Code {subject.code}) · Chapter {chapter.number}: {chapter.title} · Updated for 2026–27
          </p>
        </div>

        <section className="mb-6">
          <h2 className="text-base font-bold border-b border-slate-300 pb-1 mb-2">
            Chapter Overview
          </h2>
          <p className="text-sm leading-relaxed">{topic.summary}</p>
        </section>

        {content?.detailedMarkdown && (
          <section className="mb-6">
            <h2 className="text-base font-bold border-b border-slate-300 pb-1 mb-3">
              1. Detailed Chapter Notes
            </h2>
            <div className="academic-prose text-xs leading-relaxed">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content.detailedMarkdown}
              </ReactMarkdown>
            </div>
          </section>
        )}

        {content?.revisionMarkdown && (
          <section className="print-break-before mb-6">
            <h2 className="text-base font-bold border-b border-slate-300 pb-1 mb-3">
              2. Quick Revision &amp; Formula Sheet
            </h2>
            <div className="academic-prose text-xs leading-relaxed">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content.revisionMarkdown}
              </ReactMarkdown>
            </div>
          </section>
        )}

        {content?.mindMapData && (
          <section className="print-avoid-break mb-6">
            <h2 className="text-base font-bold border-b border-slate-300 pb-1 mb-3">
              3. Chapter Mind Map Outline
            </h2>
            <p className="text-xs font-semibold mb-1">{content.mindMapData.centralTitle}</p>
            <p className="text-xs text-slate-600 mb-2">{content.mindMapData.overview}</p>
            <ul className="space-y-2 text-xs pl-4 list-disc">
              {content.mindMapData.branches.map((branch) => (
                <li key={branch.id}>
                  <strong>{branch.title}:</strong> {branch.summary}
                  {branch.children.length > 0 && (
                    <ul className="pl-4 list-circle mt-1 space-y-0.5">
                      {branch.children.map((ch) => (
                        <li key={ch.id}>
                          <strong>{ch.label}</strong> — {ch.explanation}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {practiceQuestions.length > 0 && (
          <section className="print-break-before">
            <h2 className="text-base font-bold border-b border-slate-300 pb-1 mb-3">
              4. Practice Questions &amp; Answer Key
            </h2>
            <ol className="space-y-3 text-xs list-decimal pl-5">
              {practiceQuestions.map((q) => (
                <li key={q.id} className="print-avoid-break">
                  <p className="font-semibold">{q.prompt}</p>
                  <p className="text-slate-700 mt-0.5">
                    {q.options
                      .map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt}`)
                      .join('   ')}
                  </p>
                  <p className="text-slate-600 mt-0.5">
                    <strong>Answer:</strong> {String.fromCharCode(65 + q.correctIndex)}. {q.explanation}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </>
  );
}
