import {
  FlashcardReviewState,
  MistakeBankEntry,
  SpacedRevisionEntry,
} from '@/types/universalChapter';

const MISTAKE_KEY = 'sr1_mistake_bank_v1';
const REVISION_KEY = 'sr1_spaced_revision_v1';
const FLASHCARD_KEY = 'sr1_flashcard_states_v1';
const BOOKMARK_KEY = 'sr1_universal_bookmarks_v1';
const RESUME_KEY = 'sr1_quick_resume_v1';
const STREAK_KEY = 'sr1_study_streak_v1';

const DAY_MS = 24 * 60 * 60 * 1000;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

/* ---------- Mistake Bank (Auto Error Notebook) ---------- */
export function getMistakeBank(): MistakeBankEntry[] {
  return readJson<MistakeBankEntry[]>(MISTAKE_KEY, []).sort(
    (a, b) => b.savedAtMs - a.savedAtMs,
  );
}

export function addMistakesToBank(entries: MistakeBankEntry[]): void {
  if (!entries.length) return;
  const existing = getMistakeBank();
  const map = new Map<string, MistakeBankEntry>();
  for (const item of existing) map.set(item.id, item);
  for (const next of entries) {
    const prev = map.get(next.id);
    map.set(next.id, {
      ...next,
      resolved: false,
      personalNote: prev?.personalNote || next.personalNote || '',
      savedAtMs: Date.now(),
    });
  }
  writeJson(MISTAKE_KEY, Array.from(map.values()).slice(0, 300));
  window.dispatchEvent(new CustomEvent('sr1:mistakes-updated'));
}

export function toggleMistakeResolved(id: string): void {
  const next = getMistakeBank().map((m) =>
    m.id === id ? { ...m, resolved: !m.resolved } : m,
  );
  writeJson(MISTAKE_KEY, next);
  window.dispatchEvent(new CustomEvent('sr1:mistakes-updated'));
}

export function updateMistakeNote(id: string, personalNote: string): void {
  const next = getMistakeBank().map((m) =>
    m.id === id ? { ...m, personalNote: personalNote.slice(0, 500) } : m,
  );
  writeJson(MISTAKE_KEY, next);
}

export function removeMistake(id: string): void {
  const next = getMistakeBank().filter((m) => m.id !== id);
  writeJson(MISTAKE_KEY, next);
  window.dispatchEvent(new CustomEvent('sr1:mistakes-updated'));
}

/* ---------- Spaced Revision Reminders (Day 1, Day 7, Day 30) ---------- */
export function getSpacedRevisions(): SpacedRevisionEntry[] {
  const saved = readJson<SpacedRevisionEntry[]>(REVISION_KEY, []);
  if (saved.length > 0) return saved;
  // Seed gentle starter revision reminders aligned with pre-loaded chapters
  const now = Date.now();
  return [
    {
      chapterId: 'univ_cbse_c12_physics_ch1',
      chapterTitle: 'Electric Charges and Fields',
      exam: 'CBSE',
      subject: 'Physics',
      lastStudiedMs: now - DAY_MS,
      stage: 'day1',
      nextDueMs: now,
    },
    {
      chapterId: 'univ_upsc_polity_fr',
      chapterTitle: 'Fundamental Rights (Articles 12–35)',
      exam: 'UPSC',
      subject: 'Indian Polity',
      lastStudiedMs: now - 7 * DAY_MS,
      stage: 'day7',
      nextDueMs: now,
    },
    {
      chapterId: 'univ_ssc_quant_percent',
      chapterTitle: 'Percentage, Profit–Loss & Successive Discounts',
      exam: 'SSC',
      subject: 'Quantitative Aptitude',
      lastStudiedMs: now - 30 * DAY_MS,
      stage: 'day30',
      nextDueMs: now,
    },
  ];
}

export function recordChapterStudied(meta: {
  chapterId: string;
  chapterTitle: string;
  exam: string;
  subject: string;
}): void {
  const now = Date.now();
  const list = readJson<SpacedRevisionEntry[]>(REVISION_KEY, getSpacedRevisions());
  const idx = list.findIndex((x) => x.chapterId === meta.chapterId);
  if (idx >= 0) {
    list[idx] = { ...list[idx], lastStudiedMs: now };
  } else {
    list.unshift({
      ...meta,
      lastStudiedMs: now,
      stage: 'day1',
      nextDueMs: now + DAY_MS,
    });
  }
  writeJson(REVISION_KEY, list.slice(0, 40));
  writeJson(RESUME_KEY, { ...meta, visitedAtMs: now });
  bumpStudyStreak();
}

