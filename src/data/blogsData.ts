import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { StudyLanguage, countMeaningfulWords, sanitizeId } from '@/types/platform';

export type BlogCategory =
  | 'Toughest Exams'
  | 'Exam Syllabus'
  | 'Education News'
  | 'Study Strategy'
  | 'Career Guide'
  | 'NCERT Guides';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Toughest Exams',
  'Exam Syllabus',
  'Education News',
  'Study Strategy',
  'Career Guide',
  'NCERT Guides',
];

export interface BlogPost {
  id: string; // Firestore doc ID (always starts with blog_)
  slug: string;
  title: string;
  excerpt: string;
  contentMarkdown: string;
  category: BlogCategory;
  author: string;
  language: StudyLanguage;
  tags: string[];
  coverImageUrl: string;
  publishedDate: string; // YYYY-MM-DD
  readMinutes: number;
  status: 'approved' | 'draft';
  source: 'firestore' | 'starter';
}

export function slugifyBlogTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

export function estimateReadMinutes(markdown: string): number {
  const words = countMeaningfulWords(markdown);
  return Math.max(1, Math.round(words / 200));
}

export function isValidBlogImageUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const STARTER_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog_top-toughest-exams-india',
    slug: 'top-toughest-exams-india',
    title: 'Top 10 Toughest Exams in India (2026–27): Selection Rate, Eligibility & Strategy',
    excerpt:
      'A clear, honest breakdown of India’s most competitive exams — from UPSC CSE and JEE Advanced to NEET UG, GATE, CAT, and CLAT — with real preparation tips.',
    category: 'Toughest Exams',
    author: 'SatyaRaj ONE Editorial',
    language: 'en',
    tags: ['UPSC', 'JEE Advanced', 'NEET UG', 'SSC CGL', 'Strategy'],
    coverImageUrl: '',
    publishedDate: '2026-12-20',
    readMinutes: 5,
    status: 'approved',
    source: 'starter',
    contentMarkdown: `## Why These Exams Are Considered the Toughest

India conducts some of the world’s largest competitive examinations each year. Difficulty comes from **massive applicant volume**, **multi-stage screening**, and **conceptual depth** rather than rote memory alone.

## Quick Comparison Table

| Rank | Exam | Conducting Body | Primary Field | Typical Stages |
| --- | --- | --- | --- | --- |
| 1 | UPSC CSE | UPSC | Civil Services (IAS/IPS/IFS) | Prelims + Mains + Interview |
| 2 | JEE Advanced | IITs | Engineering (IITs) | 2 CBT Papers |
| 3 | NEET UG | NTA | Medicine (MBBS/BDS) | Single OMR Exam |
| 4 | GATE | IISc / IITs | M.Tech & PSUs | Single CBT Paper |
| 5 | CAT | IIMs | Management (MBA) | CBT + WAT/PI |
| 6 | CLAT UG | NLU Consortium | Law (NLUs) | Passage-Based Exam |
| 7 | SSC CGL | SSC | Central Govt. Posts | Tier-I + Tier-II CBT |
| 8 | NDA / CDS | UPSC | Defence Services | Written + SSB Interview |

## Key Preparation Principles That Actually Work

1. **Master the Core Syllabus First** — Complete NCERT foundations before buying multiple reference books.
2. **Practice Previous Year Questions (PYQs)** — Last 10 years of papers reveal examiner thinking faster than anything else.
3. **Maintain an Error Notebook** — Track every wrong and skipped question and revisit them weekly.
4. **Simulate Real Exam Conditions** — Take timed mocks with the exact negative marking rule of your target exam.

> Consistency over 10–12 months always beats last-minute cramming. Pick one exam lens, stick to one crisp resource list, and revise in Day 1 / Day 7 / Day 30 cycles.`,
  },
  {
    id: 'blog_complete-exam-syllabus-guide',
    slug: 'complete-exam-syllabus-guide',
    title: 'Complete Syllabus Snapshot: UPSC CSE, SSC CGL, JEE Main, NEET UG & CUET',
    excerpt:
      'One clean bookmarkable reference comparing subjects, paper patterns, and marking schemes across India’s top 5 national examinations.',
    category: 'Exam Syllabus',
    author: 'SatyaRaj ONE Editorial',
    language: 'en',
    tags: ['Syllabus', 'CBSE', 'UPSC', 'SSC', 'NTA'],
    coverImageUrl: '',
    publishedDate: '2026-12-22',
    readMinutes: 4,
    status: 'approved',
    source: 'starter',
    contentMarkdown: `## Choosing the Right Exam Syllabus

Before diving into books, align your daily study plan with the **official marking scheme** and **subject weightage** of your target exam.

### 1. UPSC Civil Services (CSE)
- **Prelims:** GS Paper I (Polity, Economy, History, Geography, Environment, Science & Tech, Current Affairs) + CSAT (qualifying 33%). Marking: **+2 / -0.66**.
- **Mains:** Essay + GS I–IV + Optional Paper I & II + Qualifying Languages.
- **Personality Test:** 275 marks.

### 2. SSC CGL & CHSL
- **Core Subjects:** Quantitative Aptitude, General Intelligence & Reasoning, English Comprehension, General Awareness.
- **Marking (Tier-I):** **+2 / -0.50**. Speed and accuracy decide selection.

### 3. JEE Main & JEE Advanced
- **Core Subjects:** Physics, Chemistry, and Mathematics (Classes 11 & 12 NCERT base + multi-concept numericals).
- **JEE Main Marking:** **+4 / -1** for MCQs.

### 4. NEET UG
- **Core Subjects:** Biology (50% weightage — Botany & Zoology), Physics, and Chemistry.
- **Marking:** **+4 / -1**. Line-by-line NCERT mastery is non-negotiable.

### 5. CUET UG
- **Structure:** Languages + Class 12 Domain Subjects + General Test (depending on university eligibility).
- **Marking:** **+5 / -1** (verify the latest NTA bulletin each cycle).`,
  },
  {
    id: 'blog_verify-exam-news-avoid-rumours',
    slug: 'verify-exam-news-avoid-rumours',
    title: 'How Students Can Verify Exam Dates & Avoid Fake Social Media Rumours',
    excerpt:
      'A practical 4-step checklist to verify admit cards, syllabus updates, and result dates directly from official government portals.',
    category: 'Education News',
    author: 'SatyaRaj ONE Editorial',
    language: 'en',
    tags: ['Exam Alerts', 'Official Portals', 'Students'],
    coverImageUrl: '',
    publishedDate: '2026-12-25',
    readMinutes: 3,
    status: 'approved',
    source: 'starter',
    contentMarkdown: `## Never Panic Over Forwarded PDFs

Every exam season, viral screenshots claiming sudden postponements or syllabus deletions distract thousands of hardworking students. Always verify notices before changing your study schedule.

## Official Portals Bookmark List

- **CBSE Board & Sample Papers:** cbse.gov.in · cbseacademic.nic.in
- **UPSC CSE / NDA / CDS:** upsc.gov.in
- **SSC CGL / CHSL / MTS:** ssc.gov.in
- **JEE Main & CUET UG:** jeemain.nta.nic.in · cuet.nta.nic.in
- **NEET UG:** neet.nta.nic.in
- **JEE Advanced:** jeeadv.ac.in
- **CLAT UG:** consortiumofnlus.ac.in

## 4-Step Verification Rule

1. Check if the notice appears under **Public Notices / Latest News** on the official domain ending in **.gov.in**, **.nic.in**, or **.ac.in**.
2. Confirm the **date and file number** on the PDF circular.
3. Cross-check with the Live Alerts ticker at the top of SatyaRaj ONE for reputable news outlets.
4. Keep studying calmly until an official notification confirms any change.`,
  },
];

