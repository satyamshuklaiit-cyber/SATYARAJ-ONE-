import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  FileWarning,
  HelpCircle,
  LifeBuoy,
  Scale,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { useAuth } from '@/contexts/AuthContext';
import { createSupportTicket } from '@/lib/firestoreService';
import { RouteState } from '@/types/platform';

type InfoPageType =
  | 'about'
  | 'ajs-group'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'copyright';

type TicketCategory = 'academic' | 'technical' | 'account' | 'content_report';

const VALID_CATEGORIES = new Set<TicketCategory>([
  'academic',
  'technical',
  'account',
  'content_report',
]);

const FAQS = [
  {
    q: 'Is SatyaRaj ONE free for students?',
    a: 'Yes. Currently published study notes, NCERT Mastery modules, Class 6–12 CBSE Sample Question Papers, Daily Current Affairs briefings, and practice mock tests are accessible without any paid subscription. Any future live-teaching programmes will be announced transparently in advance.',
  },
  {
    q: 'Which exams and classes are supported on SatyaRaj ONE?',
    a: 'SatyaRaj ONE offers dedicated, distraction-free portals for CBSE Classes 1–12 (Science, Commerce, Humanities, plus electives like Computer Science, Applied Mathematics, Legal Studies, and Physical Education), JEE Main & JEE Advanced, NEET UG, CUET UG, UPSC CSE (Prelims GS I + CSAT, Mains GS I–IV, Optional & Interview), SSC CGL & SSC CHSL, and CLAT UG.',
  },
  {
    q: 'Are downloadable PDF notes and sample papers available?',
    a: 'Yes. Clean A4 printable PDF export is live inside ready Chapter Study Guides and across every Class 6–12 CBSE Sample Question Paper. Click the Print / Save PDF button on any paper or chapter sheet to save a formatted copy directly through your browser without popups or broken download links.',
  },
  {
    q: 'How are SSC CGL & CHSL, JEE Main & Advanced, and UPSC Prelims & Mains separated?',
    a: 'Each exam track has its own dedicated handbook tab covering eligibility, age limits, attempt rules, Tier/Stage patterns, marking schemes, unit-wise syllabus links, and targeted mock test presets so students only study what belongs to their chosen examination.',
  },
  {
    q: 'Why do some chapters display "Content Under Preparation"?',
    a: 'We follow an honesty-first editorial policy. Rather than publishing thin filler or dead links, syllabus chapters whose full notes are still under review remain clearly labelled until verified against NCERT and official board frameworks.',
  },
  {
    q: 'Are notes available in both English and Hindi?',
    a: 'Yes. Key learning areas including the CBSE Quick Revision Hub, NCERT Mastery module, and Daily Current Affairs briefings support English and हिन्दी switching.',
  },
  {
    q: 'How do I report a syllabus update, question error, or copyright concern?',
    a: 'Visit the Contact & Help Centre, choose the "Syllabus / Error Report" or "Copyright / Takedown" quick topic, sign in, and include the exact exam, class, subject, chapter, or page URL. Our academic editorial team reviews every submission.',
  },
];

