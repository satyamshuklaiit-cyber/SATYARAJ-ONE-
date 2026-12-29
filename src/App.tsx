import { useEffect, useState } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { FocusProvider, useFocus } from '@/contexts/FocusContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AuthModal } from '@/components/AuthModal';
import { GlobalSearchModal } from '@/components/GlobalSearchModal';
import { FloatingGlassDock } from '@/components/FloatingGlassDock';
import { FloatingStudyAssistant } from '@/components/FloatingStudyAssistant';
import { HomePage } from '@/pages/HomePage';
import { CbseHubPage } from '@/pages/CbseHubPage';
import { SubjectPage } from '@/pages/SubjectPage';
import { TopicStudyPage } from '@/pages/TopicStudyPage';
import { TestCentrePage } from '@/pages/TestCentrePage';
import { DashboardPage } from '@/pages/DashboardPage';
import { AdminCmsPage } from '@/pages/AdminCmsPage';
import { ExamsPage } from '@/pages/ExamsPage';
import { ExamPortalPage } from '@/pages/ExamPortalPage';
import { StudyLibraryPage } from '@/pages/StudyLibraryPage';
import { NcertMasteryPage } from '@/pages/NcertMasteryPage';
import { CurrentAffairsPage } from '@/pages/CurrentAffairsPage';
import { ExamTrackerPage } from '@/pages/ExamTrackerPage';
import { MegaMockPage } from '@/pages/MegaMockPage';
import { CbseCmsPage } from '@/pages/CbseCmsPage';
import { AdminCbsePage } from '@/pages/AdminCbsePage';
import { CbseFactoryPage } from '@/pages/CbseFactoryPage';
import { CbseStudyHubPage } from '@/pages/CbseStudyHubPage';
import { SamplePapersPage } from '@/pages/SamplePapersPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { PublicInfoPage } from '@/pages/PublicInfoPages';
import { UniversalChapterPage } from '@/pages/UniversalChapterPage';
import { MistakeBankPage } from '@/pages/MistakeBankPage';
import { BlogsPage } from '@/pages/BlogsPage';
import { ExamGuidePage } from '@/pages/ExamGuidePage';
import { EditorialPolicyPage } from '@/pages/EditorialPolicyPage';
import { applyRouteSeo, buildBreadcrumbJsonLd } from '@/lib/seoManager';
import { ExamPortalId, RoutePath, RouteState } from '@/types/platform';
import { registerWebMcpTools } from '@/lib/webMcp';

const VALID_PORTALS: ExamPortalId[] = ['cbse', 'upsc', 'jee', 'neet', 'ssc', 'cuet', 'clat'];

const SPECIAL_PATHS = new Set([
  '/admin',
  '/admin-cbse',
  '/cbse-cms',
  '/cbse-factory',
  '/cbse-hub',
  '/sample-papers',
  '/study-material',
  '/mistake-bank',
  '/chapter',
  '/blogs',
  '/guides',
  '/exams',
  '/tests',
  '/current-affairs',
  '/tracker',
  '/about',
  '/ajs-group',
  '/contact',
  '/faq',
  '/privacy',
  '/terms',
  '/disclaimer',
  '/copyright',
  '/editorial-policy',
]);

function resolveInitialRoute(): RouteState {
  if (typeof window !== 'undefined') {
    const p = window.location.pathname.replace(/\/+$/, '');
    if (p === '/admin') return { page: 'admin' };
    if (p === '/admin-cbse') return { page: 'admin-cbse' };
    if (p === '/cbse-cms') return { page: 'cbse-cms' };
    if (p === '/cbse-factory') return { page: 'cbse-factory' };
    if (p === '/cbse-hub') return { page: 'cbse-hub' };
    if (p === '/sample-papers') return { page: 'sample-papers' };
    if (p === '/study-material') return { page: 'library' };
    if (p === '/mistake-bank') return { page: 'mistake-bank' };
    if (p === '/chapter') return { page: 'universal-chapter' };
    if (p.startsWith('/chapter/')) {
      return { page: 'universal-chapter', universalChapterId: p.slice('/chapter/'.length) };
    }
    if (p === '/blogs') return { page: 'blogs' };
    if (p.startsWith('/blogs/')) {
      return { page: 'blogs', blogSlug: p.slice('/blogs/'.length) };
    }
    if (p === '/guides') return { page: 'exam-guide' };
    if (p.startsWith('/guides/')) {
      return { page: 'exam-guide', guideSlug: p.slice('/guides/'.length) };
    }
    if (p === '/exams') return { page: 'exams' };
    if (p === '/tests') return { page: 'tests' };
    if (p === '/current-affairs') return { page: 'current-affairs' };
    if (p === '/tracker') return { page: 'tracker' };
    if (p === '/about') return { page: 'about' };
    if (p === '/ajs-group') return { page: 'ajs-group' };
    if (p === '/contact') return { page: 'contact' };
    if (p === '/faq') return { page: 'faq' };
    if (p === '/privacy') return { page: 'privacy' };
    if (p === '/terms') return { page: 'terms' };
    if (p === '/disclaimer') return { page: 'disclaimer' };
    if (p === '/copyright') return { page: 'copyright' };
    if (p === '/editorial-policy') return { page: 'editorial-policy' };
    if (p.startsWith('/exams/')) {
      const slug = p.slice('/exams/'.length).toLowerCase() as ExamPortalId;
      if (VALID_PORTALS.includes(slug)) {
        return { page: 'portal', portalId: slug };
      }
    }
  }
  return { page: 'home' };
}

