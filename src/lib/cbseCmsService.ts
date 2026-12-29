import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { getSubjectsForClass } from '@/data/cbseSyllabus';
import { sanitizeId } from '@/types/platform';

export type CbseStream = 'none' | 'science' | 'commerce' | 'humanities';
export type CbseLanguage = 'en' | 'hi';

export interface CbseChapterEntry {
  id: string;
  number: number;
  title: string;
  topics: string[];
}

export interface CbseSyllabusRecord {
  syllabusId: string;
  classLevel: number;
  stream: CbseStream;
  subjectCode: string;
  subjectName: string;
  subjectNameHi?: string;
  chapters: CbseChapterEntry[];
  updatedBy: string;
  source: 'firestore' | 'starter';
}

export interface BriefNoteTopicCard {
  title: string;
  simpleExplanation: string;
  example: string;
  keyPoint: string;
}

export interface RevisionSheetData {
  formulasOrRules: string[];
  definitions: Array<{ term: string; meaning: string }>;
  importantDatesOrFacts: string[];
  keyTakeaways: string[];
}

export interface ImportantQuestionsData {
  mcqs: Array<{
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }>;
  assertionReason: Array<{
    assertion: string;
    reason: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }>;
  caseBased: Array<{
    caseStudy: string;
    subQuestions: Array<{ question: string; modelAnswer: string }>;
  }>;
  shortAnswers: Array<{
    marks: number;
    question: string;
    modelAnswer: string;
  }>;
  longAnswers: Array<{
    marks: number;
    question: string;
    modelAnswer: string;
  }>;
}

export interface PracticeQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
}

export interface ChapterContentPayload {
  chapterOverview: string;
  topics: BriefNoteTopicCard[];
  revisionSheet: RevisionSheetData;
  importantQuestions: ImportantQuestionsData;
  practiceQuiz: PracticeQuizItem[];
}

export interface ChapterContentRecord {
  docId: string;
  classLevel: number;
  stream: CbseStream;
  subjectName: string;
  chapterTitle: string;
  language: CbseLanguage;
  payload: ChapterContentPayload;
  topicsCount: number;
  questionsCount: number;
  createdBy: string;
  source: 'gemini' | 'admin';
  cacheLocation: 'firestore' | 'local';
  updatedAtMs: number;
}

const LOCAL_CACHE_PREFIX = 'sr1_chapter_cache_';

function slugifyPart(input: string, maxLen = 36): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, maxLen) || 'item';
}

export function buildSyllabusDocId(
  classLevel: number,
  stream: CbseStream,
  subjectName: string,
): string {
  const s = classLevel >= 11 ? stream : 'none';
  return sanitizeId(`c${classLevel}_${s}_${slugifyPart(subjectName, 44)}`);
}

export function buildChapterDocId(
  classLevel: number,
  stream: CbseStream,
  subjectName: string,
  chapterTitle: string,
  language: CbseLanguage,
): string {
  const s = classLevel >= 11 ? stream : 'none';
  // Add short deterministic hash of full chapterTitle to prevent collisions on long titles
  let hash = 0;
  const full = `${classLevel}|${s}|${subjectName}|${chapterTitle}|${language}`;
  for (let i = 0; i < full.length; i += 1) {
    hash = (hash * 31 + full.charCodeAt(i)) >>> 0;
  }
  const h = hash.toString(36).slice(0, 6);
  return sanitizeId(
    `c${classLevel}_${s}_${slugifyPart(subjectName, 22)}_${slugifyPart(chapterTitle, 40)}_${h}_${language}`,
  );
}

export function getStarterSyllabusForClass(
  classLevel: number,
  stream: CbseStream,
): CbseSyllabusRecord[] {
  const subjects = getSubjectsForClass(classLevel);
  return subjects
    .filter((sub) => {
      if (classLevel < 11) return true;
      if (stream === 'none') return true;
      if (!sub.streams || sub.streams.length === 0) return false;
      return sub.streams.includes(stream);
    })
    .map((sub) => {
      const resolvedStream: CbseStream = classLevel >= 11 ? stream : 'none';
      return {
        syllabusId: buildSyllabusDocId(classLevel, resolvedStream, sub.name),
        classLevel,
        stream: resolvedStream,
        subjectCode: sub.code,
        subjectName: sub.name,
        chapters: sub.chapters.map((ch, idx) => ({
          id: ch.id,
          number: ch.number || idx + 1,
          title: ch.title,
          topics: ch.topics.map((t) => t.title),
        })),
        updatedBy: 'starter_catalog',
        source: 'starter' as const,
      };
    });
}

