import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react';
import { EXAM_HANDBOOKS, SubExamGuide } from '@/data/examDetailsData';
import { SscStudyStudio } from '@/components/SscStudyStudio';
import { ExamPortalId, RouteState } from '@/types/platform';

export function ExamHandbookView({
  portalId,
  initialSubExamId,
  navigate,
}: {
  portalId: Exclude<ExamPortalId, 'cbse'>;
  initialSubExamId?: string;
  navigate: (next: RouteState) => void;
}) {
  const handbook = EXAM_HANDBOOKS[portalId];
  const [selectedId, setSelectedId] = useState<string>(
    initialSubExamId || handbook.subExams[0].id,
  );

  useEffect(() => {
    if (initialSubExamId && handbook.subExams.some((s) => s.id === initialSubExamId)) {
      setSelectedId(initialSubExamId);
    } else {
      setSelectedId(handbook.subExams[0].id);
    }
  }, [portalId, initialSubExamId, handbook.subExams]);

  const guide: SubExamGuide =
    handbook.subExams.find((s) => s.id === selectedId) || handbook.subExams[0];

  return (
    <div className="space-y-8">
      {/* Sub-Exam Switcher (e.g., SSC CGL | SSC CHSL, JEE Main | JEE Advanced, UPSC Prelims | Mains | Optional) */}
      {handbook.subExams.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-xl w-fit border border-slate-200 dark:border-slate-700">
          {handbook.subExams.map((sub) => {
            const active = sub.id === guide.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedId(sub.id)}
                className={`min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Header & Action Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-mono font-semibold text-[#B88A24] dark:text-[#E0B44A] uppercase tracking-wider">
              {guide.conductingBody} · {guide.mode}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white leading-snug">
              {guide.shortTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {guide.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            {(guide.id === 'ssc_cgl' || guide.id === 'ssc_chsl') && (
              <a
                href="#ssc-study-studio"
                className="min-h-[42px] px-4 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Notes &amp; Mindmaps
              </a>
            )}
            <button
              type="button"
              onClick={() => navigate({ page: 'tests', testPresetId: guide.testPresetId })}
              className="min-h-[42px] px-4 rounded-lg bg-[#D96B1C] text-white text-xs font-semibold hover:bg-[#B85611] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              Practice {guide.label} Mock
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'tracker' })}
              className="min-h-[42px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Exam Countdown
            </button>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {guide.highlights.map((h) => (
            <div
              key={h.label}
              className="p-3.5 rounded-lg bg-[#FAFAF8] dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
            >
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                {h.label}
              </p>
              <p className="text-sm font-semibold text-[#0C1322] dark:text-white mt-0.5 tabular-nums">
                {h.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Dedicated SSC CGL / SSC CHSL Detailed Subject Notes, Mindmaps & Practice */}
      {(guide.id === 'ssc_cgl' || guide.id === 'ssc_chsl') && (
        <div id="ssc-study-studio" className="scroll-mt-24">
          <SscStudyStudio examId={guide.id} />
        </div>
      )}

      {/* Exam Pattern & Marking Scheme Table */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A]" />
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0C1322] dark:text-white">
            Exam Pattern &amp; Marking Scheme
          </h3>
        </div>
        <div className="overflow-x-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs sm:text-sm min-w-[680px]">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-[#0C1322] dark:text-slate-100 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Stage / Paper</th>
                <th className="px-4 py-3 font-semibold">Subjects / Sections</th>
                <th className="px-4 py-3 font-semibold">Questions</th>
                <th className="px-4 py-3 font-semibold">Marks</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Marking Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
              {guide.patternRows.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-3 font-semibold text-[#0C1322] dark:text-white whitespace-nowrap">
                    {row.stage}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {row.paperOrSection}
                  </td>
                  <td className="px-4 py-3 font-mono">{row.questions}</td>
                  <td className="px-4 py-3 font-mono font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                    {row.marks}
                  </td>
                  <td className="px-4 py-3 font-mono">{row.duration}</td>
                  <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                    {row.markingRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Eligibility + Upcoming Schedule Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A]" />
            <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
              Eligibility Criteria &amp; Age / Attempt Rules
            </h3>
          </div>
          <div className="space-y-3.5">
            {guide.eligibility.map((item) => (
              <div key={item.label} className="border-b border-slate-100 dark:border-slate-800 pb-3 last:border-b-0 last:pb-0">
                <p className="text-xs font-bold text-[#0C1322] dark:text-white">{item.label}</p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#D96B1C]" />
            <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
              Upcoming 2026–27 Cycle
            </h3>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Tentative indicative windows based on official annual calendars. Always verify final dates on the official commission/NTA portal.
          </p>
          <div className="space-y-3">
            {guide.schedule.map((ev) => (
              <div
                key={ev.event}
                className="p-3.5 rounded-lg bg-[#FAFAF8] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0C1322] dark:text-white">{ev.event}</p>
                  <p className="text-xs font-mono text-[#1B4D89] dark:text-[#E0B44A] mt-0.5">
                    {ev.window}
                  </p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/30 text-[#9A6E12] dark:text-[#E0B44A] shrink-0">
                  {ev.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Subject-wise Detailed Syllabus with Study Links */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A]" />
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0C1322] dark:text-white">
            Updated Subject &amp; Chapter Syllabus ({guide.label})
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guide.syllabus.map((block) => (
            <div
              key={block.subject}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                    {block.subject}
                  </h4>
                  {block.tag && (
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        block.tag === 'Optional' || block.tag === 'Specialized'
                          ? 'bg-amber-50 dark:bg-amber-950/40 text-[#9A6E12] dark:text-[#E0B44A]'
                          : block.tag === 'Qualifying'
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            : 'bg-blue-50 dark:bg-blue-950/40 text-[#1B4D89] dark:text-blue-300'
                      }`}
                    >
                      {block.tag}
                    </span>
                  )}
                </div>
                {block.weightage && (
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {block.weightage}
                  </p>
                )}
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {block.topics.map((tp) => (
                    <li key={tp} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A] shrink-0 mt-0.5" />
                      <span>{tp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {block.linkedSubjectId && block.linkedClassLevel && (
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      page: 'subject',
                      classLevel: block.linkedClassLevel,
                      subjectId: block.linkedSubjectId,
                    })
                  }
                  className="pt-2 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  Open Linked Notes &amp; Chapters
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Optional Note / Comparison / Key Posts */}
      {guide.optionalNote && (
        <div className="p-6 rounded-xl bg-[#0C1322] text-white space-y-3">
          <h4 className="font-editorial text-xl font-semibold text-[#E0B44A]">
            {guide.optionalNote.title}
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-200">
            {guide.optionalNote.items.map((it) => (
              <li key={it} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E0B44A] shrink-0 mt-0.5" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