export function advanceRevisionStage(chapterId: string): void {
  const now = Date.now();
  const next = getSpacedRevisions().map((item) => {
    if (item.chapterId !== chapterId) return item;
    if (item.stage === 'day1') return { ...item, stage: 'day7' as const, nextDueMs: now + 7 * DAY_MS, lastStudiedMs: now };
    if (item.stage === 'day7') return { ...item, stage: 'day30' as const, nextDueMs: now + 30 * DAY_MS, lastStudiedMs: now };
    return { ...item, stage: 'mastered' as const, nextDueMs: now + 90 * DAY_MS, lastStudiedMs: now };
  });
  writeJson(REVISION_KEY, next);
}

export function getQuickResume(): {
  chapterId: string;
  chapterTitle: string;
  exam: string;
  subject: string;
  visitedAtMs: number;
} | null {
  return readJson(RESUME_KEY, null);
}

/* ---------- Flashcard Active Recall ---------- */
export function getFlashcardStates(chapterId: string): Record<string, 'know' | 'revise'> {
  const all = readJson<FlashcardReviewState[]>(FLASHCARD_KEY, []);
  const map: Record<string, 'know' | 'revise'> = {};
  for (const r of all) {
    if (r.chapterId === chapterId) map[r.cardId] = r.status;
  }
  return map;
}

export function setFlashcardState(
  chapterId: string,
  cardId: string,
  status: 'know' | 'revise',
): void {
  const all = readJson<FlashcardReviewState[]>(FLASHCARD_KEY, []);
  const filtered = all.filter((x) => !(x.chapterId === chapterId && x.cardId === cardId));
  filtered.push({ chapterId, cardId, status, updatedAtMs: Date.now() });
  writeJson(FLASHCARD_KEY, filtered);
}

/* ---------- Universal Bookmarks ---------- */
export function getUniversalBookmarks(): string[] {
  return readJson<string[]>(BOOKMARK_KEY, []);
}

export function toggleUniversalBookmark(chapterId: string): boolean {
  const list = getUniversalBookmarks();
  const exists = list.includes(chapterId);
  const next = exists ? list.filter((id) => id !== chapterId) : [...list, chapterId];
  writeJson(BOOKMARK_KEY, next);
  return !exists;
}

/* ---------- Study Streak & Daily Minutes ---------- */
export interface LocalStreakStats {
  streakDays: number;
  todayMinutes: number;
  dailyGoalMinutes: number;
  lastDate: string;
}

export function getStudyStreakStats(): LocalStreakStats {
  const today = new Date().toISOString().slice(0, 10);
  const stats = readJson<LocalStreakStats>(STREAK_KEY, {
    streakDays: 3,
    todayMinutes: 25,
    dailyGoalMinutes: 60,
    lastDate: today,
  });
  if (stats.lastDate !== today) {
    const yesterday = new Date(Date.now() - DAY_MS).toISOString().slice(0, 10);
    const continued = stats.lastDate === yesterday;
    const reset: LocalStreakStats = {
      streakDays: continued ? stats.streakDays : 1,
      todayMinutes: 0,
      dailyGoalMinutes: stats.dailyGoalMinutes || 60,
      lastDate: today,
    };
    writeJson(STREAK_KEY, reset);
    return reset;
  }
  return stats;
}

export function bumpStudyStreak(addMinutes = 5): LocalStreakStats {
  const cur = getStudyStreakStats();
  const next: LocalStreakStats = {
    ...cur,
    todayMinutes: Math.min(600, cur.todayMinutes + addMinutes),
  };
  writeJson(STREAK_KEY, next);
  window.dispatchEvent(new CustomEvent('sr1:progress-updated'));
  return next;
}

/* ---------- Cloud Hydration Merge Helpers ---------- */
export function replaceMistakeBankFromMerge(entries: MistakeBankEntry[]): void {
  const sorted = [...entries].sort((a, b) => b.savedAtMs - a.savedAtMs).slice(0, 300);
  writeJson(MISTAKE_KEY, sorted);
  window.dispatchEvent(new CustomEvent('sr1:mistakes-updated'));
}

export function replaceSpacedRevisionsFromMerge(entries: SpacedRevisionEntry[]): void {
  if (!entries.length) return;
  writeJson(REVISION_KEY, entries.slice(0, 40));
  window.dispatchEvent(new CustomEvent('sr1:progress-updated'));
}

export function replaceUniversalBookmarksFromMerge(ids: string[]): void {
  writeJson(BOOKMARK_KEY, Array.from(new Set(ids)));
  window.dispatchEvent(new CustomEvent('sr1:progress-updated'));
}

export function setQuickResumeFromCloud(meta: {
  chapterId: string;
  chapterTitle: string;
  exam: string;
  subject: string;
  visitedAtMs: number;
}): void {
  const cur = getQuickResume();
  if (!cur || meta.visitedAtMs >= cur.visitedAtMs) {
    writeJson(RESUME_KEY, meta);
    window.dispatchEvent(new CustomEvent('sr1:progress-updated'));
  }
}

