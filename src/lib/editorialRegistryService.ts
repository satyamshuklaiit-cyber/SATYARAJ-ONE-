import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import {
  EditorialRegistryItem,
  allQualityGatesPassed,
  createEmptyQualityChecks,
} from '@/types/editorial';

const COLLECTION = 'editorial_registry';

function clampStr(v: string, max: number): string {
  return (v || '').trim().slice(0, max);
}

function clampList(arr: string[], maxItems: number, maxLen: number): string[] {
  return Array.from(
    new Set(
      (arr || [])
        .map((x) => (x || '').trim().slice(0, maxLen))
        .filter(Boolean),
    ),
  ).slice(0, maxItems);
}

function sanitizePayload(item: EditorialRegistryItem, adminEmail: string) {
  const safeId = item.blogId.toUpperCase().replace(/[^A-Z0-9_\-]/g, '').slice(0, 32);
  const safeUrl = (item.suggestedUrl || '/').trim();
  const normalizedUrl = (safeUrl.startsWith('/') ? safeUrl : `/${safeUrl}`).slice(0, 200);
  const sources = clampList(item.officialSources, 10, 240);
  const qc = {
    originality: Boolean(item.qualityChecks?.originality),
    facts: Boolean(item.qualityChecks?.facts),
    grammar: Boolean(item.qualityChecks?.grammar),
    seo: Boolean(item.qualityChecks?.seo),
    mobile: Boolean(item.qualityChecks?.mobile),
    internalLinks: Boolean(item.qualityChecks?.internalLinks),
    branding: Boolean(item.qualityChecks?.branding),
  };

  // Client-side guard matching Firestore rules verbatim
  const wantsPublished = item.publicationStatus === 'published';
  if (wantsPublished && (!allQualityGatesPassed(qc) || item.factCheckStatus !== 'verified' || sources.length === 0)) {
    throw new Error(
      'Cannot publish yet: complete all 7 quality checks, set Fact Check to Verified, and add at least 1 official source URL.',
    );
  }

  return {
    blogId: safeId,
    category: clampStr(item.category || 'General', 60),
    examName: clampStr(item.examName || 'General', 80),
    articleTitle: clampStr(item.articleTitle || 'Untitled Slot', 220),
    primaryKeyword: clampStr(item.primaryKeyword || 'keyword', 140),
    secondaryKeywords: clampList(item.secondaryKeywords, 12, 100),
    searchIntent: item.searchIntent,
    priority: item.priority,
    contentType: item.contentType,
    suggestedUrl: normalizedUrl,
    officialSources: sources,
    relatedArticleIds: clampList(item.relatedArticleIds, 12, 32),
    draftStatus: item.draftStatus,
    factCheckStatus: item.factCheckStatus,
    publicationStatus: item.publicationStatus,
    qualityChecks: qc,
    notes: clampStr(item.notes || '', 1500),
    lastUpdated: clampStr(item.lastUpdated || new Date().toISOString().slice(0, 10), 30),
    updatedBy: clampStr(adminEmail || 'SatyaRaj ONE Editorial Team', 160),
    updatedAt: serverTimestamp(),
  };
}

function docToItem(raw: Record<string, unknown>, id: string): EditorialRegistryItem {
  const qcRaw = (raw.qualityChecks as Record<string, unknown>) || {};
  const defaults = createEmptyQualityChecks();
  return {
    blogId: String(raw.blogId || id),
    category: String(raw.category || 'General'),
    examName: String(raw.examName || 'General'),
    articleTitle: String(raw.articleTitle || ''),
    primaryKeyword: String(raw.primaryKeyword || ''),
    secondaryKeywords: Array.isArray(raw.secondaryKeywords) ? raw.secondaryKeywords.map(String) : [],
    searchIntent: (raw.searchIntent as EditorialRegistryItem['searchIntent']) || 'informational',
    priority: (raw.priority as EditorialRegistryItem['priority']) || 'medium',
    contentType: (raw.contentType as EditorialRegistryItem['contentType']) || 'evergreen',
    suggestedUrl: String(raw.suggestedUrl || '/'),
    officialSources: Array.isArray(raw.officialSources) ? raw.officialSources.map(String) : [],
    relatedArticleIds: Array.isArray(raw.relatedArticleIds) ? raw.relatedArticleIds.map(String) : [],
    draftStatus: (raw.draftStatus as EditorialRegistryItem['draftStatus']) || 'slot',
    factCheckStatus: (raw.factCheckStatus as EditorialRegistryItem['factCheckStatus']) || 'pending',
    publicationStatus: (raw.publicationStatus as EditorialRegistryItem['publicationStatus']) || 'not_started',
    qualityChecks: {
      originality: typeof qcRaw.originality === 'boolean' ? qcRaw.originality : defaults.originality,
      facts: typeof qcRaw.facts === 'boolean' ? qcRaw.facts : defaults.facts,
      grammar: typeof qcRaw.grammar === 'boolean' ? qcRaw.grammar : defaults.grammar,
      seo: typeof qcRaw.seo === 'boolean' ? qcRaw.seo : defaults.seo,
      mobile: typeof qcRaw.mobile === 'boolean' ? qcRaw.mobile : defaults.mobile,
      internalLinks: typeof qcRaw.internalLinks === 'boolean' ? qcRaw.internalLinks : defaults.internalLinks,
      branding: typeof qcRaw.branding === 'boolean' ? qcRaw.branding : defaults.branding,
    },
    notes: String(raw.notes || ''),
    lastUpdated: String(raw.lastUpdated || new Date().toISOString().slice(0, 10)),
    updatedBy: String(raw.updatedBy || 'SatyaRaj ONE Editorial Team'),
  };
}

