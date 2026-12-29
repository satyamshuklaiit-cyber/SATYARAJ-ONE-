import { useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { SeoBreadcrumbs } from '@/components/seo/ExamContentBlocks';
import { applyRouteSeo, buildBreadcrumbJsonLd } from '@/lib/seoManager';
import { RouteState } from '@/types/platform';

export function EditorialPolicyPage({ navigate }: { navigate: (next: RouteState) => void }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'Editorial Standards, Fact-Checking & Correction Policy | SatyaRaj ONE',
      description:
        'How SatyaRaj ONE researches, fact-checks, updates, and distinguishes evergreen guides from live Indian exam news — including our 7-point pre-publish checklist and correction process.',
      path: '/editorial-policy',
      jsonLd: [
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Editorial & Correction Policy', path: '/editorial-policy' },
        ]),
      ],
    });
  }, []);

  return (
    <article className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <SeoBreadcrumbs
        items={[
          { label: 'Home', href: '/', onClick: () => navigate({ page: 'home' }) },
          { label: 'Editorial & Correction Policy' },
        ]}
      />

      <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
          SatyaRaj ONE · Trust &amp; Transparency
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight [text-wrap:balance]">
          Editorial Standards, Fact-Checking &amp; Correction Policy
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
          Students make career decisions based on eligibility rules, dates, and syllabuses they read here. This page documents how SatyaRaj ONE produces, reviews, labels, and corrects every educational guide and news briefing.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Published by SatyaRaj ONE Editorial Team · Last Updated: December 29, 2026
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-editorial text-2xl font-bold text-[#0C1322] dark:text-white">
          1. Evergreen Guides vs. Current Educational News
        </h2>
        <p className="text-[15.5px] text-slate-700 dark:text-slate-200 leading-[1.78]">
          We separate every piece of content into two clear categories so students never mistake an outdated circular for a timeless rule:
        </p>
        <ul className="space-y-2 list-disc pl-5 text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
          <li>
            <strong>Evergreen Guides:</strong> Syllabus structures, subject notes, preparation roadmaps, and conceptual explanations that stay useful across exam cycles. Each guide lists its last review date.
          </li>
          <li>
            <strong>Current Educational Updates:</strong> Notifications, examination schedules, admit cards, answer keys, results, and policy changes. Uncertain or upcoming details are clearly flagged as tentative and linked directly to the issuing authority.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-[#0C1322] dark:text-white">
          2. Official Source First Policy
        </h2>
        <p className="text-[15.5px] text-slate-700 dark:text-slate-200 leading-[1.78]">
          Facts such as age limits, educational qualifications, fees, and exam patterns are verified directly against official conducting-body portals — including <span className="font-mono text-sm">ssc.gov.in</span>, <span className="font-mono text-sm">upsc.gov.in</span>, <span className="font-mono text-sm">nta.ac.in</span>, <span className="font-mono text-sm">ibps.in</span>, <span className="font-mono text-sm">rrbcdg.gov.in</span>, <span className="font-mono text-sm">consortiumofnlus.ac.in</span>, and <span className="font-mono text-sm">cbseacademic.nic.in</span>. We do not publish rumours, unverified leak claims, or invented cut-offs.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-[#0C1322] dark:text-white">
          3. Mandatory 7-Point Pre-Publish Quality Gate
        </h2>
        <p className="text-[15.5px] text-slate-700 dark:text-slate-200 leading-[1.78]">
          Every article tracked in our internal Master Editorial Database remains in draft/planned status until a human reviewer verifies all seven criteria:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            'Originality Review — written clearly in our own voice',
            'Fact Verification — cross-checked against official sources',
            'Grammar & Bilingual Clarity — English and Hindi accuracy',
            'SEO & Real Search Intent — no stuffing or clickbait',
            'Mobile Readability — clean tables & comfortable spacing',
            'Internal Link Verification — live working study routes only',
            'Branding & Attribution — honest team credit & review date',
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 text-sm text-slate-700 dark:text-slate-200"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-editorial text-2xl font-bold text-[#0C1322] dark:text-white">
          4. Honest Attribution &amp; Correction Policy
        </h2>
        <p className="text-[15.5px] text-slate-700 dark:text-slate-200 leading-[1.78]">
          Educational guides are credited to the <strong>SatyaRaj ONE Editorial Team</strong> with transparent publication and review dates. We never invent fictional author profiles or academic credentials.
        </p>
        <p className="text-[15.5px] text-slate-700 dark:text-slate-200 leading-[1.78]">
          If you spot an outdated rule, typographical error, or official notification change, please report it via our Help Centre or email{' '}
          <a href="mailto:support@satyarajone.in" className="text-[#1B4D89] dark:text-[#E0B44A] underline font-medium">
            support@satyarajone.in
          </a>
          . Verified corrections are applied promptly and reflected in the article’s Last Reviewed date.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'contact', contactCategory: 'content_report' })}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D89] text-white text-sm font-semibold hover:bg-[#143B6B] cursor-pointer"
        >
          Report a Correction
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
        <BrandMark size="sm" />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Operated by AJS Group · satyarajone.in
        </p>
      </footer>
    </article>
  );
}
