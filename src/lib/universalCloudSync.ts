import { collection, doc, getDocs, limit, query, serverTimestamp, setDoc, deleteDoc, where, writeBatch, Timestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import { BookmarkRecord, TopicProgressRecord, sanitizeId } from '@/types/platform';
import { MistakeBankEntry, SpacedRevisionEntry } from '@/types/universalChapter';
import {
  getMistakeBank,
  getSpacedRevisions,
  getUniversalBookmarks,
  replaceMistakeBankFromMerge,
  replaceSpacedRevisionsFromMerge,
  replaceUniversalBookmarksFromMerge,
  setQuickResumeFromCloud,
} from './studyProgressStore';

const DAY_MS = 24 * 60 * 60 * 1000;

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  return Date.now();
}

function getSignedInVerifiedUid(): string | null {
  const user = auth.currentUser;
  if (!user) return null;
  // Firestore owner rules allow verified emails (Google Sign-In satisfies this)
  return user.uid;
}

function encodeMistakePayload(entry: MistakeBankEntry): string {
  const base = {
    id: entry.id,
    e: entry.exam.slice(0, 24),
    s: entry.subject.slice(0, 40),
    cid: (entry.chapterId || '').slice(0, 80),
    ct: entry.chapterTitle.slice(0, 80),
    o: entry.options.map((x) => x.slice(0, 75)).slice(0, 4),
    c: entry.correctIndex,
    sel: entry.selectedIndex,
    exp: entry.explanation.slice(0, 260),
    st: entry.status === 'wrong' ? 'w' : 'u',
    r: entry.resolved ? 1 : 0,
    n: (entry.personalNote || '').slice(0, 180),
    t: entry.savedAtMs || Date.now(),
  };
  let encoded = JSON.stringify(base);
  if (encoded.length > 1180) {
    base.exp = base.exp.slice(0, 100);
    base.o = base.o.map((x) => x.slice(0, 45));
    base.n = base.n.slice(0, 90);
    encoded = JSON.stringify(base);
  }
  return encoded.slice(0, 1190);
}

function decodeMistakeDoc(title: string, personalNote: string): MistakeBankEntry | null {
  try {
    const p = JSON.parse(personalNote);
    if (!p || !p.id || !Array.isArray(p.o)) return null;
    return {
      id: String(p.id),
      exam: String(p.e || 'CBSE'),
      subject: String(p.s || 'General'),
      chapterId: String(p.cid || ''),
      chapterTitle: String(p.ct || 'Chapter'),
      questionText: String(title || ''),
      options: p.o.map((x: unknown) => String(x || '')),
      correctIndex: Number(p.c || 0),
      selectedIndex: typeof p.sel === 'number' ? p.sel : null,
      explanation: String(p.exp || ''),
      status: p.st === 'w' ? 'wrong' : 'unattempted',
      resolved: Boolean(p.r),
      personalNote: String(p.n || ''),
      savedAtMs: Number(p.t || Date.now()),
    };
  } catch {
    return null;
  }
}

