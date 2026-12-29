import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Languages,
  Loader2,
  RefreshCw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import {
  NCERT_CATALOG,
  NcertPracticeQuestion,
  NcertSubjectCatalog,
  NcertSummaryData,
  PREAUTHORED_NCERT_SUMMARIES,
} from '@/data/ncertCatalog';
import { EXAM_THEMES, RevisionDiagramCard } from '@/components/RevisionDiagrams';
import { NcertExamTag, RouteState } from '@/types/platform';

const EXAMS: NcertExamTag[] = ['UPSC', 'NEET', 'JEE', 'CUET', 'CBSE'];
const ALL_CLASSES = [6, 7, 8, 9, 10, 11, 12];

function getExamFilteredSubjects(cls: number, exam: NcertExamTag): NcertSubjectCatalog[] {
  return (NCERT_CATALOG[cls] || [])
    .map((s) => ({
      ...s,
      chapters: s.chapters.filter((ch) => ch.exams.includes(exam)),
    }))
    .filter((s) => s.exams.includes(exam) && s.chapters.length > 0);
}

function getAllowedClassesForExam(exam: NcertExamTag): number[] {
  if (exam === 'CUET') {
    const matched = ALL_CLASSES.filter((c) => c >= 12 && getExamFilteredSubjects(c, exam).length > 0);
    return matched.length > 0 ? matched : [12];
  }
  const matched = ALL_CLASSES.filter((c) => getExamFilteredSubjects(c, exam).length > 0);
  if (exam === 'NEET' || exam === 'JEE') {
    const senior = matched.filter((c) => c >= 11);
    return senior.length > 0 ? senior : matched;
  }
  return matched.length > 0 ? matched : [11, 12];
}

function pickInitialSelectionForExam(exam: NcertExamTag): {
  classLevel: number;
  subjectName: string;
  chapterId: string;
} {
  const classes = getAllowedClassesForExam(exam);
  // First try to land on a chapter with a pre-authored bilingual summary
  for (const cls of [...classes].reverse()) {
    const subjs = getExamFilteredSubjects(cls, exam);
    for (const s of subjs) {
      const rich = s.chapters.find((ch) => Boolean(PREAUTHORED_NCERT_SUMMARIES[ch.id]));
      if (rich) {
        return { classLevel: cls, subjectName: s.name, chapterId: rich.id };
      }
    }
  }
  // Fallback to the highest available class for that exam
  const fallbackCls = classes[classes.length - 1] || 12;
  const fallbackSubjs = getExamFilteredSubjects(fallbackCls, exam);
  return {
    classLevel: fallbackCls,
    subjectName: fallbackSubjs[0]?.name || '',
    chapterId: fallbackSubjs[0]?.chapters[0]?.id || '',
  };
}

type ViewMode = 'bilingual' | 'en' | 'hi';
type TabKey = 'summary' | 'practice';
type QuestionStyle = 'mixed' | 'assertion_reason' | 'statement_count';

