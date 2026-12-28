import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers } from 'lucide-react';
import { RouteState } from '@/types/platform';
import { getSubjectsForClass } from '@/data/cbseSyllabus';
import { SUPPORTED_EXAMS } from '@/data/examsData';
import { useAuth } from '@/contexts/AuthContext';

const HERO_IMG = '/src/assets/images/hero_academic_campus_1798458814584.jpg';
const SCIENCE_IMG = '/src/assets/images/stream_science_visual_1798458815768.jpg';
const COMMERCE_IMG = '/src/assets/images/stream_commerce_visual_1798458814887.jpg';
const HUMANITIES_IMG = '/src/assets/images/stream_humanities_visual_1798458816242.jpg';
const TEST_DESK_IMG = '/src/assets/images/exam_focus_desk_1798458816359.jpg';

export function HomePage({
  navigate,
  onOpenAuth,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, profile } = useAuth();
  const class12Count = getSubjectsForClass(12).length;

  return (
    <div className="space-y-20">
      {/* Hero Split — balanced 2-column with single focal anchor */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              AJS Group · CBSE Classes 1–12 &amp; Competitive Examinations
            </p>
            <h1 className="font-editorial text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-[#0C1322] dark:text-white">
              One complete learning platform for{' '}
              <span className="text-[#B88A24] dark:text-[#E0B44A]">every</span> CBSE class.
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Study directly in your browser with full-depth syllabus notes, revision sheets, interactive mind maps, visual simulations, and timed mock examinations—synchronized with your SatyaRaj ONE mobile account.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'class', classLevel: profile?.selectedClass || 12 })}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Class {profile?.selectedClass || 12}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => (firebaseUser ? navigate({ page: 'dashboard' }) : onOpenAuth())}
                className="px-5 py-3 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {firebaseUser ? 'Open Student Dashboard' : 'Sign In to Sync'}
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              English · हिन्दी · Hinglish &nbsp;·&nbsp; Guest browsing enabled &nbsp;·&nbsp; www.satyarajone.in
            </p>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              src={HERO_IMG}
              alt="Sunlit architectural academic library atrium representing SatyaRaj ONE learning environment"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1322]/80 via-[#0C1322]/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs text-[#E0B44A] font-medium">
                Synchronized Academic Workspace
              </p>
              <p className="font-editorial text-xl sm:text-2xl font-semibold mt-1">
                From Class 1 foundations to Class 12 Boards, JEE, NEET &amp; CUET.
              </p>
            </div>
          </div>
        </div>

        {/* 4-column summary strip directly below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
          {[
            ['Classes Covered', '1 to 12', 'Complete CBSE academic stages'],
            ['Class 12 Subjects', `${class12Count} Subjects`, 'Core, electives & skill tracks'],
            ['Topic Depth Standard', '1,000+ Words', 'Detailed, revision & mind map'],
            ['Timed Assessments', '5 – 120 Min', 'Auto-save & instant report card'],
          ].map(([label, value, desc]) => (
            <div key={label}>
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
              <p className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-1">
                {value}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CBSE Classes 1–12 Directory */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
              Choose your CBSE class
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              Every class opens its own dashboard with subject lists, chapters, notes, books, and practice assessments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse' })}
            className="text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View complete CBSE catalog
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((level) => {
            const count = getSubjectsForClass(level).length;
            const highlight = level === 10 || level === 12;
            return (
              <button
                key={level}
                type="button"
                onClick={() => navigate({ page: 'class', classLevel: level })}
                className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                  highlight
                    ? 'bg-[#0C1322] dark:bg-slate-800 border-[#0C1322] dark:border-[#E0B44A]/50 text-white hover:bg-[#1B4D89]'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89]'
                }`}
              >
                <p className={`text-xs ${highlight ? 'text-[#E0B44A]' : 'text-slate-500 dark:text-slate-400'}`}>
                  {level >= 11 ? 'Senior Secondary' : level >= 9 ? 'Board Stage' : level >= 6 ? 'Middle' : 'Primary'}
                </p>
                <p className="font-editorial text-xl font-semibold mt-1 tabular-nums">
                  Class {level}
                </p>
                <p className={`text-xs mt-2 tabular-nums ${highlight ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                  {count} subjects
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Class 11–12 Flexible Streams */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            Senior Secondary streams &amp; electives
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            Combine core subjects with Applied Mathematics (241), Physical Education (048), Computer Science (083), Informatics Practices (065), Legal Studies, Psychology, Sociology, Entrepreneurship, Fine Arts, Home Science, or Music.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Science (PCM / PCB)',
              meta: 'Physics · Chemistry · Mathematics · Biology · CS',
              desc: 'Concept derivations, Gaussian visualizers, NCERT exemplars, and JEE/NEET aligned MCQs.',
              img: SCIENCE_IMG,
              alt: 'Precision optical prism, compass, and molecular model for Science stream',
              action: () => navigate({ page: 'subject', classLevel: 12, subjectId: 'c12-phy' }),
            },
            {
              title: 'Commerce & Finance',
              meta: 'Accountancy · Business Studies · Economics · Applied Math',
              desc: 'Partnership deeds, financial mathematics, modulo arithmetic, and CUET/CA Foundation tracks.',
              img: COMMERCE_IMG,
              alt: 'Bound academic volumes and brass ruler representing Commerce and Economics',
              action: () => navigate({ page: 'subject', classLevel: 12, subjectId: 'c12-app-math' }),
            },
            {
              title: 'Humanities & Law',
              meta: 'Political Science · History · Legal Studies · Psychology',
              desc: 'Historical timelines, constitutional analysis, sociological frameworks, and CLAT readiness.',
              img: HUMANITIES_IMG,
              alt: 'Brass desk globe and archival jurisprudence book for Humanities stream',
              action: () => navigate({ page: 'subject', classLevel: 12, subjectId: 'c12-polsci' }),
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={card.action}
              className="group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-[#1B4D89] transition-colors cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={card.img}
                  alt={card.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{card.meta}</p>
                  <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white mt-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A]">
                  Open flagship topic
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Flagship Instant Reading Links */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-y border-slate-200 dark:border-slate-800 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <BookOpen className="w-5 h-5 text-[#B88A24] dark:text-[#E0B44A]" />
            <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Verified 1,000+ word topic depth
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every approved topic delivers 1,000+ word Detailed Study Notes, 1,000+ word Revision Notes, and a complete 1,000+ word interactive Mind Map—with unfinished topics transparently flagged.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'topic', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss' })}
              className="text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline pt-1 cursor-pointer"
            >
              Read Class 12 Physics Chapter 1 →
            </button>
          </div>
          <div className="space-y-2">
            <Layers className="w-5 h-5 text-[#B88A24] dark:text-[#E0B44A]" />
            <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Electives treated as first-class
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Complete learning workspaces for Applied Mathematics (241) and Physical Education (048), complete with live modulo clocks and knock-out fixture calculators.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'topic', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments' })}
              className="text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline pt-1 cursor-pointer"
            >
              Open PE Fixture Workspace →
            </button>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="w-5 h-5 text-[#B88A24] dark:text-[#E0B44A]" />
            <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Built for web &amp; mobile sync
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Bookmarks, streaks, completed topics, weak-topic analytics, and submitted test report cards persist securely in Firestore under your single student account.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'dashboard' })}
              className="text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline pt-1 cursor-pointer"
            >
              View Student Dashboard →
            </button>
          </div>
        </div>
      </section>

      {/* Browser Test Centre Spotlight */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0C1322] text-white rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2 text-xs text-[#E0B44A]">
              <Clock className="w-4 h-4" />
              <span>Browser Examination Centre</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
              Practice under real clock pressure from 5 to 120 minutes.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Launch topic-wise, chapter, subject, full syllabus, daily challenge, verified PYQ, and weak-topic assessments with live question palettes, mark-for-review controls, automatic save-and-recover, and instant printable report cards.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1 tabular-nums">
              {[5, 10, 30, 60, 120].map((min) => (
                <button
                  key={min}
                  type="button"
                  onClick={() => navigate({ page: 'tests' })}
                  className="px-4 py-2 rounded-lg border border-white/20 text-sm font-medium text-white hover:bg-white hover:text-[#0C1322] transition-colors cursor-pointer"
                >
                  {min} min
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[260px]">
            <img
              src={TEST_DESK_IMG}
              alt="Clean modern desk prepared for focused timed online examination"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Supported Competitive Exams */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
              Competitive examination tracks
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              Mapped directly onto your CBSE Class 11–12 chapters so board prep and entrance prep reinforce each other.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'exams' })}
            className="text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Exam Hub
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUPPORTED_EXAMS.slice(0, 4).map((exam) => (
            <button
              key={exam.id}
              type="button"
              onClick={() => navigate({ page: 'exams', examId: exam.id })}
              className="text-left p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-[#1B4D89] transition-colors cursor-pointer"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {exam.category} · {exam.mode}
              </p>
              <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white mt-1.5">
                {exam.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {exam.alignedClasses}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
