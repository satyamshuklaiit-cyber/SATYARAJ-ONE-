import { BrandMark } from './BrandMark';
import { useAuth } from '@/contexts/AuthContext';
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
  const { isAdmin } = useAuth();

  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-3">
            <button type="button" onClick={() => navigate({ page: 'home' })} className="cursor-pointer">
              <BrandMark size="md" />
            </button>
            <p className="text-[11px] font-semibold tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
              ONE NATION. ONE LAKSHYA. ONE FUTURE.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              An AJS Group educational institution built for Indian school students, entrance aspirants, and government career learners.
            </p>
            <p className="text-xs text-slate-500 font-mono">
              satyarajone.in
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'cbse-hub' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  CBSE Study Hub
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'sample-papers' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  CBSE Sample Papers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'library' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Study Material
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'tests' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Mock Tests
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'current-affairs' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Current Affairs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'exams' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Explore Exams
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'about' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Examination Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3.5">
              Examinations
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {(
                [
                  ['cbse', 'CBSE (Class 1–12)'],
                  ['jee', 'JEE Main & Advanced'],
                  ['neet', 'NEET UG'],
                  ['upsc', 'UPSC CSE (Prelims & Mains)'],
                  ['ssc', 'SSC (CGL & CHSL)'],
                  ['cuet', 'CUET UG'],
                  ['clat', 'CLAT UG'],
                ] as const
              ).map(([pid, label]) => (
                <li key={pid}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'portal', portalId: pid })}
                    className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3.5">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate({ page: 'contact' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Contact &amp; Help Centre
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'faq' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'tracker' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Exam Tracker
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact', contactCategory: 'content_report' })}
                  className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                >
                  Report an Error
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact', contactCategory: 'academic' })}
                  className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                >
                  Ask Academic Doubt
                </button>
              </li>
              {isAdmin && (
                <>
                  <li className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button type="button" onClick={() => navigate({ page: 'cbse-factory' })} className="text-[#B88A24] dark:text-[#E0B44A] font-medium hover:underline cursor-pointer">
                      CBSE Content Factory
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => navigate({ page: 'admin' })} className="text-[#B88A24] dark:text-[#E0B44A] font-medium hover:underline cursor-pointer">
                      Admin CMS
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => navigate({ page: 'admin-cbse' })} className="text-[#B88A24] dark:text-[#E0B44A] font-medium hover:underline cursor-pointer">
                      CBSE Bulk Uploader
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Legal & Display */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3.5">
              Legal &amp; Display
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate({ page: 'privacy' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'terms' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'disclaimer' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Disclaimer
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'copyright' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Copyright Policy
                </button>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onToggleDark}
                  className="px-3.5 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} SATYARAJ ONE · AJS Group. All rights reserved.</p>
          <p>Academic Session 2026–27 · Official references belong to CBSE, NCERT, NTA, UPSC &amp; SSC.</p>
        </div>
      </div>
    </footer>
  );
}
