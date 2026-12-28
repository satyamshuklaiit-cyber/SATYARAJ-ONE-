import React, { useState } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { useAuth } from '@/contexts/AuthContext';
import { createSupportTicket } from '@/lib/firestoreService';
import { RouteState } from '@/types/platform';

export function PublicInfoPage({
  page,
  navigate,
  onOpenAuth,
}: {
  page: 'about' | 'ajs-group' | 'contact' | 'privacy' | 'terms';
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, profile } = useAuth();
  const [category, setCategory] = useState<'academic' | 'technical' | 'account' | 'content_report'>('academic');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ticketNotice, setTicketNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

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

  return (
    <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Sub-navigation across public pages */}
      <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200 dark:border-slate-800">
        {(
          [
            ['about', 'About SatyaRaj ONE'],
            ['ajs-group', 'About AJS Group'],
            ['contact', 'Help & Support'],
            ['privacy', 'Privacy Policy'],
            ['terms', 'Terms & Conditions'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate({ page: id })}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              page === id
                ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {page === 'about' && (
        <article className="space-y-5 leading-relaxed text-slate-700 dark:text-slate-300">
          <BrandMark size="lg" />
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
            About SatyaRaj ONE
          </h1>
          <p>
            <strong>SatyaRaj ONE</strong> is a unified educational platform operated under <strong>AJS Group</strong>, built to serve CBSE students from Classes 1 to 12 alongside competitive examination aspirants through one synchronized account across mobile app and web browser (<strong>www.satyarajone.in</strong>).
          </p>
          <p>
            Rather than publishing abbreviated cheat sheets or isolated promotional pages, SatyaRaj ONE upholds a strict academic depth policy: every approved syllabus topic aims for a minimum of 1,000 meaningful words across Detailed Study Notes, Revision Notes, and Mind Map hierarchies with explanatory panels—supported across English, Hindi, and Hinglish. Unfinished entries remain transparently labeled as incomplete until verified.
          </p>
          <p>
            All streams and electives receive equal attention, including Core Sciences, Commerce, Humanities, Applied Mathematics (241), Physical Education (048), Computer Science (083), Informatics Practices (065), Legal Studies, Psychology, Sociology, Entrepreneurship, Fine Arts, Home Science, and Music.
          </p>
        </article>
      )}

      {page === 'ajs-group' && (
        <article className="space-y-5 leading-relaxed text-slate-700 dark:text-slate-300">
          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">Parent Organization</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
            About AJS Group
          </h1>
          <p>
            <strong>AJS Group</strong> oversees the academic vision, product infrastructure, and educational quality standards behind SatyaRaj ONE. Our mission is to deliver structured, accurate, distraction-free learning environments accessible equally on desktop browsers, tablets, and smartphones.
          </p>
          <p>
            For official institutional information, partnerships, or deployment notices related to <strong>www.satyarajone.in</strong>, please reach out through our Help &amp; Support page.
          </p>
        </article>
      )}

      {page === 'contact' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
              Help &amp; Support
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Submit academic questions, technical feedback, account requests, or content quality reports directly to the SatyaRaj ONE team.
            </p>
          </div>
          <form onSubmit={handleSubmitTicket} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <label className="block text-sm space-y-1.5">
              <span className="font-medium text-[#0C1322] dark:text-white">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as typeof category)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="academic">Academic Syllabus Inquiry</option>
                <option value="content_report">Content / Word-Count Report</option>
                <option value="technical">Website / App Sync Issue</option>
                <option value="account">Account &amp; Profile Support</option>
              </select>
            </label>
            <label className="block text-sm space-y-1.5">
              <span className="font-medium text-[#0C1322] dark:text-white">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your question"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
              />
            </label>
            <label className="block text-sm space-y-1.5">
              <span className="font-medium text-[#0C1322] dark:text-white">Message</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Include class, subject, chapter, or test details…"
                className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
              />
            </label>
            {ticketNotice && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {ticketNotice}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
            >
              {firebaseUser ? (submitting ? 'Submitting…' : 'Submit Support Ticket') : 'Sign In to Submit Ticket'}
            </button>
          </form>
        </div>
      )}

      {page === 'privacy' && (
        <article className="space-y-4 leading-relaxed text-sm text-slate-700 dark:text-slate-300">
          <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            Privacy Policy
          </h1>
          <p>
            SatyaRaj ONE stores only the account and learning records required to synchronize your academic experience across web and mobile: authentication identity (Google Sign-In email and display name), selected class and subjects, language preference, topic progress, bookmarks, test attempts, report cards, weak-topic analytics, and submitted support tickets.
          </p>
          <p>
            Private student records are protected by strict owner-only Firestore security rules. Personal profiles, dashboards, test results, and administrative panels are excluded from public search engine indexing via <code>robots.txt</code>.
          </p>
          <p>
            We recommend reviewing institutional legal notices with AJS Group’s legal counsel prior to broad public launch on <strong>www.satyarajone.in</strong>.
          </p>
        </article>
      )}

      {page === 'terms' && (
        <article className="space-y-4 leading-relaxed text-sm text-slate-700 dark:text-slate-300">
          <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
            Terms &amp; Conditions
          </h1>
          <p>
            By using SatyaRaj ONE, students and educators agree to use syllabus materials, notes, mind maps, and timed assessments strictly for personal educational preparation. Automated scraping, tampering with test attempts, or unauthorized administrative access attempts are prohibited.
          </p>
          <p>
            References to NCERT textbooks and CBSE curriculum frameworks belong strictly to their respective official educational bodies. SatyaRaj ONE provides original study guides, interactive diagrams, and practice tools aligned with those public syllabi.
          </p>
        </article>
      )}
    </div>
  );
}
