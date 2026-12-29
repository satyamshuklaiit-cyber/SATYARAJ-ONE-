import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Info,
  Printer,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  EXAM_COMPARISON_MATRIX,
  SeoExamGuide,
} from '@/data/seoExamGuides';
import { RouteState } from '@/types/platform';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export function SeoBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              {isLast || (!item.onClick && !item.href) ? (
                <span className={isLast ? 'font-semibold text-[#0C1322] dark:text-white' : ''}>
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href || '#'}
                  onClick={(e) => {
                    if (item.onClick) {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                  className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Downloads a real formatted plain-text syllabus summary built from the guide data. */
function downloadSyllabusSheet(guide: SeoExamGuide): void {
  const lines: string[] = [
    `${guide.fullName} (${guide.shortName}) — Syllabus & Exam Pattern Summary`,
    `Published by SatyaRaj ONE (https://satyarajone.in/guides/${guide.slug})`,
    `Official Authority: ${guide.info.conductingAuthority}`,
    `Official Website: ${guide.officialUrl}`,
    `Last Updated: ${guide.lastUpdated}`,
    '',
    '=== OVERVIEW ===',
    `Exam Level: ${guide.info.examLevel}`,
    `Mode: ${guide.info.mode}`,
    `Frequency: ${guide.info.frequency}`,
    `Eligibility: ${guide.info.eligibilitySummary}`,
    `Age Limit: ${guide.info.ageLimit}`,
    `Qualification: ${guide.info.qualification}`,
    '',
    '=== EXAM PATTERN ===',
    ...guide.examPatternRows.map(
      (r) => `- ${r.stage}: ${r.subjects} | ${r.marksOrQuestions} | Marking: ${r.markingScheme}`,
    ),
    '',
    '=== SUBJECT-WISE SYLLABUS ===',
    ...guide.syllabus.flatMap((s) => [
      '',
      `[${s.subject}] (${s.weightageOrNotes})`,
      ...s.topics.map((t) => `  • ${t}`),
    ]),
    '',
    '=== IMPORTANT NOTE ===',
    'Always verify final syllabus revisions, dates, and official notifications directly at:',
    guide.officialUrl,
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${guide.slug}-syllabus-satyarajone.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ============================================================================
   BLOCK A: Exam Information Block
   ============================================================================ */
export function ExamInformationBlock({ guide }: { guide: SeoExamGuide }) {
  const specs = [
    { label: 'Exam Name', value: guide.fullName },
    { label: 'Conducting Authority', value: guide.info.conductingAuthority },
    { label: 'Exam Level', value: guide.info.examLevel },
    { label: 'Mode of Examination', value: guide.info.mode },
    { label: 'Frequency', value: guide.info.frequency },
    { label: 'Age Limit', value: guide.info.ageLimit },
    { label: 'Educational Qualification', value: guide.info.qualification },
    { label: 'Eligibility Summary', value: guide.info.eligibilitySummary },
    { label: 'Application Process', value: guide.info.applicationProcess },
    { label: 'Important Dates Note', value: guide.info.importantDatesNote },
  ];

  return (
    <section id="overview" className="scroll-mt-24 glass-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-700/70 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
            <Info className="w-3.5 h-3.5" />
            <span>Exam Information Overview</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
            {guide.shortName} Key Facts &amp; Official Details
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
            Last Updated: {guide.lastUpdated}
          </span>
          <a
            href={guide.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#1B4D89] text-white font-semibold hover:bg-[#143B6B] transition-colors"
          >
            Official: {guide.officialDomain}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="rounded-lg border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-900/50 p-4 space-y-1"
          >
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {spec.label}
            </dt>
            <dd className="text-sm text-[#0C1322] dark:text-slate-100 leading-relaxed font-medium">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="rounded-lg border-l-4 border-[#B88A24] bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
        <strong className="text-[#0C1322] dark:text-[#E0B44A]">Notification Verification Note: </strong>
        {guide.info.latestNotificationNote} Always confirm final dates, vacancy counts, and category fees on{' '}
        <a
          href={guide.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] underline"
        >
          {guide.officialDomain}
        </a>
        .
      </div>
    </section>
  );
}

/* ============================================================================
   BLOCK B: Syllabus & Exam Pattern Block
   ============================================================================ */
export function SyllabusBlock({
  guide,
  navigate,
}: {
  guide: SeoExamGuide;
  navigate: (next: RouteState) => void;
}) {
  return (
    <section id="syllabus" className="scroll-mt-24 glass-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-700/70 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
            <FileText className="w-3.5 h-3.5" />
            <span>Pattern &amp; Syllabus</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
            {guide.shortName} Exam Pattern &amp; Subject-Wise Syllabus
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => downloadSyllabusSheet(guide)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
            Download Syllabus (.txt)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:opacity-90 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Exam Pattern Table */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
          Examination Pattern &amp; Marking Scheme
        </h3>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/90 text-[#0C1322] dark:text-white border-b border-slate-200 dark:border-slate-700">
                <th className="py-3 px-4 font-semibold">Stage / Paper</th>
                <th className="py-3 px-4 font-semibold">Subjects / Sections</th>
                <th className="py-3 px-4 font-semibold">Questions / Marks</th>
                <th className="py-3 px-4 font-semibold">Marking Scheme</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
              {guide.examPatternRows.map((row, idx) => (
                <tr key={idx} className="bg-white/60 dark:bg-slate-900/40">
                  <td className="py-3 px-4 font-semibold text-[#0C1322] dark:text-white whitespace-nowrap">
                    {row.stage}
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.subjects}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.marksOrQuestions}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.markingScheme}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Subject-wise Syllabus Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
          Subject-Wise Syllabus Topics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guide.syllabus.map((sub) => (
            <div
              key={sub.subject}
              className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/50 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                <h4 className="font-semibold text-sm sm:text-base text-[#0C1322] dark:text-white">
                  {sub.subject}
                </h4>
              </div>
              <p className="text-xs font-medium text-[#1B4D89] dark:text-[#E0B44A]">
                {sub.weightageOrNotes}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                {sub.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Working Quick Action Links */}
      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-700/70 no-print">
        {guide.portalTarget && (
          <button
            type="button"
            onClick={() => navigate({ page: 'portal', portalId: guide.portalTarget })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D89] text-white text-xs sm:text-sm font-semibold hover:bg-[#143B6B] cursor-pointer"
          >
            Open {guide.shortName} Study Portal
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => navigate({ page: 'library' })}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89] cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
          Free Chapter Notes
        </button>
        <button
          type="button"
          onClick={() => navigate({ page: 'tests' })}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89] cursor-pointer"
        >
          <Target className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
          Practice Mock Tests
        </button>
      </div>
    </section>
  );
}

/* ============================================================================
   BLOCK C: Eligibility Block
   ============================================================================ */
export function EligibilityBlock({ guide }: { guide: SeoExamGuide }) {
  const rows = [
    { label: 'Who Can Apply', value: guide.eligibility.whoCanApply },
    { label: 'Minimum Qualification', value: guide.eligibility.minimumQualification },
    { label: 'Age Criteria', value: guide.eligibility.ageCriteria },
    { label: 'Category Relaxation', value: guide.eligibility.categoryRelaxation },
    { label: 'Nationality', value: guide.eligibility.nationality },
  ];

  return (
    <section id="eligibility" className="scroll-mt-24 glass-card p-6 sm:p-8 space-y-5">
      <div className="border-b border-slate-200 dark:border-slate-700/70 pb-4 space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Eligibility Criteria</span>
        </div>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
          {guide.shortName} Eligibility, Age Limit &amp; Qualification
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rows.map((r) => (
          <div
            key={r.label}
            className="rounded-lg border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-900/50 p-4 space-y-1"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {r.label}
            </p>
            <p className="text-sm text-[#0C1322] dark:text-slate-100 leading-relaxed">{r.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5 space-y-2.5">
        <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
          Important Notes for Applicants
        </h3>
        <ul className="space-y-2">
          {guide.eligibility.importantNotes.map((note, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ============================================================================
   BLOCK D: Exam Comparison Block
   ============================================================================ */
export function ExamComparisonBlock({
  highlightSlug,
  navigate,
  heading = 'Compare Major Indian Competitive Exams',
}: {
  highlightSlug?: string;
  navigate: (next: RouteState) => void;
  heading?: string;
}) {
  return (
    <section id="comparison" className="scroll-mt-24 glass-card p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-700/70 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
            <Scale className="w-3.5 h-3.5" />
            <span>Side-by-Side Comparison</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
            {heading}
          </h2>
        </div>
        <a
          href="/guides/compare-indian-exams"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            navigate({ page: 'exam-guide', guideSlug: 'compare-indian-exams' });
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline no-print cursor-pointer"
        >
          Full Comparison Guide
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800/90 text-[#0C1322] dark:text-white border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 px-4 font-semibold">Exam</th>
              <th className="py-3 px-4 font-semibold">Qualification</th>
              <th className="py-3 px-4 font-semibold">Difficulty</th>
              <th className="py-3 px-4 font-semibold">Pattern</th>
              <th className="py-3 px-4 font-semibold">Career / Admission Path</th>
              <th className="py-3 px-4 font-semibold">Official Portal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
            {EXAM_COMPARISON_MATRIX.map((row) => {
              const isHighlighted = highlightSlug === row.slug;
              return (
                <tr
                  key={row.slug}
                  className={
                    isHighlighted
                      ? 'bg-indigo-50/80 dark:bg-indigo-950/40'
                      : 'bg-white/60 dark:bg-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    <a
                      href={`/guides/${row.slug}`}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        navigate({ page: 'exam-guide', guideSlug: row.slug });
                      }}
                      className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                    >
                      {row.exam}
                    </a>
                    {isHighlighted && (
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        Viewing
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.qualification}</td>
                  <td className="py-3 px-4 font-medium text-[#0C1322] dark:text-slate-100 whitespace-nowrap">
                    {row.difficulty}
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.pattern}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.careers}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {row.officialDomain}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ============================================================================
   BLOCK E: Preparation Roadmap & Books Block
   ============================================================================ */
export function PreparationBlock({
  guide,
  navigate,
}: {
  guide: SeoExamGuide;
  navigate: (next: RouteState) => void;
}) {
  return (
    <section id="preparation" className="scroll-mt-24 glass-card p-6 sm:p-8 space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-700/70 pb-4 space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
          <Compass className="w-3.5 h-3.5" />
          <span>Preparation Strategy</span>
        </div>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
          How to Prepare for {guide.shortName}: Roadmap &amp; Recommended Books
        </h2>
      </div>

      {/* Phase-wise Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {guide.preparation.roadmap.map((step, i) => (
          <div
            key={step.phase}
            className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/50 p-4 space-y-2"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
              Phase {i + 1} · {step.phase}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {step.focus}
            </p>
          </div>
        ))}
      </div>

      {/* Daily Plan & Subject Strategies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
            Suggested Daily Study Plan
          </h3>
          <ul className="space-y-2">
            {guide.preparation.dailyPlan.map((slot, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                <span className="w-5 h-5 rounded-md bg-slate-200 dark:bg-slate-800 text-[#0C1322] dark:text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <span>{slot}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
            High-Scoring Subject Tips
          </h3>
          <ul className="space-y-2">
            {guide.preparation.subjectStrategies.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommended Books Table */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-[#0C1322] dark:text-white inline-flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A]" />
          Recommended Reference Books (Start with NCERT First)
        </h3>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/90 text-[#0C1322] dark:text-white border-b border-slate-200 dark:border-slate-700">
                <th className="py-2.5 px-4 font-semibold">Subject</th>
                <th className="py-2.5 px-4 font-semibold">Recommended Book / Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
              {guide.preparation.recommendedBooks.map((b) => (
                <tr key={b.subject} className="bg-white/60 dark:bg-slate-900/40">
                  <td className="py-2.5 px-4 font-semibold text-[#0C1322] dark:text-white whitespace-nowrap">
                    {b.subject}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300">{b.book}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Internal Learning Links */}
      {guide.quickLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-700/70 no-print">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
            Continue Studying:
          </span>
          {guide.quickLinks.map((ql) => (
            <button
              key={ql.label}
              type="button"
              onClick={() => navigate(ql.route)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:border-[#1B4D89] dark:hover:border-[#E0B44A] cursor-pointer"
            >
              {ql.label}
              <ArrowRight className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

/* ============================================================================
   BLOCK F: Important Questions / FAQs Accordion Block
   ============================================================================ */
export function ImportantQuestionsBlock({
  title = 'Frequently Asked Questions',
  faqs,
}: {
  title?: string;
  faqs: Array<{ question: string; answer: string; answerHi?: string }>;
}) {
  return (
    <section id="faqs" className="scroll-mt-24 glass-card p-6 sm:p-8 space-y-5">
      <div className="border-b border-slate-200 dark:border-slate-700/70 pb-4 space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Important Questions &amp; FAQs</span>
        </div>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
          {title}
        </h2>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-700/70 border border-slate-200 dark:border-slate-700/80 rounded-lg overflow-hidden">
        {faqs.map((faq, idx) => (
          <details
            key={faq.question}
            open={idx === 0}
            className="group bg-white/70 dark:bg-slate-900/50 open:bg-white dark:open:bg-slate-900/80"
          >
            <summary className="flex items-center justify-between gap-4 p-4 sm:p-5 cursor-pointer list-none font-semibold text-sm sm:text-base text-[#0C1322] dark:text-white hover:text-[#1B4D89] dark:hover:text-[#E0B44A]">
              <span>{faq.question}</span>
              <ChevronDown className="w-4 h-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-4 sm:px-5 pb-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
              <p>{faq.answer}</p>
              {faq.answerHi && (
                <p className="font-hindi text-[13px] text-slate-600 dark:text-slate-400 border-l-2 border-[#B88A24]/60 pl-3">
                  {faq.answerHi}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
