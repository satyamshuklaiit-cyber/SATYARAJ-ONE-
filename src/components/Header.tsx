import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { RouteState } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';

interface HeaderProps {
  route: RouteState;
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}

export function Header({ route, navigate, onOpenAuth }: HeaderProps) {
  const { firebaseUser, profile, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; page: RouteState['page']; match: RouteState['page'][] }> = [
    { label: 'Learn', page: 'cbse', match: ['cbse', 'class', 'subject', 'topic', 'exams'] },
    { label: 'Tests', page: 'tests', match: ['tests'] },
    { label: 'Dashboard', page: 'dashboard', match: ['dashboard', 'progress', 'bookmarks'] },
    { label: 'Admin', page: 'admin', match: ['admin'] },
    { label: 'About', page: 'about', match: ['about', 'ajs-group', 'contact', 'privacy', 'terms'] },
  ];

  const handleNav = (page: RouteState['page']) => {
    setMobileOpen(false);
    navigate({ page });
  };

  return (
    <header className="sticky top-0 z-40 no-print bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-left whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="SatyaRaj ONE Home"
        >
          <BrandMark />
        </button>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems
            .filter((item) => item.page !== 'admin' || isAdmin || !firebaseUser)
            .map((item) => {
              const active = item.match.includes(route.page);
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1B4D89] dark:border-[#E0B44A] text-[#0C1322] dark:text-white'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#0C1322] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => (firebaseUser ? navigate({ page: 'profile' }) : onOpenAuth())}
            className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {firebaseUser ? (profile?.displayName?.split(' ')[0] || 'Account') : 'Sign In'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
          {navItems
            .filter((item) => item.page !== 'admin' || isAdmin || !firebaseUser)
            .map((item) => {
              const active = item.match.includes(route.page);
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active
                      ? 'bg-[#1B4D89]/10 text-[#1B4D89] dark:bg-[#E0B44A]/15 dark:text-[#E0B44A]'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate({ page: 'exams' });
            }}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Exam Hub
          </button>
        </div>
      )}
    </header>
  );
}
