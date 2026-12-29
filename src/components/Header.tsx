import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ExamPortalId, RouteState } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';
import { useFocus } from '@/contexts/FocusContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ExamNewsTicker } from './ExamNewsTicker';

interface HeaderProps {
  route: RouteState;
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
  onOpenSearch: () => void;
}

interface NavLinkItem {
  label: string;
  active: boolean;
  onClick: () => void;
}

const EXAM_LABELS: Record<ExamPortalId, string> = {
  cbse: 'CBSE',
  jee: 'JEE Main',
  neet: 'NEET UG',
  cuet: 'CUET UG',
  upsc: 'UPSC CSE',
  ssc: 'SSC',
  clat: 'CLAT UG',
};

export function Header({ route, navigate, onOpenAuth, onOpenSearch }: HeaderProps) {
  const { firebaseUser, profile, isAdmin, signOut } = useAuth();
  const { activeExam, activeClass, lockExam, unlockExam, setActiveClass } = useFocus();
  const { lang, toggleLang } = useLanguage();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement | null>(null);
  const switcherRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const go = (next: RouteState) => {
    setMobileOpen(false);
    setAccountOpen(false);
    setSwitcherOpen(false);
    navigate(next);
  };

  // Build exam-locked top navigation items
  const getLockedNavItems = (): NavLinkItem[] => {
    if (!activeExam) {
      return [
        { label: 'Home', active: route.page === 'home', onClick: () => go({ page: 'home' }) },
        { label: 'Explore Exams', active: route.page === 'exams', onClick: () => go({ page: 'exams' }) },
        { label: 'Exam Guides', active: route.page === 'exam-guide', onClick: () => go({ page: 'exam-guide' }) },
        { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
        { label: 'Mock Tests', active: route.page === 'tests' || route.page === 'mega-mock', onClick: () => go({ page: 'tests' }) },
        { label: 'Blogs', active: route.page === 'blogs', onClick: () => go({ page: 'blogs' }) },
        { label: 'About', active: route.page === 'about' || route.page === 'faq', onClick: () => go({ page: 'about' }) },
      ];
    }

    if (activeExam === 'cbse') {
      const cls = activeClass || 12;
      return [
        {
          label: `Class ${cls}`,
          active: route.page === 'class' || route.page === 'cbse',
          onClick: () => go({ page: 'class', classLevel: cls }),
        },
        {
          label: 'Subjects',
          active: route.page === 'subject',
          onClick: () => go({ page: 'class', classLevel: cls }),
        },
        {
          label: 'Study Notes',
          active: route.page === 'library' || route.page === 'topic',
          onClick: () => go({ page: 'library' }),
        },
        {
          label: 'NCERT Solutions',
          active: route.page === 'ncert',
          onClick: () => go({ page: 'ncert', ncertExam: 'CBSE' }),
        },
        {
          label: 'Mock Tests',
          active: route.page === 'tests',
          onClick: () => go({ page: 'tests', classLevel: cls }),
        },
        {
          label: 'Quick Revision',
          active: route.page === 'cbse-hub',
          onClick: () => go({ page: 'cbse-hub', classLevel: cls }),
        },
        {
          label: 'My Bookmarks',
          active: route.page === 'bookmarks' || route.page === 'dashboard',
          onClick: () => go({ page: 'dashboard' }),
        },
      ];
    }

    if (activeExam === 'upsc') {
      return [
        { label: 'UPSC Home', active: route.page === 'portal' && route.portalId === 'upsc' && !route.portalTab, onClick: () => go({ page: 'portal', portalId: 'upsc' }) },
        { label: 'Syllabus', active: route.portalTab === 'syllabus', onClick: () => go({ page: 'portal', portalId: 'upsc', portalTab: 'syllabus' }) },
        { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
        { label: 'NCERT', active: route.page === 'ncert', onClick: () => go({ page: 'ncert', ncertExam: 'UPSC' }) },
        { label: 'Current Affairs', active: route.page === 'current-affairs', onClick: () => go({ page: 'current-affairs' }) },
        { label: 'Prelims', active: route.portalTab === 'prelims', onClick: () => go({ page: 'portal', portalId: 'upsc', portalTab: 'prelims' }) },
        { label: 'Mock Tests', active: route.page === 'tests', onClick: () => go({ page: 'tests' }) },
      ];
    }

    if (activeExam === 'jee') {
      return [
        { label: 'JEE Home', active: route.page === 'portal' && route.portalId === 'jee' && !route.portalTab, onClick: () => go({ page: 'portal', portalId: 'jee' }) },
        { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
        { label: 'Physics', active: route.portalTab === 'physics', onClick: () => go({ page: 'portal', portalId: 'jee', portalTab: 'physics' }) },
        { label: 'Chemistry', active: route.portalTab === 'chemistry', onClick: () => go({ page: 'portal', portalId: 'jee', portalTab: 'chemistry' }) },
        { label: 'Mathematics', active: route.portalTab === 'mathematics', onClick: () => go({ page: 'portal', portalId: 'jee', portalTab: 'mathematics' }) },
        { label: 'Formulas', active: route.portalTab === 'formulas', onClick: () => go({ page: 'portal', portalId: 'jee', portalTab: 'formulas' }) },
        { label: 'Mock Tests', active: route.page === 'tests', onClick: () => go({ page: 'tests', classLevel: 12 }) },
      ];
    }

    if (activeExam === 'neet') {
      return [
        { label: 'NEET Home', active: route.page === 'portal' && route.portalId === 'neet' && !route.portalTab, onClick: () => go({ page: 'portal', portalId: 'neet' }) },
        { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
        { label: 'Biology', active: route.portalTab === 'biology', onClick: () => go({ page: 'portal', portalId: 'neet', portalTab: 'biology' }) },
        { label: 'Physics', active: route.portalTab === 'physics', onClick: () => go({ page: 'portal', portalId: 'neet', portalTab: 'physics' }) },
        { label: 'Chemistry', active: route.portalTab === 'chemistry', onClick: () => go({ page: 'portal', portalId: 'neet', portalTab: 'chemistry' }) },
        { label: 'NCERT', active: route.page === 'ncert', onClick: () => go({ page: 'ncert', ncertExam: 'NEET' }) },
        { label: 'Mock Tests', active: route.page === 'tests', onClick: () => go({ page: 'tests', classLevel: 12 }) },
      ];
    }

    if (activeExam === 'ssc') {
      return [
        { label: 'SSC Home', active: route.page === 'portal' && route.portalId === 'ssc' && !route.portalTab, onClick: () => go({ page: 'portal', portalId: 'ssc' }) },
        { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
        { label: 'Quant', active: route.portalTab === 'quant', onClick: () => go({ page: 'portal', portalId: 'ssc', portalTab: 'quant' }) },
        { label: 'Reasoning', active: route.portalTab === 'reasoning', onClick: () => go({ page: 'portal', portalId: 'ssc', portalTab: 'reasoning' }) },
        { label: 'English', active: route.portalTab === 'english', onClick: () => go({ page: 'portal', portalId: 'ssc', portalTab: 'english' }) },
        { label: 'General Awareness', active: route.page === 'current-affairs', onClick: () => go({ page: 'current-affairs' }) },
        { label: 'Mock Tests', active: route.page === 'tests', onClick: () => go({ page: 'tests' }) },
      ];
    }

    if (activeExam === 'cuet') {
      return [
        { label: 'CUET Home', active: route.page === 'portal' && route.portalId === 'cuet' && !route.portalTab, onClick: () => go({ page: 'portal', portalId: 'cuet' }) },
        { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
        { label: 'Languages', active: route.portalTab === 'languages', onClick: () => go({ page: 'portal', portalId: 'cuet', portalTab: 'languages' }) },
        { label: 'Domains', active: route.portalTab === 'domains', onClick: () => go({ page: 'portal', portalId: 'cuet', portalTab: 'domains' }) },
        { label: 'NCERT', active: route.page === 'ncert', onClick: () => go({ page: 'ncert', ncertExam: 'CUET' }) },
        { label: 'Mock Tests', active: route.page === 'tests', onClick: () => go({ page: 'tests' }) },
      ];
    }

    return [
      { label: 'CLAT Home', active: route.page === 'portal' && route.portalId === 'clat' && !route.portalTab, onClick: () => go({ page: 'portal', portalId: 'clat' }) },
      { label: 'Study Notes', active: route.page === 'library', onClick: () => go({ page: 'library' }) },
      { label: 'Legal Reasoning', active: route.portalTab === 'legal', onClick: () => go({ page: 'portal', portalId: 'clat', portalTab: 'legal' }) },
      { label: 'English', active: route.portalTab === 'english', onClick: () => go({ page: 'portal', portalId: 'clat', portalTab: 'english' }) },
      { label: 'Current Affairs', active: route.page === 'current-affairs', onClick: () => go({ page: 'current-affairs' }) },
      { label: 'Mock Tests', active: route.page === 'tests', onClick: () => go({ page: 'tests' }) },
    ];
  };

  const navItems = getLockedNavItems();

  const handleSelectExamSwitch = (examId: ExamPortalId) => {
    lockExam(examId, examId === 'cbse' ? activeClass : undefined);
    setSwitcherOpen(false);
    setMobileOpen(false);
    if (examId === 'cbse') {
      navigate({ page: 'class', classLevel: activeClass });
    } else {
      navigate({ page: 'portal', portalId: examId });
    }
  };

  return (
    <header className="sticky top-0 z-40 no-print bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      <ExamNewsTicker navigate={navigate} />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            if (activeExam === 'cbse') {
              go({ page: 'class', classLevel: activeClass });
            } else if (activeExam) {
              go({ page: 'portal', portalId: activeExam });
            } else {
              go({ page: 'home' });
            }
          }}
          className="text-left whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="SatyaRaj ONE"
        >
          <BrandMark size="sm" />
        </button>

        {/* Zone 2: Exam-Locked Single-Line Navigation */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] font-medium overflow-x-auto no-scrollbar min-w-0"
          aria-label={activeExam ? `${EXAM_LABELS[activeExam]} navigation` : 'Main navigation'}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                item.active
                  ? 'border-[#1B4D89] dark:border-[#E0B44A] text-[#0C1322] dark:text-white font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#0C1322] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Search, Quiet Exam Switcher & Account */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle English or Hindi language"
            title="Switch English / Hindi"
            className="min-h-[40px] px-2.5 inline-flex items-center justify-center rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/50 text-[11px] font-bold text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors shrink-0 cursor-pointer"
          >
            {lang === 'hi' ? 'EN' : 'हि'}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search classes, subjects, chapters, and topics"
            title="Search"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#4F46E5] hover:text-[#0C1322] dark:hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Quiet Exam / Class Switcher */}
          <div ref={switcherRef} className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Switch exam or class"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
              <span className="hidden sm:inline">
                {activeExam === 'cbse'
                  ? `CBSE ${activeClass}`
                  : activeExam
                    ? EXAM_LABELS[activeExam]
                    : 'Switch Exam'}
              </span>
            </button>

            {switcherOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-4 z-50 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#0C1322] dark:text-white">
                    Choose Your Focus
                  </p>
                  {activeExam && (
                    <button
                      type="button"
                      onClick={() => {
                        unlockExam();
                        go({ page: 'home' });
                      }}
                      className="text-[11px] font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                    >
                      All Home
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">CBSE Class</p>
                  <div className="grid grid-cols-6 gap-1">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setActiveClass(lvl);
                          go({ page: 'class', classLevel: lvl });
                        }}
                        className={`py-1.5 rounded text-xs font-mono font-semibold tabular-nums border cursor-pointer ${
                          activeExam === 'cbse' && activeClass === lvl
                            ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] border-transparent'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Competitive Exams</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['jee', 'neet', 'cuet', 'upsc', 'ssc', 'clat'] as const).map((eid) => (
                      <button
                        key={eid}
                        type="button"
                        onClick={() => handleSelectExamSwitch(eid)}
                        className={`px-2.5 py-1.5 rounded text-xs font-medium text-left border cursor-pointer ${
                          activeExam === eid
                            ? 'bg-[#1B4D89] text-white border-[#1B4D89]'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1B4D89]'
                        }`}
                      >
                        {EXAM_LABELS[eid]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {!firebaseUser ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          ) : (
            <div ref={accountRef} className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1"
              >
                <span>{profile?.displayName?.split(' ')[0] || 'Account'}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-1.5 z-50">
                  <button
                    type="button"
                    onClick={() => go({ page: 'dashboard' })}
                    className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                  >
                    <LayoutDashboard className="w-4 h-4 text-slate-400" />
                    My Learning Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => go({ page: 'profile' })}
                    className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    Profile &amp; Settings
                  </button>

                  {isAdmin && (
                    <>
                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                      <p className="px-4 py-1 text-[10px] font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                        Admin Studio
                      </p>
                      <button
                        type="button"
                        onClick={() => go({ page: 'cbse-factory' })}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-[#B88A24] dark:text-[#E0B44A]" />
                        CBSE Content Factory
                      </button>
                      <button
                        type="button"
                        onClick={() => go({ page: 'admin' })}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-slate-400" />
                        Admin CMS
                      </button>
                      <button
                        type="button"
                        onClick={() => go({ page: 'admin-cbse' })}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-slate-400" />
                        CBSE Bulk Uploader
                      </button>
                    </>
                  )}

                  <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <button
                    type="button"
                    onClick={async () => {
                      setAccountOpen(false);
                      await signOut();
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2.5 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  item.active
                    ? 'bg-[#0C1322] text-white dark:bg-[#E0B44A] dark:text-[#0C1322]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeExam === 'cbse' && (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => go({ page: 'portal', portalId: 'cbse', portalTab: 'papers' })}
                className="block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
              >
                Sample Papers
              </button>
            </div>
          )}

          {!firebaseUser ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth();
              }}
              className="w-full py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
            >
              Sign In to Sync Progress
            </button>
          ) : (
            <button
              type="button"
              onClick={() => go({ page: 'dashboard' })}
              className="w-full py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white cursor-pointer"
            >
              My Learning Dashboard
            </button>
          )}
        </div>
      )}
    </header>
  );
}
