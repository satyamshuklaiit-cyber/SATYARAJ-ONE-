import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ExternalLink,
  Languages,
  Scale,
  Search,
} from 'lucide-react';
import {
  SEO_EXAM_GUIDES,
  SeoExamGuide,
  findSeoExamGuide,
} from '@/data/seoExamGuides';
import {
  ExamComparisonBlock,
  ExamInformationBlock,
  EligibilityBlock,
  ImportantQuestionsBlock,
  PreparationBlock,
  SeoBreadcrumbs,
  SyllabusBlock,
} from '@/components/seo/ExamContentBlocks';
import {
  applyRouteSeo,
  buildBreadcrumbJsonLd,
  buildCourseJsonLd,
  buildFaqJsonLd,
} from '@/lib/seoManager';
import { SscCglClusterPage } from '@/pages/SscCglClusterPage';
import { ExamClusterPage } from '@/pages/ExamClusterPage';
import { UPSC_CLUSTER_CONFIG } from '@/data/clusters/upscCluster';
import { JEE_CLUSTER_CONFIG } from '@/data/clusters/jeeCluster';
import { NEET_CLUSTER_CONFIG } from '@/data/clusters/neetCluster';
import { CUET_CLUSTER_CONFIG } from '@/data/clusters/cuetCluster';
import { RouteState } from '@/types/platform';

const AFTER_GRAD_EXAMS = [
  {
    exam: 'UPSC Civil Services (CSE)',
    slug: 'upsc-civil-services',
    qualification: 'Bachelor’s degree in any discipline',
    age: '21–32 yrs (General)',
    roles: 'IAS, IPS, IFS, IRS & Central Group A Services',
    official: 'upsc.gov.in',
  },
  {
    exam: 'SSC CGL',
    slug: 'ssc-cgl',
    qualification: 'Bachelor’s degree (specific subjects for JSO/AAO)',
    age: '18–32 yrs (varies by post)',
    roles: 'ASO (CSS/MEA), Income Tax Inspector, GST Inspector, Auditor',
    official: 'ssc.gov.in',
  },
  {
    exam: 'IBPS PO & Clerk / SBI PO',
    slug: 'banking-exams',
    qualification: 'Bachelor’s degree in any discipline',
    age: '20–30 yrs (PO) / 20–28 yrs (Clerk)',
    roles: 'Probationary Officer, Junior Associate, Specialist Officer',
    official: 'ibps.in / sbi.co.in',
  },
  {
    exam: 'RRB NTPC (Graduate Posts)',
    slug: 'railway-exams',
    qualification: 'Bachelor’s degree from a recognised university',
    age: '18–33 yrs (per official CEN)',
    roles: 'Station Master, Goods Train Manager, Chief Commercial Supervisor',
    official: 'rrbcdg.gov.in',
  },
  {
    exam: 'State PSC (UPPSC, BPSC, MPPSC, etc.)',
    slug: 'upsc-civil-services',
    qualification: 'Bachelor’s degree (specific posts require relevant subject)',
    age: '21–40 yrs (varies by state)',
    roles: 'SDM, DSP, BDO, District Officer & State Services',
    official: 'State PSC official portal',
  },
];

const AFTER_GRAD_FAQS = [
  {
    question: 'Which government exam is best after graduation in India?',
    answer:
      'There is no single best exam — it depends on your goal and timeline. For top administrative services (IAS/IPS), choose UPSC CSE. For steady Group B/C central jobs with objective testing, SSC CGL and RRB NTPC are popular. For faster recruitment cycles and banking careers, consider IBPS PO and SBI PO.',
    answerHi:
      'कोई एक परीक्षा सबके लिए सर्वोत्तम नहीं है। प्रशासनिक सेवाओं (IAS/IPS) के लिए UPSC CSE, वस्तुनिष्ठ केंद्रीय नौकरियों के लिए SSC CGL व RRB NTPC, और तेज़ बैंकिंग करियर के लिए IBPS/SBI PO चुनें।',
  },
  {
    question: 'Can final-year college students apply for UPSC CSE or SSC CGL?',
    answer:
      'Yes, final-year candidates can generally apply provisionally for UPSC CSE Prelims and certain SSC CGL cycles, provided they pass their degree examination before the official cut-off date specified in that year’s notification.',
  },
  {
    question: 'Can I prepare for UPSC, SSC CGL, and Banking together?',
    answer:
      'SSC CGL and Banking share overlapping quantitative aptitude, reasoning, and English foundations, making dual preparation manageable. UPSC CSE demands deep analytical answer-writing and current affairs coverage, so aspirants usually treat it as a primary focus while optionally keeping one backup exam with aligned subjects.',
  },
  {
    question: 'Are these exams conducted in Hindi as well as English?',
    answer:
      'Yes. UPSC CSE, SSC CGL, and RRB NTPC offer Hindi and English language options for most papers (except English comprehension sections). Banking exams also provide bilingual display for Quant, Reasoning, and General Awareness.',
  },
];

