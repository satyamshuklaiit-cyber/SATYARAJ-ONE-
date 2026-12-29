import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { sanitizeId } from '@/types/platform';
import { UniversalChapter, UniversalExamCategory } from '@/types/universalChapter';
import { PRELOADED_UNIVERSAL_CHAPTERS } from '@/data/universalChaptersData';

const CACHE_KEY = 'sr1_universal_chapters_cache_v1';

function readCache(): UniversalChapter[] {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as UniversalChapter[]) : [];
  } catch {
    return [];
  }
}

function writeCache(list: UniversalChapter[]): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(list.slice(0, 40)));
  } catch {
    // ignore quota errors
  }
}

export function getAllCachedUniversalChapters(): UniversalChapter[] {
  const map = new Map<string, UniversalChapter>();
  for (const ch of PRELOADED_UNIVERSAL_CHAPTERS) map.set(ch.id, ch);
  for (const ch of readCache()) map.set(ch.id, ch);
  return Array.from(map.values());
}

export async function fetchUniversalChapterById(id: string): Promise<UniversalChapter | null> {
  const cached = getAllCachedUniversalChapters().find((c) => c.id === id);
  if (cached) return cached;

  try {
    const snap = await getDoc(doc(db, 'cbse_chapters', sanitizeId(id)));
    if (snap.exists()) {
      const data = snap.data();
      if (typeof data.contentJson === 'string') {
        const parsed = JSON.parse(data.contentJson) as UniversalChapter;
        if (parsed && parsed.id && parsed.smartNotes) {
          const updated = [...readCache().filter((x) => x.id !== parsed.id), { ...parsed, source: 'firestore' as const }];
          writeCache(updated);
          return { ...parsed, source: 'firestore' };
        }
      }
    }
  } catch {
    // fallback gracefully
  }
  return null;
}

export async function fetchFirestoreUniversalChapters(): Promise<UniversalChapter[]> {
  try {
    const q = query(
      collection(db, 'cbse_chapters'),
      where('status', '==', 'live'),
      limit(30),
    );
    const snap = await getDocs(q);
    const found: UniversalChapter[] = [];
    snap.forEach((docSnap) => {
      if (!docSnap.id.startsWith('univ_')) return;
      const d = docSnap.data();
      if (typeof d.contentJson === 'string') {
        try {
          const parsed = JSON.parse(d.contentJson) as UniversalChapter;
          if (parsed && parsed.id && parsed.smartNotes) {
            found.push({ ...parsed, source: 'firestore' });
          }
        } catch {
          // ignore malformed doc
        }
      }
    });
    if (found.length > 0) {
      const merged = new Map<string, UniversalChapter>();
      for (const ch of readCache()) merged.set(ch.id, ch);
      for (const ch of found) merged.set(ch.id, ch);
      writeCache(Array.from(merged.values()));
    }
    return getAllCachedUniversalChapters();
  } catch {
    return getAllCachedUniversalChapters();
  }
}

/**
 * Saves a complete Universal 7-Tab Chapter into Firestore (`cbse_chapters` with `univ_` prefix)
 * matching deployed Firestore security rules AND caches locally for zero repeated AI API cost.
 */
export async function saveUniversalChapterToFirestore(
  chapter: UniversalChapter,
  updatedByEmail: string,
): Promise<string> {
  const chapterDocId = sanitizeId(
    chapter.id.startsWith('univ_') ? chapter.id : `univ_${chapter.id}`,
  );
  const syllabusId = sanitizeId(`univ_${chapter.exam}_${chapter.subject}`);
  const finalChapter: UniversalChapter = {
    ...chapter,
    id: chapterDocId,
    source: 'firestore',
    updatedAtIso: new Date().toISOString(),
  };

  const payload = JSON.stringify(finalChapter);
  const classMatch = chapter.stageOrClass.match(/\d+/);
  const classLevel = classMatch ? Math.max(1, Math.min(12, Number(classMatch[0]))) : 12;

  await setDoc(doc(db, 'cbse_chapters', chapterDocId), {
    chapterDocId,
    syllabusId,
    classLevel,
    stream: 'none',
    subjectName: chapter.subject.slice(0, 120),
    chapterNumber: Math.max(1, Math.min(80, chapter.chapterNumber || 1)),
    chapterTitle: chapter.chapterTitle.en.slice(0, 200),
    status: 'live',
    contentJson: payload.slice(0, 449000),
    topicsCount: Math.max(0, Math.min(120, chapter.smartNotes.detailedCards.length)),
    questionsCount: Math.max(0, Math.min(120, chapter.quiz.length + chapter.pyqs.length)),
    updatedBy: (updatedByEmail || 'admin').slice(0, 160),
    updatedAt: serverTimestamp(),
  });

  const updatedCache = [
    ...readCache().filter((x) => x.id !== chapterDocId),
    finalChapter,
  ];
  writeCache(updatedCache);
  return chapterDocId;
}

export async function generateUniversalChapterViaAi(input: {
  exam: UniversalExamCategory;
  stageOrClass: string;
  subject: string;
  chapterTitle: string;
  chapterNumber?: number;
}): Promise<UniversalChapter> {
  const resp = await fetch('/api/universal/generate-chapter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data.error || 'Unable to generate chapter right now.');
  }
  return data.chapter as UniversalChapter;
}
