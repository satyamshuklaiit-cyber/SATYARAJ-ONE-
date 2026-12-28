import { ArrowRight } from 'lucide-react';
import { SUPPORTED_EXAMS } from '@/data/examsData';
import { findSubjectById } from '@/data/cbseSyllabus';
import { RouteState } from '@/types/platform';

export function ExamsPage({
  examId,
  navigate,
}: {
  examId?: string;
  navigate: (next: RouteState) => void;
}) {
  const activeExam = examId ? SUPPORTED_EXAMS.find((e) => e.id === examId) : undefined;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
          SatyaRaj ONE · Examination Preparation Hub
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
          Supported Competitive Examinations
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
          Every supported examination maps directly back to your CBSE syllabus subjects, allowing seamless preparation across board exams and national entrance tests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SUPPORTED_EXAMS.map((exam) => {
          const isHighlighted = activeExam?.id === exam.id;
          return (
            <div
              key={exam.id}
              className={`bg-white dark:bg-slate-900 border rounded-2xl p-6 flex flex-col justify-between space-y-5 ${
                isHighlighted
                  ? 'border-[#1B4D89] dark:border-[#E0B44A] ring-1 ring-[#1B4D89]/25'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {exam.category} · {exam.mode}
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  {exam.name}
                </h2>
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
                    Linked CBSE Subjects:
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
                          className="text-xs text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                        >
                          {s.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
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
  );
}