const COMPARE_FAQS = [
  {
    question: 'Which is tougher: UPSC CSE or JEE Advanced?',
    answer:
      'Both are among India’s toughest exams but test different abilities. JEE Advanced tests deep mathematical and scientific problem-solving under strict time limits after Class 12. UPSC CSE tests breadth of knowledge across Polity, Economy, History, Ethics, analytical essay writing, and personality across a year-long three-stage process.',
  },
  {
    question: 'Which exam should I choose after Class 12 Science?',
    answer:
      'If you have PCM and want engineering at IITs/NITs, target JEE Main and JEE Advanced. If you have PCB and want MBBS/BDS/AYUSH, target NEET UG. For central university bachelor’s programmes across Science, Commerce, or Humanities, take CUET UG. For Class 12-level government jobs, SSC CHSL and RRB NTPC (UG posts) are strong options.',
  },
  {
    question: 'Is NCERT enough to start preparing for Indian competitive exams?',
    answer:
      'NCERT textbooks (Classes 6–12) form the recommended foundation for CBSE boards, NEET UG, CUET UG, UPSC CSE, and basic concepts in JEE Main. For advanced numericals or speed drills, pair NCERT with dedicated exam practice and previous-year question papers.',
  },
];

function GuidesHubView({ navigate }: { navigate: (next: RouteState) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ALL');

  useEffect(() => {
    applyRouteSeo({
      title: 'Indian Exam Guides, Syllabus, Eligibility & Pattern (2026–27) | SatyaRaj ONE',
      description:
        'Explore dedicated SEO exam guides covering syllabus, eligibility, exam pattern, preparation strategy, and official links for UPSC, SSC CGL, CHSL, MTS, Banking, Railways, JEE, NEET, CUET, CLAT & CBSE.',
      path: '/guides',
      jsonLd: [
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Exam Guides', path: '/guides' },
        ]),
      ],
    });
  }, []);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(SEO_EXAM_GUIDES.map((g) => g.category)));
    return ['ALL', ...uniq];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEO_EXAM_GUIDES.filter((g) => {
      if (category !== 'ALL' && g.category !== category) return false;
      if (!q) return true;
      return (
        g.shortName.toLowerCase().includes(q) ||
        g.fullName.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.info.conductingAuthority.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <SeoBreadcrumbs
        items={[
          { label: 'Home', href: '/', onClick: () => navigate({ page: 'home' }) },
          { label: 'Exam Guides' },
        ]}
      />

      <header className="glass-card p-6 sm:p-10 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
          SatyaRaj ONE · Complete Exam Library
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight">
          Indian Exam Guides, Syllabus &amp; Eligibility (2026–27)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Honest, structured guides linked directly to official conducting authorities (UPSC, SSC, NTA, IBPS, RRB, NLUs &amp; CBSE). Compare exams, check eligibility, read subject-wise syllabuses, and download printable summary sheets.
        </p>

        {/* Featured Resource Links */}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="/guides/compare-indian-exams"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate({ page: 'exam-guide', guideSlug: 'compare-indian-exams' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D89] text-white text-xs sm:text-sm font-semibold hover:bg-[#143B6B] cursor-pointer"
          >
            <Scale className="w-4 h-4" />
            Compare All Major Exams
          </a>
          <a
            href="/guides/government-exams-after-graduation"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate({ page: 'exam-guide', guideSlug: 'government-exams-after-graduation' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-white text-xs sm:text-sm font-semibold hover:border-[#1B4D89] cursor-pointer"
          >
            <Briefcase className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A]" />
            Govt Exams After Graduation
          </a>
          <a
            href="/blogs"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate({ page: 'blogs' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-white text-xs sm:text-sm font-semibold hover:border-[#1B4D89] cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A]" />
            Educational Articles &amp; Blogs
          </a>
        </div>
      </header>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exam (e.g. SSC CGL, UPSC, NEET, Banking)..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#0C1322] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]"
            />
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            Showing {filtered.length} of {SEO_EXAM_GUIDES.length} dedicated exam guides
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] border-transparent'
                  : 'bg-white/70 dark:bg-slate-900/60 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#1B4D89]'
              }`}
            >
              {cat === 'ALL' ? 'All Exams' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((g) => (
          <a
            key={g.slug}
            href={`/guides/${g.slug}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate({ page: 'exam-guide', guideSlug: g.slug });
            }}
            className="glass-card p-5 flex flex-col justify-between gap-4 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors group cursor-pointer"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
                  {g.category}
                </span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {g.officialDomain}
                </span>
              </div>
              <h2 className="font-editorial text-lg font-bold text-[#0C1322] dark:text-white group-hover:text-[#1B4D89] dark:group-hover:text-[#E0B44A] leading-snug">
                {g.shortName}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {g.introEn}
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-700/70 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
              <span>Syllabus, Eligibility &amp; FAQs</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </a>
        ))}
      </div>

      <ExamComparisonBlock navigate={navigate} />
    </div>
  );
}

function CompareExamsView({ navigate }: { navigate: (next: RouteState) => void }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'Compare Major Indian Exams: UPSC vs SSC CGL vs Banking vs Railways vs JEE vs NEET vs CUET | SatyaRaj ONE',
      description:
        'Side-by-side comparison of India’s major competitive exams covering qualification, difficulty level, exam pattern, career paths, and official websites.',
      path: '/guides/compare-indian-exams',
      jsonLd: [
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Exam Guides', path: '/guides' },
          { name: 'Compare Indian Exams', path: '/guides/compare-indian-exams' },
        ]),
        buildFaqJsonLd(COMPARE_FAQS),
      ],
    });
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <SeoBreadcrumbs
        items={[
          { label: 'Home', href: '/', onClick: () => navigate({ page: 'home' }) },
          { label: 'Exam Guides', href: '/guides', onClick: () => navigate({ page: 'exam-guide' }) },
          { label: 'Compare Indian Exams' },
        ]}
      />

      <header className="glass-card p-6 sm:p-10 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
          Career &amp; Exam Decision Guide · Updated December 2026
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight">
          Compare Major Indian Competitive Exams (2026–27)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Deciding between UPSC CSE, SSC CGL, Banking (IBPS/SBI), Railways (RRB NTPC), JEE Main, NEET UG, and CUET UG? Use this factual side-by-side matrix to match each exam’s eligibility, pattern, and career pathway with your strengths.
        </p>
      </header>

      <ExamComparisonBlock navigate={navigate} heading="Complete Side-by-Side Exam Matrix" />

      <section className="glass-card p-6 sm:p-8 space-y-4">
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
          Which Exam Fits Your Current Stage?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-4 space-y-2">
            <h3 className="font-bold text-[#0C1322] dark:text-white">After Class 10 / 12</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Target <strong>JEE Main/Advanced</strong> (engineering), <strong>NEET UG</strong> (medical), <strong>CUET UG</strong> (central universities), <strong>CLAT UG</strong> (law), or <strong>SSC CHSL / MTS</strong> for early government roles.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-4 space-y-2">
            <h3 className="font-bold text-[#0C1322] dark:text-white">After Graduation (Objective Speed)</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Consider <strong>SSC CGL</strong>, <strong>IBPS / SBI PO</strong>, and <strong>RRB NTPC</strong>. These emphasize quantitative aptitude, reasoning, English, and general awareness with computer-based testing.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-4 space-y-2">
            <h3 className="font-bold text-[#0C1322] dark:text-white">Long-Term Policy &amp; Administration</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Target <strong>UPSC CSE</strong> or your State PSC if you enjoy deep reading across Indian Polity, Economy, History, Geography, Ethics, and structured analytical writing.
            </p>
          </div>
        </div>
      </section>

      <ImportantQuestionsBlock title="Comparison FAQs" faqs={COMPARE_FAQS} />
    </div>
  );
}

