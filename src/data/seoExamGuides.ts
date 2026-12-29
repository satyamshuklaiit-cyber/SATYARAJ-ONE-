import { ExamPortalId, RouteState } from '@/types/platform';

export interface SyllabusSubjectRow {
  subject: string;
  topics: string[];
  weightageOrNotes: string;
}

export interface ExamGuideFaq {
  question: string;
  answer: string;
  answerHi?: string;
}

export interface SeoExamGuide {
  slug: string;
  shortName: string;
  fullName: string;
  category: 'Civil Services' | 'SSC' | 'Banking' | 'Railways' | 'Engineering' | 'Medical' | 'University' | 'Law' | 'School Board';
  seoTitle: string;
  metaDescription: string;
  h1: string;
  introEn: string;
  introHi: string;
  lastUpdated: string;
  officialDomain: string;
  officialUrl: string;
  portalTarget?: ExamPortalId;
  universalChapterId?: string;
  // Block A: Exam Information
  info: {
    conductingAuthority: string;
    examLevel: string;
    mode: string;
    frequency: string;
    eligibilitySummary: string;
    ageLimit: string;
    qualification: string;
    applicationProcess: string;
    importantDatesNote: string;
    latestNotificationNote: string;
  };
  // Block B: Syllabus & Pattern
  examPatternRows: Array<{ stage: string; subjects: string; marksOrQuestions: string; markingScheme: string }>;
  syllabus: SyllabusSubjectRow[];
  // Block C: Eligibility
  eligibility: {
    whoCanApply: string;
    minimumQualification: string;
    ageCriteria: string;
    categoryRelaxation: string;
    nationality: string;
    importantNotes: string[];
  };
  // Block E: Preparation
  preparation: {
    roadmap: Array<{ phase: string; focus: string }>;
    dailyPlan: string[];
    recommendedBooks: Array<{ subject: string; book: string }>;
    subjectStrategies: string[];
  };
  // Block F: FAQs
  faqs: ExamGuideFaq[];
  relatedSlugs: string[];
  quickLinks: Array<{ label: string; route: RouteState }>;
}

export interface ExamComparisonRow {
  slug: string;
  exam: string;
  qualification: string;
  difficulty: string;
  pattern: string;
  careers: string;
  officialDomain: string;
}

export const EXAM_COMPARISON_MATRIX: ExamComparisonRow[] = [
  {
    slug: 'upsc-civil-services',
    exam: 'UPSC CSE',
    qualification: 'Any Bachelor’s degree',
    difficulty: 'Very High',
    pattern: 'Prelims (Obj) + Mains (Desc) + Interview',
    careers: 'IAS, IPS, IFS, IRS & Central Group A',
    officialDomain: 'upsc.gov.in',
  },
  {
    slug: 'ssc-cgl',
    exam: 'SSC CGL',
    qualification: 'Bachelor’s degree (stream-specific for JSO/AAO)',
    difficulty: 'Moderate–High',
    pattern: 'Tier-I CBT + Tier-II CBT',
    careers: 'Inspector, ASO, Auditor, Tax Assistant',
    officialDomain: 'ssc.gov.in',
  },
  {
    slug: 'banking-exams',
    exam: 'Banking (IBPS / SBI PO)',
    qualification: 'Any Bachelor’s degree',
    difficulty: 'Moderate–High',
    pattern: 'Prelims + Mains + Interview (PO)',
    careers: 'Probationary Officer, Clerk, SO in PSBs',
    officialDomain: 'ibps.in / sbi.co.in',
  },
  {
    slug: 'railway-exams',
    exam: 'Railways (RRB NTPC)',
    qualification: 'Class 12 (UG posts) or Degree (Graduate posts)',
    difficulty: 'Moderate',
    pattern: 'CBT-1 + CBT-2 + Typing/CBAT',
    careers: 'Station Master, Clerk, Goods Train Manager',
    officialDomain: 'rrbcdg.gov.in',
  },
  {
    slug: 'jee-main',
    exam: 'JEE Main',
    qualification: 'Class 12 with PCM (Physics, Maths + 1 subject)',
    difficulty: 'High',
    pattern: 'CBT Paper 1 (Physics, Chemistry, Maths)',
    careers: 'B.Tech/B.E. at NITs, IIITs, CFTIs & JEE Adv entry',
    officialDomain: 'jeemain.nta.nic.in',
  },
  {
    slug: 'neet-ug',
    exam: 'NEET UG',
    qualification: 'Class 12 with PCB & English',
    difficulty: 'High',
    pattern: 'Pen-Paper OMR (Physics, Chemistry, Biology)',
    careers: 'MBBS, BDS, AYUSH & Nursing seats',
    officialDomain: 'neet.nta.nic.in',
  },
  {
    slug: 'cuet-ug',
    exam: 'CUET UG',
    qualification: 'Class 12 pass / appearing',
    difficulty: 'Moderate',
    pattern: 'CBT (Languages + Domain Subjects + General Test)',
    careers: 'UG degrees in Central & participating universities',
    officialDomain: 'cuet.nta.nic.in',
  },
];

const UPDATED_DATE = 'December 2026';

