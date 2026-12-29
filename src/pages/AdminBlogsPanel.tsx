import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  Loader2,
  PenSquare,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BlogCategory,
  BlogPost,
  deleteBlogPostAdmin,
  fetchBlogPosts,
  saveBlogPostAdmin,
  slugifyBlogTitle,
} from '@/data/blogsData';
import { BlogMarkdownBody } from '@/pages/BlogsPage';
import { RoutePath, StudyLanguage } from '@/types/platform';

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: 'Toughest Exams' as BlogCategory,
  author: 'SatyaRaj ONE Editorial',
  language: 'en' as StudyLanguage,
  coverImageUrl: '',
  tagsInput: '',
  excerpt: '',
  contentMarkdown: `## Introduction\n\nWrite your article here. Use **bold text**, bullet lists, and tables to make it super helpful for students.\n\n## Key Highlights\n\n- Point 1\n- Point 2\n- Point 3\n\n> Pro tip: Add a crisp takeaway quote here!`,
  publishedDate: new Date().toISOString().slice(0, 10),
  status: 'approved' as 'approved' | 'draft',
};

export function AdminBlogsPanel({
  adminEmail,
  onNavigate,
}: {
  adminEmail: string;
  onNavigate?: (path: RoutePath, opts?: { universalChapterId?: string }) => void;
}) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const reload = async () => {
    setLoading(true);
    const list = await fetchBlogPosts(true);
    setPosts(list);
    setLoading(false);
  };

  useEffect(() => {
    reload();
  }, []);

  const startNewPost = () => {
    setEditingSlug(null);
    setSlugTouched(false);
    setPreview(false);
    setStatusMsg(null);
    setErrorMsg(null);
    setForm({ ...EMPTY_FORM, publishedDate: new Date().toISOString().slice(0, 10) });
  };

  const loadForEdit = (post: BlogPost) => {
    setEditingSlug(post.slug);
    setSlugTouched(true);
    setPreview(false);
    setStatusMsg(null);
    setErrorMsg(null);
    setForm({
      title: post.title,
      slug: post.slug,
      category: post.category,
      author: post.author,
      language: post.language,
      coverImageUrl: post.coverImageUrl,
      tagsInput: post.tags.join(', '),
      excerpt: post.excerpt,
      contentMarkdown: post.contentMarkdown,
      publishedDate: post.publishedDate,
      status: post.status,
    });
  };

  const appendSnippet = (snippet: string) => {
    setForm((prev) => ({
      ...prev,
      contentMarkdown: `${prev.contentMarkdown}\n${snippet}`,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.contentMarkdown.trim()) {
      setErrorMsg('Please enter both a Blog Title and Article Content.');
      return;
    }
    setSaving(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const saved = await saveBlogPostAdmin(
        {
          slug: form.slug || form.title,
          title: form.title,
          excerpt: form.excerpt,
          contentMarkdown: form.contentMarkdown,
          category: form.category,
          author: form.author,
          language: form.language,
          tags: form.tagsInput
            .split(',')
            .map((x) => x.trim())
            .filter(Boolean),
          coverImageUrl: form.coverImageUrl,
          publishedDate: form.publishedDate,
          status: form.status,
        },
        adminEmail,
      );
      setEditingSlug(saved.slug);
      setSlugTouched(true);
      setStatusMsg(
        saved.status === 'approved'
          ? `Published! Live at /blogs/${saved.slug}`
          : `Saved as Draft (/blogs/${saved.slug})`,
      );
      await reload();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save blog post.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (post.source !== 'firestore') {
      setErrorMsg('Starter blog cannot be deleted until edited & saved. Edit its title/content to replace it.');
      return;
    }
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await deleteBlogPostAdmin(post.id);
      if (editingSlug === post.slug) startNewPost();
      setStatusMsg(`Deleted "${post.title}".`);
      await reload();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete blog post.');
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Left: Existing Blogs List */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#0C1322] dark:text-white">
              Your Blogs ({posts.length})
            </h2>
            <button
              type="button"
              onClick={startNewPost}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-[11px] font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Blog
            </button>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('blogs')}
              className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Public Blog Page (/blogs)
            </button>
          )}

          {loading ? (
            <div className="py-8 flex justify-center text-slate-400">
              <Loader2 className="w-5 h-5 animate-spin" />
            </div>
          ) : (
            <ul className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {posts.map((post) => {
                const active = editingSlug === post.slug;
                return (
                  <li
                    key={post.id}
                    className={`p-3 rounded-xl border transition ${
                      active
                        ? 'border-[#1B4D89] bg-indigo-50/60 dark:bg-indigo-950/30'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold mb-1">
                      <span className="text-[#1B4D89] dark:text-[#E0B44A]">{post.category}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded ${
                          post.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {post.status === 'approved' ? 'Live' : 'Draft'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                      {post.title}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="text-[10px] text-slate-500">
                        {post.publishedDate} · {post.source === 'starter' ? 'Starter' : 'Custom'}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => loadForEdit(post)}
                          className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1B4D89] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <PenSquare className="w-3 h-3" />
                          Edit
                        </button>
                        {post.source === 'firestore' && (
                          <button
                            type="button"
                            onClick={() => handleDelete(post)}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                            aria-label="Delete blog"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>

      {/* Right: Blog Editor & Live Preview */}
      <form
        onSubmit={handleSave}
        className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#0C1322] dark:text-white">
              {editingSlug ? `Editing: ${editingSlug}` : 'Write New Blog Post'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Publish custom articles on toughest exams, syllabuses, strategy, or education news.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1B4D89] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {preview ? 'Back to Editor' : 'Live Preview'}
          </button>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Blog Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => {
                const nextTitle = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  title: nextTitle,
                  slug: slugTouched ? prev.slug : slugifyBlogTitle(nextTitle),
                }));
              }}
              placeholder="e.g., Top 10 Toughest Exams in India (2026–27)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              URL Slug
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setForm((prev) => ({ ...prev, slug: slugifyBlogTitle(e.target.value) }));
              }}
              placeholder="top-10-toughest-exams"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value as BlogCategory }))}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            >
              {BLOG_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Author Name
            </label>
            <input
              type="text"
              value={form.author}
              onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Language
              </label>
              <select
                value={form.language}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, language: e.target.value as StudyLanguage }))
                }
                className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="hinglish">Hinglish</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Publish Date
              </label>
              <input
                type="date"
                value={form.publishedDate}
                onChange={(e) => setForm((prev) => ({ ...prev, publishedDate: e.target.value }))}
                className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={form.tagsInput}
              onChange={(e) => setForm((prev) => ({ ...prev, tagsInput: e.target.value }))}
              placeholder="UPSC, Syllabus, 2026"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Cover Image URL (optional, https://)
            </label>
            <input
              type="url"
              value={form.coverImageUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, coverImageUrl: e.target.value }))}
              placeholder="https://..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Short Summary / Excerpt
            </label>
            <input
              type="text"
              value={form.excerpt}
              onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
              placeholder="1–2 sentence preview shown on the blog card..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Content Editor or Live Preview */}
        {preview ? (
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 min-h-[260px]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Student Reading Preview
            </p>
            <BlogMarkdownBody markdown={form.contentMarkdown} />
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Article Content (Markdown) *
              </label>
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    ['H2', '\n## Heading\n'],
                    ['Bold', ' **important text** '],
                    ['List', '\n- Item 1\n- Item 2\n'],
                    ['Quote', '\n> Key takeaway for students.\n'],
                    ['Table', '\n| Exam | Body | Marking |\n| --- | --- | --- |\n| JEE Main | NTA | +4 / -1 |\n'],
                    ['Link', ' [Official Portal](https://upsc.gov.in) '],
                  ] as const
                ).map(([label, snip]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => appendSnippet(snip)}
                    className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    + {label}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={12}
              value={form.contentMarkdown}
              onChange={(e) => setForm((prev) => ({ ...prev, contentMarkdown: e.target.value }))}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-mono text-slate-900 dark:text-white leading-relaxed"
              required
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Status:</label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, status: e.target.value as 'approved' | 'draft' }))
              }
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-white"
            >
              <option value="approved">Published (Visible to All)</option>
              <option value="draft">Draft (Admin Only)</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4D89] hover:bg-[#153e70] disabled:opacity-50 text-white text-xs sm:text-sm font-bold cursor-pointer shadow-md"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {form.status === 'approved' ? 'Publish Blog' : 'Save Draft'}
          </button>
        </div>
      </form>
    </div>
  );
}
