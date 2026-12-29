import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { findSubjectById } from '@/data/cbseSyllabus';
import { RouteState } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';
import { useFocus } from '@/contexts/FocusContext';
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
  const { setActiveClass } = useFocus();
  const classLevel = subject ? subject.classLevels[0] : 12;

  useEffect(() => {
    if (subject) setActiveClass(classLevel);
  }, [subject, classLevel, setActiveClass]);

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

  const allTopics = subject.chapters.flatMap((c) => c.topics);
  const completedCount = allTopics.filter((t) => progress[t.id]?.completed).length;
  const readyCount = allTopics.filter(
    (t) => Boolean(getFlagshipContent(t.id, activeLanguage) || getFlagshipContent(t.id, 'en')),
  ).length;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 pb-8 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => navigate({ page: 'class', classLevel })}
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#0C1322] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Class {classLevel} Learning Hub
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium tabular-nums">
              CBSE Class {classLevel} · Subject Code {subject.code} · {subject.category} · Updated for 2026–27
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
              {subject.name} – Class {classLevel}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
              {subject.description} Every chapter opens into a single digital textbook workspace with Learn Mode, Revision Mode, Practice Mode, and downloadable A4 PDF notes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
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
              Take Subject Test (10 / 20 / 50 Q)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>{subject.chapters.length} Chapters / Units</span>
          <span>{allTopics.length} Syllabus Topics</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
            {readyCount} Complete · PDF Ready
          </span>
          {allTopics.length - readyCount > 0 && (
            <span className="text-amber-700 dark:text-amber-400 font-medium">
              {allTopics.length - readyCount} Under Preparation
            </span>
          )}
          <span>{completedCount} Marked Done by You</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Full Syllabus Chapters & Topics */}
        <div className="lg:col-span-8 space-y-6">
          {subject.chapters.map((chapter) => (
            <section
              key={chapter.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  Chapter {chapter.number}. {chapter.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                  {chapter.weightageMarks && (
                    <span>Approx. {chapter.weightageMarks} marks</span>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        page: 'tests',
                        classLevel,
                        subjectId: subject.id,
                        topicId: chapter.topics[0]?.id,
                      })
                    }
                    className="font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    Chapter Test
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {chapter.topics.map((topic) => {
                  const prog = progress[topic.id];
                  const flagship =
                    getFlagshipContent(topic.id, activeLanguage) ||
                    getFlagshipContent(topic.id, 'en');
                  const isSaved = bookmarks.some(
                    (b) => b.itemType === 'topic' && b.itemId === topic.id,
                  );

                  return (
                    <div
                      key={topic.id}
                      className="py-5 first:pt-2 last:pb-0 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-sans text-base font-semibold text-[#0C1322] dark:text-white">
                              {topic.title}
                            </h3>
                            {prog?.completed && (
                              <CheckCircle2
                                className="w-4 h-4 text-emerald-600 shrink-0"
                                aria-label="Completed"
                              />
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
                                Complete · PDF Ready ({flagship.detailedWordCount}w notes)
                              </span>
                            ) : (
                              <span className="text-amber-700 dark:text-amber-400 font-medium">
                                Under Preparation · Generate notes inside chapter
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
                                topicTab: 'detailed',
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Open Chapter
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Direct Mode Shortcuts */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="text-[11px] text-slate-400">Jump straight to:</span>
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              page: 'topic',
                              classLevel,
                              subjectId: subject.id,
                              chapterId: chapter.id,
                              topicId: topic.id,
                              topicTab: 'detailed',
                            })
                          }
                          className="text-[#1B4D89] dark:text-[#93C5FD] hover:underline cursor-pointer"
                        >
                          Learn Mode
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              page: 'topic',
                              classLevel,
                              subjectId: subject.id,
                              chapterId: chapter.id,
                              topicId: topic.id,
                              topicTab: 'revision',
                            })
                          }
                          className="text-[#1B4D89] dark:text-[#93C5FD] hover:underline cursor-pointer"
                        >
                          Revision &amp; Mind Map
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              page: 'topic',
                              classLevel,
                              subjectId: subject.id,
                              chapterId: chapter.id,
                              topicId: topic.id,
                              topicTab: 'practice',
                            })
                          }
                          className="text-[#1B4D89] dark:text-[#93C5FD] hover:underline cursor-pointer"
                        >
                          Practice MCQs
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Authorized Textbook References */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#B88A24] dark:text-[#E0B44A]" />
              <h2 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                Textbook References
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
