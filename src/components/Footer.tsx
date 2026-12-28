import { BrandMark } from './BrandMark';
import { RouteState } from '@/types/platform';

export function Footer({
  navigate,
  darkMode,
  onToggleDark,
}: {
  navigate: (next: RouteState) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}) {
  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-3">
            <button type="button" onClick={() => navigate({ page: 'home' })} className="cursor-pointer">
              <BrandMark size="md" />
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              An AJS Group academic platform uniting CBSE Classes 1–12 study materials, visual learning, timed assessments, and progress analytics across web and mobile.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 font-mono">
              www.satyarajone.in
            </p>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3">
              Learning Hub
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate({ page: 'cbse' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  CBSE Classes 1–12
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'class', classLevel: 12 })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Class 12 Streams &amp; Electives
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'exams' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Competitive Exams
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'tests' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Test Centre (5–120 Min)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3">
              Organization
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate({ page: 'about' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  About SatyaRaj ONE
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'ajs-group' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  About AJS Group
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'contact' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Help &amp; Support
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'admin' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Admin CMS
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3">
              Policies &amp; Display
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate({ page: 'privacy' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'terms' })} className="hover:text-[#1B4D89] dark:hover:text-[#E0B44A] cursor-pointer">
                  Terms &amp; Conditions
                </button>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onToggleDark}
                  className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} SatyaRaj ONE · AJS Group. All rights reserved.</p>
          <p>Academic Session 2026–27 · Unified Web &amp; App Platform</p>
        </div>
      </div>
    </footer>
  );
}
