import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Loader2,
  Lock,
  Sparkles,
  Square,
  Zap,
} from 'lucide-react';
import {
  CbseStream,
  CbseSyllabusRecord,
  buildSyllabusDocId,
  fetchCbseSyllabusByClass,
  getStarterSyllabusForClass,
  upsertCbseSyllabusSubject,
} from '@/lib/cbseCmsService';
import {
  FactoryChapterContent,
  FactoryChapterRecord,
  buildFactoryChapterDocId,
  createEmptyChapterContent,
  fetchFactoryChaptersBySyllabus,
  fetchNcertSyllabusFromGemini,
  generateFactoryChapterFromGemini,
  saveFactoryChapterToFirestore,
} from '@/lib/cbseFactoryService';
import { FactoryVisualEditor } from '@/components/FactoryVisualEditor';
import { useAuth } from '@/contexts/AuthContext';
import { RouteState } from '@/types/platform';

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export function CbseFactoryPage({
  navigate,
  onOpenAuth,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, isAdmin, authReady } = useAuth();

  // 1. Master Syllabus Loader state
  const [classLevel, setClassLevel] = useState<number>(12);
  const [stream, setStream] = useState<CbseStream>('science');
  const [loadingSyllabusFromAi, setLoadingSyllabusFromAi] = useState(false);

  // Loaded subjects from Firestore cbse_syllabus (merged with starter catalog if empty)
  const [firestoreSubjects, setFirestoreSubjects] = useState<CbseSyllabusRecord[]>([]);
  const [selectedSyllabusId, setSelectedSyllabusId] = useState<string>('');
  const [chaptersMap, setChaptersMap] = useState<Record<string, FactoryChapterRecord>>({});
  const [loadingBoard, setLoadingBoard] = useState(false);

  // Single chapter generation state
  const [generatingDocId, setGeneratingDocId] = useState<string | null>(null);

  // Full Subject batch generator state
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState<{ done: number; total: number; message: string }>({
    done: 0,
    total: 0,
    message: '',
  });
  const cancelBatchRef = useRef(false);

  // Feedback banners
  const [banner, setBanner] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  // Visual Editor state
  const [editingChapter, setEditingChapter] = useState<{
    chapterDocId: string;
    number: number;
    title: string;
    status: 'pending' | 'live';
    content: FactoryChapterContent;
  } | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const effectiveStream: CbseStream = classLevel >= 11 ? stream : 'none';

  const loadSyllabusList = async (cls: number) => {
    setLoadingBoard(true);
    try {
      const fsSubs = await fetchCbseSyllabusByClass(cls);
      setFirestoreSubjects(fsSubs);
    } finally {
      setLoadingBoard(false);
    }
  };

  useEffect(() => {
    loadSyllabusList(classLevel);
  }, [classLevel]);

  const availableSubjects = useMemo(() => {
    const starter = getStarterSyllabusForClass(classLevel, effectiveStream);
    const fsMatching = firestoreSubjects.filter((s) =>
      classLevel < 11 ? true : s.stream === effectiveStream || s.stream === 'none',
    );
    const map = new Map<string, CbseSyllabusRecord>();
    for (const s of starter) map.set(s.subjectName.toLowerCase(), s);
    for (const s of fsMatching) map.set(s.subjectName.toLowerCase(), s);
    return Array.from(map.values());
  }, [classLevel, effectiveStream, firestoreSubjects]);

  useEffect(() => {
    if (availableSubjects.length === 0) {
      setSelectedSyllabusId('');
      return;
    }
    if (!availableSubjects.some((s) => s.syllabusId === selectedSyllabusId)) {
      setSelectedSyllabusId(availableSubjects[0].syllabusId);
    }
  }, [availableSubjects, selectedSyllabusId]);

  const selectedSubject = useMemo(
    () =>
      availableSubjects.find((s) => s.syllabusId === selectedSyllabusId) ||
      availableSubjects[0] ||
      null,
    [availableSubjects, selectedSyllabusId],
  );

  // Fetch chapter statuses from Firestore cbse_chapters for the active subject
  useEffect(() => {
    if (!selectedSubject) return;
    let cancelled = false;
    fetchFactoryChaptersBySyllabus(selectedSubject.syllabusId).then((map) => {
      if (!cancelled) setChaptersMap(map);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedSubject]);

  // Step 1: Load NCERT Subjects & Chapters from Gemini API and save to Firestore cbse_syllabus
  const handleLoadNcertSyllabus = async () => {
    if (!firebaseUser || !isAdmin) return;
    setBanner(null);
    setLoadingSyllabusFromAi(true);
    try {
      const subjects = await fetchNcertSyllabusFromGemini({
        classLevel,
        stream: effectiveStream,
      });

      if (subjects.length === 0) {
        throw new Error('No subjects were returned. Please try again.');
      }

      for (const sub of subjects) {
        const syllabusId = buildSyllabusDocId(classLevel, effectiveStream, sub.subjectName);
        await upsertCbseSyllabusSubject(
          {
            syllabusId,
            classLevel,
            stream: effectiveStream,
            subjectCode: sub.subjectCode || '',
            subjectName: sub.subjectName,
            subjectNameHi: sub.subjectNameHi,
            chapters: (sub.chapters || []).map((ch, idx) => ({
              id: `${syllabusId}_ch${ch.number || idx + 1}`,
              number: ch.number || idx + 1,
              title: ch.title,
              topics: Array.isArray(ch.topics) ? ch.topics : [],
            })),
          },
          firebaseUser.email || 'admin',
        );
      }

      await loadSyllabusList(classLevel);
      setBanner({
        kind: 'success',
        text: `Loaded ${subjects.length} official NCERT subject(s) and their complete chapter lists for Class ${classLevel}${classLevel >= 11 ? ` (${stream})` : ''} into cbse_syllabus.`,
      });
    } catch (err) {
      setBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to load NCERT syllabus.',
      });
    } finally {
      setLoadingSyllabusFromAi(false);
    }
  };

  // Generate a single chapter and save into Firestore cbse_chapters
  const generateSingleChapter = async (
    ch: { number: number; title: string; topics: string[] },
    subject: CbseSyllabusRecord,
  ): Promise<FactoryChapterRecord> => {
    const chapterDocId = buildFactoryChapterDocId(subject.syllabusId, ch.number, ch.title);
    const content = await generateFactoryChapterFromGemini({
      classLevel: subject.classLevel,
      stream: subject.stream,
      subjectName: subject.subjectName,
      chapterNumber: ch.number,
      chapterTitle: ch.title,
      subTopics: ch.topics,
    });

    await saveFactoryChapterToFirestore({
      chapterDocId,
      syllabusId: subject.syllabusId,
      classLevel: subject.classLevel,
      stream: subject.stream,
      subjectName: subject.subjectName,
      chapterNumber: ch.number,
      chapterTitle: ch.title,
      status: 'live',
      content,
      updatedBy: firebaseUser?.email || 'admin',
    });

    const record: FactoryChapterRecord = {
      chapterDocId,
      syllabusId: subject.syllabusId,
      classLevel: subject.classLevel,
      stream: subject.stream,
      subjectName: subject.subjectName,
      chapterNumber: ch.number,
      chapterTitle: ch.title,
      status: 'live',
      content,
      topicsCount: content.topics?.length || 0,
      questionsCount:
        (content.importantQuestions?.mcqs?.length || 0) +
        (content.importantQuestions?.assertionReason?.length || 0) +
        (content.importantQuestions?.shortAnswers?.length || 0) +
        (content.importantQuestions?.longAnswers?.length || 0),
      updatedBy: firebaseUser?.email || 'admin',
      updatedAtMs: Date.now(),
    };

    setChaptersMap((prev) => ({ ...prev, [chapterDocId]: record }));
    return record;
  };

  const handleAutoGenerateClick = async (ch: { number: number; title: string; topics: string[] }) => {
    if (!selectedSubject) return;
    const chapterDocId = buildFactoryChapterDocId(selectedSubject.syllabusId, ch.number, ch.title);
    setBanner(null);
    setGeneratingDocId(chapterDocId);
    try {
      await generateSingleChapter(ch, selectedSubject);
      setBanner({
        kind: 'success',
        text: `Chapter ${ch.number} (${ch.title}) generated in English & Hindi and saved to cbse_chapters as Live!`,
      });
    } catch (err) {
      setBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Chapter generation failed.',
      });
    } finally {
      setGeneratingDocId(null);
    }
  };

  // Step 3: One-Click Full Subject Generator with 2-second gap between chapters
  const handleGenerateCompleteSubject = async () => {
    if (!selectedSubject || selectedSubject.chapters.length === 0) return;
    setBanner(null);
    cancelBatchRef.current = false;
    setBatchRunning(true);

    const chapters = selectedSubject.chapters;
    const total = chapters.length;
    let savedCount = 0;

    for (let i = 0; i < total; i += 1) {
      if (cancelBatchRef.current) {
        setBatchProgress({
          done: savedCount,
          total,
          message: `Paused after saving ${savedCount} of ${total} chapter(s).`,
        });
        break;
      }

      const ch = chapters[i];
      setBatchProgress({
        done: i,
        total,
        message: `Generating Chapter ${i + 1} of ${total}: ${ch.title}…`,
      });

      try {
        await generateSingleChapter(ch, selectedSubject);
        savedCount += 1;
        setBatchProgress({
          done: i + 1,
          total,
          message: `Generating Chapter ${i + 1} of ${total}… Saved to Database!`,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'API error';
        setBanner({
          kind: 'error',
          text: `Chapter ${ch.number} (${ch.title}) failed: ${msg}. Continuing after cooldown…`,
        });
      }

      // 2-second safety cooldown between chapters to prevent API rate errors
      if (i < total - 1 && !cancelBatchRef.current) {
        await sleep(2000);
      }
    }

    setBatchRunning(false);
    if (!cancelBatchRef.current) {
      setBanner({
        kind: 'success',
        text: `Complete subject finished! Saved ${savedCount} of ${total} chapters for ${selectedSubject.subjectName} into cbse_chapters.`,
      });
    }
  };

  const openVisualEditor = (ch: { number: number; title: string; topics: string[] }) => {
    if (!selectedSubject) return;
    const chapterDocId = buildFactoryChapterDocId(selectedSubject.syllabusId, ch.number, ch.title);
    const existing = chaptersMap[chapterDocId];
    setEditingChapter({
      chapterDocId,
      number: ch.number,
      title: ch.title,
      status: existing?.status || 'pending',
      content: existing?.content || {
        ...createEmptyChapterContent(),
        topics: ch.topics.map((t) => ({ titleEn: t, titleHi: '' })),
      },
    });
  };

  const handleSaveVisualEdit = async (
    nextContent: FactoryChapterContent,
    nextStatus: 'pending' | 'live',
  ) => {
    if (!selectedSubject || !editingChapter) return;
    setSavingEdit(true);
    try {
      await saveFactoryChapterToFirestore({
        chapterDocId: editingChapter.chapterDocId,
        syllabusId: selectedSubject.syllabusId,
        classLevel: selectedSubject.classLevel,
        stream: selectedSubject.stream,
        subjectName: selectedSubject.subjectName,
        chapterNumber: editingChapter.number,
        chapterTitle: editingChapter.title,
        status: nextStatus,
        content: nextContent,
        updatedBy: firebaseUser?.email || 'admin',
      });

      setChaptersMap((prev) => ({
        ...prev,
        [editingChapter.chapterDocId]: {
          chapterDocId: editingChapter.chapterDocId,
          syllabusId: selectedSubject.syllabusId,
          classLevel: selectedSubject.classLevel,
          stream: selectedSubject.stream,
          subjectName: selectedSubject.subjectName,
          chapterNumber: editingChapter.number,
          chapterTitle: editingChapter.title,
          status: nextStatus,
          content: nextContent,
          topicsCount: nextContent.topics.length,
          questionsCount:
            nextContent.importantQuestions.mcqs.length +
            nextContent.importantQuestions.assertionReason.length +
            nextContent.importantQuestions.shortAnswers.length +
            nextContent.importantQuestions.longAnswers.length,
          updatedBy: firebaseUser?.email || 'admin',
          updatedAtMs: Date.now(),
        },
      }));
      setEditingChapter(null);
      setBanner({
        kind: 'success',
        text: `Saved visual edits for Chapter ${editingChapter.number} (${editingChapter.title}) to cbse_chapters.`,
      });
    } catch (err) {
      setBanner({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to save edits.',
      });
    } finally {
      setSavingEdit(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#1B4D89]" />
      </div>
    );
  }

  if (!firebaseUser || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <Lock className="w-10 h-10 mx-auto text-[#B88A24] dark:text-[#E0B44A]" />
        <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
          CBSE Content Factory (/cbse-factory)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Sign in with your administrator Google account to load NCERT subjects &amp; chapters, batch-generate bilingual content into <code className="font-mono">cbse_chapters</code>, and edit chapters visually with zero code.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {!firebaseUser ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold cursor-pointer"
            >
              Sign In as Admin
            </button>
          ) : (
            <p className="text-xs text-red-600 dark:text-red-400">
              Signed in as {firebaseUser.email} — administrator access required.
            </p>
          )}
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse-cms' })}
            className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer"
          >
            Open Student Workspace
          </button>
        </div>
      </div>
    );
  }

  const liveCount = (selectedSubject?.chapters || []).filter((ch) => {
    const id = buildFactoryChapterDocId(selectedSubject!.syllabusId, ch.number, ch.title);
    return chaptersMap[id]?.status === 'live';
  }).length;
  const totalChapters = selectedSubject?.chapters.length || 0;
  const pct =
    batchProgress.total > 0 ? Math.round((batchProgress.done / batchProgress.total) * 100) : 0;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B88A24] dark:text-[#E0B44A]">
            SatyaRaj ONE · Zero-Code Visual Studio · /cbse-factory
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
            CBSE Class 1 to 12 Content Factory
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
            Load official NCERT subjects &amp; chapters with one click, batch-generate bilingual English &amp; Hindi notes and CBSE board questions into Firestore, and edit anything through simple visual text boxes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse-hub', classLevel })}
            className="px-4 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:bg-[#1B4D89] shrink-0 cursor-pointer"
          >
            Open Study Hub →
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse-cms' })}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
          >
            Preview CMS Workspace
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {banner && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-3 ${
            banner.kind === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
          }`}
        >
          <span>{banner.text}</span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            className="text-xs font-semibold underline shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 1. Master Syllabus Loader */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            1. Master Syllabus Loader
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Choose Class and Stream, then pull all official NCERT subjects and complete chapter lists straight into Firestore collection <code className="font-mono">cbse_syllabus</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Select Class
            </label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium text-[#0C1322] dark:text-white"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                <option key={lvl} value={lvl}>
                  Class {lvl}
                </option>
              ))}
            </select>
          </div>

          {classLevel >= 11 && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Select Stream
              </label>
              <select
                value={stream}
                onChange={(e) => setStream(e.target.value as CbseStream)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium text-[#0C1322] dark:text-white"
              >
                <option value="science">Science</option>
                <option value="commerce">Commerce</option>
                <option value="humanities">Humanities</option>
              </select>
            </div>
          )}

          <div className={classLevel >= 11 ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <button
              type="button"
              disabled={loadingSyllabusFromAi}
              onClick={handleLoadNcertSyllabus}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold hover:bg-[#1B4D89] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loadingSyllabusFromAi ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {loadingSyllabusFromAi
                ? `Fetching NCERT Class ${classLevel} Syllabus…`
                : 'Load NCERT Subjects & Chapters'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. One-Click Full Subject Generator + Subject Picker */}
      <section className="bg-[#0C1322] text-white rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#E0B44A]">
              Bilingual English + Hindi · 2-Second Safe Gap Between Chapters
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
              {selectedSubject
                ? `${selectedSubject.subjectName} — ${liveCount} of ${totalChapters} Chapters Live`
                : 'Select a Subject Below'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Automatically builds Every Topic, Brief Notes (daily life examples), 1-Page Revision Notes (definitions, formulas, dates, exam traps), and Important Questions (MCQs, Assertion–Reason, 2–3M Short &amp; 5M Long Answers) and saves each chapter into Firestore collection <code className="font-mono text-[#E0B44A]">cbse_chapters</code>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            {batchRunning ? (
              <button
                type="button"
                onClick={() => {
                  cancelBatchRef.current = true;
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 cursor-pointer"
              >
                <Square className="w-4 h-4 fill-current" />
                Stop After Current
              </button>
            ) : (
              <button
                type="button"
                disabled={!selectedSubject || totalChapters === 0}
                onClick={handleGenerateCompleteSubject}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E0B44A] text-[#0C1322] text-sm font-bold hover:bg-[#d1a236] transition-colors disabled:opacity-40 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                Generate Complete Subject (All Chapters)
              </button>
            )}
          </div>
        </div>

        {/* Live Progress Bar */}
        {(batchRunning || batchProgress.total > 0) && (
          <div className="space-y-2 pt-2 border-t border-white/15">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#E0B44A]">{batchProgress.message}</span>
              <span className="font-mono tabular-nums text-slate-200">
                {batchProgress.done}/{batchProgress.total} ({pct}%)
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#E0B44A] transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}
      </section>

      {/* 3. Subject & Chapter Dashboard Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            2. Subject &amp; Chapter Dashboard
          </h2>
          <div className="flex items-center gap-2.5">
            <label className="text-xs font-semibold text-slate-500">Subject:</label>
            <select
              value={selectedSyllabusId}
              onChange={(e) => setSelectedSyllabusId(e.target.value)}
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-semibold text-[#0C1322] dark:text-white min-w-[200px]"
            >
              {availableSubjects.map((s) => (
                <option key={s.syllabusId} value={s.syllabusId}>
                  {s.subjectName} ({s.chapters.length} Ch)
                </option>
              ))}
            </select>
          </div>
        </div>

        {loadingBoard ? (
          <div className="py-12 text-center">
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#1B4D89]" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-3 pr-4 font-semibold w-24">Ch No.</th>
                  <th className="py-3 pr-4 font-semibold">Chapter Title</th>
                  <th className="py-3 pr-4 font-semibold w-32">Status</th>
                  <th className="py-3 text-right font-semibold w-80">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(selectedSubject?.chapters || []).map((ch) => {
                  const docId = buildFactoryChapterDocId(
                    selectedSubject!.syllabusId,
                    ch.number,
                    ch.title,
                  );
                  const saved = chaptersMap[docId];
                  const isLive = saved?.status === 'live';
                  const isBusy = generatingDocId === docId;

                  return (
                    <tr key={ch.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                      <td className="py-4 pr-4 font-mono text-xs font-bold text-[#0C1322] dark:text-white tabular-nums">
                        Ch {ch.number}
                      </td>
                      <td className="py-4 pr-4">
                        <p className="font-semibold text-[#0C1322] dark:text-white">{ch.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {ch.topics.length} syllabus topic(s)
                          {saved ? ` · ${saved.topicsCount} topics & ${saved.questionsCount} Qs saved` : ''}
                        </p>
                      </td>
                      <td className="py-4 pr-4">
                        {isLive ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                            <Clock className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                      </td>
                      <td className="py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <button
                            type="button"
                            disabled={isBusy || batchRunning}
                            onClick={() => handleAutoGenerateClick(ch)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B4D89] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:opacity-90 disabled:opacity-40 cursor-pointer"
                          >
                            {isBusy ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5" />
                            )}
                            {isBusy ? 'Generating…' : 'Auto-Generate Chapter'}
                          </button>
                          <button
                            type="button"
                            onClick={() => openVisualEditor(ch)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Visual Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {(!selectedSubject || selectedSubject.chapters.length === 0) && (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-sm text-slate-500">
                      Click “Load NCERT Subjects &amp; Chapters” above to populate chapters for Class {classLevel}.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 4. Visual Text Editor Modal */}
      {editingChapter && selectedSubject && (
        <FactoryVisualEditor
          chapterNumber={editingChapter.number}
          chapterTitle={editingChapter.title}
          subjectName={selectedSubject.subjectName}
          classLevel={selectedSubject.classLevel}
          initialStatus={editingChapter.status}
          initialContent={editingChapter.content}
          saving={savingEdit}
          onSave={handleSaveVisualEdit}
          onClose={() => setEditingChapter(null)}
        />
      )}
    </div>
  );
}
