import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Languages,
  Printer,
  RotateCcw,
  Target,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { EditorialDiagram } from '@/components/editorial/EditorialDiagrams';
import { SeoBreadcrumbs } from '@/components/seo/ExamContentBlocks';
import {
  SSC_CGL_CLUSTER_ARTICLES,
  findSscCglArticle,
  sscCglArticlePath,
} from '@/data/sscCglCluster';
import {
  applyRouteSeo,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/lib/seoManager';
import { useLanguage } from '@/contexts/LanguageContext';
import { RouteState } from '@/types/platform';

export function SscCglClusterPage({
  topicSlug = '',
  navigate,
}: {
  topicSlug?: string;
  navigate: (next: RouteState) => void;
}) {
  const { lang: globalLang } = useLanguage();
  const [readerLang, setReaderLang] = useState<'en' | 'hi'>(globalLang === 'hi' ? 'hi' : 'en');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setReaderLang(globalLang === 'hi' ? 'hi' : 'en');
  }, [globalLang]);

  const article = useMemo(() => {
    return findSscCglArticle(topicSlug) || SSC_CGL_CLUSTER_ARTICLES[0];
  }, [topicSlug]);

  useEffect(() => {
    setMcqAnswers({});
    setCheckedItems({});
    const canonicalPath = sscCglArticlePath(article.slug);
    const breadcrumbItems = [
      { name: 'Home', path: '/' },
      { name: 'Exam Guides', path: '/guides' },
      ...(article.slug
        ? [
            { name: 'SSC CGL', path: '/guides/ssc-cgl' },
            { name: article.shortLabel.en, path: canonicalPath },
          ]
        : [{ name: 'SSC CGL Complete Guide', path: canonicalPath }]),
    ];
    applyRouteSeo({
      title: article.seoTitle,
      description: article.metaDescription,
      path: canonicalPath,
      ogType: 'article',
      jsonLd: [
        buildBreadcrumbJsonLd(breadcrumbItems),
        buildArticleJsonLd({
          headline: article.h1.en,
          description: article.metaDescription,
          path: canonicalPath,
          authorName: 'SatyaRaj ONE Editorial Team',
          datePublished: article.publishedDate,
          dateModified: article.lastReviewedDate,
        }),
        buildFaqJsonLd(
          article.faqs.map((f) => ({
            question: f.question.en,
            answer: f.answer.en,
          })),
        ),
      ],
    });
  }, [article]);

  const relatedArticles = useMemo(() => {
    const cleanSlugs = Array.from(new Set(article.relatedSlugs));
    return cleanSlugs
      .map((s) => SSC_CGL_CLUSTER_ARTICLES.find((a) => a.slug === s))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .filter((x) => x.blogId !== article.blogId);
  }, [article]);

  const goTopic = (slug: string) => {
    navigate({
      page: 'exam-guide',
      guideSlug: slug ? `ssc-cgl/${slug}` : 'ssc-cgl',
    });
  };

  const hi = readerLang === 'hi';
  const pick = (b: { en: string; hi: string }) => (hi ? b.hi : b.en);
  const doneCount = article.revisionChecklist.filter((_, i) => checkedItems[`${article.blogId}-${i}`]).length;

  return (
    <article className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Print-only Brand Header */}
      <div className="hidden print:flex items-center justify-between pb-4 border-b border-slate-300">
        <BrandMark size="sm" />
        <p className="text-xs text-slate-600">
          satyarajone.in · {article.blogId} · Reviewed {article.lastReviewedDate}
        </p>
      </div>

      {/* Breadcrumbs */}
      <SeoBreadcrumbs
        items={[
          { label: 'Home', href: '/', onClick: () => navigate({ page: 'home' }) },
          { label: 'Exam Guides', href: '/guides', onClick: () => navigate({ page: 'exam-guide' }) },
          ...(article.slug
            ? [
                {
                  label: 'SSC CGL',
                  href: '/guides/ssc-cgl',
                  onClick: () => goTopic(''),
                },
                { label: pick(article.shortLabel) },
              ]
            : [{ label: 'SSC CGL' }]),
        ]}
      />

      {/* Editorial Header */}
      <header className="space-y-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Zero-pill quiet inline metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
              {hi ? 'SSC CGL ज्ञान केंद्र' : 'SSC CGL Knowledge Cluster'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {article.contentType === 'news'
                ? hi
                  ? 'वर्तमान अपडेट (सत्यापन आधारित)'
                  : 'Current Educational Update'
                : hi
                  ? 'एवरग्रीन गाइड'
                  : 'Evergreen Guide'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.blogId}</span>
            <span aria-hidden="true">·</span>
            <span>
              {article.readMinutes} {hi ? 'मिनट पठन' : 'min read'}
            </span>
          </div>

          {/* Interactive controls: Language switch & Print PDF */}
          <div className="flex items-center gap-2 no-print">
            <div
              className="inline-flex items-center p-0.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              role="group"
              aria-label="Article language switch"
            >
              <button
                type="button"
                onClick={() => setReaderLang('en')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  !hi
                    ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0C1322]'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                English
              </button>
              <button
                type="button"
                onClick={() => setReaderLang('hi')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer font-hindi ${
                  hi
                    ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0C1322]'
                }`}
              >
                हिंदी
              </button>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{hi ? 'प्रिंट / PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        <h1
          className={`font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight [text-wrap:balance] ${hi ? 'font-hindi' : ''}`}
        >
          {pick(article.h1)}
        </h1>

        <p
          className={`text-base sm:text-[17px] text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed ${hi ? 'font-hindi' : ''}`}
        >
          {pick(article.deck)}
        </p>

        {/* Honest Institutional Attribution Bar */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span>
            {hi ? 'संपादकीय टीम:' : 'By'}{' '}
            <strong className="text-[#0C1322] dark:text-slate-200 font-semibold">
              SatyaRaj ONE Editorial Team
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {hi ? 'प्रकाशित:' : 'Published'} {article.publishedDate}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {hi ? 'अंतिम समीक्षा:' : 'Last Reviewed'} {article.lastReviewedDate}
          </span>
          <span aria-hidden="true">·</span>
          <a
            href="/editorial-policy"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate({ page: 'editorial-policy' });
            }}
            className="text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            {hi ? 'संपादकीय व सुधार नीति' : 'Editorial & Correction Policy'}
          </a>
        </div>
      </header>

      {/* Cluster Navigation Rail (All 12 Interconnected SSC CGL Articles) */}
      <nav
        aria-label="SSC CGL 12-Part Knowledge Cluster"
        className="no-print border border-slate-200 dark:border-slate-800 rounded-xl bg-white/80 dark:bg-slate-900/70 p-2 overflow-x-auto"
      >
        <div className="flex items-center gap-1 min-w-max">
          {SSC_CGL_CLUSTER_ARTICLES.map((item) => {
            const active = item.slug === article.slug;
            return (
              <a
                key={item.blogId}
                href={sscCglArticlePath(item.slug)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  goTopic(item.slug);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1B4D89] text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1">
                  {String(item.order).padStart(2, '0')}
                </span>
                {pick(item.shortLabel)}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Asymmetric Editorial Layout: 70% Reading Column / 30% Quick Facts Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Long-Form Column */}
        <div className="lg:col-span-8 space-y-10 min-w-0">
          {/* Tentative / Current Notice Warning if News Article */}
          {article.isTentativeNotice && (
            <div className="rounded-xl border border-amber-300/80 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-5 text-sm text-slate-800 dark:text-amber-100 leading-relaxed space-y-1">
              <p className="font-semibold text-[#0C1322] dark:text-[#E0B44A]">
                {hi ? 'समय-संवेदनशील सूचना जांच' : 'Time-Sensitive Verification Notice'}
              </p>
              <p className={hi ? 'font-hindi' : ''}>
                {hi
                  ? 'यह अपडेट पृष्ठ अंतिम सत्यापन तिथि को दर्शाता है। परीक्षा तिथियों, रिक्तियों और उत्तर कुंजी की पुष्टि के लिए सदैव आधिकारिक वेबसाइट ssc.gov.in देखें।'
                  : 'This update page reflects its last-verified date above. Always confirm exact exam dates, vacancies, and answer-key windows directly on ssc.gov.in.'}
              </p>
            </div>
          )}

          {/* Original Inline SVG Diagram */}
          {article.diagramKind && (
            <figure className="space-y-2.5">
              <EditorialDiagram kind={article.diagramKind} lang={readerLang} />
              {article.diagramCaption && (
                <figcaption className="text-xs italic text-slate-500 dark:text-slate-400">
                  {pick(article.diagramCaption)}
                </figcaption>
              )}
            </figure>
          )}

          {/* Prose Sections */}
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="space-y-4 scroll-mt-24">
              <h2
                className={`font-editorial text-2xl font-bold text-[#0C1322] dark:text-white leading-snug ${hi ? 'font-hindi' : ''}`}
              >
                {pick(sec.heading)}
              </h2>

              {sec.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`text-[15.5px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.78] max-w-prose ${hi ? 'font-hindi' : ''}`}
                >
                  {pick(p)}
                </p>
              ))}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className={`space-y-2.5 pl-5 list-disc text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed max-w-prose ${hi ? 'font-hindi' : ''}`}>
                  {sec.bullets.map((b, idx) => (
                    <li key={idx}>{pick(b)}</li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[520px] tabular-nums">
                    <caption className="text-left px-4 py-2.5 text-xs font-medium text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                      {pick(sec.table.caption)}
                    </caption>
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-white">
                        {sec.table.headers.map((h, hiIdx) => (
                          <th key={hiIdx} className="py-2.5 px-4 font-semibold">
                            {pick(h)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`py-2.5 px-4 ${ci === 0 ? 'font-medium text-[#0C1322] dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}
                            >
                              {pick(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.callout && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-900/70 p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                    {pick(sec.callout.title)}
                  </p>
                  <p className={`text-sm text-slate-700 dark:text-slate-200 leading-relaxed ${hi ? 'font-hindi' : ''}`}>
                    {pick(sec.callout.body)}
                  </p>
                </div>
              )}
            </section>
          ))}

          {/* Common Mistakes */}
          {article.commonMistakes.length > 0 && (
            <section className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              <h2 className={`font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
                {hi ? 'सामान्य गलतियाँ जिनसे बचें' : 'Common Mistakes to Avoid'}
              </h2>
              <ul className="space-y-2.5">
                {article.commonMistakes.map((m, idx) => (
                  <li
                    key={idx}
                    className={`rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed ${hi ? 'font-hindi' : ''}`}
                  >
                    <span className="font-mono text-xs font-semibold text-rose-700 dark:text-rose-400 mr-2">
                      0{idx + 1}.
                    </span>
                    {pick(m)}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Important Definitions */}
          {article.definitions.length > 0 && (
            <section className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              <h2 className={`font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
                {hi ? 'महत्वपूर्ण शब्दावली' : 'Important Definitions'}
              </h2>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                {article.definitions.map((d) => (
                  <div key={d.term.en} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className={`font-semibold text-sm text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
                      {pick(d.term)}
                    </dt>
                    <dd className={`sm:col-span-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${hi ? 'font-hindi' : ''}`}>
                      {pick(d.meaning)}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Interactive Practice MCQs with Explanations & Distractor Notes */}
          {article.practiceMcqs.length > 0 && (
            <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <h2 className={`font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
                  {hi ? 'अभ्यास प्रश्न (व्याख्या सहित)' : 'Practice Check (With Explanations)'}
                </h2>
                {Object.keys(mcqAnswers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMcqAnswers({})}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1B4D89] cursor-pointer no-print"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {hi ? 'रीसेट' : 'Reset'}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {article.practiceMcqs.map((q, qi) => {
                  const chosen = mcqAnswers[q.id];
                  const answered = chosen !== undefined;
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3"
                    >
                      <p className={`font-semibold text-sm sm:text-base text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
                        Q{qi + 1}. {pick(q.prompt)}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oi) => {
                          let cls =
                            'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:border-[#1B4D89]';
                          if (answered) {
                            if (oi === q.correctIndex) {
                              cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                            } else if (oi === chosen) {
                              cls = 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                            } else {
                              cls = 'border-slate-200 dark:border-slate-800 opacity-60';
                            }
                          }
                          return (
                            <button
                              key={oi}
                              type="button"
                              onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${cls} ${hi ? 'font-hindi' : ''}`}
                            >
                              <span className="font-mono text-xs mr-2 opacity-70">
                                {String.fromCharCode(65 + oi)}.
                              </span>
                              {pick(opt)}
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          <p className={`font-semibold ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                            {isCorrect
                              ? hi ? 'सही उत्तर!' : 'Correct!'
                              : hi ? `सही विकल्प ${String.fromCharCode(65 + q.correctIndex)} है।` : `Correct answer: Option ${String.fromCharCode(65 + q.correctIndex)}.`}
                          </p>
                          <p className={hi ? 'font-hindi' : ''}>{pick(q.explanation)}</p>
                          <p className={`text-slate-500 dark:text-slate-400 ${hi ? 'font-hindi' : ''}`}>
                            <strong>{hi ? 'अन्य विकल्प क्यों गलत हैं:' : 'Why others are incorrect:'}</strong>{' '}
                            {pick(q.distractorNote)}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Revision Checklist */}
          {article.revisionChecklist.length > 0 && (
            <section className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h2 className={`font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
                  {hi ? 'दोहराव चेकलिस्ट' : 'Revision Checklist'}
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {doneCount}/{article.revisionChecklist.length}
                </span>
              </div>
              <ul className="space-y-2">
                {article.revisionChecklist.map((item, idx) => {
                  const key = `${article.blogId}-${idx}`;
                  const checked = Boolean(checkedItems[key]);
                  return (
                    <li key={key}>
                      <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 cursor-pointer hover:border-[#1B4D89]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="mt-1 accent-[#1B4D89] w-4 h-4 shrink-0"
                        />
                        <span className={`text-sm leading-relaxed ${checked ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'} ${hi ? 'font-hindi' : ''}`}>
                          {pick(item)}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* FAQs */}
          <section className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-800">
            <h2 className={`font-editorial text-xl sm:text-2xl font-bold text-[#0C1322] dark:text-white ${hi ? 'font-hindi' : ''}`}>
              {hi ? 'अक्सर पूछे जाने वाले प्रश्न (FAQs)' : 'Frequently Asked Questions'}
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {article.faqs.map((f, idx) => (
                <details key={f.question.en} open={idx === 0} className="group py-1">
                  <summary className={`flex items-center justify-between gap-4 py-3 cursor-pointer list-none font-semibold text-sm sm:text-base text-[#0C1322] dark:text-white hover:text-[#1B4D89] dark:hover:text-[#E0B44A] ${hi ? 'font-hindi' : ''}`}>
                    <span>{pick(f.question)}</span>
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className={`pb-3.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${hi ? 'font-hindi' : ''}`}>
                    {pick(f.answer)}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Branded Editorial Attribution Footer */}
          <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandMark size="sm" />
              <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                <p className="font-semibold text-[#0C1322] dark:text-white">
                  SatyaRaj ONE Editorial Team
                </p>
                <p>
                  {hi ? 'आधिकारिक स्रोत सत्यापित:' : 'Verified source:'}{' '}
                  {article.officialSources.map((s) => (
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B4D89] dark:text-[#E0B44A] hover:underline"
                    >
                      {s.label}
                    </a>
                  ))}
                </p>
              </div>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate({ page: 'contact', contactCategory: 'content_report' });
              }}
              className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer no-print"
            >
              {hi ? 'त्रुटि या अपडेट की सूचना दें' : 'Report a correction or update'}
            </a>
          </footer>
        </div>

        {/* Sticky Right Rail: Quick Facts & Student Journey */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 p-5 space-y-4">
            <h2 className={`text-sm font-bold text-[#0C1322] dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800 ${hi ? 'font-hindi' : ''}`}>
              {hi ? 'त्वरित तथ्य (Quick Facts)' : 'Quick Facts'}
            </h2>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-[13px]">
              {article.quickFacts.map((fact) => (
                <div key={fact.label.en} className="py-2.5 space-y-0.5">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">
                    {pick(fact.label)}
                  </dt>
                  <dd className={`text-[#0C1322] dark:text-white font-semibold tabular-nums ${hi ? 'font-hindi' : ''}`}>
                    {pick(fact.value)}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={article.officialSources[0]?.url || 'https://ssc.gov.in'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-lg bg-[#1B4D89] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#143B6B] transition-colors"
            >
              {hi ? 'आधिकारिक वेबसाइट: ssc.gov.in' : 'Official Portal: ssc.gov.in'}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Complete Student Journey Next Steps (Live Working Routes Only) */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 p-5 space-y-3 no-print">
            <h2 className={`text-sm font-bold text-[#0C1322] dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800 ${hi ? 'font-hindi' : ''}`}>
              {hi ? 'तैयारी का अगला कदम' : 'Next Step in Your Preparation'}
            </h2>
            <ul className="space-y-2 text-xs font-semibold">
              {[
                { label: hi ? 'SSC CGL और CHSL स्टडी पोर्टल खोलें' : 'Open SSC Notes & Mindmaps Portal', route: { page: 'portal' as const, portalId: 'ssc' as const }, icon: BookOpen },
                { label: hi ? 'SSC क्वांट 7-टैब इंटरैक्टिव अध्याय' : 'SSC Quant 7-Tab Interactive Chapter', route: { page: 'universal-chapter' as const, universalChapterId: 'univ_ssc_quant_percent' }, icon: CheckCircle2 },
                { label: hi ? 'समयबद्ध मॉक टेस्ट केंद्र' : 'Take a Timed Mock Test', route: { page: 'tests' as const }, icon: Target },
                { label: hi ? 'मिस्टेक बैंक व कमज़ोर विषय दोहराव' : 'Review Weak Topics in Mistake Bank', route: { page: 'mistake-bank' as const }, icon: RotateCcw },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.label}>
                    <button
                      type="button"
                      onClick={() => navigate(step.route)}
                      className="w-full py-2.5 px-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] text-left flex items-center justify-between gap-2 text-[#0C1322] dark:text-slate-100 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A] shrink-0" />
                        <span className={`truncate ${hi ? 'font-hindi' : ''}`}>{step.label}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Connected Articles in Cluster */}
          {relatedArticles.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 p-5 space-y-3 no-print">
              <h2 className={`text-sm font-bold text-[#0C1322] dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800 ${hi ? 'font-hindi' : ''}`}>
                {hi ? 'संबंधित SSC CGL लेख' : 'Connected SSC CGL Guides'}
              </h2>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {relatedArticles.map((rel) => (
                  <li key={rel.blogId}>
                    <a
                      href={sscCglArticlePath(rel.slug)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        goTopic(rel.slug);
                      }}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                    >
                      <span className={hi ? 'font-hindi' : ''}>{pick(rel.shortLabel)} — {rel.blogId}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