function AppShell() {
  const { lockExam } = useFocus();
  const [route, setRoute] = useState<RouteState>(resolveInitialRoute);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('sr1_theme') === 'dark';
  });

  useEffect(() => {
    const onPop = () => setRoute(resolveInitialRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Keep header focus-lock synchronized when arriving via direct URL or deep link
  useEffect(() => {
    if (route.page === 'portal' && route.portalId) {
      lockExam(route.portalId);
    } else if (
      route.page === 'cbse' ||
      route.page === 'class' ||
      route.page === 'cbse-hub' ||
      route.page === 'sample-papers'
    ) {
      lockExam('cbse', route.classLevel);
    }
  }, [route.page, route.portalId, route.classLevel, lockExam]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('sr1_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('sr1_theme', 'light');
    }
  }, [darkMode]);

  const openSearch = (query = '') => {
    setSearchInitialQuery(query);
    setSearchOpen(true);
  };

  const navigate = (next: RouteState) => {
    setRoute(next);
    const current = window.location.pathname.replace(/\/+$/, '');
    if (next.page === 'admin') {
      window.history.pushState({}, '', '/admin');
    } else if (next.page === 'admin-cbse') {
      window.history.pushState({}, '', '/admin-cbse');
    } else if (next.page === 'cbse-cms') {
      window.history.pushState({}, '', '/cbse-cms');
    } else if (next.page === 'cbse-factory') {
      window.history.pushState({}, '', '/cbse-factory');
    } else if (next.page === 'cbse-hub') {
      window.history.pushState({}, '', '/cbse-hub');
    } else if (next.page === 'sample-papers') {
      window.history.pushState({}, '', '/sample-papers');
    } else if (next.page === 'library') {
      window.history.pushState({}, '', '/study-material');
    } else if (next.page === 'mistake-bank') {
      window.history.pushState({}, '', '/mistake-bank');
    } else if (next.page === 'universal-chapter') {
      window.history.pushState(
        {},
        '',
        next.universalChapterId ? `/chapter/${next.universalChapterId}` : '/chapter',
      );
    } else if (next.page === 'blogs') {
      window.history.pushState(
        {},
        '',
        next.blogSlug ? `/blogs/${next.blogSlug}` : '/blogs',
      );
    } else if (next.page === 'exam-guide') {
      window.history.pushState(
        {},
        '',
        next.guideSlug ? `/guides/${next.guideSlug}` : '/guides',
      );
    } else if (next.page === 'exams') {
      window.history.pushState({}, '', '/exams');
    } else if (next.page === 'tests') {
      window.history.pushState({}, '', '/tests');
    } else if (next.page === 'current-affairs') {
      window.history.pushState({}, '', '/current-affairs');
    } else if (next.page === 'tracker') {
      window.history.pushState({}, '', '/tracker');
    } else if (next.page === 'about') {
      window.history.pushState({}, '', '/about');
    } else if (next.page === 'ajs-group') {
      window.history.pushState({}, '', '/ajs-group');
    } else if (next.page === 'contact') {
      window.history.pushState({}, '', '/contact');
    } else if (next.page === 'faq') {
      window.history.pushState({}, '', '/faq');
    } else if (next.page === 'privacy') {
      window.history.pushState({}, '', '/privacy');
    } else if (next.page === 'terms') {
      window.history.pushState({}, '', '/terms');
    } else if (next.page === 'disclaimer') {
      window.history.pushState({}, '', '/disclaimer');
    } else if (next.page === 'copyright') {
      window.history.pushState({}, '', '/copyright');
    } else if (next.page === 'editorial-policy') {
      window.history.pushState({}, '', '/editorial-policy');
    } else if (next.page === 'portal' && next.portalId) {
      window.history.pushState({}, '', `/exams/${next.portalId}`);
    } else if (
      SPECIAL_PATHS.has(current) ||
      current.startsWith('/exams/') ||
      current.startsWith('/chapter/') ||
      current.startsWith('/blogs/') ||
      current.startsWith('/guides/')
    ) {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic route-scoped SEO metadata for core pages (exam-guide, editorial-policy, and blogs manage their own richer schemas)
  useEffect(() => {
    if (route.page === 'exam-guide' || route.page === 'blogs' || route.page === 'editorial-policy') return;
    const map: Partial<Record<RoutePath, { title: string; desc: string; path: string; robots?: string }>> = {
      home: {
        title: 'SatyaRaj ONE — CBSE Classes 1–12, UPSC, SSC, JEE, NEET & CUET Learning Platform',
        desc: 'Free bilingual (English & Hindi) Indian education platform covering CBSE Classes 1–12, NCERT notes, sample papers, UPSC CSE, SSC CGL/CHSL, JEE, NEET, CUET & CLAT preparation.',
        path: '/',
      },
      exams: {
        title: 'Explore Indian Competitive Exams — UPSC, SSC, JEE, NEET, CUET & CLAT | SatyaRaj ONE',
        desc: 'Browse official exam portals, syllabus guides, notes, mock tests, and eligibility requirements for India’s major school and competitive examinations.',
        path: '/exams',
      },
      library: {
        title: 'Free Study Material Library & Bilingual Chapter Notes | SatyaRaj ONE',
        desc: 'Access organized English and Hindi chapter notes, formula sheets, and revision guides across CBSE Classes 1–12 and competitive exams.',
        path: '/study-material',
      },
      tests: {
        title: 'Online Mock Tests & Practice Centre (CBT Mode) | SatyaRaj ONE',
        desc: 'Take timed chapter and full-syllabus practice mock tests with negative marking, instant analysis, and automatic Mistake Bank tracking.',
        path: '/tests',
      },
      'sample-papers': {
        title: 'CBSE Sample Question Papers (Classes 6–12) with Marking Scheme | SatyaRaj ONE',
        desc: 'Printable and structured CBSE Class 6 to 12 sample question papers aligned with NCERT curriculum and board marking schemes.',
        path: '/sample-papers',
      },
      'cbse-hub': {
        title: 'CBSE Study Hub — Class-Wise Notes, Revision & Optional Subjects | SatyaRaj ONE',
        desc: 'Class 1–12 and stream-filtered CBSE study resources including notes, quick revision hubs, optional subjects, and exam guides.',
        path: '/cbse-hub',
      },
      'current-affairs': {
        title: 'Daily Current Affairs for UPSC, SSC, CUET & State PSC | SatyaRaj ONE',
        desc: 'Stay updated with concise bilingual static-to-current briefings tailored for Indian competitive examinations.',
        path: '/current-affairs',
      },
      tracker: {
        title: 'Indian Exam Tracker & Upcoming Schedules | SatyaRaj ONE',
        desc: 'Track major Indian competitive exam cycles, official portals, and syllabus milestones in one place.',
        path: '/tracker',
      },
      'mistake-bank': {
        title: 'Mistake Bank & Revision Error Notebook | SatyaRaj ONE',
        desc: 'Review wrong answers from mock tests and quizzes to turn weak areas into strengths before exam day.',
        path: '/mistake-bank',
      },
      about: {
        title: 'About SatyaRaj ONE — Our Academic Mission & Standards',
        desc: 'Learn about SatyaRaj ONE (operated by AJS Group), our bilingual Indian education mission, official source policy, and academic standards.',
        path: '/about',
      },
      'ajs-group': {
        title: 'AJS Group — Parent Organisation of SatyaRaj ONE',
        desc: 'Overview of AJS Group and its educational initiatives powering SatyaRaj ONE across India.',
        path: '/ajs-group',
      },
      contact: {
        title: 'Contact & Help Centre — SatyaRaj ONE Support',
        desc: 'Reach SatyaRaj ONE support at support@satyarajone.in or +91 73074 27221 for academic help, error reports, or feedback.',
        path: '/contact',
      },
      faq: {
        title: 'Frequently Asked Questions (FAQs) | SatyaRaj ONE',
        desc: 'Find answers to common questions about CBSE notes, competitive exam guides, mock tests, languages, and accounts on SatyaRaj ONE.',
        path: '/faq',
      },
      privacy: {
        title: 'Privacy Policy | SatyaRaj ONE',
        desc: 'Read SatyaRaj ONE’s privacy policy explaining how student data, accounts, and preferences are handled.',
        path: '/privacy',
      },
      terms: {
        title: 'Terms and Conditions | SatyaRaj ONE',
        desc: 'Read the terms and conditions governing the use of SatyaRaj ONE educational services.',
        path: '/terms',
      },
      disclaimer: {
        title: 'Disclaimer | SatyaRaj ONE',
        desc: 'Official exam disclaimer clarifying SatyaRaj ONE is an independent educational platform referencing official bodies.',
        path: '/disclaimer',
      },
      copyright: {
        title: 'Copyright Policy | SatyaRaj ONE',
        desc: 'Copyright and intellectual property policy for original content published on SatyaRaj ONE.',
        path: '/copyright',
      },
      admin: { title: 'Admin CMS | SatyaRaj ONE', desc: 'Private admin console.', path: '/admin', robots: 'noindex, nofollow' },
      'admin-cbse': { title: 'CBSE Admin | SatyaRaj ONE', desc: 'Private admin console.', path: '/admin-cbse', robots: 'noindex, nofollow' },
      'cbse-cms': { title: 'CBSE CMS | SatyaRaj ONE', desc: 'Private admin console.', path: '/cbse-cms', robots: 'noindex, nofollow' },
      'cbse-factory': { title: 'CBSE Factory | SatyaRaj ONE', desc: 'Private admin console.', path: '/cbse-factory', robots: 'noindex, nofollow' },
      dashboard: { title: 'Student Dashboard | SatyaRaj ONE', desc: 'Personal study progress dashboard.', path: '/dashboard', robots: 'noindex, nofollow' },
      profile: { title: 'Student Profile | SatyaRaj ONE', desc: 'Personal account settings.', path: '/profile', robots: 'noindex, nofollow' },
    };

    if (route.page === 'portal' && route.portalId) {
      const upper = route.portalId.toUpperCase();
      applyRouteSeo({
        title: `${upper} Study Portal — Notes, Syllabus, Mindmaps & Mock Tests | SatyaRaj ONE`,
        description: `Prepare for ${upper} with structured bilingual notes, mindmaps, syllabus details, eligibility criteria, and practice tests on SatyaRaj ONE.`,
        path: `/exams/${route.portalId}`,
        jsonLd: [
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Exams', path: '/exams' },
            { name: upper, path: `/exams/${route.portalId}` },
          ]),
        ],
      });
      return;
    }

    const entry = map[route.page];
    if (entry) {
      applyRouteSeo({
        title: entry.title,
        description: entry.desc,
        path: entry.path,
        robots: entry.robots,
      });
    }
  }, [route.page, route.portalId]);

  useEffect(() => {
    registerWebMcpTools({ navigate, openSearch });
  });

  const navSimple = (page: RoutePath, opts?: { universalChapterId?: string }) =>
    navigate({ page, universalChapterId: opts?.universalChapterId });

  return (
    <div className="min-h-screen flex flex-col edu-ambient-bg text-[#0F172A] dark:text-slate-100 transition-colors relative">
      {/* Subtle non-distracting educational background geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 no-print opacity-[0.045] dark:opacity-[0.06]"
      >
        <svg className="absolute -top-12 -right-12 w-80 h-80 text-[#1B4D89] dark:text-indigo-300" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="120" cy="120" r="62" stroke="currentColor" strokeWidth="1.2" />
          <path d="M120 14V226M14 120H226" stroke="currentColor" strokeWidth="1" />
          <polygon points="120,42 186,158 54,158" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <svg className="absolute bottom-8 -left-10 w-72 h-72 text-[#B88A24] dark:text-amber-300" viewBox="0 0 240 240" fill="none">
          <rect x="34" y="42" width="172" height="156" rx="16" stroke="currentColor" strokeWidth="1.4" />
          <path d="M120 42V198" stroke="currentColor" strokeWidth="1.4" />
          <path d="M56 80H98M56 104H98M56 128H92M142 80H184M142 104H184M142 128H176" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>

      <Header
        route={route}
        navigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSearch={() => openSearch('')}
      />

      <main className="flex-1 pb-24 relative z-10">
        {route.page === 'home' && (
          <HomePage
            navigate={navigate}
            onOpenAuth={() => setAuthModalOpen(true)}
            onOpenSearch={openSearch}
          />
        )}
        {route.page === 'portal' && route.portalId && (
          <ExamPortalPage
            portalId={route.portalId}
            initialTab={route.portalTab}
            navigate={navigate}
          />
        )}
        {route.page === 'library' && (
          <StudyLibraryPage navigate={navigate} />
        )}
        {(route.page === 'cbse' || route.page === 'class') && (
          <CbseHubPage classLevel={route.classLevel} navigate={navigate} />
        )}
        {route.page === 'subject' && route.subjectId && (
          <SubjectPage subjectId={route.subjectId} navigate={navigate} />
        )}
        {route.page === 'topic' && route.topicId && (
          <TopicStudyPage
            topicId={route.topicId}
            initialTab={route.topicTab}
            navigate={navigate}
          />
        )}
        {route.page === 'exams' && (
          <ExamsPage examId={route.examId} navigate={navigate} />
        )}
        {route.page === 'ncert' && (
          <NcertMasteryPage initialExam={route.ncertExam} navigate={navigate} />
        )}
        {route.page === 'current-affairs' && (
          <CurrentAffairsPage navigate={navigate} />
        )}
        {route.page === 'tracker' && (
          <ExamTrackerPage navigate={navigate} />
        )}
        {route.page === 'mega-mock' && (
          <MegaMockPage navigate={navigate} />
        )}
        {route.page === 'cbse-cms' && (
          <CbseCmsPage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {route.page === 'admin-cbse' && (
          <AdminCbsePage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {route.page === 'cbse-factory' && (
          <CbseFactoryPage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {route.page === 'cbse-hub' && (
          <CbseStudyHubPage
            initialClassLevel={route.classLevel}
            navigate={navigate}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}
        {route.page === 'sample-papers' && (
          <SamplePapersPage
            initialClassLevel={route.classLevel}
            navigate={navigate}
          />
        )}
        {route.page === 'tests' && (
          <TestCentrePage
            initialClassLevel={route.classLevel}
            initialSubjectId={route.subjectId}
            initialTopicId={route.topicId}
            initialPresetId={route.testPresetId}
            navigate={navigate}
          />
        )}
        {(route.page === 'dashboard' || route.page === 'progress' || route.page === 'bookmarks') && (
          <DashboardPage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {route.page === 'admin' && (
          <AdminCmsPage onOpenAuth={() => setAuthModalOpen(true)} onNavigate={navSimple} onNavigateRoute={navigate} />
        )}
        {route.page === 'universal-chapter' && (
          <UniversalChapterPage
            chapterId={route.universalChapterId}
            onNavigate={navSimple}
          />
        )}
        {route.page === 'mistake-bank' && (
          <MistakeBankPage onNavigate={navSimple} />
        )}
        {route.page === 'blogs' && (
          <BlogsPage activeSlug={route.blogSlug} navigate={navigate} />
        )}
        {route.page === 'exam-guide' && (
          <ExamGuidePage slug={route.guideSlug} navigate={navigate} />
        )}
        {route.page === 'editorial-policy' && (
          <EditorialPolicyPage navigate={navigate} />
        )}
        {route.page === 'profile' && (
          <ProfilePage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {(route.page === 'about' ||
          route.page === 'ajs-group' ||
          route.page === 'contact' ||
          route.page === 'faq' ||
          route.page === 'privacy' ||
          route.page === 'terms' ||
          route.page === 'disclaimer' ||
          route.page === 'copyright') && (
          <PublicInfoPage
            page={route.page}
            initialCategory={route.contactCategory}
            navigate={navigate}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}
      </main>

      <Footer
        navigate={navigate}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((v) => !v)}
      />

      <GlobalSearchModal
        open={searchOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
      />

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />

      <FloatingGlassDock activeRoute={route.page} onNavigate={(p) => navSimple(p)} />
      <FloatingStudyAssistant
        contextChapterTitle={route.universalChapterId}
        contextExam={route.portalId?.toUpperCase()}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <FocusProvider>
            <AppShell />
          </FocusProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
