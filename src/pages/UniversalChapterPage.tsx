import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Flame,
  Layers,
  ListChecks,
  Network,
  Printer,
  RotateCcw,
  Sparkles,
  Target,
  Timer,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLanguage } from '@/contexts/LanguageContext';
import { UniversalChapter } from '@/types/universalChapter';
import {
  fetchFirestoreUniversalChapters,
  fetchUniversalChapterById,
  getAllCachedUniversalChapters,
} from '@/lib/universalChapterService';
import {
  addMistakesToBank,
  getFlashcardStates,
  getSpacedRevisions,
  getUniversalBookmarks,
  recordChapterStudied,
  setFlashcardState,
  toggleUniversalBookmark,
} from '@/lib/studyProgressStore';
import { FloatingMindmapCanvas } from '@/components/FloatingMindmapCanvas';
import { MathText } from '@/components/MathText';
import { exportChapterAsPdf } from '@/utils/pdfExport';
import { RoutePath } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';
import {
  syncMistakesBatchToCloud,
  syncRevisionToCloud,
  syncUniversalBookmarkToCloud,
} from '@/lib/universalCloudSync';
import { logActivity } from '@/lib/firestoreService';

type TabId =
  | 'overview'
  | 'mindmap'
  | 'notes'
  | 'flashcards'
  | 'pyqs'
  | 'quiz'
  | 'highyield';