function AfterGraduationView({ navigate }: { navigate: (next: RouteState) => void }) {
  useEffect(() => {
    applyRouteSeo({
      title: 'Top Government Exams After Graduation in India (2026–27 Guide) | SatyaRaj ONE',
      description:
        'Explore the top government exams after graduation in India including UPSC CSE, SSC CGL, IBPS PO, SBI PO, RRB NTPC, and State PSC with eligibility, age limits, and official portals.',
      path: '/guides/government-exams-after-graduation',
      jsonLd: [
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Exam Guides', path: '/guides' },
          { name: 'Government Exams After Graduation', path: '/guides/government-exams-after-graduation' },
        ]),
        buildFaqJsonLd(AFTER_GRAD_FAQS),
      ],
    });
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <SeoBreadcrumbs
        items={[
          { label: 'Home', href: '/', onClick: () => navigate({ page: 'home' }) },
          { label: 'Exam Guides', href: '/guides', onClick: () => navigate({ page: 'exam-guide' }) },
          { label: 'Government Exams After Graduation' },
        ]}
      />

      <header className="glass-card p-6 sm:p-10 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
          Career Guide · Updated December 2026
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight">
          Government Exams After Graduation in India
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          A bachelor’s degree in any stream (BA, BSc, BCom, BTech, BBA) opens doors to India’s most sought-after civil service, central ministry, banking, and railway careers. Review eligibility, age limits, and official portals below.
        </p>
        <p className="font-hindi text-sm text-slate-600 dark:text-slate-400 border-l-2 border-[#B88A24]/60 pl-3 max-w-3xl">
          किसी भी विषय में स्नातक (BA, BSc, BCom, BTech, BBA) के बाद आप UPSC CSE, SSC CGL, IBPS/SBI PO, RRB NTPC और राज्य PSC जैसी प्रमुख सरकारी परीक्षाओं के लिए आवेदन कर सकते हैं।
        </p>
      </header>

      <section className="glass-card p-6 sm:p-8 space-y-4">
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white">
          Major Graduate-Level Government Exams at a Glance
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/90 text-[#0C1322] dark:text-white border-b border-slate-200 dark:border-slate-700">
                <th className="py-3 px-4 font-semibold">Exam</th>
                <th className="py-3 px-4 font-semibold">Qualification</th>
                <th className="py-3 px-4 font-semibold">Age Limit</th>
                <th className="py-3 px-4 font-semibold">Key Roles</th>
                <th className="py-3 px-4 font-semibold">Official Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
              {AFTER_GRAD_EXAMS.map((row) => (
                <tr key={row.exam} className="bg-white/60 dark:bg-slate-900/40">
                  <td className="py-3 px-4 font-semibold whitespace-nowrap">
                    <a
                      href={`/guides/${row.slug}`}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        navigate({ page: 'exam-guide', guideSlug: row.slug });
                      }}
                      className="text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                    >
                      {row.exam}
                    </a>
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.qualification}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">{row.age}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.roles}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {row.official}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ExamComparisonBlock navigate={navigate} />

      <ImportantQuestionsBlock
        title="FAQs: Government Exams After Graduation"
        faqs={AFTER_GRAD_FAQS}
      />
    </div>
  );
}

