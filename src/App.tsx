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
import { ExamPortalId, RoutePath, RouteState } from '@/types/platform';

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
  '/faq',
  '/disclaimer',
  '/copyright',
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
    if (p === '/faq') return { page: 'faq' };
    if (p === '/disclaimer') return { page: 'disclaimer' };
    if (p === '/copyright') return { page: 'copyright' };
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
    } else if (next.page === 'faq') {
      window.history.pushState({}, '', '/faq');
    } else if (next.page === 'disclaimer') {
      window.history.pushState({}, '', '/disclaimer');
    } else if (next.page === 'copyright') {
      window.history.pushState({}, '', '/copyright');
    } else if (next.page === 'portal' && next.portalId) {
      window.history.pushState({}, '', `/exams/${next.portalId}`);
    } else if (SPECIAL_PATHS.has(current) || current.startsWith('/exams/') || current.startsWith('/chapter/')) {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navSimple = (page: RoutePath, opts?: { universalChapterId?: string }) =>
    navigate({ page, universalChapterId: opts?.universalChapterId });

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0F172A] text-[#0F172A] dark:text-slate-100 transition-colors">
      <Header
        route={route}
        navigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSearch={() => openSearch('')}
      />

      <main className="flex-1 pb-24">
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
          <AdminCmsPage onOpenAuth={() => setAuthModalOpen(true)} onNavigate={navSimple} />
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
