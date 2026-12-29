import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  Clock,
  PenSquare,
  Search,
  Share2,
  Tag,
  User,
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BlogCategory,
  BlogPost,
  STARTER_BLOG_POSTS,
  fetchBlogPosts,
  isValidBlogImageUrl,
} from '@/data/blogsData';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  applyRouteSeo,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seoManager';
import { RouteState } from '@/types/platform';

function isSafeHref(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

/** XSS-safe pure-React inline Markdown renderer (**bold**, *italic*, `code`, [label](url)). */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((tok, i) => {
    const k = `${keyPrefix}-${i}`;
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return <strong key={k}>{tok.slice(2, -2)}</strong>;
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return <em key={k}>{tok.slice(1, -1)}</em>;
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return <code key={k}>{tok.slice(1, -1)}</code>;
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (isSafeHref(href)) {
        return (
          <a
            key={k}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1B4D89] dark:text-[#E0B44A] underline font-medium"
          >
            {label}
          </a>
        );
      }
      return <React.Fragment key={k}>{label}</React.Fragment>;
    }
    return <React.Fragment key={k}>{tok}</React.Fragment>;
  });
}

/** XSS-safe pure-React block Markdown renderer for blog articles & editor live preview. */
export function BlogMarkdownBody({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      blocks.push(<h3 key={`h3-${i}`}>{renderInline(trimmed.slice(4), `h3i-${i}`)}</h3>);
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      blocks.push(<h2 key={`h2-${i}`}>{renderInline(trimmed.slice(3), `h2i-${i}`)}</h2>);
      i++;
      continue;
    }
    if (trimmed.startsWith('# ')) {
      blocks.push(<h1 key={`h1-${i}`}>{renderInline(trimmed.slice(2), `h1i-${i}`)}</h1>);
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        qLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote key={`q-${i}`}>
          <p className="mb-0">{renderInline(qLines.join(' '), `qi-${i}`)}</p>
        </blockquote>,
      );
      continue;
    }

    // Markdown Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const rawRow = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '');
        const cells = rawRow.split('|').map((c) => c.trim());
        const isSeparator = cells.every((c) => /^:?-{2,}:?$/.test(c));
        if (!isSeparator) rows.push(cells);
        i++;
      }
      if (rows.length > 0) {
        const [head, ...body] = rows;
        blocks.push(
          <div key={`tbl-${i}`} className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {head.map((h, ci) => (
                    <th key={ci}>{renderInline(h, `th-${i}-${ci}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{renderInline(cell, `td-${i}-${ri}-${ci}`)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`}>
          {items.map((it, li) => (
            <li key={li}>{renderInline(it, `uli-${i}-${li}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`}>
          {items.map((it, li) => (
            <li key={li}>{renderInline(it, `oli-${i}-${li}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={`p-${i}`}>{renderInline(para.join(' '), `pi-${i}`)}</p>);
  }

  return <div className="academic-prose text-slate-800 dark:text-slate-200">{blocks}</div>;
}

const CAT_BADGE: Record<BlogCategory, string> = {
  'Toughest Exams': 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  'Exam Syllabus': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  'Education News': 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  'Study Strategy': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  'Career Guide': 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  'NCERT Guides': 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300',
};

export function BlogsPage({
  activeSlug,
  navigate,
}: {
  activeSlug?: string;
  navigate: (next: RouteState) => void;
}) {
  const { isAdmin } = useAuth();
  const { t } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>(STARTER_BLOG_POSTS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<'ALL' | BlogCategory>('ALL');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchBlogPosts(false)
      .then((list) => {
        if (active) setPosts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentPost = useMemo(() => {
    if (!activeSlug) return null;
    return posts.find((p) => p.slug === activeSlug) || null;
  }, [posts, activeSlug]);

  useEffect(() => {
    if (currentPost) {
      applyRouteSeo({
        title: `${currentPost.title} | SatyaRaj ONE Blog`,
        description: currentPost.excerpt,
        path: `/blogs/${currentPost.slug}`,
        ogType: 'article',
        image:
          currentPost.coverImageUrl && isValidBlogImageUrl(currentPost.coverImageUrl)
            ? currentPost.coverImageUrl
            : undefined,
        jsonLd: [
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blogs', path: '/blogs' },
            { name: currentPost.title, path: `/blogs/${currentPost.slug}` },
          ]),
          buildArticleJsonLd({
            headline: currentPost.title,
            description: currentPost.excerpt,
            path: `/blogs/${currentPost.slug}`,
            authorName: currentPost.author,
            datePublished: currentPost.publishedDate,
            image:
              currentPost.coverImageUrl && isValidBlogImageUrl(currentPost.coverImageUrl)
                ? currentPost.coverImageUrl
                : undefined,
          }),
        ],
      });
    } else if (!activeSlug) {
      applyRouteSeo({
        title: 'Educational Blogs, Exam News & Strategy Guides | SatyaRaj ONE',
        description:
          'Original articles on India’s toughest exams, complete syllabus breakdowns, study strategies, and verified education updates from SatyaRaj ONE.',
        path: '/blogs',
        jsonLd: [
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blogs', path: '/blogs' },
          ]),
        ],
      });
    }
  }, [currentPost, activeSlug]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (selectedCat !== 'ALL' && p.category !== selectedCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((tg) => tg.toLowerCase().includes(q))
      );
    });
  }, [posts, search, selectedCat]);

  const handleCopyShareLink = async (slug: string) => {
    const url = `${window.location.origin}/blogs/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  // Single Blog Reader View
  if (currentPost) {
    const related = posts.filter((p) => p.slug !== currentPost.slug).slice(0, 3);
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ page: 'blogs' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('All Articles', 'सभी लेख')}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopyShareLink(currentPost.slug)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1B4D89] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? t('Link Copied', 'लिंक कॉपी हुआ') : t('Share', 'शेयर करें')}
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate({ page: 'admin' })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-bold cursor-pointer"
              >
                <PenSquare className="w-3.5 h-3.5" />
                {t('Edit in Admin', 'एडमिन में संपादित करें')}
              </button>
            )}
          </div>
        </div>

        <article className="glass-card overflow-hidden">
          {currentPost.coverImageUrl && isValidBlogImageUrl(currentPost.coverImageUrl) && (
            <img
              src={currentPost.coverImageUrl}
              alt={currentPost.title}
              className="w-full h-56 sm:h-72 object-cover"
            />
          )}
          <div className="p-6 sm:p-10 space-y-6">
            <div className="space-y-3 border-b border-slate-200 dark:border-slate-700/70 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className={`px-2.5 py-0.5 rounded-full font-bold ${CAT_BADGE[currentPost.category]}`}>
                  {currentPost.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {currentPost.publishedDate}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {currentPost.readMinutes} min read
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <User className="w-3.5 h-3.5" />
                  {currentPost.author}
                </span>
              </div>
              <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight">
                {currentPost.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentPost.excerpt}
              </p>
            </div>

            <BlogMarkdownBody markdown={currentPost.contentMarkdown} />

            {currentPost.tags.length > 0 && (
              <div className="pt-5 border-t border-slate-200 dark:border-slate-700/70 flex flex-wrap items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                {currentPost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>

        {related.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#0C1322] dark:text-white">
              {t('More from SatyaRaj ONE Blog', 'अन्य महत्वपूर्ण लेख')}
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate({ page: 'blogs', blogSlug: item.slug })}
                  className="text-left glass-card p-4 hover:border-[#1B4D89] transition cursor-pointer space-y-2"
                >
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${CAT_BADGE[item.category]}`}>
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.readMinutes} min read · {item.publishedDate}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Listing View
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="glass-card p-6 sm:p-9 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B88A24] dark:text-[#E0B44A]">
            {t('SatyaRaj ONE Editorial', 'सत्यराज वन ब्लॉग व गाइड्स')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0C1322] dark:text-white leading-tight">
            {t('Exam Guides, Syllabuses & Education News', 'परीक्षा गाइड्स, सिलेबस और शिक्षा समाचार')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t(
              'Original articles written for Indian students — covering toughest exams, updated syllabus snapshots, strategy guides, and important educational updates.',
              'भारतीय छात्रों के लिए विशेष लेख — कठिन परीक्षाएँ, संपूर्ण सिलेबस, तैयारी रणनीति और महत्वपूर्ण शिक्षा अपडेट्स।',
            )}
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => navigate({ page: 'admin' })}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-bold hover:opacity-90 cursor-pointer shadow-md"
          >
            <PenSquare className="w-4 h-4" />
            {t('Write / Manage Blogs', 'नया ब्लॉग लिखें')}
          </button>
        )}
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCat('ALL')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
              selectedCat === 'ALL'
                ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                : 'bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            {t('All', 'सभी')} ({posts.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#1B4D89] text-white shadow-sm'
                  : 'bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1B4D89]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('Search blogs or exams...', 'ब्लॉग या परीक्षा खोजें...')}
            className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4D89]"
          />
        </div>
      </div>

      {/* Article Cards Grid */}
      {loading && posts.length === 0 ? (
        <div className="py-16 text-center text-sm text-slate-500">Loading articles...</div>
      ) : filteredPosts.length === 0 ? (
        <div className="glass-card p-10 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-base font-bold text-slate-900 dark:text-white">
            No matching articles found.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search or choosing a different category.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => navigate({ page: 'blogs', blogSlug: post.slug })}
              className="text-left glass-card overflow-hidden flex flex-col hover:border-[#1B4D89] hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              {post.coverImageUrl && isValidBlogImageUrl(post.coverImageUrl) ? (
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="w-full h-44 object-cover"
                />
              ) : (
                <div className="w-full h-3 bg-gradient-to-r from-[#0C1322] via-[#1B4D89] to-[#B88A24]" />
              )}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold ${CAT_BADGE[post.category]}`}>
                      {post.category}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                      {post.readMinutes} min read
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#0C1322] dark:text-white leading-snug group-hover:text-[#1B4D89] dark:group-hover:text-[#E0B44A] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{post.publishedDate}</span>
                  <span className="font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                    {t('Read Article →', 'पूरा पढ़ें →')}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
