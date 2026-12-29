import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  Loader2,
  RefreshCw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { generateEditorialBlueprint500 } from '@/data/editorialBlueprint500';
import {
  deleteEditorialRegistryItem,
  exportEditorialRegistryCsv,
  listEditorialRegistryItems,
  saveEditorialRegistryItem,
  seedEditorialBlueprintBatched,
} from '@/lib/editorialRegistryService';
import {
  EditorialContentType,
  EditorialDraftStatus,
  EditorialFactCheckStatus,
  EditorialPriority,
  EditorialPublicationStatus,
  EditorialRegistryItem,
  EditorialSearchIntent,
  QUALITY_GATE_ITEMS,
  allQualityGatesPassed,
  countPassedQualityGates,
} from '@/types/editorial';
import { RouteState } from '@/types/platform';

const PAGE_SIZE = 25;

export function AdminEditorialRegistryPanel({
  adminEmail,
  onNavigateRoute,
}: {
  adminEmail: string;
  onNavigateRoute?: (next: RouteState) => void;
}) {
  const [items, setItems] = useState<EditorialRegistryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedProgress, setSeedProgress] = useState<{ saved: number; total: number } | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filters & pagination
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | EditorialContentType>('all');
  const [examFilter, setExamFilter] = useState('ALL');
  const [pubFilter, setPubFilter] = useState<'all' | EditorialPublicationStatus>('all');
  const [pageIdx, setPageIdx] = useState(0);

  // Editor drawer state
  const [editing, setEditing] = useState<EditorialRegistryItem | null>(null);
  const [secondaryInput, setSecondaryInput] = useState('');
  const [sourcesInput, setSourcesInput] = useState('');
  const [relatedInput, setRelatedInput] = useState('');

  const loadRegistry = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await listEditorialRegistryItems();
      setItems(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load editorial registry from Firestore.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegistry();
  }, []);

  const handleSeedBlueprint = async () => {
    setSeeding(true);
    setStatusMsg(null);
    setErrorMsg(null);
    setSeedProgress({ saved: 0, total: 500 });
    try {
      const blueprint = generateEditorialBlueprint500();
      const res = await seedEditorialBlueprintBatched(blueprint, adminEmail, (saved, total) => {
        setSeedProgress({ saved, total });
      });
      setStatusMsg(
        `Blueprint initialized: ${res.created} new slots created, ${res.skipped} existing records preserved untouched.`,
      );
      await loadRegistry();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to initialize 500-slot blueprint.');
    } finally {
      setSeeding(false);
      setSeedProgress(null);
    }
  };

  const openEditor = (item: EditorialRegistryItem) => {
    setEditing({
      ...item,
      qualityChecks: { ...item.qualityChecks },
    });
    setSecondaryInput(item.secondaryKeywords.join(', '));
    setSourcesInput(item.officialSources.join('\n'));
    setRelatedInput(item.relatedArticleIds.join(', '));
    setErrorMsg(null);
    setStatusMsg(null);
  };

  // Duplicate detection against all other registry items
  const duplicateAlerts = useMemo(() => {
    if (!editing) return [];
    const alerts: string[] = [];
    const kw = editing.primaryKeyword.trim().toLowerCase();
    const url = editing.suggestedUrl.trim().toLowerCase();
    for (const other of items) {
      if (other.blogId === editing.blogId) continue;
      if (kw && other.primaryKeyword.trim().toLowerCase() === kw) {
        alerts.push(`Duplicate primary keyword already used in ${other.blogId} (${other.articleTitle}).`);
      }
      if (url && other.suggestedUrl.trim().toLowerCase() === url) {
        alerts.push(`Duplicate suggested URL already assigned to ${other.blogId}.`);
      }
    }
    return alerts;
  }, [editing, items]);

  const handleSaveEdit = async () => {
    if (!editing) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const prepared: EditorialRegistryItem = {
        ...editing,
        secondaryKeywords: secondaryInput.split(',').map((s) => s.trim()).filter(Boolean),
        officialSources: sourcesInput.split(/\n|,/).map((s) => s.trim()).filter(Boolean),
        relatedArticleIds: relatedInput.split(',').map((s) => s.trim()).filter(Boolean),
        lastUpdated: new Date().toISOString().slice(0, 10),
      };
      const saved = await saveEditorialRegistryItem(prepared, adminEmail);
      setItems((prev) =>
        prev.some((x) => x.blogId === saved.blogId)
          ? prev.map((x) => (x.blogId === saved.blogId ? saved : x))
          : [...prev, saved].sort((a, b) => a.blogId.localeCompare(b.blogId)),
      );
      setEditing(null);
      setStatusMsg(`Saved ${saved.blogId} (${saved.publicationStatus}).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save editorial record.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (blogId: string) => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await deleteEditorialRegistryItem(blogId);
      setItems((prev) => prev.filter((x) => x.blogId !== blogId));
      if (editing?.blogId === blogId) setEditing(null);
      setStatusMsg(`Deleted slot ${blogId}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to delete slot.');
    }
  };

  const examOptions = useMemo(() => {
    const uniq = Array.from(new Set(items.map((x) => x.examName))).sort();
    return ['ALL', ...uniq];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (typeFilter !== 'all' && it.contentType !== typeFilter) return false;
      if (examFilter !== 'ALL' && it.examName !== examFilter) return false;
      if (pubFilter !== 'all' && it.publicationStatus !== pubFilter) return false;
      if (!q) return true;
      return (
        it.blogId.toLowerCase().includes(q) ||
        it.articleTitle.toLowerCase().includes(q) ||
        it.primaryKeyword.toLowerCase().includes(q) ||
        it.examName.toLowerCase().includes(q) ||
        it.suggestedUrl.toLowerCase().includes(q)
      );
    });
  }, [items, query, typeFilter, examFilter, pubFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(pageIdx, pageCount - 1);
  const visibleRows = filtered.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  // Real summary KPIs computed directly from loaded Firestore data
  const stats = useMemo(() => {
    const published = items.filter((x) => x.publicationStatus === 'published').length;
    const verified = items.filter((x) => x.factCheckStatus === 'verified').length;
    const evergreen = items.filter((x) => x.contentType === 'evergreen').length;
    const news = items.filter((x) => x.contentType === 'news').length;
    return { total: items.length, published, verified, evergreen, news };
  }, [items]);

  const canPublishEditing =
    editing &&
    allQualityGatesPassed(editing.qualityChecks) &&
    editing.factCheckStatus === 'verified' &&
    sourcesInput.split(/\n|,/).map((s) => s.trim()).filter(Boolean).length > 0;

  return (
    <div className="space-y-6">
      {/* Top Action Bar & KPI Summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <h2 className="font-editorial text-2xl font-bold text-[#0C1322] dark:text-white">
            Master Editorial Database (500-Slot Registry)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Tracks all 16 editorial fields, prevents duplicate keywords/URLs, and enforces the 7-point human approval gate before publishing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSeedBlueprint}
            disabled={seeding}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D89] text-white text-xs font-semibold hover:bg-[#143B6B] disabled:opacity-60 cursor-pointer"
          >
            {seeding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5" />}
            {items.length >= 500 ? 'Sync Missing Slots' : 'Initialize 500-Slot Blueprint'}
          </button>
          <button
            type="button"
            onClick={() => exportEditorialRegistryCsv(filtered.length > 0 ? filtered : items)}
            disabled={items.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0C1322] dark:text-slate-100 disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={loadRegistry}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
            title="Reload from Firestore"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Real Progress during explicit seeding */}
      {seedProgress && (
        <div className="rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/30 p-3 text-xs text-[#1B4D89] dark:text-blue-200 tabular-nums">
          Saving blueprint to Firestore: {seedProgress.saved} / {seedProgress.total} slots...
        </div>
      )}

      {statusMsg && (
        <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs text-emerald-800 dark:text-emerald-300">
          {statusMsg}
        </div>
      )}

      {errorMsg && (
        <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 p-3 text-xs text-rose-800 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Tabular Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 tabular-nums">
        {[
          { label: 'Total Tracked Slots', val: stats.total },
          { label: 'Published', val: stats.published },
          { label: 'Fact-Verified', val: stats.verified },
          { label: 'Evergreen Guides', val: stats.evergreen },
          { label: 'News / Updates', val: stats.news },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
            <p className="text-2xl font-mono font-bold text-[#0C1322] dark:text-white mt-1">{kpi.val}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      {items.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPageIdx(0);
              }}
              placeholder="Search Blog ID, keyword, title or URL..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            />
          </div>

          <select
            value={examFilter}
            onChange={(e) => {
              setExamFilter(e.target.value);
              setPageIdx(0);
            }}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
          >
            {examOptions.map((ex) => (
              <option key={ex} value={ex}>
                {ex === 'ALL' ? 'All Exams' : ex}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as 'all' | EditorialContentType);
              setPageIdx(0);
            }}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
          >
            <option value="all">Evergreen + News</option>
            <option value="evergreen">Evergreen Only</option>
            <option value="news">Current News Only</option>
          </select>

          <select
            value={pubFilter}
            onChange={(e) => {
              setPubFilter(e.target.value as 'all' | EditorialPublicationStatus);
              setPageIdx(0);
            }}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
          >
            <option value="all">All Publication States</option>
            <option value="published">Published</option>
            <option value="ready">Ready</option>
            <option value="not_started">Not Started</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      )}

      {/* Registry Table / Empty State */}
      {loading ? (
        <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading Editorial Registry...
        </div>
      ) : items.length === 0 ? (
        <div className="py-14 px-6 text-center space-y-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
          <Database className="w-8 h-8 text-[#1B4D89] dark:text-[#E0B44A] mx-auto" />
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-base font-bold text-[#0C1322] dark:text-white">
              Your 500-Slot Editorial Registry Is Ready to Initialize
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Click below once to populate Firestore with 500 deduplicated slots — including your 12 live bilingual SSC CGL cluster guides pre-marked Published &amp; Verified.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSeedBlueprint}
            disabled={seeding}
            className="px-5 py-2.5 rounded-lg bg-[#1B4D89] text-white text-sm font-semibold hover:bg-[#143B6B] cursor-pointer"
          >
            Initialize 500-Slot Blueprint
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
            <table className="w-full text-left text-xs border-collapse min-w-[920px] tabular-nums">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-3 font-semibold">Blog ID</th>
                  <th className="py-3 px-3 font-semibold">Exam / Type</th>
                  <th className="py-3 px-3 font-semibold">Title &amp; Primary Keyword</th>
                  <th className="py-3 px-3 font-semibold">Priority</th>
                  <th className="py-3 px-3 font-semibold">Quality Gates</th>
                  <th className="py-3 px-3 font-semibold">Fact-Check</th>
                  <th className="py-3 px-3 font-semibold">Status</th>
                  <th className="py-3 px-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {visibleRows.map((row) => {
                  const gates = countPassedQualityGates(row.qualityChecks);
                  return (
                    <tr key={row.blogId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-2.5 px-3 font-mono font-semibold text-[#0C1322] dark:text-white whitespace-nowrap">
                        {row.blogId}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-600 dark:text-slate-300">
                        <div className="font-medium text-[#0C1322] dark:text-slate-100">{row.examName}</div>
                        <div className="text-[11px] capitalize text-slate-500">{row.contentType}</div>
                      </td>
                      <td className="py-2.5 px-3 max-w-[300px]">
                        <div className="font-medium text-[#0C1322] dark:text-white truncate">{row.articleTitle}</div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {row.primaryKeyword} · <span className="font-mono">{row.suggestedUrl}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 capitalize text-slate-700 dark:text-slate-300">{row.priority}</td>
                      <td className="py-2.5 px-3 font-mono">
                        <span className={gates === 7 ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-600 dark:text-slate-400'}>
                          {gates}/7
                        </span>
                      </td>
                      <td className="py-2.5 px-3 capitalize text-slate-700 dark:text-slate-300">
                        {row.factCheckStatus.replace('_', ' ')}
                      </td>
                      <td className="py-2.5 px-3 capitalize">
                        <span className={row.publicationStatus === 'published' ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-600 dark:text-slate-400'}>
                          {row.publicationStatus.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditor(row)}
                          className="text-[#1B4D89] dark:text-[#E0B44A] font-semibold hover:underline cursor-pointer"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            <span>
              Showing {safePage * PAGE_SIZE + 1}–{Math.min((safePage + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage === 0}
                onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <span>
                Page {safePage + 1} / {pageCount}
              </span>
              <button
                type="button"
                disabled={safePage >= pageCount - 1}
                onClick={() => setPageIdx((p) => Math.min(pageCount - 1, p + 1))}
                className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Review & Edit Modal Drawer */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-end">
          <div className="w-full max-w-2xl h-full bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 overflow-y-auto p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="font-mono text-xs text-[#1B4D89] dark:text-[#E0B44A] font-semibold">
                  {editing.blogId} · Last Updated {editing.lastUpdated}
                </p>
                <h3 className="font-editorial text-xl font-bold text-[#0C1322] dark:text-white mt-0.5">
                  Edit Slot &amp; Quality-Gate Approval
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {duplicateAlerts.length > 0 && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                <div className="flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Duplicate Topic Guardrail Warning
                </div>
                {duplicateAlerts.map((a) => (
                  <p key={a}>{a}</p>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Article Title</span>
                <input
                  value={editing.articleTitle}
                  onChange={(e) => setEditing({ ...editing, articleTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Category</span>
                <input
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Exam Name</span>
                <input
                  value={editing.examName}
                  onChange={(e) => setEditing({ ...editing, examName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Primary Keyword</span>
                <input
                  value={editing.primaryKeyword}
                  onChange={(e) => setEditing({ ...editing, primaryKeyword: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Suggested URL</span>
                <input
                  value={editing.suggestedUrl}
                  onChange={(e) => setEditing({ ...editing, suggestedUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Secondary Keywords (comma-separated)</span>
                <input
                  value={secondaryInput}
                  onChange={(e) => setSecondaryInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Search Intent</span>
                <select
                  value={editing.searchIntent}
                  onChange={(e) => setEditing({ ...editing, searchIntent: e.target.value as EditorialSearchIntent })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="informational">Informational</option>
                  <option value="navigational">Navigational</option>
                  <option value="transactional">Transactional</option>
                  <option value="commercial">Commercial</option>
                  <option value="comparative">Comparative</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Priority &amp; Type</span>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={editing.priority}
                    onChange={(e) => setEditing({ ...editing, priority: e.target.value as EditorialPriority })}
                    className="px-2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <select
                    value={editing.contentType}
                    onChange={(e) => setEditing({ ...editing, contentType: e.target.value as EditorialContentType })}
                    className="px-2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  >
                    <option value="evergreen">Evergreen</option>
                    <option value="news">Current News</option>
                  </select>
                </div>
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Official Research Sources (one URL per line)</span>
                <textarea
                  rows={2}
                  value={sourcesInput}
                  onChange={(e) => setSourcesInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Related Article IDs (comma-separated, e.g. SR1-001, SR1-005)</span>
                <input
                  value={relatedInput}
                  onChange={(e) => setRelatedInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Draft Status</span>
                <select
                  value={editing.draftStatus}
                  onChange={(e) => setEditing({ ...editing, draftStatus: e.target.value as EditorialDraftStatus })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="slot">Slot</option>
                  <option value="planned">Planned</option>
                  <option value="outlined">Outlined</option>
                  <option value="drafted">Drafted</option>
                  <option value="in_review">In Review</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Fact-Check Status</span>
                <select
                  value={editing.factCheckStatus}
                  onChange={(e) => setEditing({ ...editing, factCheckStatus: e.target.value as EditorialFactCheckStatus })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="verified">Verified</option>
                  <option value="needs_update">Needs Update</option>
                </select>
              </label>

              {/* 7-Point Quality Gate */}
              <div className="sm:col-span-2 space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0C1322] dark:text-white">
                    7-Point Pre-Publish Quality Gate
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                    {countPassedQualityGates(editing.qualityChecks)}/7 Passed
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {QUALITY_GATE_ITEMS.map((g) => (
                    <label
                      key={g.key}
                      className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-[#1B4D89]"
                    >
                      <input
                        type="checkbox"
                        checked={editing.qualityChecks[g.key]}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            qualityChecks: {
                              ...editing.qualityChecks,
                              [g.key]: e.target.checked,
                            },
                          })
                        }
                        className="mt-0.5 accent-[#1B4D89] w-4 h-4 shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-xs text-[#0C1322] dark:text-white">{g.label}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{g.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Publication Status</span>
                <select
                  value={editing.publicationStatus}
                  onChange={(e) => setEditing({ ...editing, publicationStatus: e.target.value as EditorialPublicationStatus })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="not_started">Not Started</option>
                  <option value="ready">Ready for Approval</option>
                  <option value="published" disabled={!canPublishEditing}>
                    Published {canPublishEditing ? '' : '(requires 7/7 checks + Verified + Source)'}
                  </option>
                  <option value="archived">Archived</option>
                </select>
                {!canPublishEditing && (
                  <p className="text-[11px] text-amber-700 dark:text-amber-300">
                    Publishing is locked until all 7 quality checks pass, Fact-Check is Verified, and at least 1 official source URL is listed.
                  </p>
                )}
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Reviewer Notes</span>
                <textarea
                  rows={2}
                  value={editing.notes}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDelete(editing.blogId)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-rose-200 dark:border-rose-900 text-xs font-semibold text-rose-700 dark:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Slot
                </button>
                {editing.suggestedUrl.startsWith('/guides/ssc-cgl') && onNavigateRoute && (
                  <button
                    type="button"
                    onClick={() => {
                      const tail = editing.suggestedUrl.replace('/guides/', '');
                      onNavigateRoute({ page: 'exam-guide', guideSlug: tail });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Preview Live Guide
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-bold disabled:opacity-60 cursor-pointer"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Save Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
