import { ArrowLeft, ArrowRight, Bookmark, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { findSubjectById } from '@/data/cbseSyllabus';
import { RouteState } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';
import { getFlagshipContent } from '@/data/flagshipContent';

export function SubjectPage({
  subjectId,
  navigate,
}: {
  subjectId: string;
  navigate: (next: RouteState) => void;
}) {
  const subject = findSubjectById(subjectId);
  const { progress, bookmarks, toggleBookmarkItem, firebaseUser, activeLanguage } = useAuth();

  if (!subject) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 py-16">
        <p className="text-slate-600 dark:text-slate-300">Subject not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'cbse' })}
          className="mt-4 text-sm font-medium text-[#1B4D89] hover:underline cursor-pointer"
        >
          Back to CBSE Hub
        </button>
      </div>
    );
  }

  const classLevel = subject.classLevels[0];
  const allTopics = subject.chapters.flatMap((c) => c.topics);
  const completedCount = allTopics.filter((t) => progress[t.id]?.completed).length;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-4 pb-8 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => navigate({ page: 'class', classLevel })}
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#0C1322] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Class {classLevel}
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium tabular-nums">
              CBSE Class {classLevel} · Subject Code {subject.code} · {subject.category}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
              {subject.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
              {subject.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                navigate({
                  page: 'tests',
                  classLevel,
                  subjectId: subject.id,
                })
              }
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Take Subject Test
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>{subject.chapters.length} Chapters / Units</span>
          <span>{allTopics.length} Syllabus Topics</span>
          <span>{completedCount} Completed by You</span>
          <span>{subject.books.length} Authorized Resources</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Chapters & Topics */}
        <div className="lg:col-span-8 space-y-6">
          {subject.chapters.map((chapter) => (
            <section
              key={chapter.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  {chapter.number}. {chapter.title}
                </h2>
                {chapter.weightageMarks && (
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                    Approx. {chapter.weightageMarks} marks weightage
                  </span>
                )}
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {chapter.topics.map((topic) => {
                  const prog = progress[topic.id];
                  const flagship = getFlagshipContent(topic.id, activeLanguage) || getFlagshipContent(topic.id, 'en');
                  const isSaved = bookmarks.some((b) => b.itemType === 'topic' && b.itemId === topic.id);

                  return (
                    <div key={topic.id} className="py-4 first:pt-2 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-sans text-base font-semibold text-[#0C1322] dark:text-white">
                            {topic.title}
                          </h3>
                          {prog?.completed && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-label="Completed" />
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {topic.summary}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">
                          <Clock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                          ~{topic.estimatedMinutes} min &nbsp;·&nbsp;{' '}
                          {flagship ? (
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                              Verified 1,000+ words ({flagship.detailedWordCount} / {flagship.revisionWordCount} / {flagship.mindMapWordCount})
                            </span>
                          ) : (
                            <span className="text-amber-700 dark:text-amber-400 font-medium">
                              Incomplete in library — Generate full notes on open
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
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
                            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                              isSaved
                                ? 'border-[#B88A24] bg-[#B88A24]/10 text-[#B88A24]'
                                : 'border-slate-300 dark:border-slate-700 text-slate-500 hover:text-[#0C1322]'
                            }`}
                            aria-label="Bookmark topic"
                          >
                            <Bookmark className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              page: 'topic',
                              classLevel,
                              subjectId: subject.id,
                              chapterId: chapter.id,
                              topicId: topic.id,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Study Topic
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Authorized Books & Syllabus Resources */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#B88A24] dark:text-[#E0B44A]" />
              <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                Books &amp; Authorized Resources
              </h2>
            </div>
            <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
              {subject.books.map((book) => (
                <div key={book.id} className="pt-4 first:pt-0 space-y-1.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {book.type} · {book.chaptersCovered}
                  </p>
                  <h3 className="text-sm font-semibold text-[#0C1322] dark:text-white">
                    {book.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {book.description}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 break-all">
                    Source: {book.publisher}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
