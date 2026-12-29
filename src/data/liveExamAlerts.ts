import { ExamPortalId } from '@/types/platform';

export type LiveExamCategory =
  | 'UPSC'
  | 'SSC'
  | 'NTA / JEE-NEET'
  | 'CBSE'
  | 'CUET'
  | 'CLAT'
  | 'State PSC'
  | 'Exam Alert';

export interface LiveExamAlert {
  id: string;
  title: string;
  source: string;
  pubDate: string;
  link: string;
  category: LiveExamCategory;
  isFallback?: boolean;
  targetPortal?: ExamPortalId;
}

export interface LiveExamAlertsResult {
  items: LiveExamAlert[];
  isLive: boolean;
  fromCache: boolean;
  updatedAtMs: number;
}

const CACHE_KEY = 'sr1_live_exam_alerts_v1';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const GOOGLE_NEWS_RSS_URL =
  'https://news.google.com/rss/search?q=(UPSC+OR+SSC+CGL+OR+SSC+CHSL+OR+JEE+Main+OR+NEET+UG+OR+CBSE+Board+OR+CUET+OR+CLAT)+India+exam&hl=en-IN&gl=IN&ceid=IN:en';

const RSS2JSON_ENDPOINT = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  GOOGLE_NEWS_RSS_URL,
)}`;

export const FALLBACK_EVERGREEN_ALERTS: LiveExamAlert[] = [
  {
    id: 'fb-upsc',
    title: 'UPSC CSE Prelims & Mains: Check official exam calendar, OTR registration & notifications',
    source: 'upsc.gov.in (Official Portal)',
    pubDate: '',
    link: 'https://upsc.gov.in/examinations/exam-calendar',
    category: 'UPSC',
    isFallback: true,
    targetPortal: 'upsc',
  },
  {
    id: 'fb-ssc',
    title: 'SSC CGL, CHSL & MTS: Track OTR registration, exam schedule & admit card releases',
    source: 'ssc.gov.in (Official Portal)',
    pubDate: '',
    link: 'https://ssc.gov.in/',
    category: 'SSC',
    isFallback: true,
    targetPortal: 'ssc',
  },
  {
    id: 'fb-nta',
    title: 'NTA JEE Main & NEET UG: Verify syllabus, application window, city slip & results',
    source: 'jeemain.nta.nic.in (Official Portal)',
    pubDate: '',
    link: 'https://jeemain.nta.nic.in/',
    category: 'NTA / JEE-NEET',
    isFallback: true,
    targetPortal: 'jee',
  },
  {
    id: 'fb-cbse',
    title: 'CBSE Classes 10 & 12: Latest sample question papers, marking schemes & board circulars',
    source: 'cbseacademic.nic.in (Official Portal)',
    pubDate: '',
    link: 'https://cbseacademic.nic.in/',
    category: 'CBSE',
    isFallback: true,
    targetPortal: 'cbse',
  },
  {
    id: 'fb-cuet',
    title: 'CUET UG: Match Class 12 domain subjects & check NTA university admission alerts',
    source: 'cuet.nta.nic.in (Official Portal)',
    pubDate: '',
    link: 'https://cuet.nta.nic.in/',
    category: 'CUET',
    isFallback: true,
    targetPortal: 'cuet',
  },
];

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function categorizeExamHeadline(rawTitle: string): {
  category: LiveExamCategory;
  targetPortal?: ExamPortalId;
} {
  const t = rawTitle.toLowerCase();
  if (/\b(upsc|ias|ips|ifs|civil services|nda|cds|capf|epfo)\b/.test(t)) {
    return { category: 'UPSC', targetPortal: 'upsc' };
  }
  if (/\b(ssc|cgl|chsl|mts|gd constable|cpo|stenographer|je exam)\b/.test(t)) {
    return { category: 'SSC', targetPortal: 'ssc' };
  }
  if (/\b(jee|neet|nta|iit|aiims|nit|jee main|jee advanced)\b/.test(t)) {
    return {
      category: 'NTA / JEE-NEET',
      targetPortal: t.includes('neet') || t.includes('aiims') ? 'neet' : 'jee',
    };
  }
  if (/\b(cbse|class 10|class 12|board exam|ncert|date sheet|datesheet)\b/.test(t)) {
    return { category: 'CBSE', targetPortal: 'cbse' };
  }
  if (/\b(cuet|common university entrance)\b/.test(t)) {
    return { category: 'CUET', targetPortal: 'cuet' };
  }
  if (/\b(clat|nlu|ailet|law entrance)\b/.test(t)) {
    return { category: 'CLAT', targetPortal: 'clat' };
  }
  if (/\b(uppsc|bpsc|mppsc|mpsc|rpsc|ras|wbcs|kpsc|state psc|pcs)\b/.test(t)) {
    return { category: 'State PSC' };
  }
  return { category: 'Exam Alert' };
}

export function getTickerBadgeClasses(category: LiveExamCategory): string {
  switch (category) {
    case 'UPSC':
      return 'bg-amber-500/20 text-amber-200 border-amber-400/40';
    case 'SSC':
      return 'bg-orange-500/20 text-orange-200 border-orange-400/40';
    case 'NTA / JEE-NEET':
      return 'bg-indigo-500/25 text-indigo-200 border-indigo-400/45';
    case 'CBSE':
      return 'bg-sky-500/20 text-sky-200 border-sky-400/40';
    case 'CUET':
      return 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40';
    case 'CLAT':
      return 'bg-rose-500/20 text-rose-200 border-rose-400/40';
    case 'State PSC':
      return 'bg-purple-500/20 text-purple-200 border-purple-400/40';
    default:
      return 'bg-slate-600/35 text-slate-200 border-slate-400/35';
  }
}

export function getModalBadgeClasses(category: LiveExamCategory): string {
  switch (category) {
    case 'UPSC':
      return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
    case 'SSC':
      return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800';
    case 'NTA / JEE-NEET':
      return 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800';
    case 'CBSE':
      return 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800';
    case 'CUET':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
    case 'CLAT':
      return 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800';
    case 'State PSC':
      return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitGoogleNewsTitle(raw: string, fallbackSource?: string): {
  title: string;
  source: string;
} {
  const clean = decodeHtmlEntities(raw || '');
  const idx = clean.lastIndexOf(' - ');
  if (idx > 18 && idx < clean.length - 3) {
    return {
      title: clean.slice(0, idx).trim(),
      source: clean.slice(idx + 3).trim(),
    };
  }
  return {
    title: clean,
    source: fallbackSource ? decodeHtmlEntities(fallbackSource) : 'Google News',
  };
}

interface StoredCache {
  savedAtMs: number;
  items: LiveExamAlert[];
}

function readCache(): StoredCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredCache;
    if (!parsed || !Array.isArray(parsed.items) || parsed.items.length === 0) return null;
    if (typeof parsed.savedAtMs !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(items: LiveExamAlert[]): void {
  try {
    const payload: StoredCache = {
      savedAtMs: Date.now(),
      items,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchLiveExamAlerts(forceRefresh = false): Promise<LiveExamAlertsResult> {
  const cached = readCache();
  if (!forceRefresh && cached && Date.now() - cached.savedAtMs < CACHE_TTL_MS) {
    return {
      items: cached.items,
      isLive: true,
      fromCache: true,
      updatedAtMs: cached.savedAtMs,
    };
  }

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    const resp = await fetch(RSS2JSON_ENDPOINT, { signal: controller.signal });
    window.clearTimeout(timer);

    if (!resp.ok) {
      throw new Error(`RSS feed HTTP ${resp.status}`);
    }

    const data = (await resp.json()) as {
      status?: string;
      items?: Array<{
        title?: string;
        link?: string;
        pubDate?: string;
        guid?: string;
        author?: string;
      }>;
    };

    if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
      throw new Error('Empty RSS feed response');
    }

    const parsedItems: LiveExamAlert[] = [];
    const seenTitles = new Set<string>();

    for (let i = 0; i < data.items.length; i++) {
      const raw = data.items[i];
      if (!raw?.title || !raw?.link || !isSafeExternalUrl(raw.link)) continue;
      const { title, source } = splitGoogleNewsTitle(raw.title, raw.author);
      const dedupeKey = title.toLowerCase();
      if (!title || seenTitles.has(dedupeKey)) continue;
      seenTitles.add(dedupeKey);

      const { category, targetPortal } = categorizeExamHeadline(title);
      parsedItems.push({
        id: String(raw.guid || `rss_${i}_${Date.now()}`).slice(0, 120),
        title,
        source,
        pubDate: String(raw.pubDate || ''),
        link: raw.link,
        category,
        targetPortal,
      });
      if (parsedItems.length >= 20) break;
    }

    if (parsedItems.length === 0) {
      throw new Error('No valid RSS headlines parsed');
    }

    // Sort newest first when valid dates exist
    parsedItems.sort((a, b) => {
      const da = Date.parse(a.pubDate.replace(' ', 'T')) || 0;
      const db = Date.parse(b.pubDate.replace(' ', 'T')) || 0;
      return db - da;
    });

    writeCache(parsedItems);
    return {
      items: parsedItems,
      isLive: true,
      fromCache: false,
      updatedAtMs: Date.now(),
    };
  } catch {
    if (cached && cached.items.length > 0) {
      return {
        items: cached.items,
        isLive: true,
        fromCache: true,
        updatedAtMs: cached.savedAtMs,
      };
    }
    return {
      items: FALLBACK_EVERGREEN_ALERTS,
      isLive: false,
      fromCache: false,
      updatedAtMs: Date.now(),
    };
  }
}

export function formatAlertDate(raw: string): string {
  if (!raw) return 'Official Portal';
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T');
  const ms = Date.parse(normalized);
  if (!Number.isFinite(ms)) return raw;
  try {
    return new Date(ms).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return raw;
  }
}
