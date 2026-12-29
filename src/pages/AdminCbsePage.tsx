import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Loader2,
  Lock,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  CbseLanguage,
  CbseStream,
  CbseSyllabusRecord,
  SAMPLE_SYLLABUS_JSON,
  buildChapterDocId,
  buildSyllabusDocId,
  generateAndCacheChapterContent,
  listAllCbseSyllabus,
  listCachedChapterContentIds,
  upsertCbseSyllabusSubject,
} from '@/lib/cbseCmsService';
import { useAuth } from '@/contexts/AuthContext';
import { RouteState } from '@/types/platform';

interface BulkSubjectJson {
  subjectCode?: string;
  subjectName: string;
  subjectNameHi?: string;
  stream?: CbseStream;
  chapters: Array<{
    id?: string;
    number?: number;
    title: string;
    topics: string[];
  }>;
}

export function AdminCbsePage({
  navigate,
  onOpenAuth,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, isAdmin, authReady } = useAuth();

  const [classLevel, setClassLevel] = useState<number>(12);
  const [defaultStream, setDefaultStream] = useState<CbseStream>('science');
  const [jsonInput, setJsonInput] = useState<string>(SAMPLE_SYLLABUS_JSON);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Uploaded subjects & batch pre-generation state
  const [subjects, setSubjects] = useState<CbseSyllabusRecord[]>([]);
  const [cachedIds, setCachedIds] = useState<Set<string>>(new Set());
  const [loadingList, setLoadingList] = useState(false);

  const [preGenLang, setPreGenLang] = useState<CbseLanguage>('en');
  const [preGenerating, setPreGenerating] = useState(false);
  const [preGenLog, setPreGenLog] = useState<string[]>([]);
  const [preGenProgress, setPreGenProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 0,
  });

  const refreshCatalog = async () => {
    setLoadingList(true);
    try {
      const [subs, ids] = await Promise.all([
        listAllCbseSyllabus(),
        listCachedChapterContentIds(),
      ]);
      setSubjects(subs);
      setCachedIds(ids);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      refreshCatalog();
    }
  }, [isAdmin]);

  const handleBulkUpload = async () => {
    setErrorMsg(null);
    setStatusMsg(null);

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonInput);
    } catch {
      setErrorMsg('Invalid JSON syntax. Please check commas, quotes, and brackets.');
      return;
    }

    if (!Array.isArray(parsed) || parsed.length === 0) {
      setErrorMsg('Input must be a non-empty JSON array of subjects.');
      return;
    }

    setUploading(true);
    let uploadedCount = 0;

    try {
      for (const raw of parsed as BulkSubjectJson[]) {
        if (!raw || typeof raw.subjectName !== 'string' || !Array.isArray(raw.chapters) || raw.chapters.length === 0) {
          throw new Error('Each subject must include "subjectName" and a non-empty "chapters" array.');
        }
        const resolvedStream: CbseStream =
          classLevel >= 11 ? (raw.stream || defaultStream) : 'none';
        const syllabusId = buildSyllabusDocId(classLevel, resolvedStream, raw.subjectName);

        await upsertCbseSyllabusSubject(
          {
            syllabusId,
            classLevel,
            stream: resolvedStream,
            subjectCode: String(raw.subjectCode || '').slice(0, 24),
            subjectName: raw.subjectName.trim(),
            subjectNameHi: raw.subjectNameHi?.trim(),
            chapters: raw.chapters.map((ch, idx) => ({
              id: ch.id || `${syllabusId}_ch${ch.number || idx + 1}`,
              number: ch.number || idx + 1,
              title: ch.title.trim(),
              topics: Array.isArray(ch.topics) ? ch.topics.map(String) : [],
            })),
          },
          firebaseUser?.email || 'admin',
        );
        uploadedCount += 1;
      }

      setStatusMsg(
        `Successfully uploaded ${uploadedCount} subject(s) for Class ${classLevel} into Firestore collection cbse_syllabus.`,
      );
      await refreshCatalog();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Bulk upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handlePreGenerateAll = async () => {
    if (!firebaseUser) return;
    setErrorMsg(null);
    setPreGenLog([]);

    const targetChapters: Array<{
      classLevel: number;
      stream: CbseStream;
      subjectName: string;
      chapterTitle: string;
      topics: string[];
      docId: string;
    }> = [];

    for (const sub of subjects) {
      if (sub.classLevel !== classLevel) continue;
      for (const ch of sub.chapters) {
        const docId = buildChapterDocId(
          sub.classLevel,
          sub.stream,
          sub.subjectName,
          ch.title,
          preGenLang,
        );
        if (!cachedIds.has(docId)) {
          targetChapters.push({
            classLevel: sub.classLevel,
            stream: sub.stream,
            subjectName: sub.subjectName,
            chapterTitle: ch.title,
            topics: ch.topics,
            docId,
          });
        }
      }
    }

    if (targetChapters.length === 0) {
      setStatusMsg(
        `All uploaded chapters for Class ${classLevel} (${preGenLang.toUpperCase()}) are already cached in Firestore!`,
      );
      return;
    }

    setPreGenerating(true);
    setPreGenProgress({ done: 0, total: targetChapters.length });

    let done = 0;
    for (const item of targetChapters) {
      try {
        setPreGenLog((prev) => [
          `Generating: Class ${item.classLevel} ${item.subjectName} — ${item.chapterTitle} (${preGenLang.toUpperCase()})…`,
          ...prev,
        ]);
        await generateAndCacheChapterContent({
          classLevel: item.classLevel,
          stream: item.stream,
          subjectName: item.subjectName,
          chapterTitle: item.chapterTitle,
          topics: item.topics,
          language: preGenLang,
          firebaseUid: firebaseUser.uid,
          isEmailVerified: Boolean(firebaseUser.emailVerified),
          isAdmin: true,
          forceRegenerate: false,
        });
        setCachedIds((prev) => new Set(prev).add(item.docId));
        setPreGenLog((prev) => [
          `✓ Cached: ${item.subjectName} — ${item.chapterTitle}`,
          ...prev,
        ]);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Generation error';
        setPreGenLog((prev) => [
          `✗ Failed: ${item.subjectName} — ${item.chapterTitle} (${msg})`,
          ...prev,
        ]);
      }
      done += 1;
      setPreGenProgress({ done, total: targetChapters.length });
    }

    setPreGenerating(false);
    setStatusMsg(
      `Batch pre-generation finished: processed ${done} chapter(s) for Class ${classLevel} (${preGenLang.toUpperCase()}).`,
    );
  };

  if (!authReady) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#1B4D89]" />
      </div>
    );
  }

  // Protected Admin Gate
  if (!firebaseUser || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <Lock className="w-10 h-10 mx-auto text-[#B88A24] dark:text-[#E0B44A]" />
        <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
          Protected Admin Route (/admin-cbse)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Only verified SatyaRaj ONE administrators can bulk-upload records to{' '}
          <code className="font-mono">cbse_syllabus</code> or run batch pre-generation into{' '}
          <code className="font-mono">chapter_content</code>.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {!firebaseUser ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold cursor-pointer"
            >
              Sign In as Admin
            </button>
          ) : (
            <p className="text-xs text-red-600 dark:text-red-400">
              Signed in as {firebaseUser.email} — this account does not have admin privileges.
            </p>
          )}
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse-cms' })}
            className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer"
          >
            Open Student CBSE Workspace
          </button>
        </div>
      </div>
    );
  }

  const classSubjects = subjects.filter((s) => s.classLevel === classLevel);
  const totalClassChapters = classSubjects.reduce((sum, s) => sum + s.chapters.length, 0);
  const cachedClassChapters = classSubjects.reduce(
    (sum, s) =>
      sum +
      s.chapters.filter((ch) =>
        cachedIds.has(buildChapterDocId(s.classLevel, s.stream, s.subjectName, ch.title, preGenLang)),
      ).length,
    0,
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <button
            type="button"
            onClick={() => navigate({ page: 'cbse-cms' })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to CBSE Smart Workspace
          </button>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
            Admin Syllabus Bulk Uploader
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Route <code className="font-mono">/admin-cbse</code> · Signed in as{' '}
            <strong>{firebaseUser.email}</strong>
          </p>
        </div>
      </div>

      {statusMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-800 dark:text-red-300">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Bulk JSON Uploader */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
              1. Bulk Upload JSON to <code className="font-mono text-lg">cbse_syllabus</code>
            </h2>
            <button
              type="button"
              onClick={() => setJsonInput(SAMPLE_SYLLABUS_JSON)}
              className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
            >
              Load Sample JSON
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Target CBSE Class
              </label>
              <select
                value={classLevel}
                onChange={(e) => setClassLevel(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Class {lvl}
                  </option>
                ))}
              </select>
            </div>

            {classLevel >= 11 && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Default Stream (if omitted in JSON)
                </label>
                <select
                  value={defaultStream}
                  onChange={(e) => setDefaultStream(e.target.value as CbseStream)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                >
                  <option value="science">Science</option>
                  <option value="commerce">Commerce</option>
                  <option value="humanities">Humanities</option>
                </select>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Subjects / Chapters / Topics JSON Array
            </label>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              rows={15}
              spellCheck={false}
              className="w-full font-mono text-xs p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[#0C1322] dark:text-slate-100 leading-relaxed"
            />
          </div>

          <button
            type="button"
            disabled={uploading}
            onClick={handleBulkUpload}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold hover:bg-[#1B4D89] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {uploading ? 'Uploading to Firestore…' : `Upload Class ${classLevel} Syllabus`}
          </button>
        </section>

        {/* Batch Pre-Generation Panel */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
              2. Pre-Generate All Chapters
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Batch-fill missing <code className="font-mono">chapter_content</code> docs for Class{' '}
              <strong>{classLevel}</strong> before students visit.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 tabular-nums">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Uploaded Subjects (Class {classLevel})</p>
              <p className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
                {classSubjects.length}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Cached ({preGenLang.toUpperCase()})</p>
              <p className="font-editorial text-2xl font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {cachedClassChapters}/{totalClassChapters}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              Generation Language:
            </span>
            <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 p-0.5">
              {(['en', 'hi'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setPreGenLang(l)}
                  className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                    preGenLang === l
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {l === 'en' ? 'English' : 'हिन्दी'}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={preGenerating || classSubjects.length === 0}
            onClick={handlePreGenerateAll}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1B4D89] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-45 cursor-pointer"
          >
            {preGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {preGenerating
              ? `Generating (${preGenProgress.done}/${preGenProgress.total})…`
              : `Pre-Generate All Chapters (Class ${classLevel})`}
          </button>

          {preGenLog.length > 0 && (
            <div className="bg-slate-950 text-slate-200 rounded-xl p-3.5 max-h-52 overflow-y-auto font-mono text-[11px] space-y-1">
              {preGenLog.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> Uploaded Records ({subjects.length})
              </h3>
              <button
                type="button"
                onClick={refreshCatalog}
                className="text-xs text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
              >
                {loadingList ? 'Refreshing…' : 'Refresh'}
              </button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto text-xs">
              {subjects.map((sub) => (
                <div
                  key={sub.syllabusId}
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0C1322] dark:text-white truncate">
                      Class {sub.classLevel} · {sub.subjectName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {sub.stream !== 'none' ? `${sub.stream} · ` : ''}
                      {sub.chapters.length} chapter(s)
                    </p>
                  </div>
                </div>
              ))}
              {subjects.length === 0 && (
                <p className="text-xs text-slate-500 py-3">
                  No custom subjects uploaded yet. Paste JSON and click Upload to populate{' '}
                  <code className="font-mono">cbse_syllabus</code>.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