export function UniversalChapterPage({
  chapterId,
  onNavigate,
}: {
  chapterId?: string;
  onNavigate: (path: RoutePath, opts?: { universalChapterId?: string }) => void;
}) {
  const { lang, setLang, t } = useLanguage();
  const { firebaseUser } = useAuth();
  const [availableChapters, setAvailableChapters] = useState<UniversalChapter[]>(() =>
    getAllCachedUniversalChapters(),
  );
  const [chapter, setChapter] = useState<UniversalChapter | null>(() => {
    const all = getAllCachedUniversalChapters();
    return all.find((c) => c.id === chapterId) || all[0] || null;
  });
  const [loading, setLoading] = useState(false);

  // Reader bar controls
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [fontScale, setFontScale] = useState<number>(100);
  const [bookmarked, setBookmarked] = useState(false);

  // Tab 3: Smart notes sub-toggle
  const [notesMode, setNotesMode] = useState<'detailed' | 'onepage'>('detailed');

  // Tab 4: Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardStates, setCardStates] = useState<Record<string, 'know' | 'revise'>>({});

  // Tab 5: PYQs filters
  const [pyqYearFilter, setPyqYearFilter] = useState<string>('ALL');
  const [pyqAnswers, setPyqAnswers] = useState<Record<string, number>>({});

  // Tab 6: Quiz state
  const [quizDifficulty, setQuizDifficulty] = useState<'ALL' | 'Easy' | 'Medium' | 'Hard'>('ALL');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizSeconds, setQuizSeconds] = useState(0);
  const [quizRunning, setQuizRunning] = useState(false);
  const [savedMistakeCount, setSavedMistakeCount] = useState(0);

  // Tab 7: High-yield reveal toggles
  const [revealedHy, setRevealedHy] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    fetchFirestoreUniversalChapters().then((list) => {
      if (active) setAvailableChapters(list);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const targetId = chapterId || getAllCachedUniversalChapters()[0]?.id;
    if (!targetId) return;
    setLoading(true);
    fetchUniversalChapterById(targetId).then((loaded) => {
      if (!active) return;
      const resolved = loaded || getAllCachedUniversalChapters()[0] || null;
      setChapter(resolved);
      setLoading(false);
      setActiveTab('overview');
      setCardIdx(0);
      setIsFlipped(false);
      setPyqYearFilter('ALL');
      setPyqAnswers({});
      setQuizAnswers({});
      setQuizSubmitted(false);
      setQuizSeconds(0);
      setQuizRunning(false);
      setSavedMistakeCount(0);
      setRevealedHy({});
      if (resolved) {
        setBookmarked(getUniversalBookmarks().includes(resolved.id));
        setCardStates(getFlashcardStates(resolved.id));
        recordChapterStudied({
          chapterId: resolved.id,
          chapterTitle: resolved.chapterTitle.en,
          exam: resolved.exam,
          subject: resolved.subject,
        });
        if (firebaseUser) {
          const existingRev = getSpacedRevisions().find((r) => r.chapterId === resolved.id);
          if (existingRev) {
            syncRevisionToCloud(existingRev).catch(() => undefined);
          }
          logActivity(firebaseUser.uid, {
            kind: 'note',
            title: `Studied ${resolved.chapterTitle.en}`,
            subtitle: `${resolved.exam} · ${resolved.subject}`,
            durationMinutes: 5,
          }).catch(() => undefined);
        }
      }
    });
    return () => {
      active = false;
    };
  }, [chapterId, firebaseUser]);

  // Keep bookmark badge in sync when cloud hydration completes after login
  useEffect(() => {
    const syncBm = () => {
      if (chapter) setBookmarked(getUniversalBookmarks().includes(chapter.id));
    };
    window.addEventListener('sr1:progress-updated', syncBm);
    return () => window.removeEventListener('sr1:progress-updated', syncBm);
  }, [chapter]);

  // Quiz live timer
  useEffect(() => {
    if (activeTab !== 'quiz' || quizSubmitted || !quizRunning) return;
    const timer = window.setInterval(() => setQuizSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [activeTab, quizSubmitted, quizRunning]);

  const pyqYears = useMemo(() => {
    if (!chapter) return ['ALL'];
    const years = Array.from(new Set(chapter.pyqs.map((p) => String(p.year)))).sort(
      (a, b) => Number(b) - Number(a),
    );
    return ['ALL', ...years];
  }, [chapter]);

  const filteredPyqs = useMemo(() => {
    if (!chapter) return [];
    return pyqYearFilter === 'ALL'
      ? chapter.pyqs
      : chapter.pyqs.filter((p) => String(p.year) === pyqYearFilter);
  }, [chapter, pyqYearFilter]);

  const filteredQuiz = useMemo(() => {
    if (!chapter) return [];
    return quizDifficulty === 'ALL'
      ? chapter.quiz
      : chapter.quiz.filter((q) => q.difficulty === quizDifficulty);
  }, [chapter, quizDifficulty]);

  const handleToggleBookmark = () => {
    if (!chapter) return;
    const active = toggleUniversalBookmark(chapter.id);
    setBookmarked(active);
    syncUniversalBookmarkToCloud(
      {
        chapterId: chapter.id,
        chapterTitle: chapter.chapterTitle.en,
        exam: chapter.exam,
        subject: chapter.subject,
      },
      active,
    ).catch(() => undefined);
  };

  const handleFlashcardMark = (status: 'know' | 'revise') => {
    if (!chapter) return;
    const card = chapter.flashcards[cardIdx];
    if (!card) return;
    setFlashcardState(chapter.id, card.id, status);
    setCardStates((prev) => ({ ...prev, [card.id]: status }));
    setIsFlipped(false);
    setCardIdx((i) => (i + 1) % chapter.flashcards.length);
  };

  const handleQuizSubmit = () => {
    if (!chapter) return;
    setQuizSubmitted(true);
    setQuizRunning(false);
    const mistakes = chapter.quiz
      .filter((q) => quizAnswers[q.id] !== q.correctIndex)
      .map((q) => {
        const picked = quizAnswers[q.id];
        return {
          id: `quiz_${chapter.id}_${q.id}`,
          exam: chapter.exam,
          subject: chapter.subject,
          chapterId: chapter.id,
          chapterTitle: chapter.chapterTitle.en,
          questionText: lang === 'hi' ? q.question.hi : q.question.en,
          options: q.options.map((o) => (lang === 'hi' ? o.hi : o.en)),
          correctIndex: q.correctIndex,
          selectedIndex: typeof picked === 'number' ? picked : null,
          explanation: lang === 'hi' ? q.explanation.hi : q.explanation.en,
          status: (typeof picked === 'number' ? 'wrong' : 'unattempted') as 'wrong' | 'unattempted',
          resolved: false,
          personalNote: '',
          savedAtMs: Date.now(),
        };
      });
    addMistakesToBank(mistakes);
    syncMistakesBatchToCloud(mistakes).catch(() => undefined);
    setSavedMistakeCount(mistakes.length);
  };

  const handleSingleQuizAnswer = (qId: string, optionIdx: number) => {
    if (quizSubmitted) return;
    if (!quizRunning) setQuizRunning(true);
    setQuizAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  if (loading || !chapter) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-block w-8 h-8 rounded-full border-4 border-[#4F46E5] border-t-transparent animate-spin mb-3" />
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t('Loading interactive chapter...', 'इंटरैक्टिव अध्याय लोड हो रहा है...')}
        </p>
      </div>
    );
  }

  const knownCount = chapter.flashcards.filter((c) => cardStates[c.id] === 'know').length;
  const activeCard = chapter.flashcards[cardIdx];

  const quizScoreStats = (() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    for (const q of chapter.quiz) {
      const picked = quizAnswers[q.id];
      if (typeof picked !== 'number') skipped++;
      else if (picked === q.correctIndex) correct++;
      else wrong++;
    }
    const marks =
      correct * chapter.markingScheme.positive - wrong * chapter.markingScheme.negative;
    return {
      correct,
      wrong,
      skipped,
      marks: Number(marks.toFixed(2)),
      maxMarks: chapter.quiz.length * chapter.markingScheme.positive,
    };
  })();

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const tabs: Array<{ id: TabId; labelEn: string; labelHi: string; icon: React.ReactNode }> = [
    { id: 'overview', labelEn: 'Overview', labelHi: 'सारांश', icon: <Target className="w-4 h-4" /> },
    { id: 'mindmap', labelEn: 'Mindmap', labelHi: 'माइंडमैप', icon: <Network className="w-4 h-4" /> },
    { id: 'notes', labelEn: 'Smart Notes', labelHi: 'स्मार्ट नोट्स', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'flashcards', labelEn: 'Flashcards', labelHi: 'फ्लैशकार्ड', icon: <Layers className="w-4 h-4" /> },
    { id: 'pyqs', labelEn: 'PYQs', labelHi: 'पिछले प्रश्न', icon: <FileText className="w-4 h-4" /> },
    { id: 'quiz', labelEn: `Quiz (${chapter.quiz.length})`, labelHi: `क्विज़ (${chapter.quiz.length})`, icon: <ListChecks className="w-4 h-4" /> },
    { id: 'highyield', labelEn: 'High-Yield', labelHi: 'हाई-यील्ड', icon: <Flame className="w-4 h-4" /> },
  ];

  const readerFontStyle = { fontSize: `${fontScale}%` };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Floating Sticky Chapter Reader Bar */}
      <div className="sticky top-[106px] sm:top-[114px] z-30 mb-4 no-print">
        <div className="glass-dock rounded-2xl px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider shrink-0">
              {chapter.exam}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
              {lang === 'hi' ? chapter.chapterTitle.hi : chapter.chapterTitle.en}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* EN / HI Switch */}
            <div className="inline-flex rounded-full bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200/80 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                हि
              </button>
            </div>

            {/* Font size A- / A+ */}
            <div className="hidden sm:inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-1 py-0.5">
              <button
                type="button"
                onClick={() => setFontScale((s) => Math.max(88, s - 8))}
                className="px-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:text-[#4F46E5] cursor-pointer"
                aria-label="Decrease font size"
              >
                A−
              </button>
              <span className="text-[10px] font-mono text-slate-400 px-0.5">{fontScale}%</span>
              <button
                type="button"
                onClick={() => setFontScale((s) => Math.min(128, s + 8))}
                className="px-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:text-[#4F46E5] cursor-pointer"
                aria-label="Increase font size"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${
                bookmarked
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-[#F59E0B]'
                  : 'hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
              aria-label="Bookmark chapter"
            >
              {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => exportChapterAsPdf(`${chapter.exam}-${chapter.chapterTitle.en}`)}
              className="p-1.5 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              aria-label="Print or save PDF"
              title={t('Print / Save PDF', 'प्रिंट / PDF सहेजें')}
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Chapter Switcher Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 no-print">
        {availableChapters.map((item) => {
          const active = item.id === chapter.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate('universal-chapter', { universalChapterId: item.id })}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                active
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5] shadow-md shadow-indigo-500/20'
                  : 'bg-white/75 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 border-slate-200/80 dark:border-slate-700 hover:border-[#4F46E5]/50'
              }`}
            >
              {item.exam} · {item.subject}
            </button>
          );
        })}
      </div>

      {/* Chapter Hero Card */}
      <div className="glass-card p-6 sm:p-7 mb-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2">
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300">
            {chapter.exam} · {chapter.stageOrClass}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {lang === 'hi' ? chapter.subjectHi : chapter.subject}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#10B981]">
            {chapter.markingScheme.label}
          </span>
          {chapter.source === 'firestore' && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-[#F59E0B]">
              <Sparkles className="w-3 h-3 inline mr-1" />
              {t('Verified Cloud Chapter', 'क्लाउड से लोड')}
            </span>
          )}
        </div>
        <h1 className={`font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight ${lang === 'hi' ? 'font-hindi' : ''}`}>
          Ch {chapter.chapterNumber}: {lang === 'hi' ? chapter.chapterTitle.hi : chapter.chapterTitle.en}
        </h1>
      </div>

      {/* 7-Tab Floating Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-5 no-print">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-500/25 -translate-y-0.5'
                  : 'bg-white/80 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 text-slate-700 dark:text-slate-200 hover:border-[#4F46E5]/50'
              }`}
            >
              {tab.icon}
              <span>{lang === 'hi' ? tab.labelHi : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Area */}
      <div style={readerFontStyle} className={`${lang === 'hi' ? 'font-hindi' : ''} animate-glass-in`}>
        {/* TAB 1: OVERVIEW & WEIGHTAGE */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 glass-card p-6 space-y-5">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300 mb-3">
                  {t('3-Line Chapter Hook', 'अध्याय का 3-पंक्ति सार')}
                </h2>
                <div className="space-y-2.5">
                  {chapter.overview.hook.map((line, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-700/60"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#4F46E5] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                        <MathText text={lang === 'hi' ? line.hi : line.en} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  {t('Prerequisites', 'आवश्यक पूर्व-ज्ञान')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {chapter.overview.prerequisites.map((pre, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-200/60 dark:border-indigo-900/50 text-xs font-medium text-indigo-900 dark:text-indigo-200"
                    >
                      {lang === 'hi' ? pre.hi : pre.en}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('notes')}
                  className="px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {t('Read Smart Notes →', 'स्मार्ट नोट्स पढ़ें →')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {t('Start Practice Quiz', 'अभ्यास क्विज़ शुरू करें')}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 glass-card p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#F59E0B] mb-2">
                  {t('Exam Weightage Trend', 'परीक्षा वेटेज रुझान')}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {lang === 'hi' ? chapter.overview.weightageSummary.hi : chapter.overview.weightageSummary.en}
                </p>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chapter.overview.weightageTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid rgba(79,70,229,0.2)',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="questionsOrMarks" fill="#4F46E5" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE MINDMAP */}
        {activeTab === 'mindmap' && (
          <FloatingMindmapCanvas
            rootLabel={lang === 'hi' ? chapter.mindmap.root.hi : chapter.mindmap.root.en}
            branches={chapter.mindmap.branches}
            lang={lang}
            onPrint={() => exportChapterAsPdf(`${chapter.exam}-Mindmap-${chapter.chapterTitle.en}`)}
          />
        )}

        {/* TAB 3: SMART NOTES */}
        {activeTab === 'notes' && (
          <div className="space-y-5">
            <div className="inline-flex rounded-xl glass-card p-1 gap-1">
              <button
                type="button"
                onClick={() => setNotesMode('detailed')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  notesMode === 'detailed'
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {t('Detailed Concept Cards', 'विस्तृत कॉन्सेप्ट कार्ड्स')}
              </button>
              <button
                type="button"
                onClick={() => setNotesMode('onepage')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  notesMode === 'onepage'
                    ? 'bg-[#F59E0B] text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {t('1-Page Last-Minute Revision Sheet', '1-पेज अंतिम समय रिवीज़न शीट')}
              </button>
            </div>

            {notesMode === 'detailed' ? (
              <div className="grid md:grid-cols-2 gap-4">
                {chapter.smartNotes.detailedCards.map((card) => (
                  <div key={card.id} className="glass-card p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {lang === 'hi' ? card.heading.hi : card.heading.en}
                      </h3>
                      {card.tag && (
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300 text-[10px] font-bold">
                          {lang === 'hi' ? card.tag.hi : card.tag.en}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      <MathText text={lang === 'hi' ? card.body.hi : card.body.en} />
                    </p>
                    {card.equation && <MathText text={`$$${card.equation}$$`} />}
                    <div className="p-3 rounded-xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/50 text-xs text-emerald-950 dark:text-emerald-200">
                      <strong className="font-bold">{t('Example:', 'उदाहरण:')}</strong>{' '}
                      <MathText text={lang === 'hi' ? card.example.hi : card.example.en} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300 mb-3">
                    {t('Core Formulas / Rules', 'मुख्य सूत्र / नियम')}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {chapter.smartNotes.onePageSheet.formulas.map((f, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-900 text-white border border-slate-700"
                      >
                        <p className="text-[11px] font-semibold text-indigo-300 mb-1">
                          {lang === 'hi' ? f.label.hi : f.label.en}
                        </p>
                        <div className="text-sm text-amber-300 font-mono">
                          <MathText text={f.expr.includes('$') ? f.expr : `$${f.expr}$`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2">
                      {t('Exceptions & Exam Traps', 'अपवाद और परीक्षा ट्रैप')}
                    </h3>
                    <ul className="space-y-2">
                      {chapter.smartNotes.onePageSheet.exceptionsOrTraps.map((ex, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-sm p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-900/50 text-rose-950 dark:text-rose-200"
                        >
                          <MathText text={lang === 'hi' ? ex.hi : ex.en} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#F59E0B] mb-2">
                      {t('Key Dates / Constants / Facts', 'महत्वपूर्ण तिथियाँ / नियतांक')}
                    </h3>
                    <ul className="space-y-2">
                      {chapter.smartNotes.onePageSheet.datesOrConstants.map((dt, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-sm p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50 text-amber-950 dark:text-amber-200"
                        >
                          <MathText text={lang === 'hi' ? dt.hi : dt.en} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-3">
                    {t('Quick Comparison Table', 'त्वरित तुलना तालिका')}
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                        <tr>
                          {chapter.smartNotes.onePageSheet.comparisonHeaders.map((h, i) => (
                            <th key={i} className="px-4 py-2.5 font-bold">
                              {lang === 'hi' ? h.hi : h.en}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70 dark:divide-slate-700/70">
                        {chapter.smartNotes.onePageSheet.comparisonRows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white/70 dark:bg-slate-900/40">
                            <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                              {lang === 'hi' ? row.label.hi : row.label.en}
                            </td>
                            <td className="px-4 py-2.5 text-slate-700 dark:text-slate-200">
                              <MathText text={lang === 'hi' ? row.colA.hi : row.colA.en} />
                            </td>
                            <td className="px-4 py-2.5 text-slate-700 dark:text-slate-200">
                              <MathText text={lang === 'hi' ? row.colB.hi : row.colB.en} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: ACTIVE RECALL 3D FLIP FLASHCARDS */}
        {activeTab === 'flashcards' && activeCard && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {t(`Card ${cardIdx + 1} of ${chapter.flashcards.length}`, `कार्ड ${cardIdx + 1} / ${chapter.flashcards.length}`)}
              </span>
              <span className="font-bold text-[#10B981]">
                {t(`Mastered: ${knownCount}/${chapter.flashcards.length}`, `याद हुए: ${knownCount}/${chapter.flashcards.length}`)}
              </span>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#10B981] h-full transition-all duration-300"
                style={{ width: `${(knownCount / Math.max(1, chapter.flashcards.length)) * 100}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              className="w-full text-left flip-perspective block cursor-pointer"
            >
              <div className={`flip-card-inner relative h-72 sm:h-80 ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Front */}
                <div className="flip-card-face absolute inset-0 glass-card p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300 text-[11px] font-bold">
                      {lang === 'hi' ? activeCard.tag.hi : activeCard.tag.en}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {t('Tap to flip', 'उत्तर देखने के लिए दबाएँ')}
                    </span>
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-center text-slate-900 dark:text-white leading-snug">
                    <MathText text={lang === 'hi' ? activeCard.front.hi : activeCard.front.en} />
                  </p>
                  <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {t('ACTIVE RECALL QUESTION', 'सक्रिय स्मरण प्रश्न')}
                  </p>
                </div>

                {/* Back */}
                <div className="flip-card-face flip-card-back absolute inset-0 rounded-2xl bg-[#4F46E5] text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-indigo-100 text-[11px] font-bold">
                      {t('ANSWER', 'सही उत्तर')}
                    </span>
                    <span className="text-[11px] text-indigo-200">
                      {t('Tap to flip back', 'वापस पलटें')}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-medium text-center leading-relaxed">
                    <MathText text={lang === 'hi' ? activeCard.back.hi : activeCard.back.en} />
                  </p>
                  <p className="text-center text-[11px] uppercase tracking-wider text-indigo-200 font-semibold">
                    {t('Mark below for spaced recall', 'नीचे अपनी समझ चिह्नित करें')}
                  </p>
                </div>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleFlashcardMark('revise')}
                className="py-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-bold text-sm hover:bg-amber-100 dark:hover:bg-amber-950/70 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {t('Revise Again', 'फिर से दोहराएँ')}
              </button>
              <button
                type="button"
                onClick={() => handleFlashcardMark('know')}
                className="py-3.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {t('Know It', 'याद हो गया')}
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: TOPIC-WISE PYQs */}
        {activeTab === 'pyqs' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {pyqYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setPyqYearFilter(yr)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    pyqYearFilter === yr
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {yr === 'ALL' ? t('All Years', 'सभी वर्ष') : yr}
                </button>
              ))}
            </div>

            {filteredPyqs.map((pyq, i) => {
              const picked = pyqAnswers[pyq.id];
              return (
                <div key={pyq.id} className="glass-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300 text-[11px] font-bold">
                      {pyq.examTag}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                      Q{i + 1} · {pyq.year}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                    <MathText text={lang === 'hi' ? pyq.question.hi : pyq.question.en} />
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {pyq.options.map((opt, idx) => {
                      const isCorrect = idx === pyq.correctIndex;
                      let cls =
                        'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 hover:border-[#4F46E5]';
                      if (typeof picked === 'number') {
                        if (isCorrect) cls = 'border-[#10B981] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                        else if (picked === idx) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setPyqAnswers((prev) => ({ ...prev, [pyq.id]: idx }))}
                          className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${cls}`}
                        >
                          <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                          <MathText text={lang === 'hi' ? opt.hi : opt.en} />
                        </button>
                      );
                    })}
                  </div>
                  {typeof picked === 'number' && (
                    <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
                      <p className="text-slate-800 dark:text-slate-100">
                        <strong className="text-[#10B981]">{t('Step-by-Step Solution:', 'चरणबद्ध हल:')}</strong>{' '}
                        <MathText text={lang === 'hi' ? pyq.solution.hi : pyq.solution.en} />
                      </p>
                      <p className="text-slate-600 dark:text-slate-300">
                        <strong className="text-[#F59E0B]">{t('Why other options fail:', 'अन्य विकल्प क्यों गलत हैं:')}</strong>{' '}
                        <MathText text={lang === 'hi' ? pyq.distractorNote.hi : pyq.distractorNote.en} />
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 6: CHAPTER PRACTICE QUIZ (15+ MCQs) */}
        {activeTab === 'quiz' && (
          <div className="space-y-5">
            <div className="glass-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', 'Easy', 'Medium', 'Hard'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setQuizDifficulty(lvl)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      quizDifficulty === lvl
                        ? 'bg-[#4F46E5] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lvl === 'ALL' ? t('All', 'सभी') : lvl}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-slate-950 text-amber-300 font-mono text-xs font-bold tabular-nums">
                  <Timer className="w-3.5 h-3.5" />
                  {formatTimer(quizSeconds)}
                </span>
                {!quizSubmitted ? (
                  <button
                    type="button"
                    onClick={handleQuizSubmit}
                    className="px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-bold shadow-md cursor-pointer"
                  >
                    {t('Submit Quiz', 'क्विज़ जमा करें')}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                      setQuizSeconds(0);
                      setQuizRunning(false);
                      setSavedMistakeCount(0);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold cursor-pointer"
                  >
                    {t('Retry Quiz', 'पुनः प्रयास')}
                  </button>
                )}
              </div>
            </div>

            {quizSubmitted && (
              <div className="glass-card p-6 border-2 border-[#4F46E5]/30 animate-glass-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {t('Quiz Result:', 'क्विज़ परिणाम:')} {quizScoreStats.marks} / {quizScoreStats.maxMarks}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {t(
                        `${quizScoreStats.correct} Correct · ${quizScoreStats.wrong} Wrong · ${quizScoreStats.skipped} Unattempted (${chapter.markingScheme.label})`,
                        `${quizScoreStats.correct} सही · ${quizScoreStats.wrong} गलत · ${quizScoreStats.skipped} छूटे हुए`,
                      )}
                    </p>
                  </div>
                  {savedMistakeCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onNavigate('mistake-bank')}
                      className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md cursor-pointer shrink-0"
                    >
                      {t(`Review ${savedMistakeCount} in Mistake Bank →`, `${savedMistakeCount} प्रश्न मिस्टेक बैंक में देखें →`)}
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {filteredQuiz.map((q, idx) => {
                const picked = quizAnswers[q.id];
                const diffColor =
                  q.difficulty === 'Easy'
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                    : q.difficulty === 'Medium'
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                      : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300';
                return (
                  <div key={q.id} className="glass-card p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        Q{idx + 1} · {lang === 'hi' ? q.topicTag.hi : q.topicTag.en}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${diffColor}`}>
                        {q.difficulty}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                      <MathText text={lang === 'hi' ? q.question.hi : q.question.en} />
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = picked === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let cls =
                          'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 hover:border-[#4F46E5]';
                        if (typeof picked === 'number' || quizSubmitted) {
                          if (isCorrect) cls = 'border-[#10B981] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                          else if (isPicked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        } else if (isPicked) {
                          cls = 'border-[#4F46E5] bg-indigo-50 dark:bg-indigo-950/50';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSingleQuizAnswer(q.id, optIdx)}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2 transition-all cursor-pointer ${cls}`}
                          >
                            {(typeof picked === 'number' || quizSubmitted) && isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            ) : (typeof picked === 'number' || quizSubmitted) && isPicked ? (
                              <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                            ) : (
                              <span className="font-bold shrink-0">{String.fromCharCode(65 + optIdx)}.</span>
                            )}
                            <span>
                              <MathText text={lang === 'hi' ? opt.hi : opt.en} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {(typeof picked === 'number' || quizSubmitted) && (
                      <p className="text-xs sm:text-sm p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                        <strong className="text-[#4F46E5] dark:text-indigo-300">{t('Explanation:', 'व्याख्या:')}</strong>{' '}
                        <MathText text={lang === 'hi' ? q.explanation.hi : q.explanation.en} />
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 7: HIGH-YIELD / IMPORTANT QUESTIONS */}
        {activeTab === 'highyield' && (
          <div className="space-y-4">
            {chapter.highYield.map((hy) => {
              const shown = Boolean(revealedHy[hy.id]);
              return (
                <div key={hy.id} className="glass-card p-5 sm:p-6 space-y-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-[#F59E0B] text-[11px] font-bold">
                    {hy.format}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                    <MathText text={lang === 'hi' ? hy.prompt.hi : hy.prompt.en} />
                  </p>
                  {hy.secondaryPrompt && (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 pl-3 border-l-2 border-[#4F46E5]">
                      <MathText text={lang === 'hi' ? hy.secondaryPrompt.hi : hy.secondaryPrompt.en} />
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setRevealedHy((prev) => ({ ...prev, [hy.id]: !prev[hy.id] }))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-xs font-bold text-[#4F46E5] dark:text-indigo-300 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {shown
                      ? t('Hide Answer', 'उत्तर छिपाएँ')
                      : t('Show Model Answer & Takeaway', 'मॉडल उत्तर देखें')}
                  </button>
                  {shown && (
                    <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 space-y-2 animate-glass-in">
                      <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 font-medium">
                        <strong className="font-bold">{t('Answer:', 'उत्तर:')}</strong>{' '}
                        <MathText text={lang === 'hi' ? hy.answer.hi : hy.answer.en} />
                      </p>
                      <p className="text-xs text-emerald-800 dark:text-emerald-300">
                        <strong className="font-bold">{t('Exam Takeaway:', 'मुख्य सूत्र:')}</strong>{' '}
                        <MathText text={lang === 'hi' ? hy.keyTakeaway.hi : hy.keyTakeaway.en} />
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Hidden Full Print Sheet for A4 Save-as-PDF */}
      <div className="print-only-sheet hidden p-8 text-slate-900">
        <div className="border-b-2 border-slate-900 pb-4 mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
            SatyaRaj ONE · {chapter.exam} · {chapter.subject}
          </p>
          <h1 className="text-2xl font-bold mt-1">
            Ch {chapter.chapterNumber}: {chapter.chapterTitle.en} ({chapter.chapterTitle.hi})
          </h1>
        </div>
        <h2 className="text-base font-bold mb-2">Smart Revision Cards</h2>
        <div className="space-y-3 mb-6">
          {chapter.smartNotes.detailedCards.map((c) => (
            <div key={c.id} className="border border-slate-300 rounded p-3">
              <p className="font-bold text-sm">{c.heading.en}</p>
              <p className="text-xs mt-1">{c.body.en}</p>
              {c.equation && <p className="font-mono text-xs mt-1">{c.equation}</p>}
            </div>
          ))}
        </div>
        <h2 className="text-base font-bold mb-2">Key Formulas & Constants</h2>
        <ul className="list-disc pl-5 text-xs space-y-1">
          {chapter.smartNotes.onePageSheet.formulas.map((f, i) => (
            <li key={i}>
              <strong>{f.label.en}:</strong> {f.expr}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