export async function getEditorialRegistryCount(): Promise<number> {
  try {
    const snap = await getCountFromServer(collection(db, COLLECTION));
    return snap.data().count;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, COLLECTION);
  }
}

/** Bounded admin load (max 500 docs) so duplicate checking & filtering stay fast and quota-safe. */
export async function listEditorialRegistryItems(): Promise<EditorialRegistryItem[]> {
  try {
    const q = query(collection(db, COLLECTION), orderBy(documentId()), limit(500));
    const snap = await getDocs(q);
    return snap.docs.map((d) => docToItem(d.data() as Record<string, unknown>, d.id));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, COLLECTION);
  }
}

export async function saveEditorialRegistryItem(
  item: EditorialRegistryItem,
  adminEmail: string,
): Promise<EditorialRegistryItem> {
  const payload = sanitizePayload(item, adminEmail);
  const path = `${COLLECTION}/${payload.blogId}`;
  try {
    await setDoc(doc(db, COLLECTION, payload.blogId), payload);
    return docToItem(payload as unknown as Record<string, unknown>, payload.blogId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteEditorialRegistryItem(blogId: string): Promise<void> {
  const path = `${COLLECTION}/${blogId}`;
  try {
    await deleteDoc(doc(db, COLLECTION, blogId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

/**
 * Explicitly triggered by admin only.
 * Writes missing blueprint slots in safe batches of 100 docs, never overwriting existing edited rows.
 */
export async function seedEditorialBlueprintBatched(
  blueprint: EditorialRegistryItem[],
  adminEmail: string,
  onProgress?: (saved: number, total: number) => void,
): Promise<{ created: number; skipped: number }> {
  try {
    const existingSnap = await getDocs(query(collection(db, COLLECTION), orderBy(documentId()), limit(500)));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));
    const toCreate = blueprint.filter((item) => !existingIds.has(item.blogId));

    const chunkSize = 100;
    let created = 0;
    for (let i = 0; i < toCreate.length; i += chunkSize) {
      const chunk = toCreate.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (const item of chunk) {
        const payload = sanitizePayload(item, adminEmail);
        batch.set(doc(db, COLLECTION, payload.blogId), payload);
      }
      await batch.commit();
      created += chunk.length;
      onProgress?.(created, toCreate.length);
    }

    return { created, skipped: blueprint.length - toCreate.length };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, COLLECTION);
  }
}

export function exportEditorialRegistryCsv(items: EditorialRegistryItem[]): void {
  const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
  const headers = [
    'Blog ID',
    'Category',
    'Exam Name',
    'Article Title',
    'Primary Keyword',
    'Secondary Keywords',
    'Search Intent',
    'Priority',
    'Evergreen / News',
    'Suggested URL',
    'Official Sources',
    'Related Article IDs',
    'Draft Status',
    'Fact-Check Status',
    'Publication Status',
    'Quality Gates Passed',
    'Last Updated',
    'Notes',
  ];
  const rows = items.map((it) => {
    const passed = Object.values(it.qualityChecks).filter(Boolean).length;
    return [
      it.blogId,
      it.category,
      it.examName,
      it.articleTitle,
      it.primaryKeyword,
      it.secondaryKeywords.join('; '),
      it.searchIntent,
      it.priority,
      it.contentType,
      it.suggestedUrl,
      it.officialSources.join('; '),
      it.relatedArticleIds.join('; '),
      it.draftStatus,
      it.factCheckStatus,
      it.publicationStatus,
      `${passed}/7`,
      it.lastUpdated,
      it.notes,
    ]
      .map((cell) => esc(String(cell)))
      .join(',');
  });

  const csv = [headers.map(esc).join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `satyarajone-editorial-registry-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
