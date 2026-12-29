import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardList, Layers, Search, Sparkles, AlertTriangle } from 'lucide-react';
import { ExamPortalId, RouteState } from '@/types/platform';
import { useFocus } from '@/contexts/FocusContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { PRELOADED_UNIVERSAL_CHAPTERS } from '@/data/universalChaptersData';

const EXAM_CHOICES: Array<{ id: ExamPortalId; label: string; sub: string }> = [
  { id: 'cbse', label: 'CBSE', sub: 'Class 1–12' },
  { id: 'jee', label: 'JEE Main', sub: 'PCM' },
  { id: 'neet', label: 'NEET UG', sub: 'PCB' },
  { id: 'cuet', label: 'CUET UG', sub: 'Domains' },
  { id: 'upsc', label: 'UPSC CSE', sub: 'Prelims & Mains' },
  { id: 'ssc', label: 'SSC', sub: 'CGL / CHSL' },
  { id: 'clat', label: 'CLAT UG', sub: 'Law' },
];

export function HomePage({
  navigate,
  onOpenSearch,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
  onOpenSearch: (query?: string) => void;
}) {
  const { activeClass, setActiveClass, lockExam, recentlyStudied } = useFocus();
  const { profile } = useAuth();
  const { lang, t } = useLanguage();
  const [heroQuery, setHeroQuery] = useState('');

  const preferredClass = profile?.selectedClass || activeClass || 12;

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(heroQuery.trim());
  };

  const handlePickClass = (cls: number) => {
    setActiveClass(cls);
    navigate({ page: 'class', classLevel: cls });
  };

  const handlePickExam = (examId: ExamPortalId) => {
    if (examId === 'cbse') {
      setActiveClass(preferredClass);
      navigate({ page: 'class', classLevel: preferredClass });
    } else {
      lockExam(examId);
      navigate({ page: 'portal', portalId: examId });
    }
  };

  return (
    <div className="bg-transparent">
      {/* First Screen: Immediately answers Where to go, What to study, How it helps */}
      <section className="bg-white/68 dark:bg-slate-950/60 backdrop-blur-[2px] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#B88A24] dark:text-[#E0B44A]">
              One Nation. One Lakshya. One Future.
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#0C1322] dark:text-white leading-[1.12] tracking-tight">
              Everything You Need to Learn, Practise and Excel.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Structured chapter notes, NCERT solutions, quick revision sheets, downloadable PDFs, and timed tests — organized cleanly for your exact class or exam.
            </p>

            {/* Focused Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto pt-2"
              {...({
                toolname: 'search_study_library',
                tooldescription: 'Search CBSE Classes 1-12, competitive exams, subjects, chapters, and study notes on SatyaRaj ONE.',
              } as Record<string, string>)}
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search your class, subject, chapter or topic..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#0C1322] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1B4D89]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold hover:bg-[#1B4D89] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* 3 Clear Primary Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handlePickClass(preferredClass)}
                className="px-5 py-2.5 rounded-lg bg-[#D96B1C] text-white text-sm font-semibold hover:bg-[#BF5B14] transition-colors cursor-pointer"
              >
                Explore My Class
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'library' })}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-white text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              >
                Study Notes
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'tests', classLevel: preferredClass })}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-white text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              >
                Practice Questions
              </button>
            </div>
          </div>

          {/* Above-the-fold Class 1–12 Selection + Exam Selector Together */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white">
                  Select Your Class (CBSE 1–12)
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Opens a focused classroom with only your subjects
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2">
                {Array.from({ length: 12 }, (_, idx) => idx + 1).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handlePickClass(lvl)}
                    className={`py-3 px-2 rounded-lg border text-center transition-colors cursor-pointer tabular-nums ${
                      lvl === preferredClass
                        ? 'border-[#1B4D89] dark:border-[#E0B44A] bg-[#1B4D89]/8 dark:bg-[#E0B44A]/15 text-[#0C1322] dark:text-white font-semibold'
                        : 'border-slate-200 dark:border-slate-800 bg-[#FAFAF8] dark:bg-slate-900 text-[#0C1322] dark:text-slate-200 hover:border-[#1B4D89]'
                    }`}
                  >
                    <span className="block text-[11px] text-slate-500 dark:text-slate-400">Class</span>
                    <span className="font-mono text-base font-semibold">{lvl}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white">
                  Or Focus on an Examination
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Navigation adapts exclusively to your chosen exam
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {EXAM_CHOICES.map((exam) => (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handlePickExam(exam.id)}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer inline-flex items-baseline gap-2"
                  >
                    <span className="font-semibold">{exam.label}</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{exam.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quiet Continue-Where-You-Left-Off Link for Returning Students */}
            {recentlyStudied.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <p className="text-slate-600 dark:text-slate-400">
                  Continue where you left off:{' '}
                  <strong className="text-[#0C1322] dark:text-white">
                    {recentlyStudied[0].title}
                  </strong>{' '}
                  · Class {recentlyStudied[0].classLevel} {recentlyStudied[0].subjectName}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      page: 'topic',
                      classLevel: recentlyStudied[0].classLevel,
                      subjectId: recentlyStudied[0].subjectId,
                      chapterId: recentlyStudied[0].chapterId,
                      topicId: recentlyStudied[0].topicId,
                      topicTab:
                        recentlyStudied[0].lastMode === 'revision'
                          ? 'revision'
                          : recentlyStudied[0].lastMode === 'practice'
                            ? 'practice'
                            : 'detailed',
                    })
                  }
                  className="inline-flex items-center gap-1 font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  Resume Chapter
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pre-Loaded 7-Tab Bilingual Chapters Showcase */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-2 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              {t('Interactive 7-Tab Bilingual Chapters', 'इंटरैक्टिव 7-टैब द्विभाषी अध्याय')}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              {t('Open a Complete Study Workspace Instantly', 'तुरंत संपूर्ण अध्ययन अध्याय खोलें')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'mistake-bank' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-950/70 transition-colors shrink-0 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {t('Open Mistake Bank', 'मिस्टेक बैंक खोलें')}
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRELOADED_UNIVERSAL_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => navigate({ page: 'universal-chapter', universalChapterId: ch.id })}
              className="glass-card p-5 text-left hover:-translate-y-1 transition-all duration-200 hover:border-[#4F46E5]/50 cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                    {ch.exam}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    {ch.markingScheme.label}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {ch.stageOrClass} · {lang === 'hi' ? ch.subjectHi : ch.subject}
                </p>
                <h3 className={`text-base font-bold text-slate-900 dark:text-white leading-snug ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {lang === 'hi' ? ch.chapterTitle.hi : ch.chapterTitle.en}
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#4F46E5] dark:text-indigo-300 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                <span>{t('7 Tabs · 15 MCQs', '7 टैब · 15 प्रश्न')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* How It Helps You Score Better: 3 Learning Modes */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
            Three Clear Modes Inside Every Chapter
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            No hopping across five separate pages. Every chapter brings explanations, revision tools, PDFs, and testing together in one digital textbook workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
              <BookOpen className="w-4 h-4" />
              <span>1. Learn Mode</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Detailed textbook explanations, step-by-step derivations, NCERT answers, and interactive labelled diagrams for true understanding.
            </p>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
              <Layers className="w-4 h-4" />
              <span>2. Revision Mode</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Concise short notes, master formula sheets, definitions, exam traps, and mind maps built for calm review before examinations.
            </p>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
              <ClipboardList className="w-4 h-4" />
              <span>3. Practice Mode</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Chapter-wise MCQs, assertion–reason &amp; board questions, plus timed 10, 20, or 50-question tests that pinpoint your weak topics.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Exam Guides & Syllabuses (High-Intent SEO Internal Links) */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
              Popular Exam Guides &amp; Syllabuses
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Official-source guides covering eligibility, pattern, syllabus, preparation roadmap, and FAQs.
            </p>
          </div>
          <a
            href="/guides"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate({ page: 'exam-guide' });
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            View All 12 Guides
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { slug: 'upsc-civil-services', title: 'UPSC CSE Syllabus & Pattern', sub: 'Prelims, Mains & Interview' },
            { slug: 'ssc-cgl', title: 'SSC CGL Eligibility & Syllabus', sub: 'Tier-I & Tier-II Guide' },
            { slug: 'ssc-chsl', title: 'SSC CHSL Exam Guide', sub: 'LDC, JSA & DEO After 12th' },
            { slug: 'banking-exams', title: 'IBPS & SBI Banking Exams', sub: 'PO, Clerk & SO Guide' },
            { slug: 'railway-exams', title: 'RRB NTPC & Railway Exams', sub: 'UG & Graduate Posts' },
            { slug: 'jee-main', title: 'JEE Main Syllabus & Strategy', sub: 'NITs, IIITs & Cutoffs' },
            { slug: 'neet-ug', title: 'NEET UG Eligibility & Pattern', sub: 'MBBS, BDS & NCERT Tips' },
            { slug: 'cuet-ug', title: 'CUET UG Subject & Syllabus', sub: 'Central Universities' },
            { slug: 'cbse-classes-1-12', title: 'CBSE Classes 1–12 Guide', sub: 'NCERT Notes & Sample Papers' },
            { slug: 'clat-ug', title: 'CLAT UG Law Entrance', sub: 'NLUs Pattern & Reading Plan' },
            { slug: 'compare-indian-exams', title: 'Compare Indian Exams', sub: 'UPSC vs SSC vs JEE vs NEET' },
            { slug: 'government-exams-after-graduation', title: 'Govt Exams After Graduation', sub: 'Career & Eligibility Matrix' },
          ].map((item) => (
            <a
              key={item.slug}
              href={`/guides/${item.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate({ page: 'exam-guide', guideSlug: item.slug });
              }}
              className="glass-card px-4 py-3.5 flex items-center justify-between gap-2 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0C1322] dark:text-white group-hover:text-[#1B4D89] dark:group-hover:text-[#E0B44A] truncate">
                  {item.title}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{item.sub}</p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1B4D89] dark:group-hover:text-[#E0B44A] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Honest Academic Standards Strip */}
      <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          {[
            { title: 'Syllabus Referenced', desc: 'Every subject and unit maps to official CBSE & NCERT 2026–27 structure.' },
            { title: 'Honest Status Labels', desc: 'Complete chapters are clearly marked; upcoming chapters never show dead links.' },
            { title: 'Clean Chapter PDFs', desc: 'Download formatted textbook sheets generated directly from real chapter notes.' },
            { title: 'Distraction-Free Reading', desc: 'Zero promotional pop-ups, zero fake testimonials, and zero AI chat clutter.' },
          ].map((item) => (
            <div key={item.title} className="space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#0C1322] dark:text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A] shrink-0" />
                <span>{item.title}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