function categoryFromSubjectId(raw: string): BlogCategory {
  const clean = raw.replace(/^blog::/, '').trim();
  const match = BLOG_CATEGORIES.find((c) => c.toLowerCase() === clean.toLowerCase());
  return match || 'Education News';
}

function docToBlogPost(docId: string, d: Record<string, unknown>): BlogPost | null {
  const tid = String(d.topicId || docId);
  if (!tid.startsWith('blog_')) return null;

  const meta = (d.mindMapData && typeof d.mindMapData === 'object'
    ? d.mindMapData
    : {}) as Record<string, unknown>;
  const branches = Array.isArray(meta.branches) ? (meta.branches as Array<Record<string, unknown>>) : [];
  const firstBranch = branches[0] || {};
  const children = Array.isArray(firstBranch.children)
    ? (firstBranch.children as Array<Record<string, unknown>>)
    : [];
  const metaChild = children[0] || {};

  const slug = sanitizeId(String(meta.centralTitle || tid.slice(5)))
    .replace(/_/g, '-')
    .toLowerCase();
  const contentMarkdown = String(d.detailedMarkdown || '');
  const rawTags = String(metaChild.label || '');
  const tags = rawTags
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 8);
  const coverImageUrl = String(firstBranch.summary || '').trim();
  const publishedDate = String(metaChild.explanation || new Date().toISOString().slice(0, 10));
  const readMinutes = Math.max(1, Number(metaChild.examTip || estimateReadMinutes(contentMarkdown)));
  const status = d.status === 'draft' ? 'draft' : 'approved';

  return {
    id: docId,
    slug: slug || tid.slice(5),
    title: String(d.chapterId || 'Untitled Article'),
    excerpt: String(d.revisionMarkdown || ''),
    contentMarkdown,
    category: categoryFromSubjectId(String(d.subjectId || '')),
    author: String(meta.overview || 'SatyaRaj ONE Editorial'),
    language: (d.language === 'hi' || d.language === 'hinglish' ? d.language : 'en') as StudyLanguage,
    tags,
    coverImageUrl: isValidBlogImageUrl(coverImageUrl) ? coverImageUrl : '',
    publishedDate,
    readMinutes,
    status,
    source: 'firestore',
  };
}