function SingleExamGuideView({
  guide,
  navigate,
}: {
  guide: SeoExamGuide;
  navigate: (next: RouteState) => void;
}) {
  const [showHindi, setShowHindi] = useState(true);

  useEffect(() => {
    applyRouteSeo({
      title: guide.seoTitle,
      description: guide.metaDescription,
      path: `/guides/${guide.slug}`,
      jsonLd: [
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Exam Guides', path: '/guides' },
          { name: guide.shortName, path: `/guides/${guide.slug}` },
        ]),
        buildCourseJsonLd({
          name: `${guide.shortName} Syllabus, Notes & Preparation Guide`,
          description: guide.metaDescription,
          path: `/guides/${guide.slug}`,
          educationalLevel: guide.info.examLevel,
        }),
        buildFaqJsonLd(
          guide.faqs.map((f) => ({ question: f.question, answer: f.answer })),
        ),
      ],
    });
  }, [guide]);

  const relatedGuides = useMemo(
    () =>
      guide.relatedSlugs
        .map((s) => findSeoExamGuide(s))
        .filter((g): g is SeoExamGuide => Boolean(g)),
    [guide.relatedSlugs],
  );

  return (
    <article className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <SeoBreadcrumbs
        items={[
          { label: 'Home', href: '/', onClick: () => navigate({ page: 'home' }) },
          { label: 'Exam Guides', href: '/guides', onClick: () => navigate({ page: 'exam-guide' }) },
          { label: guide.shortName },
        ]}
      />

      {/* Hero Header */}
      <header className="glass-card p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A]">
            {guide.category} · {guide.info.examLevel}
          </p>
          <button
            type="button"
            onClick={() => setShowHindi((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0C1322] dark:text-slate-200 hover:border-[#1B4D89] cursor-pointer no-print"
          >
            <Languages className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A]" />
            {showHindi ? 'Hide Hindi Intro' : 'Show Hindi Intro (हिंदी)'}
          </button>
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight">
          {guide.h1}
        </h1>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed max-w-4xl">
          {guide.introEn}
        </p>

        {showHindi && (
          <p className="font-hindi text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-l-4 border-[#B88A24] pl-4 py-0.5 max-w-4xl">
            {guide.introHi}
          </p>
        )}

        {/* Section Jump Nav */}
        <nav
          aria-label="Guide sections"
          className="flex flex-wrap gap-2 pt-3 border-t border-slate-200 dark:border-slate-700/70 text-xs font-semibold no-print"
        >
          {[
            ['#overview', 'Overview'],
            ['#syllabus', 'Pattern & Syllabus'],
            ['#eligibility', 'Eligibility'],
            ['#comparison', 'Compare'],
            ['#preparation', 'Preparation & Books'],
            ['#faqs', 'FAQs'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[#0C1322] dark:text-slate-200 hover:bg-[#1B4D89] hover:text-white dark:hover:bg-[#E0B44A] dark:hover:text-[#0C1322] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={guide.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#1B4D89]/40 text-[#1B4D89] dark:text-[#E0B44A] hover:bg-blue-50 dark:hover:bg-slate-800"
          >
            Official Website
            <ExternalLink className="w-3 h-3" />
          </a>
        </nav>
      </header>

      {/* Block A */}
      <ExamInformationBlock guide={guide} />

      {/* Block B */}
      <SyllabusBlock guide={guide} navigate={navigate} />

      {/* Block C */}
      <EligibilityBlock guide={guide} />

      {/* Block D */}
      <ExamComparisonBlock highlightSlug={guide.slug} navigate={navigate} />

      {/* Block E */}
      <PreparationBlock guide={guide} navigate={navigate} />

      {/* Block F */}
      <ImportantQuestionsBlock
        title={`${guide.shortName} Important Questions & FAQs`}
        faqs={guide.faqs}
      />

      {/* Related Exam Guides */}
      {relatedGuides.length > 0 && (
        <section className="space-y-4 pt-2 no-print">
          <h2 className="font-editorial text-xl font-bold text-[#0C1322] dark:text-white">
            Related Exam Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedGuides.map((rel) => (
              <a
                key={rel.slug}
                href={`/guides/${rel.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate({ page: 'exam-guide', guideSlug: rel.slug });
                }}
                className="glass-card p-4 flex items-center justify-between gap-3 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {rel.category}
                  </p>
                  <p className="font-semibold text-sm text-[#0C1322] dark:text-white truncate">
                    {rel.shortName}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A] shrink-0" />
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export function ExamGuidePage({
  slug,
  navigate,
}: {
  slug?: string;
  navigate: (next: RouteState) => void;
}) {
  if (!slug) {
    return <GuidesHubView navigate={navigate} />;
  }
  if (slug === 'ssc-cgl') {
    return <SscCglClusterPage topicSlug="" navigate={navigate} />;
  }
  if (slug.startsWith('ssc-cgl/')) {
    return <SscCglClusterPage topicSlug={slug.slice('ssc-cgl/'.length)} navigate={navigate} />;
  }
  const clusterConfigs = [
    UPSC_CLUSTER_CONFIG,
    JEE_CLUSTER_CONFIG,
    NEET_CLUSTER_CONFIG,
    CUET_CLUSTER_CONFIG,
  ];
  for (const cfg of clusterConfigs) {
    if (slug === cfg.baseSlug) {
      return <ExamClusterPage config={cfg} topicSlug="" navigate={navigate} />;
    }
    if (slug.startsWith(`${cfg.baseSlug}/`)) {
      return (
        <ExamClusterPage
          config={cfg}
          topicSlug={slug.slice(cfg.baseSlug.length + 1)}
          navigate={navigate}
        />
      );
    }
  }
  if (slug === 'compare-indian-exams') {
    return <CompareExamsView navigate={navigate} />;
  }
  if (slug === 'government-exams-after-graduation') {
    return <AfterGraduationView navigate={navigate} />;
  }
  const guide = findSeoExamGuide(slug);
  if (!guide) {
    return <GuidesHubView navigate={navigate} />;
  }
  return <SingleExamGuideView guide={guide} navigate={navigate} />;
}
