import { ArrowRight } from 'lucide-react';
import { SUPPORTED_EXAMS } from '@/data/examsData';
import { findSubjectById } from '@/data/cbseSyllabus';
import { getPortalTheme } from '@/components/RevisionDiagrams';
import { useFocus } from '@/contexts/FocusContext';
import { ExamPortalId, RouteState } from '@/types/platform';

const PORTAL_CARDS: Array<{ id: ExamPortalId; title: string; subtitle: string; desc: string }> = [
  { id: 'cbse', title: 'CBSE Class 1–12', subtitle: 'School Education', desc: 'Classes, subjects, streams, NCERT solutions & 3-Tap Study Hub.' },
  { id: 'jee', title: 'JEE Main & Advanced', subtitle: 'Engineering Entrance', desc: 'Physics, Chemistry, Mathematics, formula hubs & CBT mocks.' },
  { id: 'neet', title: 'NEET UG', subtitle: 'Medical Entrance', desc: 'NCERT Biology, Physics, Chemistry & Assertion–Reason practice.' },
  { id: 'cuet', title: 'CUET UG', subtitle: 'University Entrance', desc: 'Languages, Class 12 domain subjects & general test guidance.' },
  { id: 'upsc', title: 'UPSC CSE', subtitle: 'Civil Services', desc: 'GS I–IV syllabus, NCERT foundations, Prelims & current affairs.' },
  { id: 'ssc', title: 'SSC, Banking & Railway', subtitle: 'Government Jobs', desc: 'Quant, Reasoning, English & General Awareness workspace.' },
  { id: 'clat', title: 'CLAT UG', subtitle: 'Law Entrance', desc: 'Legal Reasoning, English, Current Affairs & logical practice.' },
];

export function ExamsPage({
  examId,
  navigate,
}: {
  examId?: string;
  navigate: (next: RouteState) => void;
}) {
  const { lockExam } = useFocus();
  const activeExam = examId ? SUPPORTED_EXAMS.find((e) => e.id === examId) : undefined;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs text-[#1B4D89] dark:text-[#E0B44A] font-semibold">
          SatyaRaj ONE · Adaptive Examination Portals
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
          Explore Examinations
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
          Open your dedicated exam portal for tailored navigation, relevant NCERT subjects, syllabus architecture, and practice assessments.
        </p>
      </div>

      {/* Dedicated Adaptive Portal Launchers */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PORTAL_CARDS.map((card) => {
          const cardTheme = getPortalTheme(card.id);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                lockExam(card.id);
                navigate({ page: 'portal', portalId: card.id });
              }}
              className={`text-left ${cardTheme.surfaceClass} border ${cardTheme.borderClass} rounded-xl p-6 hover:border-[#0C1322] dark:hover:border-[#E0B44A] transition-colors flex flex-col justify-between gap-4 cursor-pointer`}
            >
              <div className="space-y-1.5">
                <p className={`text-[11px] font-semibold ${cardTheme.badgeTextClass}`}>
                  {card.subtitle}
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  {card.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {card.desc}
                </p>
              </div>
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${cardTheme.badgeTextClass}`}>
                Open {card.title.split(' ')[0]} Portal
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          );
        })}
      </section>

      {/* NCERT Mastery & Exam Tools Banner */}
      <section className="bg-[#0C1322] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#E0B44A]">
            Classes 6–12 · Bilingual English &amp; हिन्दी
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
            NCERT Mastery Module &amp; Exam Prep Utilities
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Study crisp bilingual NCERT summaries with Exam Trap warnings, read daily India current affairs, track countdowns, and take the Sunday All-India Mega Mock.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {(['UPSC', 'NEET', 'JEE', 'CUET', 'CBSE'] as const).map((exam) => (
            <button
              key={exam}
              type="button"
              onClick={() => navigate({ page: 'ncert', ncertExam: exam })}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#E0B44A] text-[#0C1322] hover:bg-[#d1a236] transition-colors cursor-pointer"
            >
              {exam} →
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigate({ page: 'current-affairs' })}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            Current Affairs →
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'tracker' })}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#E0B44A]/60 text-[#E0B44A] hover:bg-[#E0B44A]/15 transition-colors cursor-pointer"
          >
            Exam Tracker →
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'mega-mock' })}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-white text-[#0C1322] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Sunday Mega Mock →
          </button>
        </div>
      </section>

      {/* Detailed Syllabus Mapping Grid */}
      <div className="space-y-5">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
          Syllabus &amp; Subject Alignment Reference
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUPPORTED_EXAMS.map((exam) => {
            const isHighlighted = activeExam?.id === exam.id;
            return (
              <div
                key={exam.id}
                className={`bg-white dark:bg-slate-900 border rounded-xl p-6 flex flex-col justify-between space-y-5 ${
                  isHighlighted
                    ? 'border-[#1B4D89] dark:border-[#E0B44A] ring-1 ring-[#1B4D89]/25'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {exam.category} · {exam.mode}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    {exam.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {exam.overview}
                  </p>
                  <div className="pt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <p>Body: {exam.conductingBody}</p>
                    <p>Format: {exam.durationSummary}</p>
                    <p>Aligned: {exam.alignedClasses}</p>
                  </div>
                  <div className="pt-2">
                    <p className="text-xs font-semibold text-[#0C1322] dark:text-white mb-1.5">
                      Core Linked CBSE Subjects:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exam.linkedSubjectIds.map((sid) => {
                        const s = findSubjectById(sid);
                        if (!s) return null;
                        return (
                          <button
                            key={sid}
                            type="button"
                            onClick={() =>
                              navigate({ page: 'subject', classLevel: s.classLevels[0], subjectId: sid })
                            }
                            className="text-xs font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                          >
                            {s.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {exam.optionalSubjects && exam.optionalSubjects.length > 0 && (
                    <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                        Optional / Elective Subjects:
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {exam.optionalSubjects.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      page: 'tests',
                      classLevel: 12,
                      subjectId: exam.linkedSubjectIds[0],
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
                >
                  Start Practice Assessment
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