function PolicySection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2.5 pt-5 border-t border-slate-200 dark:border-slate-800">
      <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white flex items-baseline gap-2.5">
        <span className="text-xs font-sans font-bold tracking-wider text-[#B88A24] dark:text-[#E0B44A]">
          {number}
        </span>
        {title}
      </h2>
      <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function PublicInfoPage({
  page,
  initialCategory,
  navigate,
  onOpenAuth,
}: {
  page: InfoPageType;
  initialCategory?: string;
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, profile } = useAuth();
  const [category, setCategory] = useState<TicketCategory>(() =>
    initialCategory && VALID_CATEGORIES.has(initialCategory as TicketCategory)
      ? (initialCategory as TicketCategory)
      : 'academic',
  );
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ticketNotice, setTicketNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialCategory === 'copyright') {
      setCategory('content_report');
      setSubject((prev) =>
        prev.trim() ? prev : 'Copyright / Takedown Notice: ',
      );
    } else if (
      initialCategory &&
      VALID_CATEGORIES.has(initialCategory as TicketCategory)
    ) {
      setCategory(initialCategory as TicketCategory);
    }
  }, [initialCategory]);

  const handleSelectQuickTopic = (
    nextCategory: TicketCategory,
    prefillSubject?: string,
  ) => {
    setCategory(nextCategory);
    if (prefillSubject) {
      setSubject(prefillSubject);
    }
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !profile) {
      onOpenAuth();
      return;
    }
    if (subject.trim().length < 2 || message.trim().length < 5) {
      setTicketNotice('Please provide a clear subject and description.');
      return;
    }
    setSubmitting(true);
    try {
      const id = await createSupportTicket(firebaseUser.uid, {
        name: profile.displayName,
        email: profile.email,
        category,
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubject('');
      setMessage('');
      setTicketNotice(`Support ticket submitted (${id}). Our team will review your request.`);
    } catch (err) {
      setTicketNotice(err instanceof Error ? err.message : 'Unable to submit ticket right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const navLinks: Array<[InfoPageType, string]> = [
    ['about', 'About Us'],
    ['ajs-group', 'AJS Group'],
    ['contact', 'Contact & Help'],
    ['faq', 'FAQs'],
    ['privacy', 'Privacy Policy'],
    ['terms', 'Terms'],
    ['disclaimer', 'Disclaimer'],
    ['copyright', 'Copyright Policy'],
  ];

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200 dark:border-slate-800">
        {navLinks.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate({ page: id })}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              page === id
                ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {page === 'about' && (
        <article className="space-y-8 leading-relaxed text-slate-700 dark:text-slate-300">
          <div className="space-y-4">
            <BrandMark size="lg" />
            <p className="text-xs font-bold tracking-[0.14em] text-[#B88A24] dark:text-[#E0B44A]">
              ONE NATION. ONE LAKSHYA. ONE FUTURE.
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              About SatyaRaj ONE
            </h1>
            <p>
              <strong>SatyaRaj ONE</strong> is a unified Indian educational platform operated under <strong>AJS Group</strong> at <strong>satyarajone.in</strong>. We bring school board learning (CBSE Classes 1–12) and major national entrance and government examinations (JEE, NEET, CUET, UPSC, SSC, and CLAT) together in a calm, trustworthy, distraction-free environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-2">
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                Our Mission
              </h2>
              <p className="text-sm leading-relaxed">
                To give every student across India clear, syllabus-aligned notes, honest self-assessment tools, and bilingual study support inside one organized platform without clutter or misleading promises.
              </p>
            </section>
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-2">
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                Our Vision
              </h2>
              <p className="text-sm leading-relaxed">
                To grow responsibly from a trusted digital study library and assessment hub today into a comprehensive national learning institution supporting live and recorded instruction by late 2028.
              </p>
            </section>
          </div>

          <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
              Educational Content Standards
            </h2>
            <ul className="space-y-2 text-sm list-disc pl-5">
              <li>Content structure follows official NCERT textbooks, CBSE curriculum documents, and publicly notified national examination syllabi.</li>
              <li>Flagship notes emphasize deep conceptual explanations, worked examples, formulas, and common examination misconceptions.</li>
              <li>Unfinished chapters and upcoming features (such as offline PDFs and 2028 live courses) are clearly labeled rather than disguised with placeholder links.</li>
              <li>All streams receive balanced coverage — Core Sciences, Commerce, Humanities, Applied Mathematics (241), Legal Studies, Computing, Physical Education, and Fine Arts.</li>
            </ul>
          </section>
        </article>
      )}

      {page === 'ajs-group' && (
        <article className="space-y-5 leading-relaxed text-slate-700 dark:text-slate-300">
          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">Parent Organization</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
            About AJS Group
          </h1>
          <p>
            <strong>AJS Group</strong> oversees the academic vision, product infrastructure, and educational quality standards behind SatyaRaj ONE. Our goal is to deliver structured, accurate, distraction-free learning environments accessible equally on desktop browsers, tablets, and smartphones.
          </p>
          <p>
            For official institutional information, partnerships, or deployment notices related to <strong>satyarajone.in</strong>, please reach out through our Contact &amp; Help page.
          </p>
        </article>
      )}

      {page === 'contact' && (
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#1B4D89] dark:text-[#E0B44A]">
              Student &amp; Institutional Support
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Contact Us &amp; Help Centre
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Choose a support topic below to submit academic questions, report syllabus or answer-key errors, request technical help, or file a copyright notice directly with the SatyaRaj ONE team.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
              <a href="mailto:support@satyarajone.in" className="text-[#4F46E5] dark:text-indigo-300 hover:underline">
                support@satyarajone.in
              </a>
              <a href="tel:+917307427221" className="hover:text-[#4F46E5] dark:hover:text-indigo-300 tabular-nums">
                +91 73074 27221
              </a>
              <span className="text-slate-500 dark:text-slate-400">
                @satyarajone:{' '}
                <a href="https://instagram.com/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] underline-offset-2 hover:underline">Instagram</a> ·{' '}
                <a href="https://youtube.com/@satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] underline-offset-2 hover:underline">YouTube</a> ·{' '}
                <a href="https://x.com/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] underline-offset-2 hover:underline">X</a> ·{' '}
                <a href="https://linkedin.com/company/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] underline-offset-2 hover:underline">LinkedIn</a> ·{' '}
                <a href="https://facebook.com/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] underline-offset-2 hover:underline">Facebook</a> ·{' '}
                <a href="https://t.me/satyarajone" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] underline-offset-2 hover:underline">Telegram</a>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {(
              [
                {
                  id: 'academic',
                  label: 'Academic Doubt',
                  desc: 'CBSE Class 1–12 or exam syllabus queries.',
                  icon: HelpCircle,
                  cat: 'academic' as TicketCategory,
                },
                {
                  id: 'error',
                  label: 'Syllabus / Error Report',
                  desc: 'Flag a typo, key mismatch, or update.',
                  icon: AlertTriangle,
                  cat: 'content_report' as TicketCategory,
                  prefill: 'Error Report: ',
                },
                {
                  id: 'tech',
                  label: 'Technical / Sync Help',
                  desc: 'Sign-in, PDF printing, or progress sync.',
                  icon: Wrench,
                  cat: 'technical' as TicketCategory,
                },
                {
                  id: 'copyright',
                  label: 'Copyright / Takedown',
                  desc: 'Intellectual property & attribution notices.',
                  icon: FileWarning,
                  cat: 'content_report' as TicketCategory,
                  prefill: 'Copyright / Takedown Notice: ',
                },
              ] as const
            ).map((topic) => {
              const Icon = topic.icon;
              const isSelected =
                topic.id === 'copyright'
                  ? category === 'content_report' && subject.toLowerCase().includes('copyright')
                  : topic.id === 'error'
                  ? category === 'content_report' && !subject.toLowerCase().includes('copyright')
                  : category === topic.cat;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() =>
                    handleSelectQuickTopic(topic.cat, 'prefill' in topic ? topic.prefill : '')
                  }
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-white hover:border-[#1B4D89]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <p className="text-sm font-semibold">{topic.label}</p>
                  <p
                    className={`text-xs leading-snug ${
                      isSelected ? 'text-slate-200 dark:text-slate-800' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {topic.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmitTicket} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <label className="block text-sm space-y-1.5">
              <span className="font-medium text-[#0C1322] dark:text-white">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TicketCategory)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="academic">Academic Syllabus Inquiry</option>
                <option value="content_report">Content, Error or Copyright Report</option>
                <option value="technical">Website / PDF / Sync Issue</option>
                <option value="account">Account, Privacy &amp; Data Support</option>
              </select>
            </label>
            <label className="block text-sm space-y-1.5">
              <span className="font-medium text-[#0C1322] dark:text-white">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary (e.g., Class 12 Physics Sample Paper Q4)"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
              />
            </label>
            <label className="block text-sm space-y-1.5">
              <span className="font-medium text-[#0C1322] dark:text-white">Message</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Include exam (CBSE, SSC CGL/CHSL, JEE Main/Adv, UPSC Prelims/Mains, NEET, CUET, CLAT), class, subject, chapter, or page URL…"
                className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
              />
            </label>
            {ticketNotice && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {ticketNotice}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer hover:opacity-90 transition-opacity"
              >
                {firebaseUser ? (submitting ? 'Submitting…' : 'Submit Support Ticket') : 'Sign In to Submit Ticket'}
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Response window: 2–3 working days · satyarajone.in
              </span>
            </div>
          </form>

          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Helpful Self-Service Quick Links
            </h2>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['CBSE Sample Papers (6–12)', { page: 'sample-papers' }],
                  ['CBSE Quick Revision Hub', { page: 'cbse-hub' }],
                  ['Mock Tests & Practice', { page: 'tests' }],
                  ['Exam Tracker', { page: 'tracker' }],
                  ['Frequently Asked Questions', { page: 'faq' }],
                ] as Array<[string, RouteState]>
              ).map(([label, target]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => navigate(target)}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-slate-200 hover:border-[#1B4D89] cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {page === 'faq' && (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">Help Centre</p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
              Frequently Asked Questions
            </h1>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {FAQS.map((item) => (
              <div key={item.q} className="py-5 space-y-2">
                <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  {item.q}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === 'privacy' && (
        <article className="space-y-6">
          <header className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase text-[#1B4D89] dark:text-[#E0B44A]">
              <ShieldCheck className="w-4 h-4" />
              Legal Policy · Session 2026–27
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Platform: <strong>satyarajone.in</strong> (SatyaRaj ONE, an AJS Group institution) · Last Updated: Academic Session 2026–27
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Your trust matters as much as your preparation. This Privacy Policy explains clearly what information SatyaRaj ONE collects, why it is stored, how it is protected, and what choices you have as a student, parent, or educator using <strong>satyarajone.in</strong>.
            </p>
          </header>

          <PolicySection number="01" title="Information We Collect">
            <p>We collect only the academic and account data required to personalize and synchronize your study workspace:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Account Identity:</strong> Email address, display name, and profile photo provided when you sign in through Firebase Authentication (such as Google Sign-In). We never store or see your Google account password.</li>
              <li><strong>Academic Profile:</strong> Selected board/class (CBSE Class 1–12), stream (Science, Commerce, Humanities), core and optional subjects, target exam (JEE Main/Advanced, NEET, UPSC, SSC CGL/CHSL, CUET, CLAT), and language preference (English / हिन्दी).</li>
              <li><strong>Learning &amp; Assessment Records:</strong> Chapter completion states, bookmarks, saved revision notes, practice test attempts, scores, weak-topic analytics, and daily study progress.</li>
              <li><strong>Support Submissions:</strong> Category, subject, and message text submitted through the Contact &amp; Help Centre.</li>
            </ul>
          </PolicySection>

          <PolicySection number="02" title="Browser Storage & Cookies">
            <p>
              SatyaRaj ONE uses standard browser <code>localStorage</code> solely to maintain functional preferences—such as Light/Dark theme, active exam focus lock, language toggle, and temporary in-progress mock test recovery so you do not lose answers on an accidental refresh. We do <strong>not</strong> run third-party advertising trackers, behavioral ad pixels, or sell student data to advertisers or coaching brokers.
            </p>
          </PolicySection>

          <PolicySection number="03" title="How We Use Your Information">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Deliver class-, stream-, and exam-specific portals without irrelevant cross-exam clutter.</li>
              <li>Synchronize bookmarks, study streaks, mock test reports, and weak-area diagnostics across your signed-in devices.</li>
              <li>Respond to academic doubts, syllabus error reports, technical issues, and copyright requests.</li>
              <li>Improve platform reliability, accessibility, and curriculum accuracy across academic sessions.</li>
            </ul>
          </PolicySection>

          <PolicySection number="04" title="Security & Access Controls">
            <p>
              Cloud records are stored inside Google Firebase (Authentication &amp; Cloud Firestore) under strict owner-only security rules. Individual student dashboards, profiles, test histories, and support tickets are readable only by their account owner and authorized platform administrators when resolving support requests. Private pages and admin tools are never publicly indexed by search engines.
            </p>
          </PolicySection>

          <PolicySection number="05" title="Student & Minor Privacy (DPDP Act, 2023)">
            <p>
              Because SatyaRaj ONE serves school learners from Classes 1–12 alongside adult competitive exam aspirants, students under 18 years of age should create accounts and sync progress under the supervision and consent of a parent or legal guardian, consistent with the principles of India’s <strong>Digital Personal Data Protection Act, 2023</strong>. We avoid collecting sensitive personal identifiers such as Aadhaar numbers, home street addresses, or payment card details.
            </p>
          </PolicySection>

          <PolicySection number="06" title="Your Rights, Retention & Data Deletion">
            <p>
              You may review your learning profile, update your target class/exam, or request removal of your account data and support tickets at any time. To exercise these rights, submit a ticket via the{' '}
              <button
                type="button"
                onClick={() => navigate({ page: 'contact', contactCategory: 'account' })}
                className="text-[#1B4D89] dark:text-[#E0B44A] font-medium underline cursor-pointer"
              >
                Contact &amp; Help Centre
              </button>{' '}
              selecting <strong>Account, Privacy &amp; Data Support</strong>.
            </p>
          </PolicySection>

          <PolicySection number="07" title="Policy Updates & Grievance Contact">
            <p>
              We may revise this Privacy Policy when new academic features, offline capabilities, or legal requirements take effect. Material changes will be reflected with an updated session date on this page. For privacy questions or grievance redressal under AJS Group, reach out through our official Help Centre on <strong>satyarajone.in</strong>.
            </p>
          </PolicySection>
        </article>
      )}

      {page === 'terms' && (
        <article className="space-y-6">
          <header className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase text-[#1B4D89] dark:text-[#E0B44A]">
              <Scale className="w-4 h-4" />
              User Agreement · Session 2026–27
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Operated by <strong>AJS Group</strong> · Domain: <strong>satyarajone.in</strong> · Applicable Law: India
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              By accessing, browsing, printing, or signing into SatyaRaj ONE, you agree to these Terms &amp; Conditions. Please read them carefully before using our study portals, sample question papers, and mock test engine.
            </p>
          </header>

          <PolicySection number="01" title="Acceptance & Educational Purpose">
            <p>
              SatyaRaj ONE provides self-study editorial notes, structured syllabi, Class 6–12 sample question papers, competitive exam handbooks (JEE Main &amp; Advanced, NEET UG, UPSC Prelims &amp; Mains, SSC CGL &amp; CHSL, CUET UG, CLAT UG), and practice assessments strictly for personal, non-commercial educational preparation.
            </p>
          </PolicySection>

          <PolicySection number="02" title="Accounts & Responsible Conduct">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You are responsible for maintaining control over the account used to sign into SatyaRaj ONE.</li>
              <li>Automated scraping, bulk harvesting, reverse-engineering of question banks, bypassing access controls, tampering with mock test timers/scores, or attempting unauthorized entry into administrative routes is strictly prohibited.</li>
              <li>Abusive, misleading, or fraudulent submissions in the Help &amp; Support Centre may result in account restriction.</li>
            </ul>
          </PolicySection>

          <PolicySection number="03" title="Content Transparency & Editorial Assistance">
            <p>
              Study materials are organized against publicly available syllabi from CBSE, NCERT, NTA, UPSC, SSC, and the Consortium of NLUs. Portions of chapter summaries, structured outlines, or bilingual adaptations may be drafted using digital editorial workflows and refined through ongoing academic review. Chapters still being completed are honestly labelled <em>Content Under Preparation</em> rather than substituted with placeholder links.
            </p>
          </PolicySection>

          <PolicySection number="04" title="Printable A4 PDFs & Offline Study">
            <p>
              Students, parents, and individual school teachers may generate and print A4 PDF copies of chapters and sample papers using the built-in Print / Save PDF button for personal revision or single-classroom study. Removing SatyaRaj ONE branding, repackaging PDFs into paid notes, or uploading them to commercial file-selling sites is not permitted.
            </p>
          </PolicySection>

          <PolicySection number="05" title="Independent Platform Status">
            <p>
              SatyaRaj ONE is not an official portal of any government board, commission, ministry, or testing agency. All references to examination names, paper patterns, and prescribed textbooks remain the property of their respective conducting authorities.
            </p>
          </PolicySection>

          <PolicySection number="06" title="Service Availability & Modifications">
            <p>
              We work to keep <strong>satyarajone.in</strong> fast, accurate, and accessible around the clock, though scheduled maintenance, syllabus revisions, or upstream hosting interruptions may occur. We reserve the right to update, expand, reorganize, or retire features (including announcing any future optional paid programmes clearly before launch).
            </p>
          </PolicySection>

          <PolicySection number="07" title="Limitation of Liability & Governing Law">
            <p>
              To the extent permitted by applicable law, AJS Group / SatyaRaj ONE shall not be liable for indirect losses, examination outcomes, missed application deadlines, or reliance on indicative schedules without checking official agency bulletins. These Terms are governed by the laws of India, and any dispute shall be subject to the competent courts in India.
            </p>
          </PolicySection>
        </article>
      )}

      {page === 'disclaimer' && (
        <article className="space-y-6">
          <header className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase text-[#B88A24] dark:text-[#E0B44A]">
              <AlertTriangle className="w-4 h-4" />
              Important Notice · Academic Integrity
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Academic &amp; Platform Disclaimer
            </h1>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Please note the following important clarifications regarding examination data, sample papers, and institutional independence on <strong>satyarajone.in</strong>.
            </p>
          </header>

          <PolicySection number="01" title="No Official Government or Board Affiliation">
            <p>
              <strong>SatyaRaj ONE</strong> is an independent educational initiative operated by <strong>AJS Group</strong>. We are <strong>not</strong> affiliated with, authorized by, endorsed by, or connected to the Central Board of Secondary Education (CBSE), NCERT, National Testing Agency (NTA), Union Public Service Commission (UPSC), Staff Selection Commission (SSC), Ministry of Education, IITs/JAB, or the Consortium of National Law Universities (NLUs).
            </p>
          </PolicySection>

          <PolicySection number="02" title="Verify Official Exam Notifications">
            <p>
              Eligibility criteria, age relaxations, reservation rules, application windows, exam dates, fee structures, syllabus updates, and exam patterns (including separate SSC CGL vs CHSL, JEE Main vs JEE Advanced, and UPSC Prelims vs Mains details) are presented for student convenience based on publicly notified cycles. Because authorities may revise rules without notice, always verify final instructions directly on official portals:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>CBSE &amp; NCERT: <strong>cbse.gov.in</strong> · <strong>cbseacademic.nic.in</strong> · <strong>ncert.nic.in</strong></li>
              <li>JEE Main, NEET UG &amp; CUET UG: <strong>nta.ac.in</strong> · <strong>jeemain.nta.nic.in</strong> · <strong>neet.nta.nic.in</strong></li>
              <li>JEE Advanced: <strong>jeeadv.ac.in</strong></li>
              <li>UPSC Civil Services: <strong>upsc.gov.in</strong></li>
              <li>SSC CGL &amp; CHSL: <strong>ssc.gov.in</strong></li>
              <li>CLAT UG: <strong>consortiumofnlus.ac.in</strong></li>
            </ul>
          </PolicySection>

          <PolicySection number="03" title="Sample Question Papers & Practice Mocks">
            <p>
              All Class 6–12 CBSE Sample Question Papers, model answers, marking schemes, and competitive mock tests on SatyaRaj ONE are <strong>original practice resources</strong> crafted to mirror official blueprints and difficulty levels. They are not official board papers, leaked papers, or guarantees of exact examination questions.
            </p>
          </PolicySection>

          <PolicySection number="04" title="Calculators, Cutoffs & Score Guidance">
            <p>
              Any countdowns, syllabus trackers, score breakdowns, percentile guidance, or weak-topic suggestions are indicative self-study tools intended to aid planning and do not guarantee ranks, selections, admissions, or board percentages.
            </p>
          </PolicySection>

          <PolicySection number="05" title="Error Reporting Commitment">
            <p>
              Despite careful review, occasional typographical errors, outdated dates, or formula slips may appear. If you spot any discrepancy, please notify us via{' '}
              <button
                type="button"
                onClick={() => navigate({ page: 'contact', contactCategory: 'content_report' })}
                className="text-[#1B4D89] dark:text-[#E0B44A] font-medium underline cursor-pointer"
              >
                Report an Error
              </button>{' '}
              so our editorial team can verify and correct it quickly.
            </p>
          </PolicySection>
        </article>
      )}

      {page === 'copyright' && (
        <article className="space-y-6">
          <header className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase text-[#1B4D89] dark:text-[#E0B44A]">
              <BookOpen className="w-4 h-4" />
              Intellectual Property · © {new Date().getFullYear()} AJS Group
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Copyright Policy
            </h1>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              This Copyright Policy defines ownership rights, permitted educational sharing, and the takedown notice process for materials published on <strong>satyarajone.in</strong>.
            </p>
          </header>

          <PolicySection number="01" title="Ownership of Platform Content">
            <p>
              Unless expressly attributed to a public curriculum body or third-party licence, all original editorial study notes, visual diagrams, revision sheets, curated question banks, sample paper model answers, marking schemes, interface designs, brand marks (<strong>SATYARAJ ONE</strong>), and platform software are the exclusive intellectual property of <strong>AJS Group / SatyaRaj ONE</strong> and protected under the Indian Copyright Act, 1957 and applicable international conventions.
            </p>
          </PolicySection>

          <PolicySection number="02" title="Attribution to Public Curricula & Textbooks">
            <p>
              Textbook chapter titles, subject codes (e.g., CBSE 042, 041, 241), and publicly notified exam syllabi referenced across the platform belong to their respective authorities—including NCERT, CBSE, NTA, UPSC, SSC, and the Consortium of NLUs. SatyaRaj ONE does not claim copyright over official government notifications, statutory texts, or NCERT textbook PDFs.
            </p>
          </PolicySection>

          <PolicySection number="03" title="Permitted Personal & Classroom Use">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Reading, bookmarking, and studying chapters online on <strong>satyarajone.in</strong>.</li>
              <li>Saving or printing single A4 PDF copies via our built-in print sheet for personal revision or non-commercial parent/teacher guidance.</li>
              <li>Sharing direct links to SatyaRaj ONE pages with fellow students or study groups with proper credit.</li>
            </ul>
          </PolicySection>

          <PolicySection number="04" title="Prohibited Uses">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Republishing, mirroring, or scraping our study notes, question banks, or sample papers on another website, app, Telegram channel, or PDF marketplace.</li>
              <li>Selling, licensing, or bundling SatyaRaj ONE materials into paid coaching modules, printed books, or commercial test series without prior written authorization.</li>
              <li>Removing copyright notices, AJS Group attribution, or editorial disclaimers from exported sheets.</li>
            </ul>
          </PolicySection>

          <PolicySection number="05" title="Copyright Concerns & Takedown Notices">
            <p>
              We respect the intellectual property of authors, publishers, educators, and creators. If you believe any content displayed on <strong>satyarajone.in</strong> infringes your copyright or requires corrected attribution, please submit a written notice through our{' '}
              <button
                type="button"
                onClick={() => navigate({ page: 'contact', contactCategory: 'copyright' })}
                className="text-[#1B4D89] dark:text-[#E0B44A] font-medium underline cursor-pointer"
              >
                Copyright / Takedown Form
              </button>{' '}
              including:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>The exact page URL or class/subject/chapter title in question.</li>
              <li>Identification of the copyrighted work and proof of ownership or authorization.</li>
              <li>Your full name, role, and reliable contact email address.</li>
              <li>A good-faith statement confirming the accuracy of your notice.</li>
            </ul>
            <p className="pt-1 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <LifeBuoy className="w-3.5 h-3.5 shrink-0" />
              Verified infringement notices are promptly reviewed for correction, attribution, or removal.
            </p>
          </PolicySection>
        </article>
      )}
    </div>
  );
}
