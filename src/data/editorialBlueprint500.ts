import {
  EditorialContentType,
  EditorialPriority,
  EditorialRegistryItem,
  EditorialSearchIntent,
  createEmptyQualityChecks,
  createPassedQualityChecks,
} from '@/types/editorial';

const TODAY = '2026-12-29';

/** Exact 12 published bilingual SSC CGL Knowledge Cluster records (SR1-001 to SR1-012). */
const SSC_CGL_PUBLISHED_SLOTS: EditorialRegistryItem[] = [
  {
    blogId: 'SR1-001',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Complete Guide: Overview, Posts, Stages & How the Exam Works',
    primaryKeyword: 'what is ssc cgl exam',
    secondaryKeywords: ['ssc cgl complete guide', 'ssc cgl overview', 'ssc cgl posts', 'staff selection commission cgl'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-002', 'SR1-005', 'SR1-006', 'SR1-009'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Pillar hub for the SSC CGL bilingual knowledge cluster.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-002',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Eligibility Criteria: Nationality, Attempts & Post-Wise Rules',
    primaryKeyword: 'ssc cgl eligibility criteria',
    secondaryKeywords: ['who can apply for ssc cgl', 'ssc cgl attempts limit', 'ssc cgl eligibility'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/eligibility',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-001', 'SR1-003', 'SR1-004'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Covers general eligibility, no fixed attempt cap, nationality, and PWBD rules.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-003',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Age Limit & Category Relaxation (Post-Wise Breakdown)',
    primaryKeyword: 'ssc cgl age limit',
    secondaryKeywords: ['ssc cgl age relaxation obc sc st', 'ssc cgl maximum age', 'ssc cgl age limit post wise'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/age-limit',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-002', 'SR1-004', 'SR1-009'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Full age bands (18–27, 20–30, 18–30, 18–32) and government relaxation matrix.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-004',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Educational Qualification: Required Degrees for ASO, Inspector & JSO',
    primaryKeyword: 'ssc cgl educational qualification',
    secondaryKeywords: ['ssc cgl degree requirement', 'ssc cgl jso qualification', 'final year student ssc cgl'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/qualification',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-002', 'SR1-003', 'SR1-007'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Distinguishes general graduate posts from JSO and Statistical Investigator.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-005',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Syllabus (Tier-I & Tier-II): Complete Subject-Wise Topics',
    primaryKeyword: 'ssc cgl syllabus',
    secondaryKeywords: ['ssc cgl tier 1 syllabus', 'ssc cgl tier 2 syllabus', 'ssc cgl quant topics'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/syllabus',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-006', 'SR1-010', 'SR1-011'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Complete topic list across Maths, Reasoning, English, GA, Computer & Statistics.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-006',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Exam Pattern, Marking Scheme & Normalization Explained',
    primaryKeyword: 'ssc cgl exam pattern',
    secondaryKeywords: ['ssc cgl negative marking', 'ssc cgl tier 2 pattern', 'ssc cgl dest typing test'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/exam-pattern',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-005', 'SR1-008', 'SR1-011'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Explains Tier-I qualifying nature, Tier-II session modules, Computer & DEST.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-007',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Application Process, Fees & Document Checklist (Step-by-Step)',
    primaryKeyword: 'ssc cgl application form process',
    secondaryKeywords: ['ssc cgl application fee', 'ssc cgl otr registration', 'ssc cgl documents required'],
    searchIntent: 'transactional',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/application-process',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-002', 'SR1-004', 'SR1-012'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'One-Time Registration (OTR), live photo rule, fee exemptions, common rejection causes.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-008',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Selection Process: From Tier-I Merit to Document Verification',
    primaryKeyword: 'ssc cgl selection process',
    secondaryKeywords: ['ssc cgl merit list', 'ssc cgl post preference', 'ssc cgl document verification'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/selection-process',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-006', 'SR1-009', 'SR1-012'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'End-to-end walkthrough including option-cum-preference submission and joining.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-009',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Salary, Pay Levels, Job Profile & Career Growth (7th CPC)',
    primaryKeyword: 'ssc cgl salary and posts',
    secondaryKeywords: ['ssc cgl in hand salary', 'ssc cgl pay level 4 to 8', 'income tax inspector salary'],
    searchIntent: 'comparative',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/salary-career',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-001', 'SR1-003', 'SR1-008'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Honest 7th CPC pay-band matrix (Levels 4–8) with note on city-class allowances.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-010',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Preparation Strategy, 6-Month Roadmap & Daily Study Timetable',
    primaryKeyword: 'how to prepare for ssc cgl',
    secondaryKeywords: ['ssc cgl preparation strategy for beginners', 'ssc cgl study timetable', 'best books for ssc cgl'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/preparation-strategy',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-005', 'SR1-011', 'SR1-001'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Beginner roadmap, realistic 4–6 hour working/student timetable, standard booklist.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-011',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Previous-Year Paper Analysis, Subject Weightage & Common Mistakes',
    primaryKeyword: 'ssc cgl previous year paper analysis',
    secondaryKeywords: ['ssc cgl topic wise weightage', 'ssc cgl quant mistakes', 'ssc cgl mock test analysis'],
    searchIntent: 'informational',
    priority: 'high',
    contentType: 'evergreen',
    suggestedUrl: '/guides/ssc-cgl/pyq-analysis',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-005', 'SR1-006', 'SR1-010'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Pattern trends, high-return chapters, and structured error-notebook protocol.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
  {
    blogId: 'SR1-012',
    category: 'SSC Examinations',
    examName: 'SSC CGL',
    articleTitle: 'SSC CGL Official Updates, Exam Dates Guide & Frequently Asked Questions',
    primaryKeyword: 'ssc cgl important dates and updates',
    secondaryKeywords: ['ssc cgl faq', 'ssc cgl official notification check', 'ssc cgl latest news'],
    searchIntent: 'navigational',
    priority: 'high',
    contentType: 'news',
    suggestedUrl: '/guides/ssc-cgl/official-updates',
    officialSources: ['https://ssc.gov.in'],
    relatedArticleIds: ['SR1-001', 'SR1-007', 'SR1-008'],
    draftStatus: 'drafted',
    factCheckStatus: 'verified',
    publicationStatus: 'published',
    qualityChecks: createPassedQualityChecks(),
    notes: 'Time-sensitive official calendar verification guide; updated whenever SSC publishes notices.',
    lastUpdated: TODAY,
    updatedBy: 'SatyaRaj ONE Editorial Team',
  },
];

interface ExamBlueprintSpec {
  category: string;
  examName: string;
  slugBase: string;
  authorityUrl: string;
  priority: EditorialPriority;
  topics: Array<{
    key: string;
    title: string;
    keyword: string;
    intent: EditorialSearchIntent;
    type: EditorialContentType;
  }>;
}

const STANDARD_EVERGREEN_TOPICS: Array<{
  key: string;
  label: string;
  kw: string;
  intent: EditorialSearchIntent;
}> = [
  { key: 'overview', label: 'Complete Overview & Exam Guide', kw: 'exam overview guide', intent: 'informational' },
  { key: 'eligibility', label: 'Eligibility Criteria & Nationality Rules', kw: 'eligibility criteria', intent: 'informational' },
  { key: 'age-limit', label: 'Age Limit & Category Relaxation Matrix', kw: 'age limit relaxation', intent: 'informational' },
  { key: 'qualification', label: 'Educational Qualification Requirements', kw: 'educational qualification', intent: 'informational' },
  { key: 'syllabus', label: 'Complete Subject-Wise Syllabus', kw: 'syllabus topics', intent: 'informational' },
  { key: 'exam-pattern', label: 'Exam Pattern & Marking Scheme', kw: 'exam pattern marking scheme', intent: 'informational' },
  { key: 'application-process', label: 'Application Process, Fees & Documents', kw: 'application form process fees', intent: 'transactional' },
  { key: 'selection-process', label: 'Selection Process & Final Merit', kw: 'selection process', intent: 'informational' },
  { key: 'salary-career', label: 'Salary, Pay Scale & Career Growth', kw: 'salary job profile career', intent: 'comparative' },
  { key: 'preparation-strategy', label: 'Preparation Strategy & Study Timetable', kw: 'how to prepare strategy', intent: 'informational' },
  { key: 'best-books', label: 'Recommended Books & Study Material Guide', kw: 'best books study material', intent: 'commercial' },
  { key: 'pyq-analysis', label: 'Previous-Year Paper Analysis & Weightage', kw: 'previous year paper analysis', intent: 'informational' },
  { key: 'common-mistakes', label: 'Common Mistakes & Exam-Day Checklist', kw: 'common mistakes tips', intent: 'informational' },
  { key: 'official-updates', label: 'Official Notification & Important Dates Tracker', kw: 'important dates notification', intent: 'news' as unknown as EditorialSearchIntent },
  { key: 'faqs', label: 'Frequently Asked Questions & Myths Clarified', kw: 'faq questions answers', intent: 'informational' },
];

const EXAM_FAMILIES: Array<{
  category: string;
  examName: string;
  slugBase: string;
  authorityUrl: string;
  priority: EditorialPriority;
}> = [
  { category: 'SSC Examinations', examName: 'SSC CHSL', slugBase: 'ssc-chsl', authorityUrl: 'https://ssc.gov.in', priority: 'high' },
  { category: 'SSC Examinations', examName: 'SSC MTS', slugBase: 'ssc-mts', authorityUrl: 'https://ssc.gov.in', priority: 'high' },
  { category: 'SSC Examinations', examName: 'SSC CPO', slugBase: 'ssc-cpo', authorityUrl: 'https://ssc.gov.in', priority: 'medium' },
  { category: 'SSC Examinations', examName: 'SSC GD Constable', slugBase: 'ssc-gd', authorityUrl: 'https://ssc.gov.in', priority: 'high' },
  { category: 'SSC Examinations', examName: 'SSC Stenographer', slugBase: 'ssc-steno', authorityUrl: 'https://ssc.gov.in', priority: 'medium' },
  { category: 'UPSC & Defence', examName: 'UPSC Civil Services', slugBase: 'upsc-civil-services', authorityUrl: 'https://upsc.gov.in', priority: 'high' },
  { category: 'UPSC & Defence', examName: 'UPSC CDS', slugBase: 'upsc-cds', authorityUrl: 'https://upsc.gov.in', priority: 'high' },
  { category: 'UPSC & Defence', examName: 'UPSC NDA & NA', slugBase: 'upsc-nda', authorityUrl: 'https://upsc.gov.in', priority: 'high' },
  { category: 'UPSC & Defence', examName: 'UPSC CAPF (AC)', slugBase: 'upsc-capf', authorityUrl: 'https://upsc.gov.in', priority: 'medium' },
  { category: 'Banking Examinations', examName: 'IBPS PO', slugBase: 'ibps-po', authorityUrl: 'https://ibps.in', priority: 'high' },
  { category: 'Banking Examinations', examName: 'IBPS Clerk', slugBase: 'ibps-clerk', authorityUrl: 'https://ibps.in', priority: 'high' },
  { category: 'Banking Examinations', examName: 'SBI PO', slugBase: 'sbi-po', authorityUrl: 'https://sbi.co.in', priority: 'high' },
  { category: 'Banking Examinations', examName: 'SBI Clerk', slugBase: 'sbi-clerk', authorityUrl: 'https://sbi.co.in', priority: 'medium' },
  { category: 'Banking Examinations', examName: 'RBI Grade B', slugBase: 'rbi-grade-b', authorityUrl: 'https://rbi.org.in', priority: 'medium' },
  { category: 'Railway Examinations', examName: 'RRB NTPC', slugBase: 'rrb-ntpc', authorityUrl: 'https://rrbcdg.gov.in', priority: 'high' },
  { category: 'Railway Examinations', examName: 'RRB Group D', slugBase: 'rrb-group-d', authorityUrl: 'https://rrbcdg.gov.in', priority: 'high' },
  { category: 'Railway Examinations', examName: 'RRB ALP', slugBase: 'rrb-alp', authorityUrl: 'https://rrbcdg.gov.in', priority: 'medium' },
  { category: 'Railway Examinations', examName: 'RRB JE', slugBase: 'rrb-je', authorityUrl: 'https://rrbcdg.gov.in', priority: 'medium' },
  { category: 'Engineering & Medical', examName: 'JEE Main', slugBase: 'jee-main', authorityUrl: 'https://jeemain.nta.nic.in', priority: 'high' },
  { category: 'Engineering & Medical', examName: 'JEE Advanced', slugBase: 'jee-advanced', authorityUrl: 'https://jeeadv.ac.in', priority: 'high' },
  { category: 'Engineering & Medical', examName: 'NEET UG', slugBase: 'neet-ug', authorityUrl: 'https://neet.nta.nic.in', priority: 'high' },
  { category: 'Engineering & Medical', examName: 'GATE', slugBase: 'gate', authorityUrl: 'https://gate2026.iitg.ac.in', priority: 'medium' },
  { category: 'University & Law', examName: 'CUET UG', slugBase: 'cuet-ug', authorityUrl: 'https://cuet.nta.nic.in', priority: 'high' },
  { category: 'University & Law', examName: 'CLAT UG', slugBase: 'clat-ug', authorityUrl: 'https://consortiumofnlus.ac.in', priority: 'high' },
  { category: 'University & Law', examName: 'CAT MBA', slugBase: 'cat-mba', authorityUrl: 'https://iimcat.ac.in', priority: 'medium' },
  { category: 'State PSC', examName: 'UPPSC PCS', slugBase: 'uppsc-pcs', authorityUrl: 'https://uppsc.up.nic.in', priority: 'high' },
  { category: 'State PSC', examName: 'BPSC CCE', slugBase: 'bpsc-cce', authorityUrl: 'https://bpsc.bih.nic.in', priority: 'high' },
  { category: 'State PSC', examName: 'MPPSC SSE', slugBase: 'mppsc-sse', authorityUrl: 'https://mppsc.mp.gov.in', priority: 'medium' },
  { category: 'State PSC', examName: 'RPSC RAS', slugBase: 'rpsc-ras', authorityUrl: 'https://rpsc.rajasthan.gov.in', priority: 'medium' },
  { category: 'State PSC', examName: 'WBPSC WBCS', slugBase: 'wbpsc-wbcs', authorityUrl: 'https://psc.wb.gov.in', priority: 'low' },
];

const CBSE_CLASS_GUIDES: ExamBlueprintSpec[] = [12, 11, 10, 9, 8, 7, 6].map((cls) => ({
  category: 'CBSE School Board',
  examName: `CBSE Class ${cls}`,
  slugBase: `cbse-class-${cls}`,
  authorityUrl: 'https://cbseacademic.nic.in',
  priority: cls >= 10 ? 'high' : 'medium',
  topics: [
    { key: 'syllabus', title: `CBSE Class ${cls} Complete Syllabus & Subject List`, keyword: `cbse class ${cls} syllabus`, intent: 'informational', type: 'evergreen' },
    { key: 'ncert-notes', title: `CBSE Class ${cls} Chapter-Wise NCERT Revision Guide`, keyword: `cbse class ${cls} ncert notes`, intent: 'informational', type: 'evergreen' },
    { key: 'sample-papers', title: `CBSE Class ${cls} Sample Question Papers & Marking Scheme`, keyword: `cbse class ${cls} sample paper`, intent: 'transactional', type: 'evergreen' },
    { key: 'study-plan', title: `CBSE Class ${cls} Study Timetable & Exam Strategy`, keyword: `cbse class ${cls} study plan`, intent: 'informational', type: 'evergreen' },
  ],
}));

const SPECIAL_CROSS_EXAM_GUIDES: Array<{
  category: string;
  examName: string;
  slug: string;
  title: string;
  keyword: string;
  intent: EditorialSearchIntent;
  type: EditorialContentType;
  priority: EditorialPriority;
  source: string;
}> = [
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/compare-indian-exams', title: 'Compare Major Indian Exams: UPSC vs SSC CGL vs Banking vs Railways', keyword: 'compare indian competitive exams', intent: 'comparative', type: 'evergreen', priority: 'high', source: 'https://upsc.gov.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/government-exams-after-graduation', title: 'Top Government Exams After Graduation in India', keyword: 'government exams after graduation india', intent: 'comparative', type: 'evergreen', priority: 'high', source: 'https://ssc.gov.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/government-exams-after-12th', title: 'Best Government Exams After Class 12 (Stream-Wise)', keyword: 'government exams after 12th', intent: 'comparative', type: 'evergreen', priority: 'high', source: 'https://ssc.gov.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/ssc-cgl-vs-ibps-po', title: 'SSC CGL vs IBPS PO: Salary, Work-Life Balance & Exam Pattern', keyword: 'ssc cgl vs ibps po', intent: 'comparative', type: 'evergreen', priority: 'high', source: 'https://ssc.gov.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/upsc-vs-state-psc', title: 'UPSC CSE vs State PSC: Syllabus Overlap & Preparation Strategy', keyword: 'upsc vs state psc', intent: 'comparative', type: 'evergreen', priority: 'high', source: 'https://upsc.gov.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/jee-main-vs-cuet-ug', title: 'JEE Main vs CUET UG: Difficulty, Syllabus & Admission Pathways', keyword: 'jee main vs cuet ug', intent: 'comparative', type: 'evergreen', priority: 'medium', source: 'https://cuet.nta.nic.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/ssc-cgl-vs-ssc-chsl', title: 'SSC CGL vs SSC CHSL: Posts, Qualification, Salary & Difficulty', keyword: 'ssc cgl vs ssc chsl', intent: 'comparative', type: 'evergreen', priority: 'high', source: 'https://ssc.gov.in' },
  { category: 'Career & Comparisons', examName: 'Multi-Exam', slug: '/guides/rrb-ntpc-vs-ssc-cgl', title: 'RRB NTPC vs SSC CGL: Pattern, Job Profile & Cut-Off Nature', keyword: 'rrb ntpc vs ssc cgl', intent: 'comparative', type: 'evergreen', priority: 'medium', source: 'https://rrbcdg.gov.in' },
  { category: 'Education News Desk', examName: 'SSC Updates', slug: '/blogs/ssc-exam-calendar-updates', title: 'SSC Annual Exam Calendar Tracker & Official Notice Verification', keyword: 'ssc exam calendar latest notice', intent: 'navigational', type: 'news', priority: 'high', source: 'https://ssc.gov.in' },
  { category: 'Education News Desk', examName: 'UPSC Updates', slug: '/blogs/upsc-exam-calendar-updates', title: 'UPSC Annual Calendar Updates, Prelims & Mains Date Watch', keyword: 'upsc exam calendar dates update', intent: 'navigational', type: 'news', priority: 'high', source: 'https://upsc.gov.in' },
  { category: 'Education News Desk', examName: 'NTA Updates', slug: '/blogs/nta-jee-neet-cuet-updates', title: 'NTA Exam Updates: JEE Main, NEET UG & CUET UG Notice Tracker', keyword: 'nta jee neet cuet exam updates', intent: 'navigational', type: 'news', priority: 'high', source: 'https://nta.ac.in' },
  { category: 'Education News Desk', examName: 'CBSE Updates', slug: '/blogs/cbse-board-date-sheet-updates', title: 'CBSE Board Exam Updates: Date Sheet, Sample Papers & Circulars', keyword: 'cbse board exam circular update', intent: 'navigational', type: 'news', priority: 'high', source: 'https://cbse.gov.in' },
];

const LIVE_CLUSTER_EXAMS = new Set(['UPSC Civil Services', 'JEE Main', 'NEET UG', 'CUET UG']);
const LIVE_CLUSTER_KEYS = new Set([
  'overview',
  'eligibility',
  'age-limit',
  'qualification',
  'syllabus',
  'exam-pattern',
  'application-process',
  'selection-process',
  'salary-career',
  'preparation-strategy',
  'pyq-analysis',
  'official-updates',
]);

let cachedBlueprint: EditorialRegistryItem[] | null = null;

/**
 * Generates an exact, deduplicated 500-slot Master Editorial Database blueprint.
 * Slots SR1-001 through SR1-012 link to SSC CGL, and 48 matching slots link to the
 * live bilingual UPSC CSE, JEE Main, NEET UG, and CUET UG Knowledge Clusters.
 */
export function generateEditorialBlueprint500(): EditorialRegistryItem[] {
  if (cachedBlueprint) return cachedBlueprint;

  const items: EditorialRegistryItem[] = [...SSC_CGL_PUBLISHED_SLOTS];
  const usedKeywords = new Set(items.map((x) => x.primaryKeyword.toLowerCase()));
  const usedUrls = new Set(items.map((x) => x.suggestedUrl.toLowerCase()));

  const pushUnique = (entry: Omit<EditorialRegistryItem, 'blogId'>) => {
    if (items.length >= 500) return;
    const kw = entry.primaryKeyword.trim().toLowerCase();
    const url = entry.suggestedUrl.trim().toLowerCase();
    if (usedKeywords.has(kw) || usedUrls.has(url)) return;
    usedKeywords.add(kw);
    usedUrls.add(url);
    const seq = String(items.length + 1).padStart(3, '0');
    items.push({
      ...entry,
      blogId: `SR1-${seq}`,
    });
  };

  // 1. Standard 15-spoke architecture across 30 major Indian exams (450 candidate slots)
  for (const fam of EXAM_FAMILIES) {
    const isLiveExam = LIVE_CLUSTER_EXAMS.has(fam.examName);
    for (const t of STANDARD_EVERGREEN_TOPICS) {
      const isNews = t.key === 'official-updates';
      const isPublishedClusterSlot = isLiveExam && LIVE_CLUSTER_KEYS.has(t.key);
      const suggestedUrl =
        t.key === 'overview' && isLiveExam
          ? `/guides/${fam.slugBase}`
          : `/guides/${fam.slugBase}/${t.key}`;
      pushUnique({
        category: fam.category,
        examName: fam.examName,
        articleTitle: `${fam.examName} ${t.label}`,
        primaryKeyword: `${fam.examName.toLowerCase()} ${t.kw}`,
        secondaryKeywords: [
          `${fam.examName.toLowerCase()} ${t.key.replace(/-/g, ' ')}`,
          `${fam.examName.toLowerCase()} guide`,
        ],
        searchIntent: isNews ? 'navigational' : t.intent,
        priority: t.key === 'overview' || t.key === 'eligibility' || t.key === 'syllabus' ? 'high' : fam.priority,
        contentType: isNews ? 'news' : 'evergreen',
        suggestedUrl,
        officialSources: [fam.authorityUrl],
        relatedArticleIds: [],
        draftStatus: isPublishedClusterSlot ? 'drafted' : 'planned',
        factCheckStatus: isPublishedClusterSlot ? 'verified' : 'pending',
        publicationStatus: isPublishedClusterSlot ? 'published' : 'not_started',
        qualityChecks: isPublishedClusterSlot ? createPassedQualityChecks() : createEmptyQualityChecks(),
        notes: isPublishedClusterSlot
          ? 'Live bilingual 12-part Knowledge Cluster article.'
          : 'Queued in Master Editorial Blueprint. Complete research and 7-gate review before publishing.',
        lastUpdated: TODAY,
        updatedBy: 'SatyaRaj ONE Editorial Team',
      });
    }
  }

  // 2. CBSE Classes 6–12 guides
  for (const spec of CBSE_CLASS_GUIDES) {
    for (const t of spec.topics) {
      pushUnique({
        category: spec.category,
        examName: spec.examName,
        articleTitle: t.title,
        primaryKeyword: t.keyword,
        secondaryKeywords: [`${spec.examName.toLowerCase()} ${t.key.replace(/-/g, ' ')}`],
        searchIntent: t.intent,
        priority: spec.priority,
        contentType: t.type,
        suggestedUrl: `/guides/${spec.slugBase}/${t.key}`,
        officialSources: [spec.authorityUrl],
        relatedArticleIds: [],
        draftStatus: 'planned',
        factCheckStatus: 'pending',
        publicationStatus: 'not_started',
        qualityChecks: createEmptyQualityChecks(),
        notes: 'CBSE NCERT-aligned syllabus blueprint slot.',
        lastUpdated: TODAY,
        updatedBy: 'SatyaRaj ONE Editorial Team',
      });
    }
  }

  // 3. Cross-exam comparisons & official news desks
  for (const sp of SPECIAL_CROSS_EXAM_GUIDES) {
    pushUnique({
      category: sp.category,
      examName: sp.examName,
      articleTitle: sp.title,
      primaryKeyword: sp.keyword,
      secondaryKeywords: [sp.examName.toLowerCase(), sp.type === 'news' ? 'official updates' : 'comparison'],
      searchIntent: sp.intent,
      priority: sp.priority,
      contentType: sp.type,
      suggestedUrl: sp.slug,
      officialSources: [sp.source],
      relatedArticleIds: [],
      draftStatus: 'planned',
      factCheckStatus: 'pending',
      publicationStatus: 'not_started',
      qualityChecks: createEmptyQualityChecks(),
      notes: 'High-intent comparison or official update tracker slot.',
      lastUpdated: TODAY,
      updatedBy: 'SatyaRaj ONE Editorial Team',
    });
  }

  // Guarantee exact 500 slots cleanly if deduplication shortened list
  let reserveIdx = 1;
  while (items.length < 500) {
    const num = String(reserveIdx).padStart(2, '0');
    pushUnique({
      category: 'Subject Deep Dives',
      examName: 'General Studies & Aptitude',
      articleTitle: `High-Yield Quantitative & General Studies Concept Guide #${num}`,
      primaryKeyword: `indian exam high yield concept guide ${num}`,
      secondaryKeywords: ['quantitative aptitude notes', 'general studies revision'],
      searchIntent: 'informational',
      priority: 'low',
      contentType: 'evergreen',
      suggestedUrl: `/blogs/concept-guide-${num}`,
      officialSources: ['https://ncert.nic.in'],
      relatedArticleIds: ['SR1-001'],
      draftStatus: 'slot',
      factCheckStatus: 'pending',
      publicationStatus: 'not_started',
      qualityChecks: createEmptyQualityChecks(),
      notes: 'Open editorial reserve slot — assign a verified student search query before drafting.',
      lastUpdated: TODAY,
      updatedBy: 'SatyaRaj ONE Editorial Team',
    });
    reserveIdx++;
  }

  cachedBlueprint = items.slice(0, 500);
  return cachedBlueprint;
}