/**
 * Fetches published blogs (for students/guests) or all blogs including drafts (for Admin).
 * Reuses the existing `/topicContents` Firestore collection with `topicId` prefix `blog_`
 * so zero rule redeployment is needed.
 */
export async function fetchBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
  let remote: BlogPost[] = [];
  try {
    const q = includeDrafts
      ? query(
          collection(db, 'topicContents'),
          where('status', 'in', ['approved', 'draft']),
          limit(200),
        )
      : query(
          collection(db, 'topicContents'),
          where('status', '==', 'approved'),
          limit(200),
        );
    const snap = await getDocs(q);
    remote = snap.docs
      .map((s) => docToBlogPost(s.id, s.data() as Record<string, unknown>))
      .filter((x): x is BlogPost => x !== null);
  } catch {
    remote = [];
  }

  // Merge Firestore posts over starter posts by slug (Admin can override or delete starter IDs later)
  const map = new Map<string, BlogPost>();
  for (const starter of STARTER_BLOG_POSTS) {
    map.set(starter.slug, starter);
  }
  for (const post of remote) {
    map.set(post.slug, post);
  }

  const combined = Array.from(map.values()).filter((p) => includeDrafts || p.status === 'approved');
  combined.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  return combined;
}

export async function saveBlogPostAdmin(
  input: {
    slug: string;
    title: string;
    excerpt: string;
    contentMarkdown: string;
    category: BlogCategory;
    author: string;
    language: StudyLanguage;
    tags: string[];
    coverImageUrl: string;
    publishedDate: string;
    status: 'approved' | 'draft';
  },
  adminEmail: string,
): Promise<BlogPost> {
  const cleanSlug = slugifyBlogTitle(input.slug || input.title) || `post-${Date.now()}`;
  const docId = sanitizeId(`blog_${cleanSlug.replace(/-/g, '_')}`).slice(0, 120);
  const contentMarkdown = input.contentMarkdown.slice(0, 118000);
  const excerpt = (input.excerpt.trim() || contentMarkdown.replace(/[#*`>|_[\]-]+/g, ' ').slice(0, 180)).slice(
    0,
    500,
  );
  const readMinutes = estimateReadMinutes(contentMarkdown);
  const safeCover = isValidBlogImageUrl(input.coverImageUrl.trim())
    ? input.coverImageUrl.trim().slice(0, 400)
    : '';
  const tags = input.tags.map((t) => t.trim()).filter(Boolean).slice(0, 8);
  const publishedDate = input.publishedDate || new Date().toISOString().slice(0, 10);

  await setDoc(doc(db, 'topicContents', docId), {
    topicId: docId,
    subjectId: `blog::${input.category}`.slice(0, 98),
    chapterId: input.title.trim().slice(0, 118),
    classLevel: 12,
    language: input.language,
    detailedMarkdown: contentMarkdown,
    revisionMarkdown: excerpt,
    mindMapData: {
      centralTitle: cleanSlug,
      overview: (input.author.trim() || 'SatyaRaj ONE Editorial').slice(0, 80),
      branches: [
        {
          id: 'meta',
          title: input.category,
          summary: safeCover,
          children: [
            {
              id: 'm1',
              label: tags.join(', ').slice(0, 160),
              explanation: publishedDate,
              examTip: String(readMinutes),
            },
          ],
        },
      ],
    },
    detailedWordCount: countMeaningfulWords(contentMarkdown),
    revisionWordCount: countMeaningfulWords(excerpt),
    mindMapWordCount: tags.length,
    status: input.status,
    updatedBy: adminEmail.slice(0, 160),
    updatedAt: serverTimestamp(),
  });

  return {
    id: docId,
    slug: cleanSlug,
    title: input.title.trim(),
    excerpt,
    contentMarkdown,
    category: input.category,
    author: input.author.trim() || 'SatyaRaj ONE Editorial',
    language: input.language,
    tags,
    coverImageUrl: safeCover,
    publishedDate,
    readMinutes,
    status: input.status,
    source: 'firestore',
  };
}

export async function deleteBlogPostAdmin(docId: string): Promise<void> {
  await deleteDoc(doc(db, 'topicContents', sanitizeId(docId)));
}
