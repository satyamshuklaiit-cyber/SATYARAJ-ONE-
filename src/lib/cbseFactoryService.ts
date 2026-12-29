import {
  collection,
  doc,
  getCountFromServer,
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
import { CbseStream } from './cbseCmsService';
import { sanitizeId } from '@/types/platform';

export interface FactoryTopicItem {
  titleEn: string;
  titleHi: string;
}

export interface FactoryBriefNoteCard {
  headingEn: string;
  headingHi: string;
  explanationEn: string;
  explanationHi: string;
  dailyExampleEn: string;
  dailyExampleHi: string;
}

export interface FactoryRevisionNotes {
  definitions: Array<{
    termEn: string;
    termHi: string;
    meaningEn: string;
    meaningHi: string;
  }>;
  formulas: Array<{
    labelEn: string;
    labelHi: string;
    expression: string;
  }>;
  datesOrFacts: Array<{
    factEn: string;
    factHi: string;
  }>;
  examTraps: Array<{
    trapEn: string;
    trapHi: string;
    fixEn: string;
    fixHi: string;
  }>;
}

export interface FactoryImportantQuestions {
  mcqs: Array<{
    questionEn: string;
    questionHi: string;
    optionsEn: string[];
    optionsHi: string[];
    answerEn: string;
    answerHi: string;
    explanationEn: string;
    explanationHi: string;
  }>;
  assertionReason: Array<{
    assertionEn: string;
    assertionHi: string;
    reasonEn: string;
    reasonHi: string;
    answerEn: string;
    answerHi: string;
    explanationEn: string;
    explanationHi: string;
  }>;
  shortAnswers: Array<{
    marks: number;
    questionEn: string;
    questionHi: string;
    answerEn: string;
    answerHi: string;
  }>;
  longAnswers: Array<{
    marks: number;
    questionEn: string;
    questionHi: string;
    answerEn: string;
    answerHi: string;
  }>;
}

export interface FactoryChapterContent {
  topics: FactoryTopicItem[];
  briefNotes: FactoryBriefNoteCard[];
  revisionNotes: FactoryRevisionNotes;
  importantQuestions: FactoryImportantQuestions;
}

export interface FactoryChapterRecord {
  chapterDocId: string;
  syllabusId: string;
  classLevel: number;
  stream: CbseStream;
  subjectName: string;
  chapterNumber: number;
  chapterTitle: string;
  status: 'pending' | 'live';
  content: FactoryChapterContent;
  topicsCount: number;
  questionsCount: number;
  updatedBy: string;
  updatedAtMs: number;
}

export function buildFactoryChapterDocId(
  syllabusId: string,
  chapterNumber: number,
  chapterTitle: string,
): string {
  const slug = chapterTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  let hash = 0;
  const full = `${syllabusId}|${chapterNumber}|${chapterTitle}`;
  for (let i = 0; i < full.length; i += 1) {
    hash = (hash * 31 + full.charCodeAt(i)) >>> 0;
  }
  return sanitizeId(`${syllabusId}_ch${chapterNumber}_${slug}_${hash.toString(36).slice(0, 5)}`);
}

export function createEmptyChapterContent(): FactoryChapterContent {
  return {
    topics: [{ titleEn: '', titleHi: '' }],
    briefNotes: [
      {
        headingEn: '',
        headingHi: '',
        explanationEn: '',
        explanationHi: '',
        dailyExampleEn: '',
        dailyExampleHi: '',
      },
    ],
    revisionNotes: {
      definitions: [{ termEn: '', termHi: '', meaningEn: '', meaningHi: '' }],
      formulas: [{ labelEn: '', labelHi: '', expression: '' }],
      datesOrFacts: [{ factEn: '', factHi: '' }],
      examTraps: [{ trapEn: '', trapHi: '', fixEn: '', fixHi: '' }],
    },
    importantQuestions: {
      mcqs: [],
      assertionReason: [],
      shortAnswers: [],
      longAnswers: [],
    },
  };
}

export function countFactoryQuestions(content: FactoryChapterContent): number {
  const iq = content.importantQuestions;
  return (
    (iq?.mcqs?.length || 0) +
    (iq?.assertionReason?.length || 0) +
    (iq?.shortAnswers?.length || 0) +
    (iq?.longAnswers?.length || 0)
  );
}

export async function fetchFactoryChaptersBySyllabus(
  syllabusId: string,
): Promise<Record<string, FactoryChapterRecord>> {
  const map: Record<string, FactoryChapterRecord> = {};
  try {
    const q = query(
      collection(db, 'cbse_chapters'),
      where('syllabusId', '==', sanitizeId(syllabusId)),
      limit(80),
    );
    const snap = await getDocs(q);
    snap.docs.forEach((d) => {
      const data = d.data();
      let parsed: FactoryChapterContent;
      try {
        parsed = JSON.parse(String(data.contentJson || '{}')) as FactoryChapterContent;
      } catch {
        parsed = createEmptyChapterContent();
      }
      const ts = data.updatedAt;
      const rec: FactoryChapterRecord = {
        chapterDocId: String(data.chapterDocId || d.id),
        syllabusId: String(data.syllabusId || syllabusId),
        classLevel: Number(data.classLevel || 12),
        stream: (data.stream as CbseStream) || 'none',
        subjectName: String(data.subjectName || ''),
        chapterNumber: Number(data.chapterNumber || 1),
        chapterTitle: String(data.chapterTitle || ''),
        status: data.status === 'live' ? 'live' : 'pending',
        content: parsed,
        topicsCount: Number(data.topicsCount || 0),
        questionsCount: Number(data.questionsCount || 0),
        updatedBy: String(data.updatedBy || ''),
        updatedAtMs: ts instanceof Timestamp ? ts.toMillis() : Date.now(),
      };
      map[rec.chapterDocId] = rec;
    });
  } catch (err) {
    console.warn('Could not load cbse_chapters for syllabus:', err);
  }
  return map;
}

export async function saveFactoryChapterToFirestore(params: {
  chapterDocId: string;
  syllabusId: string;
  classLevel: number;
  stream: CbseStream;
  subjectName: string;
  chapterNumber: number;
  chapterTitle: string;
  status: 'pending' | 'live';
  content: FactoryChapterContent;
  updatedBy: string;
}): Promise<void> {
  const id = sanitizeId(params.chapterDocId);
  const path = `cbse_chapters/${id}`;
  const contentJson = JSON.stringify(params.content);
  if (contentJson.length > 445000) {
    throw new Error('Chapter content exceeds the safe Firestore document size limit.');
  }
  try {
    await setDoc(doc(db, 'cbse_chapters', id), {
      chapterDocId: id,
      syllabusId: sanitizeId(params.syllabusId),
      classLevel: Math.max(1, Math.min(12, Math.round(params.classLevel))),
      stream: params.classLevel >= 11 ? params.stream : 'none',
      subjectName: params.subjectName.slice(0, 120),
      chapterNumber: Math.max(1, Math.min(80, Math.round(params.chapterNumber))),
      chapterTitle: params.chapterTitle.slice(0, 200),
      status: params.status,
      contentJson,
      topicsCount: Math.min(120, params.content.topics?.length || 0),
      questionsCount: Math.min(120, countFactoryQuestions(params.content)),
      updatedBy: params.updatedBy.slice(0, 160),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchNcertSyllabusFromGemini(params: {
  classLevel: number;
  stream: CbseStream;
}): Promise<
  Array<{
    subjectCode: string;
    subjectName: string;
    subjectNameHi?: string;
    chapters: Array<{ number: number; title: string; topics: string[] }>;
  }>
> {
  const resp = await fetch('/api/cbse-factory/syllabus', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await resp.json();
  if (!resp.ok || !Array.isArray(data.subjects)) {
    throw new Error(data.error || 'Could not load NCERT syllabus from Gemini API.');
  }
  return data.subjects;
}

export async function generateFactoryChapterFromGemini(params: {
  classLevel: number;
  stream: CbseStream;
  subjectName: string;
  chapterNumber: number;
  chapterTitle: string;
  subTopics: string[];
}): Promise<FactoryChapterContent> {
  const resp = await fetch('/api/cbse-factory/chapter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await resp.json();
  if (!resp.ok || !data.content) {
    throw new Error(data.error || 'Could not generate bilingual chapter content.');
  }
  return data.content as FactoryChapterContent;
}

const FACTORY_LOCAL_PREFIX = 'sr1_factory_ch_';

export function saveFactoryChapterLocal(record: FactoryChapterRecord): void {
  try {
    localStorage.setItem(FACTORY_LOCAL_PREFIX + record.chapterDocId, JSON.stringify(record));
  } catch {
    // ignore storage quota errors
  }
}

export function loadFactoryChapterLocal(chapterDocId: string): FactoryChapterRecord | null {
  try {
    const raw = localStorage.getItem(FACTORY_LOCAL_PREFIX + sanitizeId(chapterDocId));
    if (!raw) return null;
    return JSON.parse(raw) as FactoryChapterRecord;
  } catch {
    return null;
  }
}

export async function fetchFactoryChapterDoc(
  chapterDocId: string,
): Promise<FactoryChapterRecord | null> {
  const id = sanitizeId(chapterDocId);
  try {
    const snap = await getDoc(doc(db, 'cbse_chapters', id));
    if (snap.exists()) {
      const data = snap.data();
      let parsed: FactoryChapterContent;
      try {
        parsed = JSON.parse(String(data.contentJson || '{}')) as FactoryChapterContent;
      } catch {
        parsed = createEmptyChapterContent();
      }
      const ts = data.updatedAt;
      return {
        chapterDocId: String(data.chapterDocId || snap.id),
        syllabusId: String(data.syllabusId || ''),
        classLevel: Number(data.classLevel || 12),
        stream: (data.stream as CbseStream) || 'none',
        subjectName: String(data.subjectName || ''),
        chapterNumber: Number(data.chapterNumber || 1),
        chapterTitle: String(data.chapterTitle || ''),
        status: data.status === 'live' ? 'live' : 'pending',
        content: parsed,
        topicsCount: Number(data.topicsCount || 0),
        questionsCount: Number(data.questionsCount || 0),
        updatedBy: String(data.updatedBy || ''),
        updatedAtMs: ts instanceof Timestamp ? ts.toMillis() : Date.now(),
      };
    }
  } catch (err) {
    console.warn('Could not read cbse_chapters doc:', err);
  }
  return loadFactoryChapterLocal(id);
}

export async function fetchLiveChapterSummaryByClass(
  classLevel: number,
): Promise<Map<string, 'live' | 'pending'>> {
  const map = new Map<string, 'live' | 'pending'>();
  try {
    const q = query(
      collection(db, 'cbse_chapters'),
      where('status', '==', 'live'),
      where('classLevel', '==', classLevel),
      limit(200),
    );
    const snap = await getDocs(q);
    snap.docs.forEach((d) => {
      const data = d.data();
      map.set(String(data.chapterDocId || d.id), 'live');
    });
  } catch (err) {
    console.warn('Could not list live cbse_chapters for class:', err);
  }
  return map;
}

/**
 * Counts live chapters per class (1–12) using server-side aggregation so zero
 * large chapter bodies are downloaded just to display class counts.
 */
export async function fetchAllLiveChapterCounts(): Promise<Record<number, number>> {
  const counts: Record<number, number> = {};
  try {
    const results = await Promise.all(
      Array.from({ length: 12 }, (_, idx) => {
        const lvl = idx + 1;
        return getCountFromServer(
          query(
            collection(db, 'cbse_chapters'),
            where('status', '==', 'live'),
            where('classLevel', '==', lvl),
          ),
        )
          .then((snap) => ({ lvl, count: snap.data().count }))
          .catch(() => ({ lvl, count: 0 }));
      }),
    );
    for (const r of results) {
      if (r.count > 0) counts[r.lvl] = r.count;
    }
  } catch (err) {
    console.warn('Could not aggregate live cbse_chapters:', err);
  }
  return counts;
}

