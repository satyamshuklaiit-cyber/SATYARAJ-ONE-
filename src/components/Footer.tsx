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

  const spaLink = (href: string, next: RouteState) => ({
    href,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      navigate(next);
    },
  });

  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-3">
            <a {...spaLink('/', { page: 'home' })} className="inline-block cursor-pointer">
              <BrandMark size="md" />
            </a>
            <p className="text-[11px] font-semibold tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
              ONE NATION. ONE LAKSHYA. ONE FUTURE.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              An AJS Group educational institution built for Indian school students, entrance aspirants, and government career learners.
            </p>
            <div className="space-y-1 text-xs">
              <p className="text-slate-500 font-mono">satyarajone.in</p>
              <a
                href="mailto:support@satyarajone.in"
                className="block text-[#4F46E5] dark:text-indigo-300 font-medium hover:underline"
              >
                support@satyarajone.in
              </a>
              <a
                href="tel:+917307427221"
                className="block text-slate-700 dark:text-slate-300 font-medium hover:text-[#4F46E5] dark:hover:text-indigo-300 tabular-nums"
              >
                +91 73074 27221
              </a>
              <div className="flex flex-wrap gap-x-2.5 gap-y-1 pt-2 text-[11px] text-slate-500 dark:text-slate-400">
                <a href="https://instagram.com/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] dark:hover:text-indigo-300">Instagram</a>
                <a href="https://youtube.com/@satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] dark:hover:text-indigo-300">YouTube</a>
                <a href="https://x.com/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] dark:hover:text-indigo-300">X</a>
                <a href="https://linkedin.com/company/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] dark:hover:text-indigo-300">LinkedIn</a>
                <a href="https://facebook.com/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] dark:hover:text-indigo-300">Facebook</a>
                <a href="https://t.me/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] dark:hover:text-indigo-300">Telegram</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a {...spaLink('/', { page: 'home' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Home
                </a>
              </li>
              <li>
                <a {...spaLink('/cbse-hub', { page: 'cbse-hub' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  CBSE Study Hub
                </a>
              </li>
              <li>
                <a {...spaLink('/sample-papers', { page: 'sample-papers' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  CBSE Sample Papers
                </a>
              </li>
              <li>
                <a {...spaLink('/study-material', { page: 'library' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Study Material
                </a>
              </li>
              <li>
                <a {...spaLink('/tests', { page: 'tests' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Mock Tests
                </a>
              </li>
              <li>
                <a {...spaLink('/blogs', { page: 'blogs' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Blogs &amp; Exam Guides
                </a>
              </li>
              <li>
                <a {...spaLink('/current-affairs', { page: 'current-affairs' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Current Affairs
                </a>
              </li>
              <li>
                <a {...spaLink('/exams', { page: 'exams' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Explore Exams
                </a>
              </li>
              <li>
                <a {...spaLink('/about', { page: 'about' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  About Us
                </a>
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
                  <a
                    {...spaLink(`/exams/${pid}`, { page: 'portal', portalId: pid })}
                    className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  {...spaLink('/guides', { page: 'exam-guide' })}
                  className="font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  All Exam Guides &amp; Syllabus
                </a>
              </li>
              <li>
                <a
                  {...spaLink('/guides/compare-indian-exams', { page: 'exam-guide', guideSlug: 'compare-indian-exams' })}
                  className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                >
                  Compare Indian Exams
                </a>
              </li>
              <li>
                <a
                  {...spaLink('/guides/government-exams-after-graduation', { page: 'exam-guide', guideSlug: 'government-exams-after-graduation' })}
                  className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                >
                  Govt Exams After Graduation
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#0C1322] dark:text-white mb-3.5">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a {...spaLink('/contact', { page: 'contact' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Contact &amp; Help Centre
                </a>
              </li>
              <li>
                <a {...spaLink('/faq', { page: 'faq' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  FAQs
                </a>
              </li>
              <li>
                <a {...spaLink('/tracker', { page: 'tracker' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Exam Tracker
                </a>
              </li>
              <li>
                <a
                  {...spaLink('/contact', { page: 'contact', contactCategory: 'content_report' })}
                  className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                >
                  Report an Error
                </a>
              </li>
              <li>
                <a
                  {...spaLink('/contact', { page: 'contact', contactCategory: 'academic' })}
                  className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer"
                >
                  Ask Academic Doubt
                </a>
              </li>
              <li>
                <a href="mailto:support@satyarajone.in" className="hover:text-[#0C1322] dark:hover:text-[#E0B44A]">
                  Email Support
                </a>
              </li>
              {isAdmin && (
                <>
                  <li className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <a {...spaLink('/cbse-factory', { page: 'cbse-factory' })} className="text-[#B88A24] dark:text-[#E0B44A] font-medium hover:underline cursor-pointer">
                      CBSE Content Factory
                    </a>
                  </li>
                  <li>
                    <a {...spaLink('/admin', { page: 'admin' })} className="text-[#B88A24] dark:text-[#E0B44A] font-medium hover:underline cursor-pointer">
                      Admin CMS
                    </a>
                  </li>
                  <li>
                    <a {...spaLink('/admin-cbse', { page: 'admin-cbse' })} className="text-[#B88A24] dark:text-[#E0B44A] font-medium hover:underline cursor-pointer">
                      CBSE Bulk Uploader
                    </a>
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
                <a {...spaLink('/privacy', { page: 'privacy' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a {...spaLink('/terms', { page: 'terms' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a {...spaLink('/disclaimer', { page: 'disclaimer' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Disclaimer
                </a>
              </li>
              <li>
                <a {...spaLink('/copyright', { page: 'copyright' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Copyright Policy
                </a>
              </li>
              <li>
                <a {...spaLink('/editorial-policy', { page: 'editorial-policy' })} className="hover:text-[#0C1322] dark:hover:text-[#E0B44A] cursor-pointer">
                  Editorial &amp; Correction Policy
                </a>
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
