export type EditorialSearchIntent =
  | 'informational'
  | 'navigational'
  | 'transactional'
  | 'commercial'
  | 'comparative';

export type EditorialPriority = 'high' | 'medium' | 'low';
export type EditorialContentType = 'evergreen' | 'news';
export type EditorialDraftStatus = 'slot' | 'planned' | 'outlined' | 'drafted' | 'in_review';
export type EditorialFactCheckStatus = 'pending' | 'in_progress' | 'verified' | 'needs_update';
export type EditorialPublicationStatus = 'not_started' | 'ready' | 'published' | 'archived';

export interface EditorialQualityChecks {
  originality: boolean;
  facts: boolean;
  grammar: boolean;
  seo: boolean;
  mobile: boolean;
  internalLinks: boolean;
  branding: boolean;
}

export const QUALITY_GATE_ITEMS: Array<{
  key: keyof EditorialQualityChecks;
  label: string;
  description: string;
}> = [
  {
    key: 'originality',
    label: 'Originality Review',
    description: 'Written in SatyaRaj ONE’s voice; zero copied competitor or textbook text.',
  },
  {
    key: 'facts',
    label: 'Fact Verification',
    description: 'Eligibility, age limits, pattern, and fees verified against official sources.',
  },
  {
    key: 'grammar',
    label: 'Grammar & Bilingual Check',
    description: 'Clear English and Hindi language with accurate terminology and spelling.',
  },
  {
    key: 'seo',
    label: 'SEO & Search Intent',
    description: 'Matches real student query with clean title, meta description, and canonical URL.',
  },
  {
    key: 'mobile',
    label: 'Mobile Readability',
    description: 'Tables scroll cleanly, text measure is comfortable, no visual clutter.',
  },
  {
    key: 'internalLinks',
    label: 'Internal Links Verified',
    description: 'All journey links point to live, working SatyaRaj ONE pages.',
  },
  {
    key: 'branding',
    label: 'Branding & Attribution',
    description: 'Official SatyaRaj ONE mark, Editorial Team credit, and review date visible.',
  },
];

export interface EditorialRegistryItem {
  blogId: string;
  category: string;
  examName: string;
  articleTitle: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: EditorialSearchIntent;
  priority: EditorialPriority;
  contentType: EditorialContentType;
  suggestedUrl: string;
  officialSources: string[];
  relatedArticleIds: string[];
  draftStatus: EditorialDraftStatus;
  factCheckStatus: EditorialFactCheckStatus;
  publicationStatus: EditorialPublicationStatus;
  qualityChecks: EditorialQualityChecks;
  notes: string;
  lastUpdated: string;
  updatedBy: string;
}

export function allQualityGatesPassed(qc: EditorialQualityChecks): boolean {
  return (
    qc.originality &&
    qc.facts &&
    qc.grammar &&
    qc.seo &&
    qc.mobile &&
    qc.internalLinks &&
    qc.branding
  );
}

export function countPassedQualityGates(qc: EditorialQualityChecks): number {
  return QUALITY_GATE_ITEMS.filter((g) => qc[g.key]).length;
}

export function createEmptyQualityChecks(): EditorialQualityChecks {
  return {
    originality: false,
    facts: false,
    grammar: false,
    seo: false,
    mobile: false,
    internalLinks: false,
    branding: false,
  };
}

export function createPassedQualityChecks(): EditorialQualityChecks {
  return {
    originality: true,
    facts: true,
    grammar: true,
    seo: true,
    mobile: true,
    internalLinks: true,
    branding: true,
  };
}

export interface BilingualString {
  en: string;
  hi: string;
}

export interface SscClusterQuickFact {
  label: BilingualString;
  value: BilingualString;
}

export interface SscClusterTable {
  caption: BilingualString;
  headers: BilingualString[];
  rows: BilingualString[][];
}