export const SEO_EXAM_GUIDES: SeoExamGuide[] = [
  {
    slug: 'upsc-civil-services',
    shortName: 'UPSC CSE',
    fullName: 'UPSC Civil Services Examination (IAS, IPS, IFS)',
    category: 'Civil Services',
    seoTitle: 'UPSC CSE Syllabus, Eligibility & Preparation Strategy | SatyaRaj ONE',
    metaDescription:
      'Complete guide to UPSC Civil Services (IAS/IPS/IFS): Prelims & Mains syllabus, eligibility rules, best books, beginner roadmap, and verified official links.',
    h1: 'UPSC Civil Services Exam: Syllabus, Eligibility, Books & Preparation Guide',
    introEn:
      'The UPSC Civil Services Examination (CSE) selects officers for India’s premier administrative, police, foreign, and revenue services including IAS, IPS, and IFS through a three-stage national screening process.',
    introHi:
      'UPSC सिविल सेवा परीक्षा (CSE) भारत की शीर्ष प्रशासनिक, पुलिस और विदेश सेवाओं (IAS, IPS, IFS) के लिए तीन चरणों (प्रीलिम्स, मेन्स, इंटरव्यू) में आयोजित राष्ट्रीय परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'upsc.gov.in',
    officialUrl: 'https://upsc.gov.in/',
    portalTarget: 'upsc',
    universalChapterId: 'univ_upsc_polity_fr',
    info: {
      conductingAuthority: 'Union Public Service Commission (UPSC)',
      examLevel: 'National Level',
      mode: 'Offline Pen-Paper (Prelims OMR & Mains Descriptive) + In-Person Interview',
      frequency: 'Once a year',
      eligibilitySummary: 'Graduate in any discipline; typically 21–32 years (General, with relaxations)',
      ageLimit: '21 to 32 years for General category as per standard notification (relaxations apply)',
      qualification: 'Bachelor’s degree from a recognized university (final-year appearing may apply provisionally)',
      applicationProcess: 'Online OTR + Part-I/II application on upsconline.nic.in',
      importantDatesNote: 'Refer to the latest annual UPSC Exam Calendar on upsc.gov.in for exact notification and Prelims/Mains dates.',
      latestNotificationNote: 'Always download the official CSE notification PDF before applying.',
    },
    examPatternRows: [
      { stage: 'Prelims GS Paper I', subjects: 'Polity, History, Geography, Economy, Environment, Sci-Tech, CA', marksOrQuestions: '100 Qs / 200 Marks', markingScheme: '+2 / -0.66' },
      { stage: 'Prelims CSAT (Paper II)', subjects: 'Comprehension, Reasoning, Basic Numeracy', marksOrQuestions: '80 Qs / 200 Marks', markingScheme: 'Qualifying (33%)' },
      { stage: 'Mains (Written)', subjects: 'Essay + GS I–IV + Optional (2 Papers) + 2 Qualifying Languages', marksOrQuestions: '1750 Merit Marks', markingScheme: 'Descriptive' },
      { stage: 'Personality Test', subjects: 'Board Interview', marksOrQuestions: '275 Marks', markingScheme: 'Total Merit: 2025' },
    ],
    syllabus: [
      { subject: 'Indian Polity & Governance', topics: ['Constitution & Preamble', 'Fundamental Rights & DPSP', 'Parliament & Judiciary', 'Federalism & Local Bodies'], weightageOrNotes: 'High yield in Prelims & GS II' },
      { subject: 'History & Art-Culture', topics: ['Ancient & Medieval India', 'Modern Freedom Struggle', 'Post-Independence India', 'Indian Heritage & Architecture'], weightageOrNotes: 'Core for Prelims & GS I' },
      { subject: 'Geography & Environment', topics: ['Indian & World Physical Geography', 'Climate & Monsoon', 'Biodiversity & National Parks', 'Climate Treaties'], weightageOrNotes: 'Map-based + current linkage' },
      { subject: 'Economy & Current Affairs', topics: ['Growth, Inflation & Banking', 'Union Budget & Economic Survey', 'Government Schemes', 'International Relations'], weightageOrNotes: 'Static + 12–18 months current affairs' },
      { subject: 'Ethics (GS Paper IV)', topics: ['Integrity & Public Values', 'Emotional Intelligence', 'Probity in Governance', 'Case Studies'], weightageOrNotes: 'High scoring in Mains' },
    ],
    eligibility: {
      whoCanApply: 'Graduates aged 21–32 (General) meeting citizenship and attempt limits set in the official UPSC notification.',
      minimumQualification: 'Degree of any recognized university in India or equivalent qualification.',
      ageCriteria: 'Minimum 21 years and maximum 32 years for General (as on August 1 of the exam year; confirm in official notice).',
      categoryRelaxation: 'Upper age relaxation generally includes +3 years for OBC (NCL), +5 years for SC/ST, and additional provisions for PwBD/Ex-servicemen per official rules.',
      nationality: 'Indian citizenship required for IAS, IPS, and IFS; specified categories eligible for other central services.',
      importantNotes: ['Verify exact attempt count limits (6 General, 9 OBC, unlimited for SC/ST up to age limit) in the latest UPSC notification.', 'Keep your One-Time Registration (OTR) profile accurate before applying.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Months 1–3 (Foundation)', focus: 'Read NCERTs (Classes 6–12) for History, Geography, Polity, Economy & Science alongside one daily newspaper.' },
        { phase: 'Months 4–8 (Core & Optional)', focus: 'Finish standard reference books, choose and cover Optional Paper I & II, and build crisp revision notes.' },
        { phase: 'Months 9–12 (Practice & Revision)', focus: 'Solve 10+ years of Prelims & Mains PYQs, write timed Mains answers weekly, and take full-length mocks.' },
      ],
      dailyPlan: [
        '60 min — Current affairs & editorial notes (newspaper/monthly brief)',
        '3 hrs — Core static GS subject + active recall summary',
        '2 hrs — Optional subject conceptual study',
        '60 min — 20–30 Prelims MCQs or 2 Mains answer-writing prompts',
        '30 min — Day 1 / Day 7 / Day 30 revision review',
      ],
      recommendedBooks: [
        { subject: 'Indian Polity', book: 'NCERT Class 11 Constitution at Work + M. Laxmikanth' },
        { subject: 'Modern History', book: 'NCERT Themes + Spectrum Modern India' },
        { subject: 'Geography', book: 'NCERT Classes 11–12 + Oxford School Atlas' },
        { subject: 'Economy', book: 'NCERT Class 11–12 Macroeconomics + Union Budget & Economic Survey' },
        { subject: 'Environment', book: 'NCERT Biology selected chapters + Shankar IAS / official MoEFCC reports' },
      ],
      subjectStrategies: [
        'Limit sources to 1 core book per subject and revise it multiple times.',
        'Practice elimination logic and statement analysis using authentic UPSC PYQs.',
        'Link static Polity, Economy, and Environment concepts with real current developments.',
      ],
    },
    faqs: [
      {
        question: 'How should a complete beginner start preparing for UPSC CSE?',
        answer: 'Begin by reading the official UPSC syllabus line by line, then build fundamentals with NCERT Classes 6–12 (Polity, Geography, History, Economy) and review the last 5 years of Prelims and Mains question papers.',
        answerHi: 'सबसे पहले आधिकारिक UPSC सिलेबस पढ़ें, फिर कक्षा 6–12 की NCERT किताबों से नींव मजबूत करें और पिछले 5 वर्षों के PYQs देखें।',
      },
      {
        question: 'Is CSAT marks counted in the UPSC Prelims cutoff?',
        answer: 'No. CSAT (GS Paper II) is qualifying in nature requiring at least 33% marks. The Prelims merit cutoff is calculated strictly from GS Paper I.',
      },
      {
        question: 'Can final-year college students apply for UPSC CSE?',
        answer: 'Yes, candidates appearing in the final-year degree examination can generally apply provisionally for Prelims, subject to submitting proof of passing before Mains DAF as stated in the official notification.',
      },
    ],
    relatedSlugs: ['ssc-cgl', 'banking-exams', 'cbse-classes-1-12', 'clat-ug'],
    quickLinks: [
      { label: 'UPSC Portal', route: { page: 'portal', portalId: 'upsc' } },
      { label: 'Polity 7-Tab Chapter', route: { page: 'universal-chapter', universalChapterId: 'univ_upsc_polity_fr' } },
      { label: 'Current Affairs', route: { page: 'current-affairs' } },
      { label: 'Mock Tests', route: { page: 'tests' } },
    ],
  },
  {
    slug: 'ssc-cgl',
    shortName: 'SSC CGL',
    fullName: 'SSC Combined Graduate Level Examination (CGL)',
    category: 'SSC',
    seoTitle: 'SSC CGL 2027 Guide: Eligibility, Syllabus & Exam Pattern | SatyaRaj ONE',
    metaDescription:
      'What is SSC CGL? Check SSC CGL eligibility criteria, updated syllabus 2027, Tier-I & Tier-II exam pattern, marking scheme, free Quant notes & mock tests.',
    h1: 'SSC CGL Exam: Eligibility Criteria, Syllabus 2027 & Exam Pattern',
    introEn:
      'SSC CGL (Combined Graduate Level) is a national-level exam conducted by the Staff Selection Commission to recruit graduates for Group B and Group C posts across Central Government ministries and departments.',
    introHi:
      'SSC CGL (कंबाइंड ग्रेजुएट लेवल) कर्मचारी चयन आयोग द्वारा केंद्र सरकार के मंत्रालयों और विभागों में ग्रुप B व C पदों पर भर्ती हेतु आयोजित स्नातक स्तरीय परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in/',
    portalTarget: 'ssc',
    universalChapterId: 'univ_ssc_quant_percent',
    info: {
      conductingAuthority: 'Staff Selection Commission (SSC)',
      examLevel: 'National Level (Graduate Recruitment)',
      mode: 'Computer-Based Test (CBT) — Tier-I & Tier-II',
      frequency: 'Annual cycle (verify current calendar on ssc.gov.in)',
      eligibilitySummary: 'Bachelor’s degree from a recognized university; post-wise age limits (typically 18–32 yrs)',
      ageLimit: 'Post-wise: commonly 18–27, 20–30, or up to 32 years depending on the ministry post',
      qualification: 'Graduation in any stream (specific degree/subjects needed for JSO/Statistical posts)',
      applicationProcess: 'One-Time Registration (OTR) + online form on ssc.gov.in with live photo capture',
      importantDatesNote: 'Check the latest SSC Annual Exam Calendar on ssc.gov.in for exact 2027 notification, form window, and Tier-I dates.',
      latestNotificationNote: 'Post-wise age limits, vacancies, and exam dates are always governed by the official SSC CGL notification PDF.',
    },
    examPatternRows: [
      { stage: 'Tier-I (Qualifying)', subjects: 'Reasoning, General Awareness, Quant, English (25 Qs each)', marksOrQuestions: '100 Qs / 200 Marks (60 min)', markingScheme: '+2 / -0.50' },
      { stage: 'Tier-II Paper I (Sec I)', subjects: 'Mathematical Abilities (30) + Reasoning (30)', marksOrQuestions: '60 Qs / 180 Marks', markingScheme: '+3 / -1' },
      { stage: 'Tier-II Paper I (Sec II)', subjects: 'English (45) + General Awareness (25)', marksOrQuestions: '70 Qs / 210 Marks', markingScheme: '+3 / -1' },
      { stage: 'Tier-II Computer & DEST', subjects: 'Computer Knowledge (20 Qs) + Typing Test', marksOrQuestions: 'Qualifying modules', markingScheme: 'Mandatory' },
    ],
    syllabus: [
      { subject: 'Quantitative Aptitude', topics: ['Percentage, Profit & Loss, SI/CI', 'Ratio, Mixture & Time-Work', 'Algebra, Trigonometry & Mensuration', 'Geometry & Data Interpretation'], weightageOrNotes: 'Speed & shortcut formulas critical' },
      { subject: 'General Intelligence & Reasoning', topics: ['Analogy & Classification', 'Number & Alphabet Series', 'Syllogism & Coding-Decoding', 'Non-Verbal Paper Folding & Mirror'], weightageOrNotes: 'High accuracy scoring section' },
      { subject: 'English Comprehension', topics: ['Reading Comprehension & Cloze Test', 'Error Spotting & Sentence Improvement', 'Synonyms, Antonyms & Idioms', 'Active-Passive & Narration'], weightageOrNotes: 'Vocabulary + grammar rules' },
      { subject: 'General Awareness', topics: ['Static GK & Polity/History/Geography', 'General Science (Class 6–10)', 'Economy Basics', 'Recent 6–10 Months Current Affairs'], weightageOrNotes: 'Concise revision yields fast marks' },
    ],
    eligibility: {
      whoCanApply: 'Indian citizens (and eligible categories per rules) holding a recognized Bachelor’s degree within the post-wise age limit.',
      minimumQualification: 'Graduation in any discipline; JSO post requires 60% in Class 12 Maths or Statistics subject at degree level (confirm in notice).',
      ageCriteria: 'Varies by post (18–27, 18–30, 20–30, or up to 32 years). Confirm exact crucial date in the official notification.',
      categoryRelaxation: 'Typically +3 years for OBC, +5 years for SC/ST, and PwBD/Ex-Servicemen relaxations per Government of India norms.',
      nationality: 'Citizen of India or subject/person as detailed in official SSC CGL notification.',
      importantNotes: ['SSC mandates One-Time Registration (OTR) and live webcam/mobile photo capture on ssc.gov.in.', 'Tier-I is qualifying; final selection is based on Tier-II Paper I merit plus qualifying computer/typing modules.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Phase 1 (Weeks 1–6)', focus: 'Master arithmetic formulas, basic grammar rules, and daily reasoning sets.' },
        { phase: 'Phase 2 (Weeks 7–14)', focus: 'Complete Advance Maths (Geometry, Algebra, Trig, Mensuration), vocab deck, and static GK.' },
        { phase: 'Phase 3 (Mocks & Revision)', focus: 'Take 25+ full CBT mocks under a 60-minute timer, analyze weak topics in your Mistake Bank, and practice typing.' },
      ],
      dailyPlan: [
        '90 min — Quant concepts + 30 timed calculation drills',
        '60 min — English grammar, vocab & 1 comprehension/cloze set',
        '45 min — Reasoning mixed quiz (25 questions)',
        '45 min — Static GK / Current Affairs one-liners',
        '30 min — Mistake Bank review & formula recall',
      ],
      recommendedBooks: [
        { subject: 'Quantitative Aptitude', book: 'R.S. Aggarwal (Basics) + Previous Year SSC Solved Papers' },
        { subject: 'English', book: 'Neetu Singh Plinth to Paramount + Word Power Made Easy' },
        { subject: 'General Awareness', book: 'Lucent GK + NCERT Science/Polity Class 6–10' },
        { subject: 'Reasoning', book: 'SSC Chapterwise PYQs (last 5 years)' },
      ],
      subjectStrategies: [
        'Aim for 85–90%+ accuracy in Reasoning and English to buffer harder Quant shifts.',
        'Memorize percentage-to-fraction tables, squares up to 40, and cubes up to 20.',
        'Do daily 15-minute typing practice early so Tier-II DEST feels effortless.',
      ],
    },
    faqs: [
      {
        question: 'What is SSC CGL?',
        answer: 'SSC CGL (Combined Graduate Level) is a national recruitment exam by the Staff Selection Commission for Group B and Group C jobs such as Inspector (Income Tax/Excise), Assistant Section Officer (ASO), Auditor, and Tax Assistant.',
        answerHi: 'SSC CGL केंद्र सरकार में इंस्पेक्टर, असिस्टेंट सेक्शन ऑफिसर (ASO), ऑडिटर व टैक्स असिस्टेंट जैसे ग्रुप B और C पदों की भर्ती परीक्षा है।',
      },
      {
        question: 'Is there negative marking in SSC CGL Tier-I and Tier-II?',
        answer: 'Yes. Standard marking is +2 for correct and -0.50 for wrong answers in Tier-I, and +3 / -1 in Tier-II Paper I. Always verify the latest notification for any pattern changes.',
      },
      {
        question: 'What is the SSC CGL syllabus 2027?',
        answer: 'The syllabus covers Quantitative Aptitude (Arithmetic + Advance Maths), General Intelligence & Reasoning, English Language & Comprehension, General Awareness, and Computer Knowledge/Typing in Tier-II.',
      },
    ],
    relatedSlugs: ['ssc-chsl', 'ssc-mts', 'banking-exams', 'upsc-civil-services'],
    quickLinks: [
      { label: 'SSC Portal (CGL & CHSL)', route: { page: 'portal', portalId: 'ssc' } },
      { label: 'Percentage 7-Tab Chapter', route: { page: 'universal-chapter', universalChapterId: 'univ_ssc_quant_percent' } },
      { label: 'CBT Mock Tests', route: { page: 'tests' } },
      { label: 'Mistake Bank', route: { page: 'mistake-bank' } },
    ],
  },
  {
    slug: 'ssc-chsl',
    shortName: 'SSC CHSL',
    fullName: 'SSC Combined Higher Secondary Level (10+2) Exam',
    category: 'SSC',
    seoTitle: 'SSC CHSL Syllabus, Eligibility & Pattern Guide | SatyaRaj ONE',
    metaDescription:
      'Complete SSC CHSL (10+2) guide covering eligibility, age limit, Tier-I & Tier-II syllabus, exam pattern, typing test rules, and free notes.',
    h1: 'SSC CHSL Exam: Eligibility, Syllabus, Pattern & Preparation Guide',
    introEn:
      'SSC CHSL recruits Class 12 pass candidates for Lower Division Clerk (LDC), Junior Secretariat Assistant (JSA), and Data Entry Operator (DEO) posts across central ministries.',
    introHi:
      'SSC CHSL कक्षा 12 उत्तीर्ण छात्रों के लिए LDC, JSA और DEO पदों पर केंद्र सरकार की भर्ती परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in/',
    portalTarget: 'ssc',
    universalChapterId: 'univ_ssc_quant_percent',
    info: {
      conductingAuthority: 'Staff Selection Commission (SSC)',
      examLevel: 'National Level (10+2)',
      mode: 'Computer-Based Test (CBT) — Tier-I & Tier-II + Skill/Typing Test',
      frequency: 'Annual',
      eligibilitySummary: 'Class 12 (10+2) pass; age generally 18–27 years (plus relaxations)',
      ageLimit: '18 to 27 years (category relaxations apply)',
      qualification: '12th Standard or equivalent (Science with Maths for specific DEO posts)',
      applicationProcess: 'Online OTR & form via ssc.gov.in',
      importantDatesNote: 'Confirm exact notification and exam window on the latest SSC calendar at ssc.gov.in.',
      latestNotificationNote: 'Read post-wise DEO/LDC qualification requirements in the official PDF.',
    },
    examPatternRows: [
      { stage: 'Tier-I CBT', subjects: 'English, Reasoning, Quant, General Awareness (25 Qs each)', marksOrQuestions: '100 Qs / 200 Marks (60 min)', markingScheme: '+2 / -0.50' },
      { stage: 'Tier-II Session I', subjects: 'Maths, Reasoning, English, GA, Computer Knowledge', marksOrQuestions: '135 Qs / 405 Marks (Merit + Comp)', markingScheme: '+3 / -1' },
      { stage: 'Tier-II Session II', subjects: 'Skill Test / Typing Test (English/Hindi)', marksOrQuestions: 'Qualifying', markingScheme: 'Mandatory' },
    ],
    syllabus: [
      { subject: 'Quantitative Aptitude', topics: ['Number System & Simplification', 'Percentage, Ratio & Average', 'Mensuration, Algebra & Geometry', 'Trigonometry Basics'], weightageOrNotes: 'Moderate difficulty, high speed' },
      { subject: 'English Language', topics: ['Error Detection & Fillers', 'Active/Passive & Direct/Indirect', 'Vocabulary & Idioms', 'Cloze Test'], weightageOrNotes: 'Strong scoring section' },
      { subject: 'General Intelligence', topics: ['Series, Coding & Blood Relations', 'Syllogism & Venn Diagrams', 'Embedded Figures & Mirror Images'], weightageOrNotes: 'Target 45+/50 in Tier-I' },
      { subject: 'General Awareness', topics: ['Indian History, Polity & Geography', 'Basic Science & Awards', 'Current Affairs (last 6–8 months)'], weightageOrNotes: 'Focused crisp notes' },
    ],
    eligibility: {
      whoCanApply: 'Class 12 pass Indian citizens meeting the 18–27 year age window.',
      minimumQualification: '12th pass from a recognized board; Maths+Science stream needed for select DEO posts in specific ministries.',
      ageCriteria: '18–27 years as on the crucial date specified in the official SSC CHSL notification.',
      categoryRelaxation: 'Standard central relaxations: +3 yrs OBC, +5 yrs SC/ST, plus PwBD/Ex-Servicemen norms.',
      nationality: 'Citizen of India or eligible category per official SSC rules.',
      importantNotes: ['Typing speed requirement is typically 35 WPM in English or 30 WPM in Hindi for LDC/JSA.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Month 1', focus: 'Finish core arithmetic, English grammar rules, and Reasoning patterns.' },
        { phase: 'Month 2', focus: 'Cover Advance Maths, static GK, and start daily 15-min typing drills.' },
        { phase: 'Month 3', focus: 'Solve 5 years of CHSL PYQs and take timed full CBT mocks.' },
      ],
      dailyPlan: ['60 min Quant speed drills', '45 min English vocab + grammar', '45 min Reasoning PYQs', '45 min Static GK', '20 min Typing practice'],
      recommendedBooks: [
        { subject: 'Quant', book: 'SSC Chapterwise PYQs & Arithmetic Formulas' },
        { subject: 'English', book: 'Neetu Singh Vol 1 + PYQ Cloze sets' },
        { subject: 'GA', book: 'Lucent GK + Current Affairs briefs' },
      ],
      subjectStrategies: ['Prioritize accuracy in Tier-I since normalization applies across shifts.', 'Never skip daily typing practice.'],
    },
    faqs: [
      { question: 'What is the minimum qualification for SSC CHSL?', answer: 'Candidates must have passed Class 12 (10+2) from a recognized board or university.' },
      { question: 'Is typing test mandatory for SSC CHSL?', answer: 'Yes, qualifying Skill/Typing Test in Tier-II is mandatory for LDC/JSA and DEO posts.' },
    ],
    relatedSlugs: ['ssc-cgl', 'ssc-mts', 'railway-exams'],
    quickLinks: [
      { label: 'SSC Portal', route: { page: 'portal', portalId: 'ssc' } },
      { label: 'Mock Tests', route: { page: 'tests' } },
    ],
  },
  {
    slug: 'ssc-mts',
    shortName: 'SSC MTS',
    fullName: 'SSC Multi-Tasking (Non-Technical) Staff & Havaldar',
    category: 'SSC',
    seoTitle: 'SSC MTS Eligibility, Syllabus & Exam Pattern | SatyaRaj ONE',
    metaDescription:
      'Complete SSC MTS & Havaldar guide: Class 10 eligibility, Session-I & Session-II exam pattern, syllabus, age limits, and preparation strategy.',
    h1: 'SSC MTS & Havaldar: Eligibility, Syllabus & Exam Pattern',
    introEn:
      'SSC MTS offers central government opportunities for Class 10 pass candidates across ministries and CBIC/CBN Havaldar roles through a single-tier two-session Computer-Based Exam.',
    introHi:
      'SSC MTS कक्षा 10 उत्तीर्ण अभ्यर्थियों के लिए केंद्र सरकार के कार्यालयों में नॉन-टेक्निकल व हवलदार पदों की भर्ती परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in/',
    portalTarget: 'ssc',
    info: {
      conductingAuthority: 'Staff Selection Commission (SSC)',
      examLevel: 'National Level (10th Pass)',
      mode: 'CBT (Session I & II) + PET/PST (Havaldar only)',
      frequency: 'Annual',
      eligibilitySummary: 'Matriculation (Class 10 pass); age 18–25 or 18–27 years depending on post',
      ageLimit: '18–25 yrs / 18–27 yrs post-wise (with category relaxations)',
      qualification: 'Class 10 pass from a recognized board',
      applicationProcess: 'Online OTR + form on ssc.gov.in',
      importantDatesNote: 'Check ssc.gov.in for official MTS calendar dates.',
      latestNotificationNote: 'Merit is decided by Session-II (General Awareness & English).',
    },
    examPatternRows: [
      { stage: 'Session I (Qualifying)', subjects: 'Numerical Ability (20) + Reasoning (20)', marksOrQuestions: '40 Qs / 120 Marks (45 min)', markingScheme: 'No Negative Marking' },
      { stage: 'Session II (Merit)', subjects: 'General Awareness (25) + English (25)', marksOrQuestions: '50 Qs / 150 Marks (45 min)', markingScheme: '+3 / -1' },
    ],
    syllabus: [
      { subject: 'General Awareness (Merit)', topics: ['History, Polity, Geography & Economy', 'Science & Environment', 'Art, Culture, Books & Sports', 'Current Affairs'], weightageOrNotes: 'Directly drives merit!' },
      { subject: 'English Language (Merit)', topics: ['Basic Grammar & Error Spotting', 'Synonyms, Antonyms & Idioms', 'Comprehension Passage'], weightageOrNotes: 'Directly drives merit!' },
      { subject: 'Numerical & Reasoning (Qualifying)', topics: ['HCF/LCM, Percentage, Ratio, Mensuration', 'Series, Coding & Puzzle basics'], weightageOrNotes: 'Qualifying only — zero negative marking' },
    ],
    eligibility: {
      whoCanApply: 'Class 10 pass citizens meeting post-wise age limits.',
      minimumQualification: 'Matriculation (10th) pass before the cutoff date in official notice.',
      ageCriteria: '18–25 or 18–27 years post-wise (confirm crucial date in official PDF).',
      categoryRelaxation: 'OBC +3 yrs, SC/ST +5 yrs, plus applicable PwBD/Ex-Servicemen relaxations.',
      nationality: 'Indian citizen or eligible category per official notice.',
      importantNotes: ['Havaldar posts additionally require Physical Efficiency & Physical Standard Tests (PET/PST).'],
    },
    preparation: {
      roadmap: [
        { phase: 'Weeks 1–4', focus: 'Build strong English vocabulary, basic grammar, and daily static GK.' },
        { phase: 'Weeks 5–8', focus: 'Solve last 5 years of MTS Session-II papers and clear Session-I qualifying drills.' },
      ],
      dailyPlan: ['60 min General Awareness', '60 min English vocab & grammar', '30 min Maths/Reasoning qualifying practice'],
      recommendedBooks: [{ subject: 'GA', book: 'Lucent GK + NCERT 6–10' }, { subject: 'English', book: 'SSC PYQ English Compilations' }],
      subjectStrategies: ['Spend 70% of study time on Session-II (GA + English) because it determines final selection.'],
    },
    faqs: [
      { question: 'Is there negative marking in SSC MTS Session I?', answer: 'No. Session-I (Maths & Reasoning) has no negative marking and is qualifying. Session-II (GA & English) carries +3 / -1 marking.' },
    ],
    relatedSlugs: ['ssc-chsl', 'ssc-cgl', 'railway-exams'],
    quickLinks: [{ label: 'SSC Portal', route: { page: 'portal', portalId: 'ssc' } }, { label: 'Current Affairs', route: { page: 'current-affairs' } }],
  },
  {
    slug: 'banking-exams',
    shortName: 'Banking Exams',
    fullName: 'Banking Exams (IBPS PO, Clerk, SBI PO & RRB)',
    category: 'Banking',
    seoTitle: 'Banking Exams Guide: IBPS PO, SBI PO Eligibility & Syllabus | SatyaRaj ONE',
    metaDescription:
      'Complete guide to Indian Banking Exams (IBPS PO, SBI PO, Clerk, RRB): eligibility criteria, Prelims & Mains syllabus, exam pattern, and study plan.',
    h1: 'Banking Exams in India: IBPS, SBI PO & Clerk Eligibility & Syllabus',
    introEn:
      'Public sector banks recruit thousands of Probationary Officers (PO), Clerks, and Specialist Officers every year through IBPS, SBI, and Regional Rural Bank (RRB) exams.',
    introHi:
      'IBPS, SBI और क्षेत्रीय ग्रामीण बैंक (RRB) परीक्षाओं के माध्यम से हर वर्ष सार्वजनिक क्षेत्र के बैंकों में PO और क्लर्क पदों पर भर्ती होती है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'ibps.in',
    officialUrl: 'https://www.ibps.in/',
    info: {
      conductingAuthority: 'IBPS & State Bank of India (SBI)',
      examLevel: 'National Level',
      mode: 'Online CBT (Prelims + Mains + Interview for PO)',
      frequency: 'Annual across IBPS PO/Clerk/RRB & SBI PO/Clerk',
      eligibilitySummary: 'Graduation in any discipline; typically 20–30 years for PO (20–28 for Clerk)',
      ageLimit: '20–30 years (PO) / 20–28 years (Clerk), with relaxations',
      qualification: 'Bachelor’s degree in any stream + basic computer literacy',
      applicationProcess: 'Online via ibps.in or sbi.co.in/careers',
      importantDatesNote: 'IBPS releases its annual tentative calendar each year on ibps.in.',
      latestNotificationNote: 'Confirm sectional timing and language proficiency requirements per state/bank.',
    },
    examPatternRows: [
      { stage: 'Prelims (PO/Clerk)', subjects: 'English (30), Quant (35), Reasoning (35)', marksOrQuestions: '100 Qs / 100 Marks (60 min)', markingScheme: '+1 / -0.25' },
      { stage: 'Mains (PO)', subjects: 'Reasoning & Computer, DI & Quant, GA/Banking, English + Descriptive', marksOrQuestions: 'Objective + Essay/Letter', markingScheme: 'Sectional Timers' },
      { stage: 'Interview (PO)', subjects: 'Banking Awareness & Personality', marksOrQuestions: '100 Marks (80:20 weightage)', markingScheme: 'PO Only' },
    ],
    syllabus: [
      { subject: 'Quantitative Aptitude & DI', topics: ['Approximation & Number Series', 'Quadratic Equations', 'Arithmetic Word Problems', 'Bar, Pie, Line & Caselet DI'], weightageOrNotes: 'Data Interpretation dominates Mains' },
      { subject: 'Reasoning Ability', topics: ['Seating Arrangement & Puzzles', 'Syllogism & Inequality', 'Blood Relations & Direction', 'Critical Reasoning (Mains)'], weightageOrNotes: '50%+ marks come from puzzles' },
      { subject: 'English Language', topics: ['Reading Comprehension', 'Cloze Test & Para Jumbles', 'Error Spotting & Phrase Replacement'], weightageOrNotes: 'Daily editorial reading helps hugely' },
      { subject: 'Banking & Financial Awareness', topics: ['RBI Monetary Policy & Tools', 'Banking Terms & Schemes', 'Last 6 Months Economy News'], weightageOrNotes: 'High ROI in Mains' },
    ],
    eligibility: {
      whoCanApply: 'Graduates aged 20–30 (PO) or 20–28 (Clerk) with working computer knowledge.',
      minimumQualification: 'Graduation in any discipline from a recognized university.',
      ageCriteria: 'Usually 20–30 years for PO and 20–28 years for Clerk (check specific SBI/IBPS notice).',
      categoryRelaxation: 'OBC (NCL) +3 yrs, SC/ST +5 yrs, PwBD +10 yrs (per official norms).',
      nationality: 'Indian citizen or eligible category per IBPS/SBI notice.',
      importantNotes: ['Clerk posts generally have no interview but require local state language proficiency.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Month 1', focus: 'Build calculation speed, learn standard puzzle templates, and start daily reading.' },
        { phase: 'Month 2', focus: 'Shift to Mains-level DI, complex puzzles, and Banking Awareness notes.' },
        { phase: 'Month 3', focus: 'Take sectional-timed Prelims & Mains mocks and track accuracy carefully.' },
      ],
      dailyPlan: ['60 min DI & arithmetic', '60 min 4–5 timed puzzles', '45 min English RC & editorial', '30 min Banking/CA notes'],
      recommendedBooks: [{ subject: 'Quant', book: 'Quantitative Aptitude for Competitive Exams + PYQ DI sets' }, { subject: 'Reasoning', book: 'Modern Approach to Verbal Reasoning + Puzzle drills' }],
      subjectStrategies: ['Respect sectional timers — skip lengthy puzzles on round 1 and grab quick Inequality/Syllogism marks first.'],
    },
    faqs: [
      { question: 'Is there an interview in Bank Clerk exams?', answer: 'No. IBPS Clerk and SBI Clerk select candidates based on Mains score and local language proficiency test. Interviews apply to PO and SO posts.' },
      { question: 'Do banking exams have sectional cutoffs?', answer: 'IBPS PO/Clerk usually apply both sectional and overall cutoffs, whereas SBI PO often focuses on overall cutoff — verify each year’s official brochure.' },
    ],
    relatedSlugs: ['ssc-cgl', 'railway-exams', 'upsc-civil-services'],
    quickLinks: [{ label: 'Current Affairs', route: { page: 'current-affairs' } }, { label: 'CBT Mock Tests', route: { page: 'tests' } }],
  },
  {
    slug: 'railway-exams',
    shortName: 'Railway Exams',
    fullName: 'Indian Railway Exams (RRB NTPC, ALP & Group D)',
    category: 'Railways',
    seoTitle: 'Railway Exams Guide: RRB NTPC, ALP Eligibility & Syllabus | SatyaRaj ONE',
    metaDescription:
      'Complete guide to Indian Railways recruitment (RRB NTPC, Group D, ALP): eligibility, CBT-1 & CBT-2 syllabus, exam pattern, and preparation roadmap.',
    h1: 'Railway Exams (RRB NTPC, ALP & Group D): Syllabus & Eligibility',
    introEn:
      'Railway Recruitment Boards (RRBs) conduct major national recruitment drives for Non-Technical Popular Categories (NTPC), Assistant Loco Pilot (ALP), Technicians, and Level-1 posts.',
    introHi:
      'रेलवे भर्ती बोर्ड (RRB) देशभर में NTPC, ALP, टेक्नीशियन और लेवल-1 पदों के लिए कंप्यूटर आधारित परीक्षाएँ आयोजित करता है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'rrbcdg.gov.in',
    officialUrl: 'https://www.rrbcdg.gov.in/',
    info: {
      conductingAuthority: 'Railway Recruitment Boards (RRBs)',
      examLevel: 'National Level',
      mode: 'Computer-Based Test (CBT-1, CBT-2, Skill/PET where applicable)',
      frequency: 'Notification-based cycles',
      eligibilitySummary: 'Class 10/ITI (Group D/ALP), Class 12 (UG NTPC), or Degree (Graduate NTPC)',
      ageLimit: 'Commonly 18–30 or 18–33/36 depending on CEN notification',
      qualification: 'Post-specific: 10th/ITI, 12th, Diploma, or Graduation',
      applicationProcess: 'Online through official regional RRB portals',
      importantDatesNote: 'Track active Centralized Employment Notices (CEN) only on official regional RRB websites.',
      latestNotificationNote: 'Medical fitness standards vary by post (especially A1/A2 for Station Master & ALP).',
    },
    examPatternRows: [
      { stage: 'RRB NTPC CBT-1', subjects: 'GA (40), Maths (30), Reasoning (30)', marksOrQuestions: '100 Qs / 100 Marks (90 min)', markingScheme: '+1 / -1/3' },
      { stage: 'RRB NTPC CBT-2', subjects: 'GA (50), Maths (35), Reasoning (35)', marksOrQuestions: '120 Qs / 120 Marks (90 min)', markingScheme: '+1 / -1/3' },
    ],
    syllabus: [
      { subject: 'General Awareness', topics: ['Static GK & Railways Facts', 'NCERT Science (Physics, Chem, Bio)', 'History, Polity & Geography', 'Current Affairs'], weightageOrNotes: 'Highest weightage (~40%)' },
      { subject: 'Mathematics', topics: ['Number System, Decimals & Fractions', 'Percentage, Ratio, SI/CI & Time-Work', 'Mensuration, Geometry & Trigonometry'], weightageOrNotes: 'Class 10 level + speed' },
      { subject: 'General Intelligence', topics: ['Analogies, Number Series & Coding', 'Syllogism, Venn Diagrams & Data Sufficiency'], weightageOrNotes: 'Scoring section' },
    ],
    eligibility: {
      whoCanApply: 'Candidates meeting post-specific education, age, and medical vision standards.',
      minimumQualification: '12th pass for NTPC UG posts; Graduate for NTPC Graduate posts; 10th + ITI/Diploma for technical roles.',
      ageCriteria: 'Varies per CEN notice (always verify exact upper age limit and cut-off date).',
      categoryRelaxation: 'OBC (NCL) +3 yrs, SC/ST +5 yrs, plus applicable PwBD/Ex-Servicemen norms.',
      nationality: 'Indian citizen or eligible category per RRB CEN rules.',
      importantNotes: ['Verify regional RRB zone vacancies before submitting the application.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Phase 1', focus: 'Complete NCERT Science Class 9–10 and basic arithmetic chapters.' },
        { phase: 'Phase 2', focus: 'Practice RRB PYQs heavily (one-third negative marking demands precision).' },
      ],
      dailyPlan: ['60 min General Science & GK', '60 min Maths practice', '45 min Reasoning', '30 min Current Affairs'],
      recommendedBooks: [{ subject: 'Science', book: 'NCERT Classes 6–10 Science' }, { subject: 'GK', book: 'Lucent GK + RRB PYQs' }],
      subjectStrategies: ['Watch out for -1/3 negative marking — avoid blind guessing.'],
    },
    faqs: [{ question: 'Can Class 12 students apply for RRB NTPC?', answer: 'Yes, Class 12 pass students are eligible for undergraduate-level NTPC posts such as Junior Clerk cum Typist and Accounts Clerk.' }],
    relatedSlugs: ['ssc-chsl', 'ssc-mts', 'ssc-cgl'],
    quickLinks: [{ label: 'Current Affairs', route: { page: 'current-affairs' } }, { label: 'Exam Tracker', route: { page: 'tracker' } }],
  },
  {
    slug: 'jee-main',
    shortName: 'JEE Main',
    fullName: 'JEE Main (Engineering Entrance Exam)',
    category: 'Engineering',
    seoTitle: 'JEE Main Strategy, Syllabus & Exam Pattern | SatyaRaj ONE',
    metaDescription:
      'Complete JEE Main guide: PCM syllabus, CBT marking scheme (+4/-1), eligibility rules, top preparation strategy, NCERT books, and mock tests.',
    h1: 'JEE Main: Syllabus, Exam Pattern, Eligibility & Preparation Strategy',
    introEn:
      'JEE Main is India’s national engineering entrance exam conducted by NTA for B.Tech/B.E. admission to NITs, IIITs, CFTIs, and as the qualifying gateway for JEE Advanced (IITs).',
    introHi:
      'JEE Main NTA द्वारा NIT, IIIT व CFTI में B.Tech प्रवेश तथा JEE Advanced (IIT) हेतु आयोजित राष्ट्रीय इंजीनियरिंग प्रवेश परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'jeemain.nta.nic.in',
    officialUrl: 'https://jeemain.nta.nic.in/',
    portalTarget: 'jee',
    universalChapterId: 'univ_cbse_c12_physics_ch1',
    info: {
      conductingAuthority: 'National Testing Agency (NTA)',
      examLevel: 'National Level (UG Engineering)',
      mode: 'Computer-Based Test (CBT) — Paper 1 (B.E./B.Tech)',
      frequency: 'Twice a year (Session 1 & Session 2)',
      eligibilitySummary: 'Class 12 with Physics, Maths + one subject (Chemistry/Biotech/Bio/Tech Vocational)',
      ageLimit: 'No age limit for appearing in JEE Main (confirm institute admission criteria)',
      qualification: 'Class 12 pass/appearing (consecutive 3 years attempt window per NTA brochure)',
      applicationProcess: 'Online at jeemain.nta.nic.in',
      importantDatesNote: 'Check jeemain.nta.nic.in for Session 1 & Session 2 application windows and city slip notices.',
      latestNotificationNote: 'Follow the latest NTA Information Bulletin for reduced/retained syllabus topics.',
    },
    examPatternRows: [
      { stage: 'Physics (Sec A + B)', subjects: 'MCQs + Numerical Value Questions', marksOrQuestions: '25 Qs / 100 Marks', markingScheme: '+4 / -1' },
      { stage: 'Chemistry (Sec A + B)', subjects: 'Physical, Organic & Inorganic', marksOrQuestions: '25 Qs / 100 Marks', markingScheme: '+4 / -1' },
      { stage: 'Mathematics (Sec A + B)', subjects: 'Calculus, Algebra, Coordinate, Vectors', marksOrQuestions: '25 Qs / 100 Marks', markingScheme: '+4 / -1' },
    ],
    syllabus: [
      { subject: 'Physics', topics: ['Electrostatics, Current & Magnetism', 'Mechanics & Rotational Motion', 'Modern Physics & Semiconductors', 'Optics & Thermodynamics'], weightageOrNotes: 'High formula + graph questions' },
      { subject: 'Chemistry', topics: ['Chemical Bonding & Coordination', 'Organic Reaction Mechanisms', 'Equilibrium, Electrochemistry & Kinetics'], weightageOrNotes: 'NCERT Inorganic is gold' },
      { subject: 'Mathematics', topics: ['Calculus (Limits, Integration, DE)', 'Vectors & 3D Geometry', 'Matrices, Probability & Quadratic', 'Conic Sections'], weightageOrNotes: 'Time management crucial' },
    ],
    eligibility: {
      whoCanApply: 'Class 12 students/graduates with Physics and Mathematics seeking B.Tech admission or JEE Advanced qualification.',
      minimumQualification: 'Passed Class 12/equivalent (or appearing) with PCM subjects. Admission to NITs/IIITs typically requires 75% aggregate or top 20 percentile (confirm in JoSAA rules).',
      ageCriteria: 'No age limit for writing JEE Main.',
      categoryRelaxation: 'Reservation & 65% SC/ST board criterion as per official JoSAA/NTA guidelines.',
      nationality: 'Indian citizens, OCI/PIO, and eligible foreign nationals.',
      importantNotes: ['Confirm whether Section B numerical questions have optional choices in the current year’s NTA bulletin.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Foundation (Class 11–12 NCERT)', focus: 'Master every NCERT concept, reaction, and solved example first.' },
        { phase: 'Concept & PYQ Drill', focus: 'Solve chapterwise JEE Main PYQs (2019–2026) and track conceptual traps.' },
        { phase: 'CBT Mock Sprint', focus: 'Attempt 3-hour full CBT tests mirroring Session 1 slot timings and review mistakes immediately.' },
      ],
      dailyPlan: ['2 hrs Physics concepts + numericals', '2 hrs Chemistry (NCERT + mechanisms)', '2 hrs Maths problem solving', '45 min Mistake Bank & formula revision'],
      recommendedBooks: [
        { subject: 'Physics', book: 'NCERT + H.C. Verma (Concepts of Physics) + PYQs' },
        { subject: 'Chemistry', book: 'NCERT Textbooks (line-by-line) + N. Avasthi / M.S. Chouhan (practice)' },
        { subject: 'Mathematics', book: 'NCERT + Cengage / RD Sharma Objective + PYQs' },
      ],
      subjectStrategies: ['Solve Chemistry first in ~35–40 minutes to free time for lengthy Maths numericals.'],
    },
    faqs: [
      { question: 'What is the best preparation strategy for JEE Main?', answer: 'Prioritize NCERT mastery (especially Chemistry), solve the last 6–7 years of chapterwise JEE Main PYQs, practice 3-hour CBT mock tests regularly, and maintain an error notebook.' },
      { question: 'How many times is JEE Main held in a year?', answer: 'NTA conducts JEE Main in two sessions each year (Session 1 and Session 2); the best NTA score is considered for ranking.' },
    ],
    relatedSlugs: ['jee-advanced', 'neet-ug', 'cbse-classes-1-12', 'cuet-ug'],
    quickLinks: [
      { label: 'JEE Portal', route: { page: 'portal', portalId: 'jee' } },
      { label: 'Class 12 Physics 7-Tab', route: { page: 'universal-chapter', universalChapterId: 'univ_cbse_c12_physics_ch1' } },
      { label: 'CBT Mock Tests', route: { page: 'tests', classLevel: 12 } },
    ],
  },
  {
    slug: 'jee-advanced',
    shortName: 'JEE Advanced',
    fullName: 'JEE Advanced (IIT Admission Examination)',
    category: 'Engineering',
    seoTitle: 'JEE Advanced Guide: Eligibility, Syllabus & Pattern | SatyaRaj ONE',
    metaDescription:
      'Complete JEE Advanced guide for IIT aspirants: top 2.5 lakh eligibility, 2-paper CBT format, syllabus, multi-concept strategy, and official portal links.',
    h1: 'JEE Advanced: Eligibility, Syllabus & IIT Preparation Strategy',
    introEn:
      'JEE Advanced is the gateway to undergraduate B.Tech/B.S./Dual Degree programmes at the Indian Institutes of Technology (IITs), testing deep multi-concept problem solving.',
    introHi:
      'JEE Advanced भारत के प्रतिष्ठित IIT संस्थानों में प्रवेश हेतु गहरी वैचारिक समझ और मल्टी-कॉन्सेप्ट प्रश्नों की परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'jeeadv.ac.in',
    officialUrl: 'https://jeeadv.ac.in/',
    portalTarget: 'jee',
    universalChapterId: 'univ_cbse_c12_physics_ch1',
    info: {
      conductingAuthority: 'Rotating Organizing IIT (under JAB)',
      examLevel: 'National Level (IIT Entrance)',
      mode: 'CBT — Paper 1 & Paper 2 (3 hours each, both mandatory)',
      frequency: 'Once a year',
      eligibilitySummary: 'Top 2,50,000 JEE Main qualifiers; max 2 attempts in 2 consecutive years',
      ageLimit: 'Check exact birth-date cutoff in official jeeadv.ac.in brochure',
      qualification: 'Class 12 pass/appearing (75% or top 20 percentile rule per JoSAA)',
      applicationProcess: 'Online on jeeadv.ac.in after JEE Main result',
      importantDatesNote: 'Published annually by the organizing IIT on jeeadv.ac.in.',
      latestNotificationNote: 'Marking scheme varies by paper (partial marking, integer, matrix match).',
    },
    examPatternRows: [
      { stage: 'Paper 1 (3 hrs)', subjects: 'Physics, Chemistry, Mathematics', marksOrQuestions: 'Varies yearly (MCQs, Numericals, Match)', markingScheme: 'Negative + Partial' },
      { stage: 'Paper 2 (3 hrs)', subjects: 'Physics, Chemistry, Mathematics', marksOrQuestions: 'Varies yearly (Comprehension, Multi-correct)', markingScheme: 'Negative + Partial' },
    ],
    syllabus: [
      { subject: 'Physics', topics: ['Mechanics, Electrostatics & Electrodynamics', 'Optics, Waves & Thermodynamics', 'Modern Physics & Experimental Error Analysis'], weightageOrNotes: 'Multi-concept derivations' },
      { subject: 'Chemistry', topics: ['Thermodynamics, Electrochemistry & Solutions', 'Stereochemistry & Named Reactions', 'Coordination & Qualitative Analysis'], weightageOrNotes: 'High precision exceptions' },
      { subject: 'Mathematics', topics: ['Calculus, Matrices & Probability', 'Complex Numbers & Vectors/3D', 'Coordinate Geometry'], weightageOrNotes: 'Deep proof-style thinking' },
    ],
    eligibility: {
      whoCanApply: 'Top 2.5 lakh qualifying candidates from JEE Main Paper 1 (across categories).',
      minimumQualification: 'Class 12 with PCM + 75% aggregate (65% SC/ST) or top 20 percentile in respective board.',
      ageCriteria: 'Verify exact date-of-birth rule in the current year’s official brochure.',
      categoryRelaxation: 'Category-wise cutoff distribution applies within the 2.5 lakh pool.',
      nationality: 'Indian citizens, OCI/PIO & foreign candidates (separate rules).',
      importantNotes: ['Maximum 2 attempts in two consecutive years.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Step 1', focus: 'Build rock-solid JEE Main foundation first.' },
        { phase: 'Step 2', focus: 'Practice 15+ years of JEE Advanced PYQs focusing on partial marking traps.' },
        { phase: 'Step 3', focus: 'Simulate 6-hour Paper 1 + Paper 2 stamina days with proper lunch breaks.' },
      ],
      dailyPlan: ['3 hrs Deep multi-concept problems', '1 hr Paper analysis & edge-case notes', '2 hrs Revision of past mistakes'],
      recommendedBooks: [{ subject: 'Physics', book: 'H.C. Verma + I.E. Irodov (selected) + JEE Adv PYQs' }, { subject: 'Chemistry', book: 'NCERT + J.D. Lee (concise) + Adv PYQs' }],
      subjectStrategies: ['Never guess on zero-partial-marking negative questions; maximize safe single-correct and matching questions first.'],
    },
    faqs: [{ question: 'Can I skip Paper 2 in JEE Advanced?', answer: 'No. Appearing in both Paper 1 and Paper 2 is compulsory to be considered for ranking.' }],
    relatedSlugs: ['jee-main', 'cbse-classes-1-12', 'neet-ug'],
    quickLinks: [{ label: 'JEE Portal', route: { page: 'portal', portalId: 'jee' } }, { label: 'CBT Mock Tests', route: { page: 'tests', classLevel: 12 } }],
  },
  {
    slug: 'neet-ug',
    shortName: 'NEET UG',
    fullName: 'NEET UG (National Eligibility cum Entrance Test)',
    category: 'Medical',
    seoTitle: 'NEET UG Eligibility Criteria, Syllabus & Strategy | SatyaRaj ONE',
    metaDescription:
      'Complete NEET UG guide: eligibility criteria, revised PCB syllabus, OMR exam pattern (+4/-1), NCERT strategy, Biology 7-tab notes & mock tests.',
    h1: 'NEET UG: Eligibility Criteria, Syllabus & Preparation Guide',
    introEn:
      'NEET UG is India’s single national entrance exam for admission to MBBS, BDS, BAMS, BHMS, and participating nursing programmes across government and private medical colleges.',
    introHi:
      'NEET UG भारत के सरकारी व निजी मेडिकल कॉलेजों में MBBS, BDS व AYUSH प्रवेश के लिए एकल राष्ट्रीय परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'neet.nta.nic.in',
    officialUrl: 'https://neet.nta.nic.in/',
    portalTarget: 'neet',
    universalChapterId: 'univ_neet_bio_reproduction',
    info: {
      conductingAuthority: 'National Testing Agency (NTA)',
      examLevel: 'National Level (UG Medical)',
      mode: 'Offline Pen-Paper OMR Test (3 hours / 180 compulsory Qs pattern — verify latest bulletin)',
      frequency: 'Once a year',
      eligibilitySummary: 'Class 12 with Physics, Chemistry, Biology/Biotech & English; minimum age 17 yrs',
      ageLimit: 'Minimum 17 years as on Dec 31 of admission year; no upper age limit (per NMC rules)',
      qualification: '10+2 with PCB & English (50% General, 40% OBC/SC/ST PCB aggregate)',
      applicationProcess: 'Online on neet.nta.nic.in',
      importantDatesNote: 'Check neet.nta.nic.in for official application dates, city slip, and exam date.',
      latestNotificationNote: 'Follow NMC/NTA official revised syllabus PDF strictly.',
    },
    examPatternRows: [
      { stage: 'Biology (Botany + Zoology)', subjects: 'NCERT Classes 11 & 12 line-based', marksOrQuestions: '90 Qs / 360 Marks', markingScheme: '+4 / -1' },
      { stage: 'Physics', subjects: 'Formula, concepts & Assertion-Reason', marksOrQuestions: '45 Qs / 180 Marks', markingScheme: '+4 / -1' },
      { stage: 'Chemistry', subjects: 'Physical, Organic & Inorganic', marksOrQuestions: '45 Qs / 180 Marks', markingScheme: '+4 / -1' },
    ],
    syllabus: [
      { subject: 'Biology (50% Weightage)', topics: ['Human Physiology & Reproduction', 'Genetics, Biotechnology & Ecology', 'Cell Biology & Plant Physiology', 'Diversity of Living Organisms'], weightageOrNotes: 'Every NCERT line & diagram matters' },
      { subject: 'Chemistry', topics: ['Organic Name Reactions & Biomolecules', 'Equilibrium, Electrochemistry & Solutions', 'Coordination & p-Block Concepts'], weightageOrNotes: 'Balance theory + numericals' },
      { subject: 'Physics', topics: ['Electrostatics, Current & Modern Physics', 'Optics, Waves & Kinematics', 'Thermodynamics & Gravitation'], weightageOrNotes: 'Decides top medical rank' },
    ],
    eligibility: {
      whoCanApply: 'Class 12 PCB students at least 17 years old meeting minimum PCB aggregate marks.',
      minimumQualification: '50% aggregate in PCB for General/EWS, 45% for PwBD, and 40% for SC/ST/OBC-NCL (confirm in official notice).',
      ageCriteria: 'Minimum 17 years as on Dec 31 of admission year. No upper age limit per current NMC rule.',
      categoryRelaxation: 'PCB aggregate percentage relaxation & seat reservations follow official NMC/MCC guidelines.',
      nationality: 'Indian citizens, NRIs, OCIs, PIOs & eligible foreign nationals.',
      importantNotes: ['Confirm exact question count and duration in the latest NTA Information Bulletin.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Phase 1', focus: 'Complete NCERT Biology Class 11 & 12 thoroughly (diagrams, tables, summaries).' },
        { phase: 'Phase 2', focus: 'Practice Physics numericals daily and build Chemistry reaction flashcards.' },
        { phase: 'Phase 3', focus: 'Take full 720-mark OMR timed tests to build speed and avoid bubbling errors.' },
      ],
      dailyPlan: ['2.5 hrs Biology NCERT active recall', '1.5 hrs Physics numericals', '1.5 hrs Chemistry', '45 min MCQs & Mistake Bank review'],
      recommendedBooks: [
        { subject: 'Biology', book: 'NCERT Class 11 & 12 Biology (most critical)' },
        { subject: 'Chemistry', book: 'NCERT Class 11 & 12 + Exemplar' },
        { subject: 'Physics', book: 'NCERT + Formula Sheet + 15-yr NEET PYQs' },
      ],
      subjectStrategies: ['Target 340+/360 in Biology first, then push Physics accuracy to cross 640+ overall.'],
    },
    faqs: [
      { question: 'Is there an upper age limit for NEET UG?', answer: 'No. As per NMC guidelines, there is no upper age limit; the minimum age is 17 years by December 31 of the admission year.' },
      { question: 'Is NCERT enough to score well in NEET Biology?', answer: 'Yes — the vast majority of NEET Biology questions map directly to NCERT text, diagrams, examples, and tables. Read and recall NCERT repeatedly.' },
    ],
    relatedSlugs: ['jee-main', 'cuet-ug', 'cbse-classes-1-12'],
    quickLinks: [
      { label: 'NEET Portal', route: { page: 'portal', portalId: 'neet' } },
      { label: 'Biology 7-Tab Chapter', route: { page: 'universal-chapter', universalChapterId: 'univ_neet_bio_reproduction' } },
      { label: 'CBT Mock Tests', route: { page: 'tests', classLevel: 12 } },
    ],
  },
  {
    slug: 'cuet-ug',
    shortName: 'CUET UG',
    fullName: 'CUET UG (Common University Entrance Test)',
    category: 'University',
    seoTitle: 'CUET UG Syllabus, Eligibility & Preparation Guide | SatyaRaj ONE',
    metaDescription:
      'Complete CUET UG guide: university eligibility rules, domain subjects & syllabus, exam pattern, NCERT preparation strategy, and practice tests.',
    h1: 'CUET UG: Syllabus, Exam Pattern & Preparation Guide',
    introEn:
      'CUET UG provides a single common entrance examination for undergraduate admissions across Central Universities (DU, BHU, JNU, Jamia, etc.) and participating state/private universities.',
    introHi:
      'CUET UG भारत के केंद्रीय विश्वविद्यालयों (DU, BHU, JNU आदि) में स्नातक प्रवेश हेतु साझा राष्ट्रीय प्रवेश परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'cuet.nta.nic.in',
    officialUrl: 'https://cuet.nta.nic.in/',
    portalTarget: 'cuet',
    info: {
      conductingAuthority: 'National Testing Agency (NTA)',
      examLevel: 'National Level (UG Admissions)',
      mode: 'CBT (Languages + Class 12 Domain Subjects + General Aptitude Test)',
      frequency: 'Once a year',
      eligibilitySummary: 'Class 12 pass/appearing; subject choice must match target university rules',
      ageLimit: 'No age limit in CUET UG (check individual university rules)',
      qualification: 'Class 12 / equivalent from a recognized board',
      applicationProcess: 'Online on cuet.nta.nic.in',
      importantDatesNote: 'Check cuet.nta.nic.in and target university admission bulletins.',
      latestNotificationNote: 'Marking scheme is typically +5 / -1; verify exact slots in latest NTA notice.',
    },
    examPatternRows: [
      { stage: 'Languages', subjects: 'Reading Comprehension, Vocabulary, Grammar', marksOrQuestions: 'Per latest NTA bulletin', markingScheme: '+5 / -1' },
      { stage: 'Domain Subjects', subjects: 'Strictly Class 12 NCERT syllabus', marksOrQuestions: 'Select matching university criteria', markingScheme: '+5 / -1' },
      { stage: 'General Aptitude Test', subjects: 'GK, Current Affairs, Reasoning, Numerical Ability', marksOrQuestions: 'Optional/programme-specific', markingScheme: '+5 / -1' },
    ],
    syllabus: [
      { subject: 'Class 12 Domain Subjects', topics: ['Physics, Chemistry, Maths, Biology', 'Accountancy, Economics, Business Studies', 'History, Polity, Geography, Sociology'], weightageOrNotes: '100% NCERT Class 12 focused' },
      { subject: 'Language (English / Hindi)', topics: ['Factual, Narrative & Literary Passages', 'Synonyms, Antonyms & Rearrangement'], weightageOrNotes: 'High speed comprehension' },
      { subject: 'General Test', topics: ['Quantitative Basics & Reasoning', 'Static GK & Current Affairs'], weightageOrNotes: 'Important for BBA/BMS/BA programmes' },
    ],
    eligibility: {
      whoCanApply: 'Class 12 pass/appearing students meeting their target university’s specific subject-mapping criteria.',
      minimumQualification: '10+2 pass/appearing from a recognized board.',
      ageCriteria: 'No uniform age limit for CUET UG.',
      categoryRelaxation: 'As per respective university & Government of India norms.',
      nationality: 'Indian citizens and eligible foreign applicants.',
      importantNotes: ['Always cross-check university eligibility mapping before choosing domain subjects!'],
    },
    preparation: {
      roadmap: [
        { phase: 'With Boards', focus: 'Prepare NCERT Class 12 thoroughly — it powers both Board exams and CUET domains.' },
        { phase: 'Post-Boards Sprint', focus: 'Shift to fast MCQ drills, Language RC sets, and General Test quizzes.' },
      ],
      dailyPlan: ['90 min Domain NCERT revision', '45 min Language passages & vocab', '45 min General Test / Mock MCQs'],
      recommendedBooks: [{ subject: 'Domains', book: 'NCERT Class 12 Textbooks' }, { subject: 'Mock Practice', book: 'SatyaRaj ONE CBT Tests & NCERT Mastery' }],
      subjectStrategies: ['Read NCERT side-boxes, dates, economists, and authors carefully — CUET frequently tests fine factual details.'],
    },
    faqs: [{ question: 'Should I choose domain subjects I studied in Class 12?', answer: 'Yes. Many top universities (such as DU) mandate appearing in the same Class 12 subjects you studied on your board marksheet.' }],
    relatedSlugs: ['cbse-classes-1-12', 'clat-ug', 'jee-main', 'neet-ug'],
    quickLinks: [{ label: 'CUET Portal', route: { page: 'portal', portalId: 'cuet' } }, { label: 'NCERT Mastery', route: { page: 'ncert', ncertExam: 'CUET' } }],
  },
  {
    slug: 'clat-ug',
    shortName: 'CLAT UG',
    fullName: 'CLAT UG (Common Law Admission Test)',
    category: 'Law',
    seoTitle: 'CLAT UG Syllabus, Eligibility & Preparation Strategy | SatyaRaj ONE',
    metaDescription:
      'Complete CLAT UG guide for NLU aspirants: eligibility, 120-question passage-based pattern, Legal Reasoning syllabus, strategy, and current affairs.',
    h1: 'CLAT UG: Syllabus, Eligibility, Pattern & Preparation Guide',
    introEn:
      'CLAT UG is the national entrance examination conducted by the Consortium of National Law Universities (NLUs) for admission to 5-year integrated LL.B. programmes.',
    introHi:
      'CLAT UG भारत की नेशनल लॉ यूनिवर्सिटीज़ (NLUs) में 5-वर्षीय LL.B. प्रवेश हेतु पैसेज-आधारित राष्ट्रीय परीक्षा है।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'consortiumofnlus.ac.in',
    officialUrl: 'https://consortiumofnlus.ac.in/',
    portalTarget: 'clat',
    info: {
      conductingAuthority: 'Consortium of National Law Universities (NLUs)',
      examLevel: 'National Level (UG Law)',
      mode: 'Offline Pen-Paper (120 min, 120 MCQs)',
      frequency: 'Once a year',
      eligibilitySummary: 'Class 12 pass/appearing (45% General/OBC, 40% SC/ST)',
      ageLimit: 'No upper age limit',
      qualification: '10+2 with minimum 45% (40% for SC/ST per official rules)',
      applicationProcess: 'Online at consortiumofnlus.ac.in',
      importantDatesNote: 'Check consortiumofnlus.ac.in for exact notification & counselling rounds.',
      latestNotificationNote: 'Focus on reading speed, passage inference, and current legal developments.',
    },
    examPatternRows: [
      { stage: 'Legal Reasoning', subjects: 'Principle-Fact Passages & Current Legal Issues', marksOrQuestions: '~28–32 Qs', markingScheme: '+1 / -0.25' },
      { stage: 'Current Affairs & GK', subjects: 'National/Global News, Legal Updates', marksOrQuestions: '~28–32 Qs', markingScheme: '+1 / -0.25' },
      { stage: 'English & Logical', subjects: 'Reading Comprehension + Critical Reasoning', marksOrQuestions: '~44–52 Qs', markingScheme: '+1 / -0.25' },
      { stage: 'Quantitative Techniques', subjects: 'Short DI Caselets & Arithmetic', marksOrQuestions: '~10–14 Qs', markingScheme: '+1 / -0.25' },
    ],
    syllabus: [
      { subject: 'Legal Reasoning', topics: ['Constitutional & Landmark Judgments', 'Torts, Contracts & Criminal Law principles', 'Reading inference (no prior rote law needed)'], weightageOrNotes: 'Highest impact section' },
      { subject: 'Current Affairs & GK', topics: ['Important Bills, Awards & Summits', 'International Relations & Indices'], weightageOrNotes: 'Passage-linked monthly briefs' },
      { subject: 'English & Logical', topics: ['Main idea, tone & assumption questions', 'Strengthen/Weaken arguments'], weightageOrNotes: 'Daily editorial habit key' },
      { subject: 'Quantitative Techniques', topics: ['Ratio, Percentage, Average & Tables/Graphs'], weightageOrNotes: 'Class 10 arithmetic' },
    ],
    eligibility: {
      whoCanApply: 'Class 12 pass/appearing students from any stream (Science, Commerce, Humanities).',
      minimumQualification: '45% aggregate in Class 12 for General/OBC/PwBD/NRI; 40% for SC/ST.',
      ageCriteria: 'No upper age limit.',
      categoryRelaxation: 'Domicile and category reservations apply per participating NLU.',
      nationality: 'Indian citizens and eligible NRIs/foreign nationals.',
      importantNotes: ['Reading speed is the single biggest differentiator in CLAT’s 120-minute format.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Months 1–4', focus: 'Build daily editorial reading speed + monthly current affairs log.' },
        { phase: 'Months 5–8', focus: 'Practice passage-based Legal & Critical Reasoning sets daily.' },
        { phase: 'Final Stretch', focus: 'Complete 25+ timed 120-minute mocks and analyze reading bottlenecks.' },
      ],
      dailyPlan: ['60 min Newspaper & editorial analysis', '60 min Legal + Logical passages', '30 min Current Affairs revision', '30 min Quant DI sets'],
      recommendedBooks: [{ subject: 'Reading', book: 'The Hindu / Indian Express editorials + Official CLAT Sample Papers' }],
      subjectStrategies: ['Stick strictly to information inside the passage rather than outside assumptions in Legal & Logical sections.'],
    },
    faqs: [{ question: 'Do I need to memorize IPC/BNS sections for CLAT UG?', answer: 'No. CLAT UG tests reading comprehension and applying principles given inside the passage to factual scenarios.' }],
    relatedSlugs: ['cuet-ug', 'upsc-civil-services', 'cbse-classes-1-12'],
    quickLinks: [{ label: 'CLAT Portal', route: { page: 'portal', portalId: 'clat' } }, { label: 'Current Affairs', route: { page: 'current-affairs' } }],
  },
  {
    slug: 'cbse-classes-1-12',
    shortName: 'CBSE 1–12',
    fullName: 'CBSE Classes 1–12 Notes, NCERT Solutions & Sample Papers',
    category: 'School Board',
    seoTitle: 'CBSE Classes 1–12 Notes, Class 12 Physics & Sample Papers | SatyaRaj ONE',
    metaDescription:
      'Free CBSE Classes 1–12 study notes, Class 12 Physics 7-tab chapters, Science/Commerce/Humanities syllabus, and Classes 6–12 sample question papers.',
    h1: 'CBSE Classes 1–12: Notes, NCERT Syllabus & Sample Question Papers',
    introEn:
      'Structured CBSE study workspace covering Classes 1–12 (Science, Commerce, Humanities & optional subjects) with interactive 7-tab notes, Class 12 Physics modules, mindmaps, and Classes 6–12 sample question papers.',
    introHi:
      'CBSE कक्षा 1–12 के सभी विषयों (Science, Commerce, Humanities व वैकल्पिक विषय) के लिए व्यवस्थित नोट्स, माइंडमैप और कक्षा 6–12 सैंपल पेपर।',
    lastUpdated: UPDATED_DATE,
    officialDomain: 'cbseacademic.nic.in',
    officialUrl: 'https://cbseacademic.nic.in/',
    portalTarget: 'cbse',
    universalChapterId: 'univ_cbse_c12_physics_ch1',
    info: {
      conductingAuthority: 'Central Board of Secondary Education (CBSE)',
      examLevel: 'National School Board',
      mode: 'Offline Written Board Exams (Classes 10 & 12)',
      frequency: 'Annual Board Exams (February–April typically)',
      eligibilitySummary: 'Students enrolled in CBSE-affiliated schools across Classes 1–12',
      ageLimit: 'Per school admission & board rules',
      qualification: 'Promoted from preceding class',
      applicationProcess: 'LOC / Registration submitted via respective CBSE school',
      importantDatesNote: 'Check cbse.gov.in for official date sheets and cbseacademic.nic.in for sample papers.',
      latestNotificationNote: 'Competency-based, Assertion-Reason, and Case-Study questions carry strong weightage.',
    },
    examPatternRows: [
      { stage: 'Classes 6–8', subjects: 'Maths, Science, Social Science, English, Hindi', marksOrQuestions: 'Term Assessments + Activities', markingScheme: 'Competency Focus' },
      { stage: 'Class 10 Board', subjects: '5 Core + Optional/Skill Subject', marksOrQuestions: '80 Theory + 20 Internal', markingScheme: 'Stepwise Marking' },
      { stage: 'Class 12 Board', subjects: 'Science / Commerce / Humanities + Optionals', marksOrQuestions: '70/80 Theory + 30/20 Practical', markingScheme: 'Stepwise + Case-Study' },
    ],
    syllabus: [
      { subject: 'Class 12 Physics (Flagship)', topics: ['Electric Charges & Fields', 'Current Electricity & Magnetism', 'Optics, Dual Nature & Atoms', 'Semiconductors'], weightageOrNotes: 'Live 7-tab bilingual module' },
      { subject: 'Class 12 Chemistry & Maths', topics: ['Solutions, Electrochemistry & Organic', 'Calculus, Vectors/3D & Probability'], weightageOrNotes: 'NCERT + Exemplar aligned' },
      { subject: 'Class 10 Core Subjects', topics: ['Real Numbers, Trigonometry & Quadratic', 'Chemical Reactions, Electricity & Heredity', 'History, Civics, Geography & Economics'], weightageOrNotes: 'Board marking scheme aligned' },
    ],
    eligibility: {
      whoCanApply: 'Regular CBSE school students (and private candidates per CBSE rules).',
      minimumQualification: 'Passing preceding class with mandatory attendance (typically 75% per CBSE norms).',
      ageCriteria: 'Per state/CBSE admission policy.',
      categoryRelaxation: 'Special exemptions/scribe facilities per CBSE guidelines.',
      nationality: 'Indian & international CBSE-affiliated school students.',
      importantNotes: ['Always download official Sample Question Papers (SQP) and Marking Schemes from cbseacademic.nic.in.'],
    },
    preparation: {
      roadmap: [
        { phase: 'Step 1 (Understand NCERT)', focus: 'Read chapters carefully and draw labeled diagrams and formula cards.' },
        { phase: 'Step 2 (Case-Study & PYQs)', focus: 'Practice Assertion-Reason, competency questions, and CBSE Sample Papers.' },
        { phase: 'Step 3 (Presentation)', focus: 'Write clean stepwise solutions with units, diagrams, and underlined keywords.' },
      ],
      dailyPlan: ['60 min Core subject notes', '45 min NCERT exercises & numericals', '30 min Sample Paper / Quiz practice'],
      recommendedBooks: [{ subject: 'All Classes', book: 'NCERT Textbooks + NCERT Exemplar + Official CBSE Sample Papers' }],
      subjectStrategies: ['In Physics and Maths, always state given data, formula, substitution, and SI units for full stepwise marks.'],
    },
    faqs: [
      { question: 'Where can I study CBSE Class 12 Physics notes for free?', answer: 'Open the SatyaRaj ONE Class 12 Physics 7-Tab Module for bilingual concept cards, interactive mindmaps, flashcards, PYQs, and timed quizzes.' },
      { question: 'Where are CBSE Sample Papers for Classes 6 to 12?', answer: 'Visit our CBSE Sample Papers hub (/sample-papers) to browse structured sample question papers aligned with CBSE board patterns.' },
    ],
    relatedSlugs: ['jee-main', 'neet-ug', 'cuet-ug'],
    quickLinks: [
      { label: 'CBSE Study Hub', route: { page: 'cbse-hub' } },
      { label: 'Sample Papers (6–12)', route: { page: 'sample-papers' } },
      { label: 'Class 12 Physics 7-Tab', route: { page: 'universal-chapter', universalChapterId: 'univ_cbse_c12_physics_ch1' } },
    ],
  },
];

export function findSeoExamGuide(slug: string): SeoExamGuide | undefined {
  return SEO_EXAM_GUIDES.find((g) => g.slug === slug.toLowerCase());
}