export async function fetchCbseSyllabusByClass(
  classLevel: number,
): Promise<CbseSyllabusRecord[]> {
  const path = 'cbse_syllabus';
  try {
    const q = query(
      collection(db, 'cbse_syllabus'),
      where('classLevel', '==', classLevel),
      limit(60),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const rawChapters = Array.isArray(data.chapters) ? data.chapters : [];
      return {
        syllabusId: String(data.syllabusId || d.id),
        classLevel: Number(data.classLevel || classLevel),
        stream: (data.stream as CbseStream) || 'none',
        subjectCode: String(data.subjectCode || ''),
        subjectName: String(data.subjectName || ''),
        subjectNameHi: data.subjectNameHi ? String(data.subjectNameHi) : undefined,
        chapters: rawChapters.map((c: Record<string, unknown>, idx: number) => ({
          id: String(c.id || `ch-${idx + 1}`),
          number: Number(c.number || idx + 1),
          title: String(c.title || `Chapter ${idx + 1}`),
          topics: Array.isArray(c.topics) ? c.topics.map(String) : [],
        })),
        updatedBy: String(data.updatedBy || ''),
        source: 'firestore' as const,
      };
    });
  } catch (error) {
    console.warn('Could not fetch cbse_syllabus from Firestore:', error);
    return [];
  }
}

export async function listAllCbseSyllabus(): Promise<CbseSyllabusRecord[]> {
  try {
    const q = query(collection(db, 'cbse_syllabus'), limit(150));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const rawChapters = Array.isArray(data.chapters) ? data.chapters : [];
      return {
        syllabusId: String(data.syllabusId || d.id),
        classLevel: Number(data.classLevel || 12),
        stream: (data.stream as CbseStream) || 'none',
        subjectCode: String(data.subjectCode || ''),
        subjectName: String(data.subjectName || ''),
        subjectNameHi: data.subjectNameHi ? String(data.subjectNameHi) : undefined,
        chapters: rawChapters.map((c: Record<string, unknown>, idx: number) => ({
          id: String(c.id || `ch-${idx + 1}`),
          number: Number(c.number || idx + 1),
          title: String(c.title || `Chapter ${idx + 1}`),
          topics: Array.isArray(c.topics) ? c.topics.map(String) : [],
        })),
        updatedBy: String(data.updatedBy || ''),
        source: 'firestore' as const,
      };
    });
  } catch (error) {
    console.warn('Could not list cbse_syllabus:', error);
    return [];
  }
}