export async function syncMistakeToCloud(entry: MistakeBankEntry): Promise<void> {
  const uid = getSignedInVerifiedUid();
  if (!uid) return;
  try {
    const itemKey = sanitizeId(`mk_${entry.id}`).slice(0, 120);
    const docId = sanitizeId(`question_${itemKey}`);
    await setDoc(doc(db, 'users', uid, 'bookmarks', docId), {
      ownerId: uid,
      itemType: 'question',
      itemId: itemKey,
      title: entry.questionText.slice(0, 195),
      subjectId: `${entry.exam}::${entry.subject}`.slice(0, 98),
      classLevel: 12,
      personalNote: encodeMistakePayload(entry),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Graceful no-op for offline/unverified accounts; localStorage stays intact
  }
}

export async function syncMistakesBatchToCloud(entries: MistakeBankEntry[]): Promise<void> {
  const uid = getSignedInVerifiedUid();
  if (!uid || entries.length === 0) return;
  // Write up to 20 mistakes atomically in a single Firestore writeBatch to keep quota and round-trips minimal
  try {
    const batch = writeBatch(db);
    for (const entry of entries.slice(0, 20)) {
      const itemKey = sanitizeId(`mk_${entry.id}`).slice(0, 120);
      const docId = sanitizeId(`question_${itemKey}`);
      batch.set(doc(db, 'users', uid, 'bookmarks', docId), {
        ownerId: uid,
        itemType: 'question',
        itemId: itemKey,
        title: entry.questionText.slice(0, 195),
        subjectId: `${entry.exam}::${entry.subject}`.slice(0, 98),
        classLevel: 12,
        personalNote: encodeMistakePayload(entry),
        createdAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch {
    // Graceful no-op for offline/unverified accounts; localStorage stays intact
  }
}

export async function deleteMistakeFromCloud(mistakeId: string): Promise<void> {
  const uid = getSignedInVerifiedUid();
  if (!uid) return;
  try {
    const itemKey = sanitizeId(`mk_${mistakeId}`).slice(0, 120);
    const docId = sanitizeId(`question_${itemKey}`);
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', docId));
  } catch {
    // Ignore if missing or offline
  }
}

export async function syncRevisionToCloud(entry: SpacedRevisionEntry): Promise<void> {
  const uid = getSignedInVerifiedUid();
  if (!uid) return;
  try {
    const topicKey = sanitizeId(`rev_${entry.chapterId}`).slice(0, 120);
    const detailedRead = true;
    const revisionRead = entry.stage === 'day7' || entry.stage === 'day30' || entry.stage === 'mastered';
    const mindMapExplored = entry.stage === 'day30' || entry.stage === 'mastered';
    const completed = entry.stage === 'mastered';
    await setDoc(doc(db, 'users', uid, 'progress', topicKey), {
      ownerId: uid,
      topicId: topicKey,
      subjectId: `${entry.exam}::${entry.subject}`.slice(0, 98),
      chapterId: entry.chapterId.slice(0, 118),
      topicTitle: entry.chapterTitle.slice(0, 195),
      classLevel: 12,
      detailedRead,
      revisionRead,
      mindMapExplored,
      practiceAttempted: entry.stage !== 'day1',
      completed,
      timeSpentMinutes: 10,
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Graceful no-op
  }
}

export async function syncUniversalBookmarkToCloud(
  meta: { chapterId: string; chapterTitle: string; exam: string; subject: string },
  active: boolean,
): Promise<void> {
  const uid = getSignedInVerifiedUid();
  if (!uid) return;
  try {
    const itemKey = sanitizeId(`ubm_${meta.chapterId}`).slice(0, 120);
    const docId = sanitizeId(`topic_${itemKey}`);
    if (!active) {
      await deleteDoc(doc(db, 'users', uid, 'bookmarks', docId));
      return;
    }
    await setDoc(doc(db, 'users', uid, 'bookmarks', docId), {
      ownerId: uid,
      itemType: 'topic',
      itemId: itemKey,
      title: meta.chapterTitle.slice(0, 195),
      subjectId: `${meta.exam}::${meta.subject}`.slice(0, 98),
      classLevel: 12,
      personalNote: meta.chapterId.slice(0, 200),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Graceful no-op
  }
}

/**
 * Hydrates Universal records (Spaced Revision queue, Quick Resume, Mistake Bank,
 * and Universal Bookmarks) from progress and bookmark records ALREADY loaded by
 * AuthContext — zero additional Firestore reads.
 */
export function hydrateUniversalRecordsFromLoaded(
  progressMap: Record<string, TopicProgressRecord>,
  bookmarks: BookmarkRecord[],
): void {
  try {
    // 1. Merge Spaced Revisions & Quick Resume
    const revMap = new Map<string, SpacedRevisionEntry>();
    for (const local of getSpacedRevisions()) {
      revMap.set(local.chapterId, local);
    }

    let newestCloudRev: SpacedRevisionEntry | null = null;
    for (const d of Object.values(progressMap)) {
      const tid = String(d.topicId || '');
      if (!tid.startsWith('rev_')) continue;
      const chapterId = String(d.chapterId || tid.slice(4));
      if (!chapterId) continue;
      const rawSubj = String(d.subjectId || 'General::General');
      const [examPart, subjPart] = rawSubj.includes('::')
        ? rawSubj.split('::')
        : ['General', rawSubj];
      const stage: SpacedRevisionEntry['stage'] = d.completed
        ? 'mastered'
        : d.mindMapExplored
          ? 'day30'
          : d.revisionRead
            ? 'day7'
            : 'day1';
      const updatedMs = d.updatedAtMs || Date.now();
      const nextDueMs =
        stage === 'mastered'
          ? updatedMs + 90 * DAY_MS
          : stage === 'day30'
            ? updatedMs + 30 * DAY_MS
            : stage === 'day7'
              ? updatedMs + 7 * DAY_MS
              : updatedMs + DAY_MS;

      const cloudEntry: SpacedRevisionEntry = {
        chapterId,
        chapterTitle: String(d.topicTitle || chapterId),
        exam: examPart || 'General',
        subject: subjPart || 'General',
        lastStudiedMs: updatedMs,
        stage,
        nextDueMs,
      };
      const existing = revMap.get(chapterId);
      if (!existing || updatedMs >= existing.lastStudiedMs) {
        revMap.set(chapterId, cloudEntry);
      }
      if (!newestCloudRev || updatedMs > newestCloudRev.lastStudiedMs) {
        newestCloudRev = cloudEntry;
      }
    }

    const mergedRevisions = Array.from(revMap.values()).sort(
      (a, b) => b.lastStudiedMs - a.lastStudiedMs,
    );
    replaceSpacedRevisionsFromMerge(mergedRevisions);
    if (newestCloudRev) {
      const latest: SpacedRevisionEntry = newestCloudRev;
      setQuickResumeFromCloud({
        chapterId: latest.chapterId,
        chapterTitle: latest.chapterTitle,
        exam: latest.exam,
        subject: latest.subject,
        visitedAtMs: latest.lastStudiedMs,
      });
    }

    // 2. Merge Mistake Bank & Universal Bookmarks
    const mistakeMap = new Map<string, MistakeBankEntry>();
    for (const localM of getMistakeBank()) {
      mistakeMap.set(localM.id, localM);
    }
    const bmSet = new Set<string>(getUniversalBookmarks());

    for (const d of bookmarks) {
      const itemId = String(d.itemId || '');
      if (d.itemType === 'question' && itemId.startsWith('mk_')) {
        const decoded = decodeMistakeDoc(String(d.title || ''), String(d.personalNote || ''));
        if (decoded) {
          const prev = mistakeMap.get(decoded.id);
          if (!prev || decoded.savedAtMs >= prev.savedAtMs) {
            mistakeMap.set(decoded.id, decoded);
          }
        }
      } else if (d.itemType === 'topic' && itemId.startsWith('ubm_')) {
        const chId = String(d.personalNote || itemId.slice(4));
        if (chId) bmSet.add(chId);
      }
    }

    replaceMistakeBankFromMerge(Array.from(mistakeMap.values()));
    replaceUniversalBookmarksFromMerge(Array.from(bmSet));
  } catch {
    // Keep existing local data intact if merge fails
  }
}

/**
 * Fallback standalone cloud hydration when called outside AuthContext.
 */
export async function hydrateUniversalRecordsFromCloud(uid: string): Promise<void> {
  try {
    const [progSnap, bmSnap] = await Promise.all([
      getDocs(query(collection(db, 'users', uid, 'progress'), where('ownerId', '==', uid), limit(150))),
      getDocs(query(collection(db, 'users', uid, 'bookmarks'), where('ownerId', '==', uid), limit(150))),
    ]);
    const progressMap: Record<string, TopicProgressRecord> = {};
    progSnap.docs.forEach((snap) => {
      const d = snap.data();
      progressMap[String(d.topicId)] = {
        ownerId: String(d.ownerId),
        topicId: String(d.topicId),
        subjectId: String(d.subjectId),
        chapterId: String(d.chapterId),
        topicTitle: String(d.topicTitle),
        classLevel: Number(d.classLevel || 12),
        detailedRead: Boolean(d.detailedRead),
        revisionRead: Boolean(d.revisionRead),
        mindMapExplored: Boolean(d.mindMapExplored),
        practiceAttempted: Boolean(d.practiceAttempted),
        completed: Boolean(d.completed),
        timeSpentMinutes: Number(d.timeSpentMinutes || 0),
        updatedAtMs: toMillis(d.updatedAt),
      };
    });
    const bookmarks: BookmarkRecord[] = bmSnap.docs.map((snap) => {
      const d = snap.data();
      return {
        id: snap.id,
        ownerId: String(d.ownerId),
        itemType: d.itemType,
        itemId: String(d.itemId),
        title: String(d.title),
        subjectId: String(d.subjectId || ''),
        classLevel: Number(d.classLevel || 0),
        personalNote: String(d.personalNote || ''),
        createdAtMs: toMillis(d.createdAt),
      };
    });
    hydrateUniversalRecordsFromLoaded(progressMap, bookmarks);
  } catch {
    // Keep existing local data intact if Firestore read is unavailable
  }
}
