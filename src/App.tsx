import { useEffect, useState } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AuthModal } from '@/components/AuthModal';
import { HomePage } from '@/pages/HomePage';
import { CbseHubPage } from '@/pages/CbseHubPage';
import { SubjectPage } from '@/pages/SubjectPage';
import { TopicStudyPage } from '@/pages/TopicStudyPage';
import { TestCentrePage } from '@/pages/TestCentrePage';
import { DashboardPage } from '@/pages/DashboardPage';
import { AdminCmsPage } from '@/pages/AdminCmsPage';
import { ExamsPage } from '@/pages/ExamsPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { PublicInfoPage } from '@/pages/PublicInfoPages';
import { RouteState } from '@/types/platform';

function AppShell() {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('sr1_theme') === 'dark';
  });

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

  const navigate = (next: RouteState) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] dark:bg-slate-950 text-[#0C1322] dark:text-slate-100 transition-colors">
      <Header
        route={route}
        navigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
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
        {route.page === 'tests' && (
          <TestCentrePage
            initialClassLevel={route.classLevel}
            initialSubjectId={route.subjectId}
            initialTopicId={route.topicId}
            navigate={navigate}
          />
        )}
        {(route.page === 'dashboard' || route.page === 'progress' || route.page === 'bookmarks') && (
          <DashboardPage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {route.page === 'admin' && (
          <AdminCmsPage onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {route.page === 'profile' && (
          <ProfilePage navigate={navigate} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {(route.page === 'about' ||
          route.page === 'ajs-group' ||
          route.page === 'contact' ||
          route.page === 'privacy' ||
          route.page === 'terms') && (
          <PublicInfoPage
            page={route.page}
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

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
