import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  FileText,
  HelpCircle,
  Lightbulb,
  Loader2,
  Map as MapIcon,
  Printer,
  RefreshCw,
} from 'lucide-react';
import {
  CbseLanguage,
  CbseStream,
  CbseSyllabusRecord,
  fetchCbseSyllabusByClass,
  getStarterSyllabusForClass,
} from '@/lib/cbseCmsService';
import {
  FactoryChapterRecord,
  buildFactoryChapterDocId,
  countFactoryQuestions,
  fetchAllLiveChapterCounts,
  fetchFactoryChapterDoc,
  fetchLiveChapterSummaryByClass,
  generateFactoryChapterFromGemini,
  saveFactoryChapterLocal,
  saveFactoryChapterToFirestore,
} from '@/lib/cbseFactoryService';
import { useAuth } from '@/contexts/AuthContext';
import { RouteState, sanitizeId } from '@/types/platform';

type HubStep = 'classes' | 'subjects' | 'chapters' | 'study';
type StudyTab = 'topics' | 'brief' | 'revision' | 'questions';
type QuestionFilter = 'all' | 'mcq' | 'short' | 'long' | 'ar';

const COMPLETED_STORAGE_KEY = 'sr1_hub_completed_v1';
const GUEST_BOOKMARKS_KEY = 'sr1_hub_q_bookmarks_v1';
const TOPIC_EXPLORED_KEY = 'sr1_hub_topics_v1';

interface NormalizedQuestionItem {
  id: string;
  kind: 'mcq' | 'short' | 'long' | 'ar';
  marks: number;
  prompt: string;
  subPrompt?: string;
  options?: string[];
  answer: string;
  explanation?: string;
}

function ProgressRing({
  percent,
  size = 44,
  stroke = 4,
  invert = false,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  invert?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;
  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-label={`${clamped}% completed`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className={invert ? 'stroke-white/20' : 'stroke-slate-200 dark:stroke-slate-700'}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={invert ? 'stroke-[#E0B44A]' : 'stroke-[#1B4D89] dark:stroke-[#E0B44A]'}
        />
      </svg>
      <span
        className={`absolute text-[10px] font-mono font-bold tabular-nums ${
          invert ? 'text-white' : 'text-[#0C1322] dark:text-slate-100'
        }`}
      >
        {clamped}%
      </span>
    </div>
  );
}

function stageLabel(level: number, hi: boolean): string {
  if (level >= 11) return hi ? 'उच्चतर माध्यमिक' : 'Senior Secondary';
  if (level >= 9) return hi ? 'माध्यमिक (बोर्ड)' : 'Board Stage';
  if (level >= 6) return hi ? 'मध्य स्तर' : 'Middle Stage';
  return hi ? 'प्राथमिक स्तर' : 'Primary Stage';
}

function loadJsonSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr.map(String) : []);
  } catch {
    return new Set();
  }
}