export async function upsertCbseSyllabusSubject(
  record: Omit<CbseSyllabusRecord, 'updatedBy' | 'source'>,
  updatedBy: string,
): Promise<void> {
  const id = sanitizeId(record.syllabusId);
  const path = `cbse_syllabus/${id}`;
  const cleanChapters = record.chapters.slice(0, 40).map((ch, idx) => ({
    id: sanitizeId(ch.id || `ch_${idx + 1}`),
    number: Math.max(1, Math.round(ch.number || idx + 1)),
    title: String(ch.title || `Chapter ${idx + 1}`).slice(0, 180),
    topics: (ch.topics || []).slice(0, 30).map((t) => String(t).slice(0, 160)),
  }));
  if (cleanChapters.length === 0) {
    throw new Error(`Subject "${record.subjectName}" must include at least one chapter.`);
  }
  const payload: Record<string, unknown> = {
    syllabusId: id,
    classLevel: Math.max(1, Math.min(12, Math.round(record.classLevel))),
    stream: record.classLevel >= 11 ? record.stream : 'none',
    subjectCode: String(record.subjectCode || '').slice(0, 24),
    subjectName: String(record.subjectName).slice(0, 120),
    chapters: cleanChapters,
    updatedBy: updatedBy.slice(0, 160),
    updatedAt: serverTimestamp(),
  };
  if (record.subjectNameHi) {
    payload.subjectNameHi = String(record.subjectNameHi).slice(0, 160);
  }
  try {
    await setDoc(doc(db, 'cbse_syllabus', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchChapterContent(
  docId: string,
): Promise<ChapterContentRecord | null> {
  const safeId = sanitizeId(docId);
  try {
    const snap = await getDoc(doc(db, 'chapter_content', safeId));
    if (snap.exists()) {
      const d = snap.data();
      const parsed = JSON.parse(String(d.payloadJson || '{}')) as ChapterContentPayload;
      const ts = d.updatedAt;
      return {
        docId: safeId,
        classLevel: Number(d.classLevel || 12),
        stream: (d.stream as CbseStream) || 'none',
        subjectName: String(d.subjectName || ''),
        chapterTitle: String(d.chapterTitle || ''),
        language: (d.language as CbseLanguage) || 'en',
        payload: parsed,
        topicsCount: Number(d.topicsCount || 0),
        questionsCount: Number(d.questionsCount || 0),
        createdBy: String(d.createdBy || ''),
        source: d.source === 'admin' ? 'admin' : 'gemini',
        cacheLocation: 'firestore',
        updatedAtMs: ts instanceof Timestamp ? ts.toMillis() : Date.now(),
      };
    }
  } catch (err) {
    console.warn('Firestore chapter_content lookup fallback:', err);
  }

  // Secondary check: local browser cache (used by guests before sign-in)
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_PREFIX + safeId);
    if (raw) {
      return JSON.parse(raw) as ChapterContentRecord;
    }
  } catch {
    // ignore corrupt local entry
  }
  return null;
}

const cachedIdCache = new Map<string, { ids: Set<string>; fetchedAt: number }>();
const CACHED_IDS_TTL_MS = 60_000;

export async function listCachedChapterContentIds(classLevel?: number): Promise<Set<string>> {
  const cacheKey = typeof classLevel === 'number' ? `c_${classLevel}` : 'all';
  const hit = cachedIdCache.get(cacheKey);
  if (hit && Date.now() - hit.fetchedAt < CACHED_IDS_TTL_MS) {
    return new Set(hit.ids);
  }

  const ids = new Set<string>();
  try {
    const q =
      typeof classLevel === 'number'
        ? query(
            collection(db, 'chapter_content'),
            where('classLevel', '==', classLevel),
            limit(100),
          )
        : query(collection(db, 'chapter_content'), limit(100));
    const snap = await getDocs(q);
    snap.docs.forEach((d) => ids.add(d.id));
    cachedIdCache.set(cacheKey, { ids: new Set(ids), fetchedAt: Date.now() });
  } catch (err) {
    console.warn('Could not list cached chapter IDs:', err);
  }
  return ids;
}

export async function saveChapterContentToFirestore(params: {
  docId: string;
  classLevel: number;
  stream: CbseStream;
  subjectName: string;
  chapterTitle: string;
  language: CbseLanguage;
  payload: ChapterContentPayload;
  createdByUid: string;
  source: 'gemini' | 'admin';
}): Promise<void> {
  const safeId = sanitizeId(params.docId);
  const path = `chapter_content/${safeId}`;
  const payloadJson = JSON.stringify(params.payload);
  if (payloadJson.length > 345000) {
    throw new Error('Generated chapter JSON exceeded Firestore safe storage limit.');
  }
  const iq = params.payload.importantQuestions;
  const qCount =
    (iq?.mcqs?.length || 0) +
    (iq?.assertionReason?.length || 0) +
    (iq?.caseBased?.length || 0) +
    (iq?.shortAnswers?.length || 0) +
    (iq?.longAnswers?.length || 0) +
    (params.payload.practiceQuiz?.length || 0);

  try {
    await setDoc(doc(db, 'chapter_content', safeId), {
      docId: safeId,
      classLevel: Math.max(1, Math.min(12, Math.round(params.classLevel))),
      stream: params.classLevel >= 11 ? params.stream : 'none',
      subjectName: params.subjectName.slice(0, 120),
      chapterTitle: params.chapterTitle.slice(0, 200),
      language: params.language,
      payloadJson,
      topicsCount: Math.min(100, params.payload.topics?.length || 0),
      questionsCount: Math.min(100, qCount),
      createdBy: sanitizeId(params.createdByUid),
      source: params.source,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function generateAndCacheChapterContent(params: {
  classLevel: number;
  stream: CbseStream;
  subjectName: string;
  chapterTitle: string;
  topics: string[];
  language: CbseLanguage;
  firebaseUid?: string | null;
  isEmailVerified?: boolean;
  isAdmin?: boolean;
  forceRegenerate?: boolean;
}): Promise<ChapterContentRecord> {
  const resolvedStream: CbseStream = params.classLevel >= 11 ? params.stream : 'none';
  const docId = buildChapterDocId(
    params.classLevel,
    resolvedStream,
    params.subjectName,
    params.chapterTitle,
    params.language,
  );

  // 1. Check cache first unless admin explicitly forces regeneration
  if (!params.forceRegenerate) {
    const cached = await fetchChapterContent(docId);
    if (cached) return cached;
  }

  // 2. Call server-side Gemini API
  const resp = await fetch('/api/cbse/chapter-generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      classLevel: params.classLevel,
      stream: resolvedStream,
      subjectName: params.subjectName,
      chapterTitle: params.chapterTitle,
      topics: params.topics,
      language: params.language,
    }),
  });

  const data = await resp.json();
  if (!resp.ok || !data.content) {
    throw new Error(data.error || 'Failed to generate chapter notes from Gemini API.');
  }

  const payload = data.content as ChapterContentPayload;
  const iq = payload.importantQuestions;
  const qCount =
    (iq?.mcqs?.length || 0) +
    (iq?.assertionReason?.length || 0) +
    (iq?.caseBased?.length || 0) +
    (iq?.shortAnswers?.length || 0) +
    (iq?.longAnswers?.length || 0) +
    (payload.practiceQuiz?.length || 0);

  let cacheLocation: 'firestore' | 'local' = 'local';
  const record: ChapterContentRecord = {
    docId,
    classLevel: params.classLevel,
    stream: resolvedStream,
    subjectName: params.subjectName,
    chapterTitle: params.chapterTitle,
    language: params.language,
    payload,
    topicsCount: payload.topics?.length || 0,
    questionsCount: qCount,
    createdBy: params.firebaseUid || 'guest',
    source: params.isAdmin ? 'admin' : 'gemini',
    cacheLocation: 'local',
    updatedAtMs: Date.now(),
  };

  // 3. Persist to Firestore when verified user (create) or admin (create/overwrite)
  if (params.firebaseUid && params.isEmailVerified) {
    try {
      await saveChapterContentToFirestore({
        docId,
        classLevel: params.classLevel,
        stream: resolvedStream,
        subjectName: params.subjectName,
        chapterTitle: params.chapterTitle,
        language: params.language,
        payload,
        createdByUid: params.firebaseUid,
        source: params.isAdmin ? 'admin' : 'gemini',
      });
      cacheLocation = 'firestore';
    } catch (err) {
      console.warn('Could not write chapter_content to Firestore; caching locally:', err);
    }
  }

  record.cacheLocation = cacheLocation;
  try {
    localStorage.setItem(LOCAL_CACHE_PREFIX + docId, JSON.stringify(record));
  } catch {
    // ignore storage quota overflow
  }
  return record;
}

export const SAMPLE_SYLLABUS_JSON = JSON.stringify(
  [
    {
      subjectCode: '042',
      subjectName: 'Physics',
      subjectNameHi: 'भौतिक विज्ञान',
      stream: 'science',
      chapters: [
        {
          number: 1,
          title: 'Electric Charges and Fields',
          topics: [
            'Electric Charge & Quantization',
            "Coulomb's Law & Superposition Principle",
            'Electric Field & Electric Dipole',
            "Gauss's Law and Applications",
          ],
        },
        {
          number: 2,
          title: 'Electrostatic Potential and Capacitance',
          topics: [
            'Electrostatic Potential due to a Point Charge',
            'Equipotential Surfaces',
            'Parallel Plate Capacitor & Dielectrics',
          ],
        },
      ],
    },
    {
      subjectCode: '043',
      subjectName: 'Chemistry',
      subjectNameHi: 'रसायन विज्ञान',
      stream: 'science',
      chapters: [
        {
          number: 1,
          title: 'Solutions',
          topics: [
            'Types of Solutions & Concentration Terms',
            "Raoult's Law & Ideal/Non-Ideal Solutions",
            'Colligative Properties & van’t Hoff Factor',
          ],
        },
      ],
    },
  ],
  null,
  2,
);
