import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileDown,
  FileText,
  GraduationCap,
  XCircle,
} from 'lucide-react';
import {
  CBSE_SAMPLE_PAPERS,
  SamplePaper,
  SamplePaperStream,
  getSamplePapersByClass,
} from '@/data/samplePapers';
import { exportChapterAsPdf } from '@/utils/pdfExport';
import { RouteState } from '@/types/platform';

const CLASSES: Array<6 | 7 | 8 | 9 | 10 | 11 | 12> = [6, 7, 8, 9, 10, 11, 12];

export function SamplePapersPage({
  initialClassLevel,
  embedded = false,
  navigate,
}: {
  initialClassLevel?: number;
  embedded?: boolean;
  navigate: (next: RouteState) => void;
}) {
  const safeInitClass =
    initialClassLevel && initialClassLevel >= 6 && initialClassLevel <= 12
      ? (initialClassLevel as 6 | 7 | 8 | 9 | 10 | 11 | 12)
      : 12;

  const [selectedClass, setSelectedClass] = useState<6 | 7 | 8 | 9 | 10 | 11 | 12>(safeInitClass);
  const [selectedStream, setSelectedStream] = useState<SamplePaperStream>('science');
  const [activePaperId, setActivePaperId] = useState<string | null>(null);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [pickedOptions, setPickedOptions] = useState<Record<string, number>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const visiblePapers = useMemo(
    () => getSamplePapersByClass(selectedClass, selectedClass >= 11 ? selectedStream : 'all'),
    [selectedClass, selectedStream],
  );

  const activePaper: SamplePaper | null = useMemo(() => {
    if (!activePaperId) return null;
    return CBSE_SAMPLE_PAPERS.find((p) => p.id === activePaperId) || null;
  }, [activePaperId]);

  const classPaperCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const c of CLASSES) {
      counts[c] = CBSE_SAMPLE_PAPERS.filter((p) => p.classLevel === c).length;
    }
    return counts;
  }, []);

  const handleOpenPaper = (paper: SamplePaper) => {
    setActivePaperId(paper.id);
    setRevealedMap({});
    setPickedOptions({});
    setShowAllAnswers(false);
    if (!embedded) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleReveal = (key: string) => {
    setRevealedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleShowAll = (paper: SamplePaper) => {
    const next = !showAllAnswers;
    setShowAllAnswers(next);
    const updated: Record<string, boolean> = {};
    for (const sec of paper.sections) {
      for (const q of sec.questions) {
        updated[`${paper.id}_${q.qNo}`] = next;
      }
    }
    setRevealedMap(updated);
  };

  const handleExportPdf = (paper: SamplePaper) => {
    exportChapterAsPdf(
      `SatyaRaj-ONE-CBSE-Class-${paper.classLevel}-${paper.subjectName}-Sample-Paper-2026-27`,
    );
  };

  return (
    <div className={embedded ? 'space-y-6' : 'max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8'}>
      {/* Page Header (hidden in embedded Exam Portal view where header already exists) */}
      {!embedded && (
        <header className="no-print border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B88A24] dark:text-[#E0B44A]">
              Academic Session 2026–27 · CBSE Classes 6 to 12
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white leading-tight">
              CBSE Sample Question Papers &amp; Marking Schemes
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Exam-authentic question papers with Sections A–E blueprints, interactive MCQ checks,
              Assertion–Reason, case studies, stepwise marking schemes, and printable A4 PDF export.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'cbse-hub', classLevel: selectedClass })}
              className="min-h-[42px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Open Study Hub
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'tests', classLevel: selectedClass })}
              className="min-h-[42px] px-4 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:bg-[#1B4D89] transition-colors cursor-pointer"
            >
              Timed Mock Tests
            </button>
          </div>
        </header>
      )}

      {/* VIEW A: ACTIVE QUESTION PAPER READER */}
      {activePaper ? (
        <div className="space-y-6">
          {/* Action Toolbar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setActivePaperId(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Class {activePaper.classLevel} Papers
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleShowAll(activePaper)}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showAllAnswers ? 'Hide All Answers' : 'Show All Marking Schemes'}
              </button>
              <button
                type="button"
                onClick={() => handleExportPdf(activePaper)}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-4 rounded-lg bg-[#D96B1C] text-white text-xs font-semibold hover:bg-[#B85611] transition-colors cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                Download A4 PDF
              </button>
            </div>
          </div>

          {/* Paper Cover Card */}
          <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-[#0C1322] text-white px-6 py-6 sm:px-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#E0B44A] tracking-wider uppercase">
                  CBSE Class {activePaper.classLevel} · Code {activePaper.subjectCode} · Session {activePaper.session}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-white/10 font-semibold text-white">
                  {activePaper.difficulty}
                </span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug">
                {activePaper.paperTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 font-mono tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#E0B44A]" />
                  Max Marks: {activePaper.maxMarks}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#E0B44A]" />
                  Time Allowed: {Math.floor(activePaper.durationMinutes / 60)}h{' '}
                  {activePaper.durationMinutes % 60 > 0 ? `${activePaper.durationMinutes % 60}m` : ''}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* General Instructions */}
              <div className="p-4 rounded-lg bg-[#FAFAF8] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0C1322] dark:text-white">
                  General Instructions
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {activePaper.generalInstructions.map((inst, i) => (
                    <li key={i}>{inst}</li>
                  ))}
                </ul>
              </div>

              {/* Official Blueprint Table */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0C1322] dark:text-white">
                  Question Paper Blueprint
                </h3>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/70 text-[#0C1322] dark:text-slate-100">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Section</th>
                        <th className="px-4 py-2.5 font-semibold">Question Type</th>
                        <th className="px-4 py-2.5 font-semibold">No. of Qs</th>
                        <th className="px-4 py-2.5 font-semibold">Marks / Q</th>
                        <th className="px-4 py-2.5 font-semibold text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
                      {activePaper.blueprint.map((row, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-semibold text-[#0C1322] dark:text-white">{row.section}</td>
                          <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.type}</td>
                          <td className="px-4 py-2.5 font-mono">{row.count}</td>
                          <td className="px-4 py-2.5 font-mono">{row.marksEach}</td>
                          <td className="px-4 py-2.5 font-mono font-bold text-right">{row.totalMarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sections & Solved Questions */}
              <div className="space-y-8">
                {activePaper.sections.map((section) => (
                  <section key={section.id} className="space-y-4">
                    <div className="pb-2 border-b-2 border-[#0C1322] dark:border-[#E0B44A]/70 flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                          {section.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{section.subtitle}</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                        {section.marksSummary}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {section.questions.map((q) => {
                        const qKey = `${activePaper.id}_${q.qNo}`;
                        const isOpen = !!revealedMap[qKey];
                        const picked = pickedOptions[qKey];
                        const hasAnsweredMcq = typeof picked === 'number';
                        const isCorrect = hasAnsweredMcq && picked === q.correctIndex;

                        return (
                          <div
                            key={qKey}
                            className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAF8] dark:bg-slate-950/60 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-2 font-mono">
                                <span className="px-2 py-0.5 rounded bg-[#0C1322] text-white font-bold">
                                  {q.qNo}
                                </span>
                                <span className="text-[#1B4D89] dark:text-[#E0B44A] font-semibold">
                                  {q.topic}
                                </span>
                              </div>
                              <span className="font-mono font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                                [{q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}]
                              </span>
                            </div>

                            {q.passage && (
                              <blockquote className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border-l-4 border-[#1B4D89] dark:border-[#E0B44A] text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                                {q.passage}
                              </blockquote>
                            )}

                            <p className="text-sm sm:text-[15px] font-medium text-[#0C1322] dark:text-white leading-relaxed">
                              {q.prompt}
                            </p>

                            {q.reason && (
                              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                {q.reason}
                              </p>
                            )}

                            {/* Interactive MCQ / Assertion-Reason options */}
                            {q.options && q.options.length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                {q.options.map((opt, oi) => {
                                  const selected = picked === oi;
                                  const right = q.correctIndex === oi;
                                  let cls =
                                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#1B4D89]';
                                  if (hasAnsweredMcq || isOpen) {
                                    if (right) {
                                      cls =
                                        'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                                    } else if (selected && !right) {
                                      cls =
                                        'bg-red-50 dark:bg-red-950/30 border-red-400 text-red-900 dark:text-red-200';
                                    }
                                  }
                                  return (
                                    <button
                                      key={oi}
                                      type="button"
                                      onClick={() =>
                                        setPickedOptions((prev) => ({ ...prev, [qKey]: oi }))
                                      }
                                      className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2 cursor-pointer ${cls}`}
                                    >
                                      <span className="font-mono font-bold shrink-0">
                                        ({String.fromCharCode(65 + oi)})
                                      </span>
                                      <span className="flex-1">{opt}</span>
                                      {(hasAnsweredMcq || isOpen) && right && (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                      )}
                                      {hasAnsweredMcq && selected && !right && (
                                        <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {hasAnsweredMcq && (
                              <p
                                className={`text-xs font-semibold ${
                                  isCorrect
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-red-700 dark:text-red-400'
                                }`}
                              >
                                {isCorrect
                                  ? 'Correct option selected! Open Marking Scheme below for step insight.'
                                  : `Incorrect — correct option is (${String.fromCharCode(65 + (q.correctIndex ?? 0))}).`}
                              </p>
                            )}

                            {/* Toggle Model Answer */}
                            <div className="no-print pt-1">
                              <button
                                type="button"
                                onClick={() => toggleReveal(qKey)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                              >
                                {isOpen ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                                {isOpen ? 'Hide Model Answer & Marking Scheme' : 'Show Model Answer & Marking Scheme'}
                              </button>
                            </div>

                            {isOpen && (
                              <div className="p-4 rounded-lg bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2 text-xs sm:text-sm">
                                <div>
                                  <p className="font-bold text-emerald-900 dark:text-emerald-200 mb-0.5">
                                    Model Answer:
                                  </p>
                                  <p className="text-emerald-950 dark:text-emerald-100 whitespace-pre-line leading-relaxed">
                                    {q.modelAnswer}
                                  </p>
                                </div>
                                <div className="pt-2 border-t border-emerald-200/70 dark:border-emerald-800/70">
                                  <p className="text-xs text-emerald-800 dark:text-emerald-300">
                                    <strong>CBSE Marking Scheme:</strong> {q.markingScheme}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </article>

          {/* Clean Printable A4 Sheet (visible exclusively when exporting PDF via window.print()) */}
          <div className="print-only-sheet hidden p-8 text-black space-y-5">
            <div className="border-b-2 border-black pb-3">
              <p className="text-xs font-mono uppercase tracking-wider">
                SATYARAJ ONE · satyarajone.in · Session {activePaper.session}
              </p>
              <h1 className="text-2xl font-bold mt-1">{activePaper.paperTitle}</h1>
              <p className="text-xs mt-1">
                Class {activePaper.classLevel} · Code {activePaper.subjectCode} · Max Marks: {activePaper.maxMarks} · Time: {activePaper.durationMinutes} mins
              </p>
            </div>
            <div className="text-xs space-y-1">
              <p className="font-bold uppercase">General Instructions</p>
              <ul className="list-disc pl-5">
                {activePaper.generalInstructions.map((i, idx) => (
                  <li key={idx}>{i}</li>
                ))}
              </ul>
            </div>
            {activePaper.sections.map((sec) => (
              <div key={sec.id} className="space-y-3 pt-2">
                <h2 className="text-base font-bold border-b border-black pb-1">
                  {sec.title} ({sec.marksSummary})
                </h2>
                {sec.questions.map((q) => (
                  <div key={q.qNo} className="text-xs space-y-1 pb-2 border-b border-slate-300">
                    <p className="font-bold">
                      {q.qNo}. [{q.marks}M · {q.topic}] {q.prompt}
                    </p>
                    {q.passage && <p className="italic">{q.passage}</p>}
                    {q.reason && <p>{q.reason}</p>}
                    {q.options && (
                      <div className="grid grid-cols-2 gap-1 pl-4">
                        {q.options.map((o, oi) => (
                          <span key={oi}>
                            ({String.fromCharCode(65 + oi)}) {o}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="pt-1 text-slate-700">
                      <strong>Model Answer:</strong> {q.modelAnswer}
                    </p>
                    <p className="text-slate-600">
                      <strong>Marking Scheme:</strong> {q.markingScheme}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* VIEW B: CLASS 6–12 SAMPLE PAPER LIBRARY */
        <div className="space-y-6">
          {/* Class 6–12 Pill Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {CLASSES.map((cls) => {
              const active = selectedClass === cls;
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedClass(cls)}
                  className={`min-h-[42px] px-4 rounded-lg text-sm font-semibold border transition-colors cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] border-[#0C1322] dark:border-[#E0B44A]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                  }`}
                >
                  Class {cls}{' '}
                  <span className={`text-[11px] font-mono ml-1 ${active ? 'opacity-80' : 'text-slate-400'}`}>
                    ({classPaperCounts[cls] || 0})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stream Switcher ONLY for Class 11–12 */}
          {selectedClass >= 11 && (
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
              {(
                [
                  ['science', 'Science (PCM / PCB)'],
                  ['commerce', 'Commerce'],
                  ['humanities', 'Humanities & Arts'],
                ] as const
              ).map(([st, label]) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedStream(st)}
                  className={`min-h-[36px] px-3.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    selectedStream === st
                      ? 'bg-white dark:bg-[#E0B44A] text-[#0C1322] shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Paper Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePapers.map((paper) => {
              const totalQs = paper.sections.reduce((acc, s) => acc + s.questions.length, 0);
              return (
                <div
                  key={paper.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#1B4D89] dark:text-[#E0B44A] font-semibold">
                        Code {paper.subjectCode}
                        {paper.isOptional ? ' · Optional' : ''}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-sans font-medium">
                        {paper.difficulty}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white leading-snug">
                      {paper.subjectName}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {paper.paperTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums pt-1">
                      <span>{paper.maxMarks} Marks</span>
                      <span>·</span>
                      <span>{paper.durationMinutes} min</span>
                      <span>·</span>
                      <span>{totalQs} Solved Model Qs</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenPaper(paper)}
                      className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:bg-[#1B4D89] transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Open Paper &amp; Key
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