function persistJsonSet(key: string, set: Set<string>): void {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

export function CbseStudyHubPage({
  initialClassLevel,
  navigate,
  onOpenAuth,
}: {
  initialClassLevel?: number;
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, profile, bookmarks, toggleBookmarkItem, activeLanguage, setGuestLanguage } =
    useAuth();

  // Language switch: English / हिंदी
  const [language, setLanguage] = useState<CbseLanguage>(() =>
    activeLanguage === 'hi' ? 'hi' : 'en',
  );
  const isHi = language === 'hi';

  const handleLanguageChange = (next: CbseLanguage) => {
    setLanguage(next);
    setGuestLanguage(next);
  };

  // 3-Tap Navigation State
  const [step, setStep] = useState<HubStep>(initialClassLevel ? 'subjects' : 'classes');
  const [selectedClass, setSelectedClass] = useState<number>(
    initialClassLevel || profile?.selectedClass || 12,
  );
  const [streamFilter, setStreamFilter] = useState<Exclude<CbseStream, 'none'>>(() => {
    const s = profile?.stream;
    if (s === 'science' || s === 'commerce' || s === 'humanities') return s;
    return 'science';
  });

  // Firestore cbse_syllabus & cbse_chapters state
  const [classLiveCounts, setClassLiveCounts] = useState<Record<number, number>>({});
  const [firestoreSyllabus, setFirestoreSyllabus] = useState<CbseSyllabusRecord[]>([]);
  const [chapterStatusMap, setChapterStatusMap] = useState<Map<string, 'live' | 'pending'>>(
    new Map(),
  );
  const [loadingSubjects, setLoadingSubjects] = useState(false);

  const [selectedSubject, setSelectedSubject] = useState<CbseSyllabusRecord | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<{
    id: string;
    number: number;
    title: string;
    topics: string[];
  } | null>(null);

  // Active Chapter 4-Tab Workspace State
  const [activeTab, setActiveTab] = useState<StudyTab>('topics');
  const [highlightedNoteIdx, setHighlightedNoteIdx] = useState<number | null>(null);
  const [chapterRecord, setChapterRecord] = useState<FactoryChapterRecord | null>(null);
  const [loadingChapter, setLoadingChapter] = useState(false);
  const [autoGenPhase, setAutoGenPhase] = useState<'checking' | 'generating' | 'saving' | null>(null);
  const [chapterError, setChapterError] = useState<string | null>(null);
  const [chapterSaveNotice, setChapterSaveNotice] = useState<'firestore' | 'local' | null>(null);
  const autoGenInFlightRef = useRef<Set<string>>(new Set());

  // Questions Filter & Answer Toggle
  const [questionFilter, setQuestionFilter] = useState<QuestionFilter>('all');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  // Progress Tracking & Local Guest Bookmarks
  const [completedChapterIds, setCompletedChapterIds] = useState<Set<string>>(() =>
    loadJsonSet(COMPLETED_STORAGE_KEY),
  );
  const [exploredTopics, setExploredTopics] = useState<Set<string>>(() =>
    loadJsonSet(TOPIC_EXPLORED_KEY),
  );
  const [guestBookmarkedIds, setGuestBookmarkedIds] = useState<Set<string>>(() =>
    loadJsonSet(GUEST_BOOKMARKS_KEY),
  );
  const [bookmarkBusyId, setBookmarkBusyId] = useState<string | null>(null);

  // Load overall live chapter counts once on mount (bounded query)
  useEffect(() => {
    fetchAllLiveChapterCounts().then(setClassLiveCounts);
  }, []);

  // Load cbse_syllabus + cbse_chapters statuses whenever class changes
  useEffect(() => {
    let active = true;
    setLoadingSubjects(true);
    Promise.all([
      fetchCbseSyllabusByClass(selectedClass),
      fetchLiveChapterSummaryByClass(selectedClass),
    ])
      .then(([subs, statusMap]) => {
        if (!active) return;
        setFirestoreSyllabus(subs);
        setChapterStatusMap(statusMap);
      })
      .finally(() => {
        if (active) setLoadingSubjects(false);
      });
    return () => {
      active = false;
    };
  }, [selectedClass]);

  // Strict class & stream subject resolver (no cross-stream leaks or duplicate cards)
  const classSubjects = useMemo(() => {
    const activeStream: CbseStream = selectedClass >= 11 ? streamFilter : 'none';
    const starterList = getStarterSyllabusForClass(selectedClass, activeStream);
    const allowedNames = new Set(starterList.map((s) => s.subjectName.toLowerCase()));
    const map = new Map<string, CbseSyllabusRecord>();

    for (const sub of starterList) {
      map.set(sub.subjectName.toLowerCase(), sub);
    }
    for (const sub of firestoreSyllabus) {
      if (sub.classLevel !== selectedClass) continue;
      if (selectedClass >= 11) {
        const nameMatch = allowedNames.has(sub.subjectName.toLowerCase());
        if (sub.stream !== activeStream && !(sub.stream === 'none' && nameMatch)) continue;
      }
      map.set(sub.subjectName.toLowerCase(), {
        ...sub,
        stream: selectedClass >= 11 ? activeStream : 'none',
      });
    }
    return Array.from(map.values());
  }, [selectedClass, firestoreSyllabus, streamFilter]);

  // Split subjects into Core vs Optional & Elective for clean student scanning
  const { coreSubjects, optionalSubjects } = useMemo(() => {
    const CORE_CODES_BY_STREAM: Record<string, Set<string>> = {
      science: new Set(['301', '042', '043', '041', '044']),
      commerce: new Set(['301', '055', '054', '030', '241']),
      humanities: new Set(['301', '028', '027', '029', '030']),
    };
    const coreCodes10 = new Set(['041', '086', '087', '184', '002']);
    const core: CbseSyllabusRecord[] = [];
    const optional: CbseSyllabusRecord[] = [];

    for (const sub of classSubjects) {
      const code = (sub.subjectCode || '').trim();
      const lowerName = sub.subjectName.toLowerCase();
      let isCore = false;
      if (selectedClass >= 11) {
        isCore = CORE_CODES_BY_STREAM[streamFilter]?.has(code) ?? false;
      } else if (selectedClass >= 9) {
        isCore = coreCodes10.has(code);
      } else if (selectedClass >= 6) {
        isCore =
          lowerName === 'english' ||
          lowerName === 'hindi' ||
          lowerName === 'mathematics' ||
          lowerName === 'science' ||
          lowerName === 'social science';
      } else {
        isCore =
          lowerName === 'english' ||
          lowerName === 'hindi' ||
          lowerName === 'mathematics' ||
          lowerName.includes('evs');
      }
      if (isCore) core.push(sub);
      else optional.push(sub);
    }
    return { coreSubjects: core, optionalSubjects: optional };
  }, [classSubjects, selectedClass, streamFilter]);

  // Compute completion % for a class (across all starter + loaded completed chapters)
  const getClassCompletionPct = useCallback(
    (lvl: number) => {
      const prefix = `c${lvl}_`;
      const done = Array.from(completedChapterIds).filter((id) => id.startsWith(prefix)).length;
      const starterSubs = getStarterSyllabusForClass(lvl, 'none');
      const estTotal = Math.max(
        1,
        starterSubs.reduce((acc, s) => acc + s.chapters.length, 0),
      );
      return Math.min(100, Math.round((done / estTotal) * 100));
    },
    [completedChapterIds],
  );

  // Compute completion % and live count for a subject
  const getSubjectStats = useCallback(
    (sub: CbseSyllabusRecord) => {
      const total = sub.chapters.length;
      let done = 0;
      let live = 0;
      for (const ch of sub.chapters) {
        const docId = buildFactoryChapterDocId(sub.syllabusId, ch.number, ch.title);
        if (completedChapterIds.has(docId)) done += 1;
        if (chapterStatusMap.get(docId) === 'live') live += 1;
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { total, done, live, pct };
    },
    [completedChapterIds, chapterStatusMap],
  );

  const toggleChapterComplete = (docId: string) => {
    setCompletedChapterIds((prev) => {
      const next = new Set(prev);
      if (next.has(docId)) next.delete(docId);
      else next.add(docId);
      persistJsonSet(COMPLETED_STORAGE_KEY, next);
      return next;
    });
  };

  const markTopicExplored = (docId: string, topicIndex: number) => {
    const key = `${docId}_t${topicIndex}`;
    setExploredTopics((prev) => {
      const next = new Set(prev);
      next.add(key);
      persistJsonSet(TOPIC_EXPLORED_KEY, next);
      return next;
    });
  };

  // Smart Auto-Fallback Loader for any chapter
  const openChapterWithFallback = useCallback(
    async (
      sub: CbseSyllabusRecord,
      ch: { id: string; number: number; title: string; topics: string[] },
      forceRegenerate = false,
    ) => {
      const chapterDocId = buildFactoryChapterDocId(sub.syllabusId, ch.number, ch.title);
      setSelectedSubject(sub);
      setSelectedChapter(ch);
      setStep('study');
      setActiveTab('topics');
      setHighlightedNoteIdx(null);
      setQuestionFilter('all');
      setRevealedIds(new Set());
      setChapterError(null);
      setChapterSaveNotice(null);
      setLoadingChapter(true);
      setAutoGenPhase('checking');

      try {
        if (!forceRegenerate) {
          const existing = await fetchFactoryChapterDoc(chapterDocId);
          const hasUsableContent =
            existing &&
            existing.status === 'live' &&
            ((existing.content?.briefNotes?.length || 0) > 0 ||
              (existing.content?.topics?.length || 0) > 0);

          if (hasUsableContent && existing) {
            setChapterRecord(existing);
            setChapterStatusMap((prev) => {
              const next = new Map(prev);
              next.set(chapterDocId, 'live');
              return next;
            });
            setLoadingChapter(false);
            setAutoGenPhase(null);
            return;
          }
        }

        // Guard against duplicate parallel requests for the same chapter
        if (autoGenInFlightRef.current.has(chapterDocId) && !forceRegenerate) {
          return;
        }
        autoGenInFlightRef.current.add(chapterDocId);

        setAutoGenPhase('generating');
        const generated = await generateFactoryChapterFromGemini({
          classLevel: sub.classLevel,
          stream: sub.stream,
          subjectName: sub.subjectName,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          subTopics: ch.topics,
        });

        const freshRecord: FactoryChapterRecord = {
          chapterDocId,
          syllabusId: sub.syllabusId,
          classLevel: sub.classLevel,
          stream: sub.stream,
          subjectName: sub.subjectName,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          status: 'live',
          content: generated,
          topicsCount: generated.topics?.length || 0,
          questionsCount: countFactoryQuestions(generated),
          updatedBy: firebaseUser?.email || firebaseUser?.uid || 'student-auto',
          updatedAtMs: Date.now(),
        };

        // Always cache locally for instant re-opens (and guest browsing)
        saveFactoryChapterLocal(freshRecord);

        // Save to Firestore cbse_chapters when signed in & verified
        if (firebaseUser && firebaseUser.emailVerified) {
          setAutoGenPhase('saving');
          try {
            await saveFactoryChapterToFirestore({
              chapterDocId,
              syllabusId: sub.syllabusId,
              classLevel: sub.classLevel,
              stream: sub.stream,
              subjectName: sub.subjectName,
              chapterNumber: ch.number,
              chapterTitle: ch.title,
              status: 'live',
              content: generated,
              updatedBy: firebaseUser.email || firebaseUser.uid,
            });
            setChapterSaveNotice('firestore');
          } catch (saveErr) {
            console.warn('Could not save auto-generated chapter to Firestore; kept locally:', saveErr);
            setChapterSaveNotice('local');
          }
        } else {
          setChapterSaveNotice('local');
        }

        setChapterRecord(freshRecord);
        setChapterStatusMap((prev) => {
          const next = new Map(prev);
          next.set(chapterDocId, 'live');
          return next;
        });
      } catch (err) {
        setChapterError(
          err instanceof Error
            ? err.message
            : 'Unable to prepare this chapter right now. Please try again.',
        );
      } finally {
        autoGenInFlightRef.current.delete(chapterDocId);
        setLoadingChapter(false);
        setAutoGenPhase(null);
      }
    },
    [firebaseUser],
  );

  // Build unified filterable question list for Tab 4
  const normalizedQuestions = useMemo<NormalizedQuestionItem[]>(() => {
    if (!chapterRecord) return [];
    const iq = chapterRecord.content.importantQuestions;
    const baseId = chapterRecord.chapterDocId;
    const list: NormalizedQuestionItem[] = [];

    (iq?.mcqs || []).forEach((m, idx) => {
      list.push({
        id: sanitizeId(`${baseId}_mcq_${idx}`),
        kind: 'mcq',
        marks: 1,
        prompt: isHi && m.questionHi ? m.questionHi : m.questionEn,
        options: isHi && m.optionsHi?.length ? m.optionsHi : m.optionsEn,
        answer: isHi && m.answerHi ? m.answerHi : m.answerEn,
        explanation: isHi && m.explanationHi ? m.explanationHi : m.explanationEn,
      });
    });

    (iq?.assertionReason || []).forEach((ar, idx) => {
      list.push({
        id: sanitizeId(`${baseId}_ar_${idx}`),
        kind: 'ar',
        marks: 1,
        prompt: `A: ${isHi && ar.assertionHi ? ar.assertionHi : ar.assertionEn}`,
        subPrompt: `R: ${isHi && ar.reasonHi ? ar.reasonHi : ar.reasonEn}`,
        answer: isHi && ar.answerHi ? ar.answerHi : ar.answerEn,
        explanation: isHi && ar.explanationHi ? ar.explanationHi : ar.explanationEn,
      });
    });

    (iq?.shortAnswers || []).forEach((sa, idx) => {
      list.push({
        id: sanitizeId(`${baseId}_short_${idx}`),
        kind: 'short',
        marks: sa.marks || 3,
        prompt: isHi && sa.questionHi ? sa.questionHi : sa.questionEn,
        answer: isHi && sa.answerHi ? sa.answerHi : sa.answerEn,
      });
    });

    (iq?.longAnswers || []).forEach((la, idx) => {
      list.push({
        id: sanitizeId(`${baseId}_long_${idx}`),
        kind: 'long',
        marks: la.marks || 5,
        prompt: isHi && la.questionHi ? la.questionHi : la.questionEn,
        answer: isHi && la.answerHi ? la.answerHi : la.answerEn,
      });
    });

    return list;
  }, [chapterRecord, isHi]);

  const filteredQuestions = useMemo(() => {
    if (questionFilter === 'all') return normalizedQuestions;
    return normalizedQuestions.filter((q) => q.kind === questionFilter);
  }, [normalizedQuestions, questionFilter]);

  const questionCounts = useMemo(
    () => ({
      all: normalizedQuestions.length,
      mcq: normalizedQuestions.filter((q) => q.kind === 'mcq').length,
      short: normalizedQuestions.filter((q) => q.kind === 'short').length,
      long: normalizedQuestions.filter((q) => q.kind === 'long').length,
      ar: normalizedQuestions.filter((q) => q.kind === 'ar').length,
    }),
    [normalizedQuestions],
  );

  // Bookmark state lookup (Firestore synced when signed in, localStorage for guests)
  const isQuestionBookmarked = (qId: string) => {
    if (firebaseUser) {
      return bookmarks.some((b) => b.itemType === 'question' && b.itemId === qId);
    }
    return guestBookmarkedIds.has(qId);
  };

  const handleToggleQuestionBookmark = async (q: NormalizedQuestionItem) => {
    setBookmarkBusyId(q.id);
    try {
      if (firebaseUser && selectedSubject) {
        await toggleBookmarkItem({
          itemType: 'question',
          itemId: q.id,
          title: q.prompt.slice(0, 140),
          subjectId: selectedSubject.syllabusId,
          classLevel: selectedSubject.classLevel,
          personalNote: `Ch ${selectedChapter?.number || ''} · ${q.kind.toUpperCase()} (${q.marks}M)`,
        });
      } else {
        setGuestBookmarkedIds((prev) => {
          const next = new Set(prev);
          if (next.has(q.id)) next.delete(q.id);
          else next.add(q.id);
          persistJsonSet(GUEST_BOOKMARKS_KEY, next);
          return next;
        });
      }
    } finally {
      setBookmarkBusyId(null);
    }
  };

  const toggleRevealAnswer = (qId: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const handleBack = () => {
    if (step === 'study') {
      setStep('chapters');
      setChapterRecord(null);
      setChapterError(null);
    } else if (step === 'chapters') {
      setStep('subjects');
      setSelectedSubject(null);
    } else if (step === 'subjects') {
      setStep('classes');
    } else {
      navigate({ page: 'home' });
    }
  };

  const activeChapterDocId =
    selectedSubject && selectedChapter
      ? buildFactoryChapterDocId(selectedSubject.syllabusId, selectedChapter.number, selectedChapter.title)
      : '';
  const isActiveChapterDone = activeChapterDocId ? completedChapterIds.has(activeChapterDocId) : false;

  const currentHeading = useMemo(() => {
    if (step === 'classes') return isHi ? 'CBSE स्टडी हब' : 'CBSE Study Hub';
    if (step === 'subjects') return isHi ? `कक्षा ${selectedClass} के विषय` : `Class ${selectedClass} Subjects`;
    if (step === 'chapters' && selectedSubject)
      return isHi && selectedSubject.subjectNameHi
        ? selectedSubject.subjectNameHi
        : selectedSubject.subjectName;
    if (step === 'study' && selectedChapter)
      return isHi
        ? `अध्याय ${selectedChapter.number}: ${selectedChapter.title}`
        : `Ch ${selectedChapter.number}: ${selectedChapter.title}`;
    return 'CBSE Study Hub';
  }, [step, selectedClass, selectedSubject, selectedChapter, isHi]);

  const currentSubtitle = useMemo(() => {
    if (step === 'classes') return isHi ? 'टैप 1/3 · कक्षा चुनें (1 से 12)' : 'Tap 1 of 3 · Choose your class';
    if (step === 'subjects') return isHi ? 'टैप 2/3 · विषय चुनें' : 'Tap 2 of 3 · Pick a subject';
    if (step === 'chapters')
      return isHi
        ? `टैप 3/3 · कक्षा ${selectedClass} · अध्याय चुनें`
        : `Tap 3 of 3 · Class ${selectedClass} · Open a chapter`;
    if (step === 'study' && selectedSubject)
      return isHi
        ? `कक्षा ${selectedClass} · ${selectedSubject.subjectNameHi || selectedSubject.subjectName}`
        : `Class ${selectedClass} · ${selectedSubject.subjectName}`;
    return '';
  }, [step, selectedClass, selectedSubject, isHi]);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-4 sm:pt-6 space-y-5">
      {/* Compact App-Like Top Header Row (Non-sticky to preserve mobile viewport space) */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800 no-print">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium truncate">
              {currentSubtitle}
            </p>
            <h1 className="font-editorial text-xl sm:text-2xl lg:text-3xl font-semibold text-[#0C1322] dark:text-white truncate">
              {currentHeading}
            </h1>
          </div>
        </div>

        {/* English / हिंदी Switch */}
        <div
          className="inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1 shrink-0"
          role="group"
          aria-label="Language switch"
        >
          <button
            type="button"
            onClick={() => handleLanguageChange('en')}
            className={`min-h-[36px] px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              language === 'en'
                ? 'bg-white dark:bg-[#E0B44A] text-[#0C1322] shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => handleLanguageChange('hi')}
            className={`min-h-[36px] px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              language === 'hi'
                ? 'bg-white dark:bg-[#E0B44A] text-[#0C1322] shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Interactive 3-Tap Breadcrumb Stepper */}
      <div className="flex items-center gap-2 text-xs overflow-x-auto pb-1 no-print">
        <button
          type="button"
          onClick={() => setStep('classes')}
          className={`whitespace-nowrap shrink-0 min-h-[36px] px-3 rounded-lg font-medium transition-colors cursor-pointer ${
            step === 'classes'
              ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          {isHi ? '1. कक्षा' : '1. Class'}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <button
          type="button"
          onClick={() => setStep('subjects')}
          className={`whitespace-nowrap shrink-0 min-h-[36px] px-3 rounded-lg font-medium transition-colors cursor-pointer ${
            step === 'subjects'
              ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          {isHi ? `2. विषय (कक्षा ${selectedClass})` : `2. Subject (Class ${selectedClass})`}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <button
          type="button"
          disabled={!selectedSubject}
          onClick={() => selectedSubject && setStep('chapters')}
          className={`whitespace-nowrap shrink-0 min-h-[36px] px-3 rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            step === 'chapters' || step === 'study'
              ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          {selectedSubject
            ? `3. ${isHi && selectedSubject.subjectNameHi ? selectedSubject.subjectNameHi : selectedSubject.subjectName}`
            : isHi
              ? '3. अध्याय'
              : '3. Chapter'}
        </button>
      </div>

      {/* TAP 1: CLASS SELECTOR (1 to 12) */}
      {step === 'classes' && (
        <section className="space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isHi
                ? 'सिर्फ़ 3 टैप में अपनी पूरी पढ़ाई शुरू करें। कक्षा चुनें, विषय खोलें और अध्याय की दृश्य नोट्स, 1-पृष्ठ रिवीज़न शीट व महत्वपूर्ण प्रश्न पढ़ें।'
                : 'Reach any NCERT chapter in three taps. Pick your class, choose a subject, and read visual notes, 1-page revision sheets, and bookmarked exam questions.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {Array.from({ length: 12 }, (_, idx) => idx + 1).map((lvl) => {
              const isBoard = lvl === 10 || lvl === 12;
              const pct = getClassCompletionPct(lvl);
              const liveCount = classLiveCounts[lvl] || 0;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setSelectedClass(lvl);
                    if (lvl >= 11) {
                      const s = profile?.stream;
                      setStreamFilter(
                        s === 'science' || s === 'commerce' || s === 'humanities' ? s : 'science',
                      );
                    }
                    setSelectedSubject(null);
                    setStep('subjects');
                  }}
                  className={`group text-left p-4 sm:p-5 rounded-2xl border transition-all duration-150 min-h-[128px] flex flex-col justify-between cursor-pointer active:scale-[0.98] ${
                    isBoard
                      ? 'bg-[#0C1322] dark:bg-slate-900 border-[#0C1322] dark:border-[#E0B44A]/50 text-white hover:bg-[#1B4D89]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89] dark:hover:border-[#E0B44A]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[11px] font-medium ${
                        isBoard ? 'text-[#E0B44A]' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {stageLabel(lvl, isHi)}
                    </span>
                    <ProgressRing percent={pct} size={38} stroke={3.5} invert={isBoard} />
                  </div>
                  <div className="pt-3">
                    <p className="font-editorial text-xl font-semibold tabular-nums">
                      {isHi ? `कक्षा ${lvl}` : `Class ${lvl}`}
                    </p>
                    <p
                      className={`text-[11px] mt-1 tabular-nums ${
                        isBoard ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {liveCount > 0
                        ? isHi
                          ? `${liveCount} अध्याय लाइव`
                          : `${liveCount} live`
                        : isHi
                          ? 'ऑन-डिमांड तैयार'
                          : 'Auto-ready'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* TAP 2: SUBJECT SELECTOR */}
      {step === 'subjects' && (
        <section className="space-y-5">
          {selectedClass >= 11 && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
                {(
                  [
                    ['science', isHi ? 'विज्ञान (PCM / PCB)' : 'Science (PCM / PCB)'],
                    ['commerce', isHi ? 'वाणिज्य (Commerce)' : 'Commerce'],
                    ['humanities', isHi ? 'मानविकी (Humanities)' : 'Humanities & Arts'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setStreamFilter(id);
                      setSelectedSubject(null);
                    }}
                    className={`min-h-[38px] px-3.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      streamFilter === id
                        ? 'bg-white dark:bg-[#E0B44A] text-[#0C1322] shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isHi
                  ? `केवल कक्षा ${selectedClass} ${streamFilter === 'science' ? 'विज्ञान' : streamFilter === 'commerce' ? 'वाणिज्य' : 'मानविकी'} के विषय दिखाए जा रहे हैं`
                  : `Showing only Class ${selectedClass} ${streamFilter.charAt(0).toUpperCase() + streamFilter.slice(1)} subjects (${classSubjects.length})`}
              </p>
            </div>
          )}

          {loadingSubjects ? (
            <div className="py-16 text-center space-y-2">
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#1B4D89] dark:text-[#E0B44A]" />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isHi ? 'विषय सूची लोड हो रही है…' : 'Loading class-specific subjects…'}
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {[
                {
                  title: isHi ? 'मुख्य विषय (Core Subjects)' : 'Core Subjects',
                  subtitle: isHi
                    ? `कक्षा ${selectedClass} के अनिवार्य व मुख्य पाठ्यक्रम विषय`
                    : `Primary prescribed subjects for Class ${selectedClass}${selectedClass >= 11 ? ` · ${streamFilter.charAt(0).toUpperCase() + streamFilter.slice(1)}` : ''}`,
                  items: coreSubjects,
                },
                {
                  title: isHi ? 'वैकल्पिक एवं स्किल विषय (Optional & Electives)' : 'Optional & Elective Subjects',
                  subtitle: isHi
                    ? 'अपनी चुनी हुई अतिरिक्त/वैकल्पिक भाषा या विषय चुनें'
                    : 'Choose your additional, skill, language, or stream elective subject',
                  items: optionalSubjects,
                },
              ]
                .filter((group) => group.items.length > 0)
                .map((group) => (
                  <div key={group.title} className="space-y-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <div>
                        <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                          {group.title}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {group.subtitle}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {group.items.length} {isHi ? 'विषय' : group.items.length === 1 ? 'subject' : 'subjects'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {group.items.map((sub) => {
                        const stats = getSubjectStats(sub);
                        const displayName =
                          isHi && sub.subjectNameHi ? sub.subjectNameHi : sub.subjectName;
                        return (
                          <button
                            key={sub.syllabusId}
                            type="button"
                            onClick={() => {
                              setSelectedSubject(sub);
                              setStep('chapters');
                            }}
                            className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-all duration-150 flex flex-col justify-between gap-4 min-h-[136px] cursor-pointer active:scale-[0.99]"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                                  {sub.subjectCode || `C${sub.classLevel}`}
                                  {sub.stream !== 'none' ? ` · ${sub.stream}` : ''}
                                </p>
                                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white mt-1 leading-snug">
                                  {displayName}
                                </h3>
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                                <span>
                                  {stats.done}/{stats.total} {isHi ? 'पूर्ण' : 'completed'}
                                  {stats.live > 0 ? ` · ${stats.live} ${isHi ? 'लाइव' : 'live'}` : ''}
                                </span>
                                <span className="font-mono font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                                  {stats.pct}%
                                </span>
                              </div>
                              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full bg-[#1B4D89] dark:bg-[#E0B44A] transition-all duration-300"
                                  style={{ width: `${stats.pct}%` }}
                                />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {/* TAP 3: CHAPTER SELECTOR */}
      {step === 'chapters' && selectedSubject && (
        <section className="space-y-5">
          {/* Subject Progress Summary */}
          {(() => {
            const stats = getSubjectStats(selectedSubject);
            return (
              <div className="p-5 rounded-2xl bg-[#0C1322] text-white flex items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="text-xs text-[#E0B44A] font-medium">
                    {isHi ? `कक्षा ${selectedClass} · प्रगति` : `Class ${selectedClass} · Your Progress`}
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl font-semibold truncate">
                    {stats.done} of {stats.total} {isHi ? 'अध्याय पूर्ण' : 'chapters completed'}
                  </p>
                  <p className="text-xs text-slate-300">
                    {isHi
                      ? 'जो अध्याय अभी तैयार नहीं हैं, वे खुलते ही अपने-आप बन जाएंगे।'
                      : 'Pending chapters auto-generate seamlessly on first open.'}
                  </p>
                </div>
                <ProgressRing percent={stats.pct} size={56} stroke={4.5} invert />
              </div>
            );
          })()}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {selectedSubject.chapters.map((ch) => {
              const docId = buildFactoryChapterDocId(
                selectedSubject.syllabusId,
                ch.number,
                ch.title,
              );
              const isLive = chapterStatusMap.get(docId) === 'live';
              const isDone = completedChapterIds.has(docId);

              return (
                <div
                  key={ch.id}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors flex items-center gap-3 min-h-[76px]"
                >
                  <button
                    type="button"
                    onClick={() => toggleChapterComplete(docId)}
                    aria-label={isDone ? 'Mark chapter incomplete' : 'Mark chapter complete'}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openChapterWithFallback(selectedSubject, ch)}
                    className="flex-1 text-left min-w-0 flex items-center justify-between gap-3 py-1 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        {String(ch.number).padStart(2, '0')} · {ch.topics.length}{' '}
                        {isHi ? 'विषय' : 'topics'} ·{' '}
                        <span
                          className={
                            isLive
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              : 'text-[#B88A24] dark:text-[#E0B44A]'
                          }
                        >
                          {isLive ? (isHi ? 'लाइव' : 'Ready') : isHi ? 'ऑटो-तैयार' : 'Pending'}
                        </span>
                      </p>
                      <h3 className="font-sans text-sm sm:text-base font-semibold text-[#0C1322] dark:text-white mt-0.5 leading-snug">
                        {ch.title}
                      </h3>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4-TAB CHAPTER WORKSPACE */}
      {step === 'study' && selectedSubject && selectedChapter && (
        <section className="space-y-5">
          {/* Sticky 4-Tab Bar at the Top of the Chapter Workspace (compact 48px, single-line controls) */}
          <div className="sticky top-16 z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-2 bg-[#F8F9FB]/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 no-print">
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
              {(
                [
                  ['topics', MapIcon, isHi ? 'विषय' : 'Topics'],
                  ['brief', BookOpen, isHi ? 'नोट्स' : 'Notes'],
                  ['revision', FileText, isHi ? 'रिवीज़न' : 'Revision'],
                  ['questions', HelpCircle, isHi ? 'प्रश्न' : 'Questions'],
                ] as Array<[StudyTab, typeof MapIcon, string]>
              ).map(([tabId, Icon, label]) => {
                const active = activeTab === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    onClick={() => setActiveTab(tabId)}
                    className={`min-h-[42px] px-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#E0B44A] text-[#0C1322] shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0C1322] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading / Smart Auto-Fallback State */}
          {loadingChapter && (
            <div className="py-16 px-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#1B4D89] dark:text-[#E0B44A]" />
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  {autoGenPhase === 'checking'
                    ? isHi
                      ? 'अध्याय खोला जा रहा है…'
                      : 'Opening chapter…'
                    : autoGenPhase === 'saving'
                      ? isHi
                        ? 'डेटाबेस में सहेजा जा रहा है…'
                        : 'Saving chapter for future visits…'
                      : isHi
                        ? 'यह अध्याय अभी तैयार हो रहा है'
                        : 'Preparing this chapter automatically'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isHi
                    ? 'यह अध्याय अभी पेंडिंग था। हम Gemini API से आपके लिए हिंदी व अंग्रेज़ी में पूरे नोट्स, रिवीज़न शीट और महत्वपूर्ण प्रश्न तैयार कर रहे हैं।'
                    : 'This chapter was still Pending. We are generating bilingual English & Hindi notes, a 1-page revision sheet, and CBSE important questions once so it is ready immediately.'}
                </p>
              </div>
            </div>
          )}

          {/* Error State */}
          {chapterError && !loadingChapter && (
            <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 space-y-3">
              <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                {isHi ? 'अध्याय लोड नहीं हो सका' : 'Could not load chapter'}
              </p>
              <p className="text-xs text-red-700 dark:text-red-400">{chapterError}</p>
              <button
                type="button"
                onClick={() => openChapterWithFallback(selectedSubject, selectedChapter, true)}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 rounded-lg bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {isHi ? 'दोबारा प्रयास करें' : 'Retry'}
              </button>
            </div>
          )}

          {/* Quiet save notice for guests */}
          {!loadingChapter && chapterRecord && chapterSaveNotice === 'local' && !firebaseUser && (
            <div className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 no-print">
              <span>
                {isHi
                  ? 'अध्याय इस ब्राउज़र में सहेजा गया। सभी के लिए Firestore में सेव करने हेतु साइन इन करें।'
                  : 'Generated chapter saved locally. Sign in to save it permanently to cbse_chapters for everyone.'}
              </span>
              <button
                type="button"
                onClick={onOpenAuth}
                className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
              >
                {isHi ? 'साइन इन करें' : 'Sign In'}
              </button>
            </div>
          )}

          {/* TAB 1: TOPICS (Clickable Topic Roadmap) */}
          {!loadingChapter && chapterRecord && activeTab === 'topics' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    {isHi ? 'अध्याय विषय रोडमैप' : 'Chapter Topic Roadmap'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {isHi
                      ? 'किसी भी विषय पर टैप करें और उसके दृश्य नोट्स तुरंत खोलें।'
                      : 'Tap any topic below to jump straight to its visual explanation card.'}
                  </p>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {chapterRecord.content.topics.length} {isHi ? 'विषय' : 'topics'}
                </span>
              </div>

              <div className="relative pl-5 sm:pl-6 space-y-3">
                <div
                  className="absolute left-[18px] sm:left-[22px] top-5 bottom-5 w-px bg-slate-200 dark:bg-slate-800"
                  aria-hidden="true"
                />
                {chapterRecord.content.topics.map((topic, idx) => {
                  const explored = exploredTopics.has(`${activeChapterDocId}_t${idx}`);
                  const title = isHi && topic.titleHi ? topic.titleHi : topic.titleEn;
                  const altTitle = isHi ? topic.titleEn : topic.titleHi;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        markTopicExplored(activeChapterDocId, idx);
                        const matchIdx =
                          idx < chapterRecord.content.briefNotes.length ? idx : 0;
                        setHighlightedNoteIdx(matchIdx);
                        setActiveTab('brief');
                        window.scrollTo({ top: 120, behavior: 'smooth' });
                      }}
                      className="relative w-full text-left flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer min-h-[68px]"
                    >
                      <span
                        className={`-ml-5 sm:-ml-6 w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold tabular-nums shrink-0 border-2 ${
                          explored
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-950 border-[#1B4D89] dark:border-[#E0B44A] text-[#1B4D89] dark:text-[#E0B44A]'
                        }`}
                      >
                        {explored ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-sm sm:text-base font-semibold text-[#0C1322] dark:text-white leading-snug">
                          {title}
                        </p>
                        {altTitle && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                            {altTitle}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('brief')}
                  className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold hover:bg-[#1B4D89] transition-colors cursor-pointer"
                >
                  {isHi ? 'नोट्स पढ़ना शुरू करें →' : 'Start Reading Brief Notes →'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: BRIEF NOTES (Card-by-Card Visual Notes) */}
          {!loadingChapter && chapterRecord && activeTab === 'brief' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  {isHi ? 'आसान विज़ुअल नोट्स' : 'Card-by-Card Brief Notes'}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {chapterRecord.content.briefNotes.length} {isHi ? 'कार्ड' : 'cards'}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {chapterRecord.content.briefNotes.map((card, idx) => {
                  const heading = isHi && card.headingHi ? card.headingHi : card.headingEn;
                  const explanation =
                    isHi && card.explanationHi ? card.explanationHi : card.explanationEn;
                  const example =
                    isHi && card.dailyExampleHi ? card.dailyExampleHi : card.dailyExampleEn;
                  const isHighlighted = highlightedNoteIdx === idx;

                  // Pull up to 2 short key terms from matching revision definitions or heading words
                  const relatedDef = chapterRecord.content.revisionNotes.definitions[idx];
                  const keyTerm = relatedDef
                    ? isHi && relatedDef.termHi
                      ? relatedDef.termHi
                      : relatedDef.termEn
                    : '';

                  return (
                    <article
                      key={idx}
                      className={`p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border transition-colors flex flex-col justify-between gap-4 ${
                        isHighlighted
                          ? 'border-[#1B4D89] dark:border-[#E0B44A] ring-2 ring-[#1B4D89]/15 dark:ring-[#E0B44A]/20'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#0C1322] dark:text-white leading-snug">
                            <span className="font-mono text-sm text-[#B88A24] dark:text-[#E0B44A] mr-2 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            {heading}
                          </h3>
                        </div>

                        {keyTerm && (
                          <p className="text-xs text-[#1B4D89] dark:text-[#E0B44A] font-medium">
                            {isHi ? 'मुख्य शब्द: ' : 'Key Term: '}
                            <span className="font-semibold underline decoration-[#E0B44A]/70 underline-offset-4">
                              {keyTerm}
                            </span>
                          </p>
                        )}

                        <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                          {explanation}
                        </p>
                      </div>

                      {example && (
                        <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 space-y-1">
                          <p className="text-xs font-semibold text-[#9A6E12] dark:text-[#E0B44A] inline-flex items-center gap-1.5">
                            <Lightbulb className="w-3.5 h-3.5" />
                            {isHi ? 'दैनिक जीवन का उदाहरण' : 'Everyday Example'}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {example}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('revision')}
                  className="min-h-[48px] px-6 rounded-xl bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold cursor-pointer"
                >
                  {isHi ? '1-पृष्ठ रिवीज़न शीट देखें →' : 'Open 1-Page Revision Sheet →'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: REVISION NOTES (Crisp 1-Page Cheat Sheet) */}
          {!loadingChapter && chapterRecord && activeTab === 'revision' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    {isHi ? 'परीक्षा सुबह की 1-पृष्ठ रिवीज़न शीट' : '1-Page Exam-Morning Cheat Sheet'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isHi
                      ? 'महत्वपूर्ण सूत्र, तिथियाँ, परिभाषाएँ और सामान्य परीक्षा जाल।'
                      : 'Formulas, key dates, definitions, and exam traps at a single glance.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print min-h-[42px] inline-flex items-center gap-2 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {isHi ? 'प्रिंट करें' : 'Print'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Formulas & Rules */}
                <section className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                    {isHi ? 'प्रमुख सूत्र एवं नियम' : 'Formulas & Core Rules'}
                  </h3>
                  {(chapterRecord.content.revisionNotes.formulas || []).length > 0 ? (
                    <ul className="space-y-2.5">
                      {chapterRecord.content.revisionNotes.formulas.map((f, i) => (
                        <li
                          key={i}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1"
                        >
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                            {isHi && f.labelHi ? f.labelHi : f.labelEn}
                          </p>
                          <p className="font-mono text-xs sm:text-sm font-semibold text-[#0C1322] dark:text-[#E0B44A] break-words">
                            {f.expression}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">
                      {isHi ? 'कोई विशिष्ट सूत्र लागू नहीं है।' : 'No formula entries for this chapter.'}
                    </p>
                  )}
                </section>

                {/* Important Dates & Quick Points */}
                <section className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                    {isHi ? 'महत्वपूर्ण तिथियाँ व त्वरित तथ्य' : 'Important Dates & Quick Facts'}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                    {(chapterRecord.content.revisionNotes.datesOrFacts || []).map((df, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs text-[#B88A24] dark:text-[#E0B44A] mt-0.5 tabular-nums shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{isHi && df.factHi ? df.factHi : df.factEn}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Key Definitions */}
              <section className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                  {isHi ? 'महत्वपूर्ण परिभाषाएँ' : 'Key Definitions'}
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(chapterRecord.content.revisionNotes.definitions || []).map((def, i) => (
                    <div key={i} className="py-3 text-sm leading-relaxed">
                      <span className="font-semibold text-[#0C1322] dark:text-white">
                        {isHi && def.termHi ? def.termHi : def.termEn}:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {isHi && def.meaningHi ? def.meaningHi : def.meaningEn}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Exam Traps */}
              {(chapterRecord.content.revisionNotes.examTraps || []).length > 0 && (
                <section className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 space-y-3">
                  <h3 className="font-sans text-sm font-bold text-[#9A6E12] dark:text-[#E0B44A] inline-flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    {isHi ? 'परीक्षा जाल — इन गलतियों से बचें' : 'Exam Traps — Avoid These Mistakes'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {chapterRecord.content.revisionNotes.examTraps.map((tr, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/70 dark:border-amber-900/50 space-y-1.5 text-xs sm:text-sm"
                      >
                        <p className="text-red-700 dark:text-red-300 font-medium">
                          {isHi ? 'सामान्य गलती: ' : 'Trap: '}
                          {isHi && tr.trapHi ? tr.trapHi : tr.trapEn}
                        </p>
                        <p className="text-emerald-800 dark:text-emerald-300">
                          {isHi ? 'सही नियम: ' : 'Fix: '}
                          {isHi && tr.fixHi ? tr.fixHi : tr.fixEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Bottom Completion CTA */}
              <div className="no-print pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleChapterComplete(activeChapterDocId)}
                  className={`min-h-[48px] inline-flex items-center gap-2 px-5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    isActiveChapterDone
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isActiveChapterDone
                    ? isHi
                      ? 'अध्याय पूर्ण चिह्नित'
                      : 'Chapter Completed'
                    : isHi
                      ? 'अध्याय पूर्ण चिह्नित करें'
                      : 'Mark Chapter Completed'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('questions')}
                  className="min-h-[48px] px-6 rounded-xl bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold cursor-pointer"
                >
                  {isHi ? 'महत्वपूर्ण प्रश्न अभ्यास करें →' : 'Practice Important Questions →'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: IMPORTANT QUESTIONS (Filter MCQ / Short / Long + Show Answer + Bookmark) */}
          {!loadingChapter && chapterRecord && activeTab === 'questions' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  {isHi ? 'महत्वपूर्ण बोर्ड प्रश्न' : 'Important Questions'}
                </h2>

                {/* Filter Bar */}
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl overflow-x-auto">
                  {(
                    [
                      ['all', isHi ? 'सभी' : 'All', questionCounts.all],
                      ['mcq', 'MCQ', questionCounts.mcq],
                      ['short', isHi ? 'लघु' : 'Short', questionCounts.short],
                      ['long', isHi ? 'दीर्घ' : 'Long', questionCounts.long],
                      ...(questionCounts.ar > 0
                        ? ([['ar', 'A-R', questionCounts.ar]] as const)
                        : []),
                    ] as Array<[QuestionFilter, string, number]>
                  ).map(([id, label, count]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setQuestionFilter(id)}
                      className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        questionFilter === id
                          ? 'bg-white dark:bg-[#E0B44A] text-[#0C1322] shadow-sm'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {label} ({count})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3.5">
                {filteredQuestions.map((q, idx) => {
                  const open = revealedIds.has(q.id);
                  const saved = isQuestionBookmarked(q.id);
                  const typeLabel =
                    q.kind === 'mcq'
                      ? 'MCQ'
                      : q.kind === 'short'
                        ? isHi
                          ? 'लघु उत्तरीय'
                          : 'Short Answer'
                        : q.kind === 'long'
                          ? isHi
                            ? 'दीर्घ उत्तरीय'
                            : 'Long Answer'
                          : 'Assertion–Reason';

                  return (
                    <article
                      key={q.id}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                            Q{idx + 1} · {typeLabel} · {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                          </p>
                          <p className="text-sm sm:text-base font-medium text-[#0C1322] dark:text-white leading-relaxed">
                            {q.prompt}
                          </p>
                          {q.subPrompt && (
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                              {q.subPrompt}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={bookmarkBusyId === q.id}
                          onClick={() => handleToggleQuestionBookmark(q)}
                          aria-label={saved ? 'Remove bookmark' : 'Bookmark question'}
                          title={saved ? 'Saved to bookmarks' : 'Bookmark question'}
                          className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border transition-colors shrink-0 cursor-pointer ${
                            saved
                              ? 'bg-amber-50 dark:bg-amber-950/30 border-[#E0B44A] text-[#B88A24] dark:text-[#E0B44A]'
                              : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-[#1B4D89]'
                          }`}
                        >
                          {saved ? (
                            <BookmarkCheck className="w-5 h-5" />
                          ) : (
                            <Bookmark className="w-5 h-5" />
                          )}
                        </button>
                      </div>

                      {q.options && q.options.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          {q.options.map((opt, oi) => (
                            <div
                              key={oi}
                              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60"
                            >
                              <span className="font-mono font-semibold mr-2">
                                {String.fromCharCode(65 + oi)}.
                              </span>
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => toggleRevealAnswer(q.id)}
                          className="min-h-[42px] inline-flex items-center gap-1.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          {open ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                          {open
                            ? isHi
                              ? 'उत्तर छिपाएँ'
                              : 'Hide Answer'
                            : isHi
                              ? 'उत्तर देखें'
                              : 'Show Answer'}
                        </button>
                      </div>

                      {open && (
                        <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-950 dark:text-emerald-100 space-y-1.5">
                          <p className="font-semibold">
                            {isHi ? 'उत्तर: ' : 'Answer: '}
                            {q.answer}
                          </p>
                          {q.explanation && (
                            <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-200/90 leading-relaxed">
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}

                {filteredQuestions.length === 0 && (
                  <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                    {isHi
                      ? 'इस फ़िल्टर में कोई प्रश्न उपलब्ध नहीं है।'
                      : 'No questions found for this filter.'}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
