import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Loader2,
  Printer,
  RefreshCw,
} from 'lucide-react';
import { findTopicLocation } from '@/data/cbseSyllabus';
import { getFlagshipContent } from '@/data/flagshipContent';
import { fetchStoredTopicContent, saveTopicContentAdmin } from '@/lib/firestoreService';
import { selectQuestionsForTest } from '@/data/questionBank';
import { useAuth } from '@/contexts/AuthContext';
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

type TopicTab = 'detailed' | 'revision' | 'mindmap' | 'visual' | 'books' | 'practice';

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

  const [tab, setTab] = useState<TopicTab>(initialTab);
  const [lang, setLang] = useState<StudyLanguage>(activeLanguage || guestLanguage);
  const [content, setContent] = useState<StoredTopicContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState<'detailed' | 'revision' | 'mindmap' | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Quick practice state
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const practiceQuestions = useMemo(
    () =>
      loc
        ? selectQuestionsForTest({
            classLevel: loc.classLevel,
            subjectId: loc.subject.id,
            topicId: loc.topic.id,
            desiredCount: 5,
          }).questions
        : [],
    [loc],
  );

  useEffect(() => {
    setLang(activeLanguage);
  }, [activeLanguage]);

  useEffect(() => {
    if (!loc) return;
    let active = true;
    setLoading(true);
    setGenError(null);
    setSaveNotice(null);

    const load = async () => {
      try {
        // 1. Check shared Firestore CMS database first (synced across app & website)
        const remote = await fetchStoredTopicContent(loc.topic.id, lang).catch(() => null);
        if (active && remote) {
          setContent(remote);
          setLoading(false);
          return;
        }
        // 2. Fallback to verified bundled flagship content for exact language
        const flagship = getFlagshipContent(loc.topic.id, lang);
        if (active && flagship) {
          setContent(flagship);
          setLoading(false);
          return;
        }
        // 3. Otherwise mark honestly as incomplete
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
        `Generated ${data.wordCount} meaningful words in ${lang === 'hi' ? 'Hindi' : lang === 'hinglish' ? 'Hinglish' : 'English'}.`,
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
      setSaveNotice(`Saved to shared database with status: ${nextStatus.toUpperCase()}.`);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Failed saving to Firestore.');
    }
  };

  const markSectionDone = async (field: 'detailedRead' | 'revisionRead' | 'mindMapExplored' | 'completed') => {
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
        : `Studied ${field === 'revisionRead' ? 'revision notes' : field === 'mindMapExplored' ? 'mind map' : 'detailed notes'}`,
    );
  };

  const detailedCount = content?.detailedWordCount || 0;
  const revisionCount = content?.revisionWordCount || 0;
  const mindMapCount = content?.mindMapWordCount || 0;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb & Header */}
      <div className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800 no-print">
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
            <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
              Class {classLevel} · {subject.name} · Unit {chapter.number}: {chapter.title}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              {topic.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {topic.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
              {(
                [
                  ['en', 'English'],
                  ['hi', 'हिन्दी'],
                  ['hinglish', 'Hinglish'],
                ] as const
              ).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLangChange(code)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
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
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>

        {/* Word-Count Transparency Audit Bar */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tabular-nums pt-2">
          <span>
            Detailed Notes:{' '}
            <strong className={detailedCount >= 1000 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
              {detailedCount} words {detailedCount >= 1000 ? '(Complete)' : '(Incomplete)'}
            </strong>
          </span>
          <span>
            Revision Notes:{' '}
            <strong className={revisionCount >= 1000 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
              {revisionCount} words {revisionCount >= 1000 ? '(Complete)' : '(Incomplete)'}
            </strong>
          </span>
          <span>
            Mind Map:{' '}
            <strong className={mindMapCount >= 1000 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
              {mindMapCount} words {mindMapCount >= 1000 ? '(Complete)' : '(Incomplete)'}
            </strong>
          </span>
          <span>
            Record Status:{' '}
            <strong className="text-[#0C1322] dark:text-white capitalize">
              {content?.status || 'incomplete'}
            </strong>
          </span>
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

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {(
            [
              ['detailed', 'Detailed Notes'],
              ['revision', 'Revision Notes'],
              ['mindmap', 'Mind Map'],
              ['visual', 'Visual Learning'],
              ['books', 'Books'],
              ['practice', 'Practice Questions'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === id
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Surface */}
      {loading ? (
        <div className="py-20 flex items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Loading syllabus material from shared database…</span>
        </div>
      ) : (
        <div className="space-y-8">
          {(tab === 'detailed' || tab === 'revision') && (
            <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10">
              {(tab === 'detailed' ? content?.detailedMarkdown : content?.revisionMarkdown) ? (
                <>
                  <div className="academic-prose text-[#0C1322] dark:text-slate-200">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {tab === 'detailed'
                        ? content?.detailedMarkdown || ''
                        : content?.revisionMarkdown || ''}
                    </ReactMarkdown>
                  </div>
                  <div className="no-print mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Word count: {tab === 'detailed' ? detailedCount : revisionCount} meaningful words
                      {isAdmin && ' · Admin can regenerate or approve in CMS'}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {firebaseUser && (
                        <button
                          type="button"
                          onClick={() =>
                            markSectionDone(tab === 'detailed' ? 'detailedRead' : 'revisionRead')
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          {topicProg?.[tab === 'detailed' ? 'detailedRead' : 'revisionRead']
                            ? 'Recorded as Read'
                            : `Mark ${tab === 'detailed' ? 'Notes' : 'Revision'} Read`}
                        </button>
                      )}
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
                        className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] cursor-pointer"
                      >
                        Start Topic Test
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-12 max-w-xl mx-auto text-center space-y-4">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    Incomplete Content Notice
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    Full {lang === 'hi' ? 'Hindi' : lang === 'hinglish' ? 'Hinglish' : 'English'}{' '}
                    {tab === 'detailed' ? 'Detailed Notes' : 'Revision Notes'} not yet authored in database
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    SatyaRaj ONE never substitutes shortened summaries for complete study notes. Generate full 1,000+ word CBSE-grade content right now using the platform authoring service.
                  </p>
                  <button
                    type="button"
                    disabled={generating !== null}
                    onClick={() => handleGenerate(tab)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {generating === tab ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    {generating === tab
                      ? 'Generating 1,000+ words…'
                      : `Generate Full ${tab === 'detailed' ? 'Detailed Notes' : 'Revision Notes'}`}
                  </button>
                </div>
              )}
            </article>
          )}

          {tab === 'mindmap' && (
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
                        Mark Mind Map Explored
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 max-w-xl mx-auto text-center space-y-4">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    Incomplete Content Notice
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    Interactive Mind Map not yet authored
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Generate a complete 6-branch Mind Map hierarchy with explanatory panels totaling over 1,000 meaningful words in{' '}
                    {lang === 'hi' ? 'Hindi' : lang === 'hinglish' ? 'Hinglish' : 'English'}.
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
                    {generating === 'mindmap' ? 'Generating Mind Map…' : 'Generate Complete Mind Map'}
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'visual' && <InteractiveVisuals topic={topic} />}

          {tab === 'books' && (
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

          {tab === 'practice' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    Topic Practice Check
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Select an answer to verify instantaneously with step-by-step explanations.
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
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
                >
                  Take Full Timed Test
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
                            style = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                          } else if (oIdx === picked) {
                            style = 'border-red-600 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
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
                        <p className={correct ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-red-700 dark:text-red-400 font-semibold'}>
                          {correct ? 'Correct Answer' : `Incorrect — Correct option is ${String.fromCharCode(65 + q.correctIndex)}`}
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
            <div className="no-print flex justify-end pt-2">
              <button
                type="button"
                onClick={() => markSectionDone('completed')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {topicProg?.completed ? 'Topic Marked Complete' : 'Mark Entire Topic Complete'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