export interface SscClusterSection {
  id: string;
  heading: BilingualString;
  paragraphs: BilingualString[];
  bullets?: BilingualString[];
  table?: SscClusterTable;
  callout?: {
    title: BilingualString;
    body: BilingualString;
  };
}

export interface SscClusterMcq {
  id: string;
  prompt: BilingualString;
  options: BilingualString[];
  correctIndex: number;
  explanation: BilingualString;
  distractorNote: BilingualString;
}

export interface SscClusterFaq {
  question: BilingualString;
  answer: BilingualString;
}

export type SscDiagramKind =
  | 'selection-pipeline'
  | 'tier2-architecture'
  | 'weekly-timetable'
  | 'student-journey'
  | 'age-relaxation-scale'
  | 'pay-level-ladder';

export interface SscCglClusterArticle {
  slug: string; // URL segment under /guides/ssc-cgl/:slug (empty '' for hub)
  blogId: string; // Maps to editorial_registry SR1-001 .. SR1-012
  order: number;
  shortLabel: BilingualString;
  contentType: EditorialContentType;
  publishedDate: string;
  lastReviewedDate: string;
  readMinutes: number;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: BilingualString;
  deck: BilingualString;
  officialSources: Array<{ label: string; url: string }>;
  quickFacts: SscClusterQuickFact[];
  diagramKind?: SscDiagramKind;
  diagramCaption?: BilingualString;
  sections: SscClusterSection[];
  commonMistakes: BilingualString[];
  definitions: Array<{ term: BilingualString; meaning: BilingualString }>;
  practiceMcqs: SscClusterMcq[];
  revisionChecklist: BilingualString[];
  faqs: SscClusterFaq[];
  relatedSlugs: string[];
  isTentativeNotice?: boolean;
}

export type ExamClusterDiagramKind =
  | 'upsc-stages'
  | 'upsc-mains-marks'
  | 'upsc-attempts'
  | 'upsc-allocation'
  | 'jee-pattern'
  | 'jee-pathway'
  | 'jee-allocation'
  | 'neet-pattern'
  | 'neet-counselling'
  | 'neet-allocation'
  | 'cuet-structure'
  | 'cuet-admission'
  | 'cuet-allocation'
  | 'student-journey';

export interface ExamClusterArticle {
  slug: string; // URL segment under /guides/<baseSlug>/:slug (empty '' for hub)
  blogId: string; // Editorial registry code e.g. UPSC-01, JEE-01, NEET-01, CUET-01
  order: number;
  shortLabel: BilingualString;
  contentType: EditorialContentType;
  publishedDate: string;
  lastReviewedDate: string;
  readMinutes: number;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: BilingualString;
  deck: BilingualString;
  officialSources: Array<{ label: string; url: string }>;
  quickFacts: SscClusterQuickFact[];
  diagramKind?: ExamClusterDiagramKind;
  diagramCaption?: BilingualString;
  sections: SscClusterSection[];
  commonMistakes: BilingualString[];
  definitions: Array<{ term: BilingualString; meaning: BilingualString }>;
  practiceMcqs: SscClusterMcq[];
  revisionChecklist: BilingualString[];
  faqs: SscClusterFaq[];
  relatedSlugs: string[];
  isTentativeNotice?: boolean;
}

export interface ExamClusterNextStep {
  label: BilingualString;
  kind: 'portal' | 'chapter' | 'tests' | 'mistake-bank' | 'current-affairs';
  portalId?: 'upsc' | 'jee' | 'neet' | 'cuet' | 'ssc' | 'cbse' | 'clat';
  universalChapterId?: string;
}

export interface ExamClusterConfig {
  examKey: 'upsc' | 'jee' | 'neet' | 'cuet';
  baseSlug: string; // e.g. 'upsc-civil-services'
  shortName: string; // e.g. 'UPSC CSE'
  clusterLabel: BilingualString;
  officialDomain: string;
  officialUrl: string;
  articles: ExamClusterArticle[];
  nextSteps: ExamClusterNextStep[];
}