export function NcertMasteryPage({
  initialExam,
  navigate,
}: {
  initialExam?: NcertExamTag;
  navigate: (next: RouteState) => void;
}) {
  const startingExam: NcertExamTag = initialExam || 'UPSC';
  const initPick = useMemo(() => pickInitialSelectionForExam(startingExam), [startingExam]);

  const [selectedExam, setSelectedExam] = useState<NcertExamTag>(startingExam);
  const [selectedClass, setSelectedClass] = useState<number>(initPick.classLevel);
  const [selectedSubject, setSelectedSubject] = useState<string>(initPick.subjectName);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(initPick.chapterId);
  const [customChapter, setCustomChapter] = useState('');
  const [useCustomChapter, setUseCustomChapter] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>('summary');
  const [viewMode, setViewMode] = useState<ViewMode>('bilingual');

  useEffect(() => {
    if (!initialExam) return;
    const pick = pickInitialSelectionForExam(initialExam);
    setSelectedExam(initialExam);
    setSelectedClass(pick.classLevel);
    setSelectedSubject(pick.subjectName);
    setSelectedChapterId(pick.chapterId);
    setUseCustomChapter(false);
    setSummaryError(null);
    setPracticeError(null);
    setQuestions([]);
    setQuizSubmitted(false);
  }, [initialExam]);

  // Summary state (cache live generated summaries by key)
  const [generatedSummaries, setGeneratedSummaries] = useState<Record<string, NcertSummaryData>>({});
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  // Practice state
  const [questionStyle, setQuestionStyle] = useState<QuestionStyle>('mixed');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [practiceLoading, setPracticeLoading] = useState(false);
  const [practiceError, setPracticeError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<NcertPracticeQuestion[]>([]);
  const [practiceMeta, setPracticeMeta] = useState<{
    chapter: string;
    subject: string;
    classLevel: number;
    exam: NcertExamTag;
  } | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const theme = EXAM_THEMES[selectedExam];
  const allowedClasses = useMemo(() => getAllowedClassesForExam(selectedExam), [selectedExam]);
  const subjects = useMemo(
    () => getExamFilteredSubjects(selectedClass, selectedExam),
    [selectedClass, selectedExam],
  );
  const coreSubjects = useMemo(() => subjects.filter((s) => !s.isOptional), [subjects]);
  const optionalSubjects = useMemo(() => subjects.filter((s) => Boolean(s.isOptional)), [subjects]);
  const activeSubjectObj = useMemo(
    () => subjects.find((s) => s.name === selectedSubject) || subjects[0],
    [subjects, selectedSubject],
  );
  const chapters = activeSubjectObj?.chapters || [];
  const activeChapterObj = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId) || chapters[0],
    [chapters, selectedChapterId],
  );

  // Quick previews STRICTLY matching the active exam lens only
  const examQuickPreviews = useMemo(() => {
    const items: Array<{ label: string; cls: number; subject: string; chapterId: string }> = [];
    for (const cls of [...allowedClasses].reverse()) {
      for (const s of getExamFilteredSubjects(cls, selectedExam)) {
        for (const ch of s.chapters) {
          if (PREAUTHORED_NCERT_SUMMARIES[ch.id] && items.length < 4) {
            items.push({
              label: `${s.name.split(' (')[0]} ${cls}: ${ch.title.split(' (')[0]}`,
              cls,
              subject: s.name,
              chapterId: ch.id,
            });
          }
        }
      }
    }
    if (items.length < 3) {
      for (const cls of [...allowedClasses].reverse()) {
        for (const s of getExamFilteredSubjects(cls, selectedExam)) {
          const first = s.chapters[0];
          if (first && !items.some((x) => x.chapterId === first.id) && items.length < 3) {
            items.push({
              label: `${s.name.split(' (')[0]} ${cls}`,
              cls,
              subject: s.name,
              chapterId: first.id,
            });
          }
        }
      }
    }
    return items;
  }, [allowedClasses, selectedExam]);

  const effectiveChapterTitle =
    useCustomChapter && customChapter.trim().length >= 2
      ? customChapter.trim()
      : activeChapterObj?.title || '';

  const summaryCacheKey = `${selectedClass}__${activeSubjectObj?.name || ''}__${
    useCustomChapter ? customChapter.trim().toLowerCase() : activeChapterObj?.id || ''
  }__${selectedExam}`;

  const activeSummary: { data: NcertSummaryData | null; source: 'gemini' | 'curated' | null } =
    useMemo(() => {
      if (generatedSummaries[summaryCacheKey]) {
        return { data: generatedSummaries[summaryCacheKey], source: 'gemini' };
      }
      if (!useCustomChapter && activeChapterObj && PREAUTHORED_NCERT_SUMMARIES[activeChapterObj.id]) {
        return { data: PREAUTHORED_NCERT_SUMMARIES[activeChapterObj.id], source: 'curated' };
      }
      return { data: null, source: null };
    }, [generatedSummaries, summaryCacheKey, useCustomChapter, activeChapterObj]);

  const handleExamChange = (exam: NcertExamTag) => {
    setSelectedExam(exam);
    const pick = pickInitialSelectionForExam(exam);
    setSelectedClass(pick.classLevel);
    setSelectedSubject(pick.subjectName);
    setSelectedChapterId(pick.chapterId);
    setUseCustomChapter(false);
    setSummaryError(null);
    setPracticeError(null);
    setQuestions([]);
    setQuizSubmitted(false);
  };

  const handleClassChange = (cls: number) => {
    setSelectedClass(cls);
    const nextSubjects = getExamFilteredSubjects(cls, selectedExam);
    if (nextSubjects.length > 0) {
      setSelectedSubject(nextSubjects[0].name);
      setSelectedChapterId(nextSubjects[0].chapters[0]?.id || '');
    } else {
      setSelectedSubject('');
      setSelectedChapterId('');
    }
    setUseCustomChapter(false);
    setSummaryError(null);
  };

  const handleSubjectChange = (subjectName: string) => {
    setSelectedSubject(subjectName);
    const subj = subjects.find((s) => s.name === subjectName);
    if (subj && subj.chapters.length > 0) {
      setSelectedChapterId(subj.chapters[0].id);
    } else {
      setSelectedChapterId('');
    }
    setUseCustomChapter(false);
    setSummaryError(null);
  };

  const handleGenerateSummary = async () => {
    if (!effectiveChapterTitle || !activeSubjectObj) return;
    setSummaryLoading(true);
    setSummaryError(null);
    try {
      const resp = await fetch('/api/ncert/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classLevel: selectedClass,
          subject: activeSubjectObj.name,
          chapter: effectiveChapterTitle,
          targetExam: selectedExam,
        }),
      });
      const json = await resp.json();
      if (!resp.ok) {
        throw new Error(json?.error || `Request failed (${resp.status})`);
      }
      if (!json?.summary) {
        throw new Error('Summary payload was empty. Please try again.');
      }
      setGeneratedSummaries((prev) => ({
        ...prev,
        [summaryCacheKey]: json.summary as NcertSummaryData,
      }));
    } catch (err) {
      setSummaryError(err instanceof Error ? err.message : 'Unable to generate summary right now.');
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleGeneratePractice = async () => {
    if (!effectiveChapterTitle || !activeSubjectObj) return;
    setPracticeLoading(true);
    setPracticeError(null);
    setAnswers({});
    setRevealed({});
    setQuizSubmitted(false);
    try {
      const resp = await fetch('/api/ncert/practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classLevel: selectedClass,
          subject: activeSubjectObj.name,
          chapter: effectiveChapterTitle,
          targetExam: selectedExam,
          questionStyle,
          count: questionCount,
          language: viewMode,
        }),
      });
      const json = await resp.json();
      if (!resp.ok) {
        throw new Error(json?.error || `Request failed (${resp.status})`);
      }
      if (!Array.isArray(json?.questions) || json.questions.length === 0) {
        throw new Error('No questions were returned. Please try again.');
      }
      setQuestions(json.questions as NcertPracticeQuestion[]);
      setPracticeMeta({
        chapter: effectiveChapterTitle,
        subject: activeSubjectObj.name,
        classLevel: selectedClass,
        exam: selectedExam,
      });
    } catch (err) {
      setPracticeError(
        err instanceof Error ? err.message : 'Unable to generate practice MCQs right now.',
      );
    } finally {
      setPracticeLoading(false);
    }
  };

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let arTotal = 0;
    let arCorrect = 0;
    let scTotal = 0;
    let scCorrect = 0;
    for (const q of questions) {
      if (q.type === 'assertion_reason') arTotal += 1;
      else scTotal += 1;
      const ans = answers[q.id];
      if (ans !== undefined) {
        answered += 1;
        if (ans === q.correctIndex) {
          correct += 1;
          if (q.type === 'assertion_reason') arCorrect += 1;
          else scCorrect += 1;
        }
      }
    }
    return {
      total: questions.length,
      answered,
      correct,
      accuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
      arTotal,
      arCorrect,
      scTotal,
      scCorrect,
    };
  }, [questions, answers]);

  const showEn = viewMode === 'bilingual' || viewMode === 'en';
  const showHi = viewMode === 'bilingual' || viewMode === 'hi';

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Themed Header */}
      <section className={`rounded-2xl border ${theme.borderClass} ${theme.surfaceClass} p-6 sm:p-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6`}>
        <div className="space-y-2 max-w-3xl">
          <p className={`text-xs font-semibold ${theme.badgeTextClass}`}>
            SatyaRaj ONE · {theme.label} Focus · {theme.tagline}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
            {theme.label} NCERT Mastery
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Strictly showing <strong>{theme.label}</strong>-aligned NCERT classes, core &amp; optional subjects, visual revision diagrams, bilingual English &amp; Hindi notes, Exam Traps, and Assertion–Reason practice.
          </p>
        </div>

        {/* Target Exam Focus Switcher */}
        <div className="space-y-1.5 shrink-0">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Primary exam lens</p>
          <div className="flex flex-wrap gap-1.5">
            {EXAMS.map((exam) => {
              const active = selectedExam === exam;
              const btnTheme = EXAM_THEMES[exam];
              return (
                <button
                  key={exam}
                  type="button"
                  onClick={() => handleExamChange(exam)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? btnTheme.activeBtnClass
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                  }`}
                >
                  {exam}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selector Control Panel */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          {/* Class Selector */}
          <div className="lg:col-span-2 space-y-1.5">
            <label
              htmlFor="ncert-class-select"
              className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
            >
              NCERT Class
            </label>
            <select
              id="ncert-class-select"
              value={selectedClass}
              onChange={(e) => handleClassChange(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
            >
              {allowedClasses.map((cls) => (
                <option key={cls} value={cls}>
                  Class {cls}
                </option>
              ))}
            </select>
          </div>

          {/* Subject Selector (strictly filtered to selectedExam, grouped Core vs Optional) */}
          <div className="lg:col-span-4 space-y-1.5">
            <label
              htmlFor="ncert-subject-select"
              className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
            >
              {selectedExam} Subject
            </label>
            <select
              id="ncert-subject-select"
              value={activeSubjectObj?.name || ''}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
            >
              {coreSubjects.length > 0 && (
                <optgroup label="Core Subjects">
                  {coreSubjects.map((subj) => (
                    <option key={subj.name} value={subj.name}>
                      {subj.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {optionalSubjects.length > 0 && (
                <optgroup label="Optional & Elective Subjects">
                  {optionalSubjects.map((subj) => (
                    <option key={subj.name} value={subj.name}>
                      {subj.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>

          {/* Chapter Selector */}
          <div className="lg:col-span-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="ncert-chapter-select"
                className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
              >
                Chapter
              </label>
              <button
                type="button"
                onClick={() => setUseCustomChapter((v) => !v)}
                className="text-xs font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
              >
                {useCustomChapter ? 'Pick from catalog' : 'Enter custom chapter'}
              </button>
            </div>
            {useCustomChapter ? (
              <input
                id="ncert-chapter-select"
                type="text"
                value={customChapter}
                onChange={(e) => setCustomChapter(e.target.value)}
                placeholder="e.g., Fundamental Rights, Thermodynamics…"
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
              />
            ) : (
              <select
                id="ncert-chapter-select"
                value={activeChapterObj?.id || ''}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
              >
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Ch. {ch.number}: {ch.title}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Language View Mode */}
          <div className="lg:col-span-2 space-y-1.5">
            <label
              htmlFor="ncert-lang-select"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#0C1322] dark:text-slate-200"
            >
              <Languages className="w-3.5 h-3.5" />
              Display
            </label>
            <select
              id="ncert-lang-select"
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as ViewMode)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
            >
              <option value="bilingual">EN + हिन्दी</option>
              <option value="en">English Only</option>
              <option value="hi">हिन्दी केवल</option>
            </select>
          </div>
        </div>

        {/* Visible Optional / Elective Subject Selector Bar */}
        {optionalSubjects.length > 0 && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 mr-1">
              Optional / Elective (Class {selectedClass}):
            </span>
            {optionalSubjects.map((subj) => {
              const active = activeSubjectObj?.name === subj.name;
              return (
                <button
                  key={subj.name}
                  type="button"
                  onClick={() => handleSubjectChange(subj.name)}
                  className={`px-3 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? theme.activeBtnClass
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                  }`}
                >
                  {subj.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Selected context + exam-matched quick previews */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            Selected ({theme.label}):{' '}
            <span className="font-semibold text-[#0C1322] dark:text-white">
              Class {selectedClass} · {activeSubjectObj?.name || '—'} ·{' '}
              {effectiveChapterTitle || 'Enter a chapter name'}
            </span>
          </div>
          {examQuickPreviews.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                {selectedExam} quick open:
              </span>
              {examQuickPreviews.map((item) => (
                <button
                  key={item.chapterId}
                  type="button"
                  onClick={() => {
                    setSelectedClass(item.cls);
                    setSelectedSubject(item.subject);
                    setSelectedChapterId(item.chapterId);
                    setUseCustomChapter(false);
                    setActiveTab('summary');
                  }}
                  className={`font-medium hover:underline cursor-pointer ${theme.badgeTextClass}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Primary Module Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('summary')}
            className={`inline-flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'summary'
                ? 'border-[#1B4D89] dark:border-[#E0B44A] text-[#0C1322] dark:text-white'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0C1322] dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Bilingual Summary &amp; Exam Traps
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('practice')}
            className={`inline-flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'practice'
                ? 'border-[#1B4D89] dark:border-[#E0B44A] text-[#0C1322] dark:text-white'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0C1322] dark:hover:text-white'
            }`}
          >
            <Target className="w-4 h-4" />
            Assertion–Reason &amp; Statement MCQs
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate({ page: 'tests', classLevel: selectedClass })}
          className="pb-3 text-xs font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
        >
          Open Full Timed Test Centre →
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: BILINGUAL SUMMARY NOTES & EXAM TRAPS                       */}
      {/* ================================================================= */}
      {activeTab === 'summary' && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {activeSummary.source === 'gemini'
                ? `Generated live via Gemini API for ${selectedExam} focus`
                : activeSummary.source === 'curated'
                  ? 'Pre-authored bilingual NCERT summary · Regenerate anytime for custom exam focus'
                  : 'No pre-authored summary stored for this chapter yet — generate one live with Gemini AI.'}
            </div>
            <button
              type="button"
              disabled={summaryLoading || !effectiveChapterTitle}
              onClick={handleGenerateSummary}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {summaryLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Generating Bilingual Notes…
                </>
              ) : (
                <>
                  {activeSummary.data ? (
                    <RefreshCw className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  {activeSummary.data
                    ? `Tailor Summary for ${selectedExam}`
                    : 'Generate Bilingual Summary'}
                </>
              )}
            </button>
          </div>

          {summaryError && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-300">
              {summaryError}
            </div>
          )}

          {/* Visual Revision Diagram — ALWAYS rendered for every chapter */}
          {effectiveChapterTitle && activeSubjectObj && (
            <RevisionDiagramCard
              subject={activeSubjectObj.name}
              chapter={effectiveChapterTitle}
              examTheme={theme}
            />
          )}

          {!activeSummary.data && !summaryLoading && (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center space-y-4">
              <p className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                Ready to build Class {selectedClass} · {effectiveChapterTitle || 'your chapter'}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
                Click <strong>Generate Bilingual Summary</strong> above to create NCERT-grounded English &amp; Hindi notes, section takeaways, high-yield terminology, and highlighted <strong>Exam Trap</strong> warnings tailored specifically for {selectedExam}.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  disabled={!effectiveChapterTitle}
                  onClick={() => setActiveTab('practice')}
                  className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  Or jump straight to Assertion–Reason &amp; Statement MCQ Practice →
                </button>
              </div>
            </div>
          )}

          {summaryLoading && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center space-y-3">
              <Loader2 className="w-6 h-6 animate-spin text-[#B88A24] dark:text-[#E0B44A] mx-auto" />
              <p className="text-sm font-medium text-[#0C1322] dark:text-white">
                Preparing bilingual English &amp; Hindi NCERT summary with Exam Traps…
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tailoring concepts for {selectedExam} · Class {selectedClass} {activeSubjectObj?.name}
              </p>
            </div>
          )}

          {activeSummary.data && !summaryLoading && (
            <div className="space-y-8">
              {/* Bilingual Chapter Overview */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0C1322] dark:text-white">
                    {effectiveChapterTitle}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Class {selectedClass} · {activeSubjectObj?.name} · {selectedExam} Focus
                  </span>
                </div>
                <div
                  className={`grid gap-6 ${
                    viewMode === 'bilingual' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {showEn && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                        English Overview
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {activeSummary.data.overviewEn}
                      </p>
                    </div>
                  )}
                  {showHi && (
                    <div
                      className={`space-y-1.5 ${
                        viewMode === 'bilingual'
                          ? 'md:border-l md:border-slate-200 dark:md:border-slate-800 md:pl-6'
                          : ''
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                        हिन्दी सारांश
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {activeSummary.data.overviewHi}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Structured Summary Sections */}
              <div className="space-y-5">
                {activeSummary.data.sections.map((section, idx) => (
                  <article
                    key={`${section.headingEn}-${idx}`}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5"
                  >
                    <div className="space-y-1 pb-3 border-b border-slate-100 dark:border-slate-800">
                      {showEn && (
                        <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                          {section.headingEn}
                        </h3>
                      )}
                      {showHi && (
                        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                          {section.headingHi}
                        </p>
                      )}
                    </div>

                    <div
                      className={`grid gap-6 ${
                        viewMode === 'bilingual' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {showEn && (
                        <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {section.pointsEn.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1B4D89] dark:bg-[#E0B44A] shrink-0" />
                              <span>{pt}</span>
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
                          {section.pointsHi.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B88A24] dark:bg-[#E0B44A] shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Inline Highlighted Exam Trap Line */}
                    {(section.examTrapEn || section.examTrapHi) && (
                      <div className="rounded-xl border border-amber-300/90 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/30 p-4 flex items-start gap-3">
                        <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 mt-0.5 shrink-0" />
                        <div className="space-y-1 text-sm leading-relaxed">
                          <p className="text-xs font-bold tracking-wide text-amber-800 dark:text-amber-300">
                            EXAM TRAP · परीक्षा जाल
                          </p>
                          {showEn && section.examTrapEn && (
                            <p className="text-[#3B2600] dark:text-amber-100 font-medium">
                              {section.examTrapEn}
                            </p>
                          )}
                          {showHi && section.examTrapHi && (
                            <p className="text-[#5C3D06] dark:text-amber-200/90">
                              {section.examTrapHi}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {/* Dedicated Exam Trap Radar */}
              {activeSummary.data.examTraps.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                      High-Risk Exam Traps
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeSummary.data.examTraps.map((trap, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/20 p-5 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#0C1322] dark:text-amber-200">
                            {showEn ? trap.titleEn : trap.titleHi}
                          </h3>
                          <span className="font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-300 shrink-0">
                            {trap.examTag}
                          </span>
                        </div>
                        {viewMode === 'bilingual' && (
                          <p className="text-xs font-medium text-amber-900/80 dark:text-amber-300/80">
                            {trap.titleHi}
                          </p>
                        )}
                        <div className="space-y-1.5 text-xs leading-relaxed">
                          <p className="text-red-800 dark:text-red-300">
                            <strong>Common Trap:</strong> {showEn ? trap.trapEn : trap.trapHi}
                          </p>
                          {viewMode === 'bilingual' && (
                            <p className="text-red-800/85 dark:text-red-300/85">{trap.trapHi}</p>
                          )}
                        </div>
                        <div className="pt-2 border-t border-amber-200/80 dark:border-amber-800/50 space-y-1.5 text-xs leading-relaxed">
                          <p className="text-emerald-900 dark:text-emerald-300">
                            <strong>NCERT Fact:</strong>{' '}
                            {showEn ? trap.correctionEn : trap.correctionHi}
                          </p>
                          {viewMode === 'bilingual' && (
                            <p className="text-emerald-900/85 dark:text-emerald-300/85">
                              {trap.correctionHi}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* High-Yield Bilingual Glossary */}
              {activeSummary.data.highYieldKeywords.length > 0 && (
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
                  <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    High-Yield Bilingual Terminology
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                          {showEn && <th className="py-2.5 pr-4 font-semibold">Term (EN)</th>}
                          {showHi && <th className="py-2.5 pr-4 font-semibold">शब्दावली (HI)</th>}
                          {showEn && <th className="py-2.5 pr-4 font-semibold">Definition</th>}
                          {showHi && <th className="py-2.5 font-semibold">परिभाषा</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {activeSummary.data.highYieldKeywords.map((kw, i) => (
                          <tr key={i} className="align-top">
                            {showEn && (
                              <td className="py-3 pr-4 font-semibold text-[#0C1322] dark:text-white whitespace-nowrap">
                                {kw.termEn}
                              </td>
                            )}
                            {showHi && (
                              <td className="py-3 pr-4 font-semibold text-[#1B4D89] dark:text-[#E0B44A] whitespace-nowrap">
                                {kw.termHi}
                              </td>
                            )}
                            {showEn && (
                              <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                                {kw.meaningEn}
                              </td>
                            )}
                            {showHi && (
                              <td className="py-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                                {kw.meaningHi}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* CTA into Practice Tab */}
              <div className="bg-[#0C1322] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#E0B44A] font-medium">Test trap recognition</p>
                  <h3 className="font-editorial text-2xl font-semibold">
                    Practice {selectedExam}-style Assertion–Reason &amp; Statement MCQs
                  </h3>
                  <p className="text-sm text-slate-300">
                    Generate fresh, chapter-specific questions with Gemini AI and check every statement verdict.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className="px-5 py-3 text-sm font-semibold rounded-lg bg-[#E0B44A] text-[#0C1322] hover:bg-[#d1a236] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Practice Lab →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: GEMINI-POWERED ASSERTION-REASON & STATEMENT COUNT MCQs     */}
      {/* ================================================================= */}
      {activeTab === 'practice' && (
        <div className="space-y-8">
          {/* Generator Controls */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-5 space-y-1.5">
                <label
                  htmlFor="practice-style-select"
                  className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
                >
                  Question Pattern
                </label>
                <select
                  id="practice-style-select"
                  value={questionStyle}
                  onChange={(e) => setQuestionStyle(e.target.value as QuestionStyle)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
                >
                  <option value="mixed">
                    Mixed: Assertion–Reason + “How many statements are correct?”
                  </option>
                  <option value="assertion_reason">
                    Assertion–Reason Only (NEET / JEE / CUET)
                  </option>
                  <option value="statement_count">
                    “How many statements are correct?” Only (UPSC Prelims)
                  </option>
                </select>
              </div>

              <div className="md:col-span-3 space-y-1.5">
                <label
                  htmlFor="practice-count-select"
                  className="block text-xs font-semibold text-[#0C1322] dark:text-slate-200"
                >
                  Questions to Generate
                </label>
                <select
                  id="practice-count-select"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]/40"
                >
                  <option value={3}>3 Questions (Quick Drill)</option>
                  <option value={5}>5 Questions (Standard Set)</option>
                  <option value={8}>8 Questions (Deep Mastery)</option>
                </select>
              </div>

              <div className="md:col-span-4">
                <button
                  type="button"
                  disabled={practiceLoading || !effectiveChapterTitle}
                  onClick={handleGeneratePractice}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {practiceLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Generating via Gemini API…
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate {selectedExam} Practice Set
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Every question is generated live from the NCERT syllabus context for{' '}
              <strong className="text-[#0C1322] dark:text-slate-200">
                Class {selectedClass} · {activeSubjectObj?.name} · {effectiveChapterTitle || 'Selected Chapter'}
              </strong>{' '}
              using Gemini API, complete with statement-by-statement verification and Exam Trap warnings.
            </p>
          </div>

          {practiceError && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-300">
              {practiceError}
            </div>
          )}

          {practiceLoading && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <Loader2 className="w-7 h-7 animate-spin text-[#B88A24] dark:text-[#E0B44A] mx-auto" />
              <p className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                Drafting {questionCount} {selectedExam}-grade MCQs…
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Crafting subtle Assertion–Reason causality checks and multi-statement traps with exact Hindi Devanagari translations.
              </p>
            </div>
          )}

          {!practiceLoading && questions.length === 0 && !practiceError && (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-12 text-center space-y-3">
              <Target className="w-8 h-8 text-[#B88A24] dark:text-[#E0B44A] mx-auto" />
              <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                No Practice Set Generated Yet
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
                Select your target exam pattern above and click <strong>Generate {selectedExam} Practice Set</strong> to test your grasp of NCERT facts using authentic UPSC “How many statements are correct?” and NEET/JEE Assertion–Reason formats.
              </p>
            </div>
          )}

          {!practiceLoading && questions.length > 0 && (
            <div className="space-y-6">
              {/* Live Score Bar */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 tabular-nums">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {practiceMeta?.exam} Practice · Class {practiceMeta?.classLevel} ·{' '}
                    {practiceMeta?.subject} · {practiceMeta?.chapter}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-[#0C1322] dark:text-white">
                    <span>
                      Attempted: <span className="font-mono">{stats.answered}/{stats.total}</span>
                    </span>
                    <span>
                      Correct: <span className="font-mono text-emerald-700 dark:text-emerald-400">{stats.correct}</span>
                    </span>
                    {stats.arTotal > 0 && (
                      <span className="text-xs text-slate-600 dark:text-slate-300">
                        Assertion–Reason: <span className="font-mono">{stats.arCorrect}/{stats.arTotal}</span>
                      </span>
                    )}
                    {stats.scTotal > 0 && (
                      <span className="text-xs text-slate-600 dark:text-slate-300">
                        Statement Count: <span className="font-mono">{stats.scCorrect}/{stats.scTotal}</span>
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {!quizSubmitted ? (
                    <button
                      type="button"
                      onClick={() => {
                        const allRev: Record<string, boolean> = {};
                        questions.forEach((q) => {
                          allRev[q.id] = true;
                        });
                        setRevealed(allRev);
                        setQuizSubmitted(true);
                      }}
                      className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#0C1322] dark:border-[#E0B44A] text-[#0C1322] dark:text-[#E0B44A] hover:bg-[#0C1322] hover:text-white dark:hover:bg-[#E0B44A] dark:hover:text-[#0C1322] transition-colors cursor-pointer"
                    >
                      Reveal All Solutions
                    </button>
                  ) : (
                    <span className="font-mono text-lg font-semibold text-[#0C1322] dark:text-[#E0B44A]">
                      {stats.accuracy}% Accuracy
                    </span>
                  )}
                </div>
              </div>

              {/* Question Cards */}
              {questions.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isRevealed = Boolean(revealed[q.id]);
                const isCorrect = chosen === q.correctIndex;
                const optionLetters = ['A', 'B', 'C', 'D'];

                return (
                  <article
                    key={q.id || qIdx}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5"
                  >
                    {/* Top meta row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono font-semibold text-[#0C1322] dark:text-white">
                          Q{qIdx + 1}
                        </span>
                        <span className="font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                          {q.type === 'assertion_reason'
                            ? 'Assertion–Reason'
                            : 'Statement Count'}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {q.examTag} · {q.difficulty === 'hard' ? 'Hard' : 'Medium'}
                        </span>
                      </div>
                      {isRevealed && chosen !== undefined && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isCorrect
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-red-700 dark:text-red-400'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      )}
                    </div>

                    {/* Prompt */}
                    <div className="space-y-2">
                      {showEn && (
                        <p className="text-sm sm:text-base font-medium text-[#0C1322] dark:text-white leading-relaxed">
                          {q.promptEn}
                        </p>
                      )}
                      {showHi && (
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {q.promptHi}
                        </p>
                      )}
                    </div>

                    {/* Assertion-Reason Blocks */}
                    {q.type === 'assertion_reason' && (q.assertionEn || q.assertionHi) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl bg-[#F8F9FB] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-1.5">
                          <p className="text-xs font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                            Assertion (A) · अभिकथन (A)
                          </p>
                          {showEn && (
                            <p className="text-sm text-[#0C1322] dark:text-slate-100 leading-relaxed">
                              {q.assertionEn}
                            </p>
                          )}
                          {showHi && (
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                              {q.assertionHi}
                            </p>
                          )}
                        </div>
                        <div className="rounded-xl bg-[#F8F9FB] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-1.5">
                          <p className="text-xs font-bold text-[#B88A24] dark:text-[#E0B44A]">
                            Reason (R) · कारण (R)
                          </p>
                          {showEn && (
                            <p className="text-sm text-[#0C1322] dark:text-slate-100 leading-relaxed">
                              {q.reasonEn}
                            </p>
                          )}
                          {showHi && (
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                              {q.reasonHi}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Statement Count List */}
                    {q.type === 'statement_count' && q.statements && q.statements.length > 0 && (
                      <ol className="space-y-2.5">
                        {q.statements.map((st, sIdx) => (
                          <li
                            key={sIdx}
                            className={`rounded-xl border p-3.5 text-sm leading-relaxed transition-colors ${
                              isRevealed
                                ? st.isCorrect
                                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                                  : 'border-red-300 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20'
                                : 'border-slate-200 dark:border-slate-800 bg-[#F8F9FB] dark:bg-slate-800/40'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1">
                                <div className="flex items-start gap-2.5">
                                  <span className="font-mono text-xs font-bold text-[#0C1322] dark:text-white mt-0.5 shrink-0">
                                    {sIdx + 1}.
                                  </span>
                                  <div className="space-y-1">
                                    {showEn && (
                                      <p className="text-[#0C1322] dark:text-slate-100">
                                        {st.textEn}
                                      </p>
                                    )}
                                    {showHi && (
                                      <p className="text-xs text-slate-600 dark:text-slate-300">
                                        {st.textHi}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                              {isRevealed && (
                                <span
                                  className={`font-mono text-xs font-bold shrink-0 ${
                                    st.isCorrect
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : 'text-red-700 dark:text-red-400'
                                  }`}
                                >
                                  {st.isCorrect ? 'TRUE' : 'FALSE'}
                                </span>
                              )}
                            </div>
                            {isRevealed && (st.noteEn || st.noteHi) && (
                              <div className="mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
                                {showEn && <p>{st.noteEn}</p>}
                                {showHi && <p className="text-slate-600 dark:text-slate-400">{st.noteHi}</p>}
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Options */}
                    <div className="grid grid-cols-1 gap-2.5">
                      {q.optionsEn.map((optEn, oIdx) => {
                        const optHi = q.optionsHi[oIdx] || '';
                        const selected = chosen === oIdx;
                        const isAnswer = oIdx === q.correctIndex;

                        let styleClass =
                          'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-[#1B4D89] dark:hover:border-[#E0B44A]';
                        if (isRevealed) {
                          if (isAnswer) {
                            styleClass =
                              'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30';
                          } else if (selected && !isAnswer) {
                            styleClass = 'border-red-400 bg-red-50/70 dark:bg-red-950/30';
                          }
                        } else if (selected) {
                          styleClass =
                            'border-[#1B4D89] dark:border-[#E0B44A] bg-[#1B4D89]/5 dark:bg-[#E0B44A]/10';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isRevealed}
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: oIdx,
                              }))
                            }
                            className={`text-left rounded-xl border p-3.5 transition-colors flex items-start gap-3 ${styleClass} ${
                              isRevealed ? 'cursor-default' : 'cursor-pointer'
                            }`}
                          >
                            <span className="font-mono text-xs font-bold text-[#0C1322] dark:text-white mt-0.5 shrink-0">
                              ({optionLetters[oIdx] || oIdx + 1})
                            </span>
                            <span className="space-y-0.5 text-sm">
                              {showEn && (
                                <span className="block text-[#0C1322] dark:text-slate-100">
                                  {optEn}
                                </span>
                              )}
                              {showHi && optHi && (
                                <span className="block text-xs text-slate-600 dark:text-slate-300">
                                  {optHi}
                                </span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Check Answer Button */}
                    {!isRevealed && (
                      <div className="pt-1 flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: true }))}
                          className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors cursor-pointer"
                        >
                          {chosen !== undefined ? 'Check Answer & Explanations' : 'Show Solution'}
                        </button>
                      </div>
                    )}

                    {/* Explanation + Exam Trap Reveal */}
                    {isRevealed && (
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                        <div className="space-y-1.5 text-sm leading-relaxed">
                          <p className="text-xs font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                            Detailed Explanation · व्याख्या (Correct Answer: {optionLetters[q.correctIndex]})
                          </p>
                          {showEn && (
                            <p className="text-slate-700 dark:text-slate-200">{q.explanationEn}</p>
                          )}
                          {showHi && (
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                              {q.explanationHi}
                            </p>
                          )}
                        </div>

                        <div className="rounded-xl border border-amber-300/90 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 mt-0.5 shrink-0" />
                          <div className="space-y-0.5 text-xs leading-relaxed">
                            <p className="font-bold text-amber-800 dark:text-amber-300">
                              EXAM TRAP · परीक्षा जाल
                            </p>
                            {showEn && (
                              <p className="text-[#3B2600] dark:text-amber-100 font-medium">
                                {q.examTrapEn}
                              </p>
                            )}
                            {showHi && (
                              <p className="text-[#5C3D06] dark:text-amber-200/90">
                                {q.examTrapHi}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
