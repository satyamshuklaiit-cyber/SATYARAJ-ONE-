import { ExamPortalId } from '@/types/platform';

export interface ExamScheduleItem {
  event: string;
  window: string;
  status: 'Open / Active' | 'Expected' | 'Annual Cycle';
}

export interface ExamPatternRow {
  stage: string;
  paperOrSection: string;
  questions: string;
  marks: string;
  duration: string;
  markingRule: string;
}

export interface SyllabusSubjectBlock {
  subject: string;
  tag?: 'Core' | 'Optional' | 'Qualifying' | 'Specialized';
  weightage?: string;
  topics: string[];
  linkedSubjectId?: string;
  linkedClassLevel?: number;
}

export interface SubExamGuide {
  id: string;
  label: string;
  shortTitle: string;
  tagline: string;
  conductingBody: string;
  mode: string;
  testPresetId: string;
  eligibility: Array<{ label: string; detail: string }>;
  highlights: Array<{ label: string; value: string }>;
  patternRows: ExamPatternRow[];
  syllabus: SyllabusSubjectBlock[];
  schedule: ExamScheduleItem[];
  optionalNote?: {
    title: string;
    items: string[];
  };
  importantPostsOrInstitutes?: string[];
}

export interface PortalExamHandbook {
  portalId: ExamPortalId;
  subExams: SubExamGuide[];
}

export const EXAM_HANDBOOKS: Record<Exclude<ExamPortalId, 'cbse'>, PortalExamHandbook> = {
  // =========================================================================
  // SSC — SEPARATE CGL & CHSL GUIDES
  // =========================================================================
  ssc: {
    portalId: 'ssc',
    subExams: [
      {
        id: 'ssc-cgl',
        label: 'SSC CGL',
        shortTitle: 'SSC Combined Graduate Level (CGL) — 2026–27',
        tagline: 'Premier Group B & Group C officer-level recruitment across Central Ministries, Income Tax, GST, CAG, CBI & MEA.',
        conductingBody: 'Staff Selection Commission (SSC)',
        mode: 'Computer Based Test (Tier I Qualifying + Tier II Merit)',
        testPresetId: 'ssc_cgl',
        highlights: [
          { label: 'Qualification', value: 'Bachelor’s Degree' },
          { label: 'Age Limit', value: '18–30 / 32 yrs' },
          { label: 'Tier I Marks', value: '200 (100 Qs)' },
          { label: 'Tier II Merit', value: '390 Marks (Paper I)' },
        ],
        eligibility: [
          { label: 'Educational Qualification', detail: 'Bachelor’s degree in any discipline from a recognised University (final-year candidates eligible subject to cut-off date). For JSO: 60% in Class 12 Maths or Degree with Statistics. For AAO/Statistical posts: Economics/Statistics/Commerce/CA/MBA specialisation.' },
          { label: 'Age Limit (General)', detail: '18–27 years (Auditors/Tax Assistants), 18–30 years (ASO in CSS/MEA, Inspector GST/IT/Examiner), up to 32 years (JSO). Relaxation: +3 yrs OBC, +5 yrs SC/ST, +10 yrs PwBD.' },
          { label: 'Nationality', detail: 'Citizen of India (or eligible subject of Nepal/Bhutan per SSC notification).' },
          { label: 'Attempts & Skill Test', detail: 'No fixed attempt limit within the age window. Tier II includes mandatory qualifying DEST typing test (2,000 key depressions in 15 min).' },
        ],
        patternRows: [
          { stage: 'Tier I (Qualifying)', paperOrSection: 'Reasoning, GA, Quant, English (25 Qs each)', questions: '100', marks: '200', duration: '60 min', markingRule: '+2 / −0.50' },
          { stage: 'Tier II · Paper I (Sec I)', paperOrSection: 'Mathematical Abilities (30) + Reasoning (30)', questions: '60', marks: '180', duration: '60 min', markingRule: '+3 / −1' },
          { stage: 'Tier II · Paper I (Sec II)', paperOrSection: 'English Language (45) + General Awareness (25)', questions: '70', marks: '210', duration: '60 min', markingRule: '+3 / −1' },
          { stage: 'Tier II · Paper I (Sec III)', paperOrSection: 'Computer Knowledge (20 Qs · Qualifying) + DEST Typing', questions: '20', marks: '60', duration: '15+15 min', markingRule: '+3 / −1 (Qual.)' },
          { stage: 'Tier II · Paper II (Optional)', paperOrSection: 'Statistics (For JSO posts only)', questions: '100', marks: '200', duration: '120 min', markingRule: '+2 / −0.50' },
          { stage: 'Tier II · Paper III (Optional)', paperOrSection: 'General Studies — Finance & Economics (AAO posts)', questions: '100', marks: '200', duration: '120 min', markingRule: '+2 / −0.50' },
        ],
        syllabus: [
          {
            subject: 'Quantitative Aptitude & Mathematical Abilities',
            tag: 'Core',
            weightage: '25 Qs (T-I) · 30 Qs (T-II)',
            topics: ['Number System, HCF/LCM, Simplification', 'Percentage, Ratio & Proportion, Averages', 'Profit, Loss, Discount, SI & CI', 'Time & Work, Pipes & Cisterns, Boats & Streams', 'Algebra, Linear & Quadratic Equations', 'Geometry, Triangles, Circles & Mensuration 2D/3D', 'Trigonometry, Heights & Distances, DI, Probability & Statistics'],
            linkedSubjectId: 'c12-app-math',
            linkedClassLevel: 12,
          },
          {
            subject: 'General Intelligence & Reasoning',
            tag: 'Core',
            weightage: '25 Qs (T-I) · 30 Qs (T-II)',
            topics: ['Number & Letter Series, Analogy, Classification', 'Coding–Decoding, Syllogism & Venn Diagrams', 'Blood Relations, Direction Sense & Ranking', 'Seating Arrangement & Order Puzzles', 'Statement–Assumption / Conclusion / Course of Action', 'Mirror/Water Images, Paper Folding & Embedded Figures'],
          },
          {
            subject: 'English Language & Comprehension',
            tag: 'Core',
            weightage: '25 Qs (T-I) · 45 Qs (T-II)',
            topics: ['Reading Comprehension & Cloze Test', 'Error Spotting, Sentence Improvement & Fill-ups', 'Active/Passive Voice & Direct/Indirect Narration', 'Para-jumbles (PQRS), Idioms & Phrases', 'Synonyms, Antonyms & One-Word Substitution'],
            linkedSubjectId: 'c12-eng-core',
            linkedClassLevel: 12,
          },
          {
            subject: 'General Awareness & Computer Knowledge',
            tag: 'Core',
            weightage: '25 Qs GA + 20 Qs CS (T-II)',
            topics: ['Indian Polity & Constitution (Articles, Amendments, Judiciary)', 'Modern Indian History, Ancient & Medieval Highlights', 'Indian & World Geography, Rivers, Passes & Soils', 'Economy (GDP, Budget, RBI Policy, Five-Year Plans)', 'Physics, Chemistry, Biology (NCERT Class 6–10 level)', 'Static GK & Last 12 Months Current Affairs', 'Computer Basics, MS Office, Networking, Cybersecurity'],
            linkedSubjectId: 'c12-polsci',
            linkedClassLevel: 12,
          },
          {
            subject: 'Statistics (Paper II) & Finance/Eco (Paper III)',
            tag: 'Optional',
            weightage: 'Post-specific Merit',
            topics: ['Collection & Representation of Data, Measures of Dispersion', 'Correlation, Regression, Probability Theory & Distributions', 'Sampling Theory, ANOVA, Index Numbers & Time Series', 'Financial Accounting Principles, Balance Sheet & Depreciation', 'Fiscal Policy, Monetary Policy, FRBM, Finance Commission & GST'],
            linkedSubjectId: 'c12-eco',
            linkedClassLevel: 12,
          },
        ],
        optionalNote: {
          title: 'Key SSC CGL Group B & C Posts',
          items: [
            'Assistant Section Officer (CSS, MEA, IB, Railway)',
            'Inspector of Income Tax (CBDT) & GST/Central Excise (CBIC)',
            'Sub-Inspector (CBI / NIA) & Enforcement Officer (ED)',
            'Assistant Audit Officer (CAG) & Junior Statistical Officer (MoSPI)',
          ],
        },
        schedule: [
          { event: 'Official Notification & Online Form', window: 'June – July 2026', status: 'Annual Cycle' },
          { event: 'SSC CGL Tier I Examination (CBT)', window: 'Sept – Oct 2026', status: 'Expected' },
          { event: 'Tier I Result & Tier II Admit Card', window: 'Nov – Dec 2026', status: 'Expected' },
          { event: 'SSC CGL Tier II + DEST Typing', window: 'Jan – Feb 2027', status: 'Expected' },
        ],
      },
      {
        id: 'ssc-chsl',
        label: 'SSC CHSL',
        shortTitle: 'SSC Combined Higher Secondary Level (CHSL) — 2026–27',
        tagline: 'Direct Central Government recruitment for Class 12 (10+2) pass candidates as LDC, JSA, and Data Entry Operator.',
        conductingBody: 'Staff Selection Commission (SSC)',
        mode: 'Computer Based Test (Tier I + Tier II + Typing/Skill Test)',
        testPresetId: 'ssc_chsl',
        highlights: [
          { label: 'Qualification', value: 'Class 12 (10+2)' },
          { label: 'Age Limit', value: '18–27 Years' },
          { label: 'Tier I Marks', value: '200 (100 Qs)' },
          { label: 'Tier II Merit', value: '360 Marks + Typing' },
        ],
        eligibility: [
          { label: 'Educational Qualification', detail: 'Class 12 (10+2) pass from a recognised Board. For DEO (Grade A) in certain ministries (e.g., CAG/Consumer Affairs): 12th in Science stream with Mathematics is mandatory.' },
          { label: 'Age Limit (General)', detail: '18 to 27 years as on the notified crucial date. Relaxations: +3 yrs OBC, +5 yrs SC/ST, +10 yrs PwBD.' },
          { label: 'Typing / Skill Requirement', detail: 'Mandatory qualifying test in Tier II: LDC/JSA requires 35 WPM English or 30 WPM Hindi; DEO requires 8,000–15,000 key depressions/hour depending on ministry.' },
        ],
        patternRows: [
          { stage: 'Tier I (Qualifying)', paperOrSection: 'English, General Intelligence, Quant, GA (25 Qs each)', questions: '100', marks: '200', duration: '60 min', markingRule: '+2 / −0.50' },
          { stage: 'Tier II · Session I (Sec I)', paperOrSection: 'Mathematical Abilities (30) + Reasoning (30)', questions: '60', marks: '180', duration: '60 min', markingRule: '+3 / −1' },
          { stage: 'Tier II · Session I (Sec II)', paperOrSection: 'English Language (40) + General Awareness (20)', questions: '60', marks: '180', duration: '60 min', markingRule: '+3 / −1' },
          { stage: 'Tier II · Session I (Sec III)', paperOrSection: 'Computer Knowledge Module (Qualifying)', questions: '15', marks: '45', duration: '15 min', markingRule: '+3 / −1' },
          { stage: 'Tier II · Session II', paperOrSection: 'Skill Test (DEO) / Typing Test (LDC, JSA)', questions: '1 Passage', marks: 'Qualifying', duration: '10–15 min', markingRule: 'Error % limit' },
        ],
        syllabus: [
          {
            subject: 'Quantitative Aptitude (Arithmetic Focus)',
            tag: 'Core',
            weightage: 'Higher Arithmetic share than CGL',
            topics: ['Number Systems, Fractions, Decimals & BODMAS', 'Percentages, Ratio, Proportion & Partnership', 'Profit & Loss, Discount, Simple & Compound Interest', 'Average, Time & Work, Speed, Time & Distance', 'Elementary Algebra, Triangles, Circle Chords, Mensuration', 'Basic Trigonometric Ratios & Bar/Pie Data Interpretation'],
            linkedSubjectId: 'c10-math',
            linkedClassLevel: 10,
          },
          {
            subject: 'English Language (10+2 Level)',
            tag: 'Core',
            weightage: '40 Qs in Tier II (highest single weight)',
            topics: ['Spot the Error, Fill in the Blanks & Cloze Passage', 'Synonyms, Antonyms, Spellings & Idioms', 'One-Word Substitution & Sentence Shuffling', 'Active/Passive Voice & Direct/Indirect Speech', 'Reading Comprehension Passages'],
            linkedSubjectId: 'c12-eng-core',
            linkedClassLevel: 12,
          },
          {
            subject: 'General Intelligence & Reasoning',
            tag: 'Core',
            weightage: '25 Qs (T-I) · 30 Qs (T-II)',
            topics: ['Semantic & Figural Analogy, Odd One Out', 'Symbolic Operations & Number Series', 'Syllogism, Venn Diagrams & Word Building', 'Indexing, Address Matching & Coding–Decoding', 'Paper Folding, Punched Hole & Embedded Patterns'],
          },
          {
            subject: 'General Awareness & Computer Basics',
            tag: 'Core',
            weightage: '25 Qs (T-I) · 20+15 Qs (T-II)',
            topics: ['Indian History, Freedom Struggle & Culture', 'Geography (Indian States, Rivers, Parks, Crops)', 'Constitution, Fundamental Rights, Parliament & Schemes', 'General Science (Physics/Chem/Bio Class 6–10 NCERT)', 'Sports, Awards, Books, Days & Current Affairs', 'Computer Memory, Shortcuts, Windows, MS Office & Internet'],
            linkedSubjectId: 'c10-sst',
            linkedClassLevel: 10,
          },
        ],
        optionalNote: {
          title: 'Key Differences: SSC CHSL vs SSC CGL',
          items: [
            'Eligibility: Class 12 pass (CHSL) vs Bachelor’s degree (CGL).',
            'Tier II Total Merit: 360 marks (CHSL) vs 390 marks (CGL).',
            'English Tier II Qs: 40 Qs (CHSL) vs 45 Qs (CGL); GA: 20 vs 25.',
            'Typing Test: 35 WPM Eng / 30 WPM Hin for LDC/JSA (CHSL) vs 2,000 KD/15 min DEST (CGL).',
          ],
        },
        schedule: [
          { event: 'Notification & Application Window', window: 'April – May 2026', status: 'Annual Cycle' },
          { event: 'SSC CHSL Tier I (CBT)', window: 'July – August 2026', status: 'Expected' },
          { event: 'SSC CHSL Tier II & Typing Test', window: 'Oct – Nov 2026', status: 'Expected' },
        ],
      },
    ],
  },

  // =========================================================================
  // JEE — SEPARATE JEE MAIN & JEE ADVANCED
  // =========================================================================
  jee: {
    portalId: 'jee',
    subExams: [
      {
        id: 'jee-main',
        label: 'JEE Main',
        shortTitle: 'JEE Main — Paper 1 (B.E./B.Tech) & Paper 2 (B.Arch / B.Plan)',
        tagline: 'National gateway to NITs, IIITs, GFTIs, and qualifying exam for JEE Advanced (Top 2,50,000 candidates).',
        conductingBody: 'National Testing Agency (NTA)',
        mode: 'Computer Based Test (CBT) · 2 Sessions / Year (Jan & Apr)',
        testPresetId: 'jee_main',
        highlights: [
          { label: 'Total Marks', value: '300 (Paper 1)' },
          { label: 'Questions', value: '75 Qs (PCM 25 each)' },
          { label: 'Marking', value: '+4 / −1 (All Sec A & B)' },
          { label: 'Sessions', value: 'Session 1 (Jan) & 2 (Apr)' },
        ],
        eligibility: [
          { label: 'Class 12 Qualification', detail: 'Passed Class 12 (or equivalent) with Physics & Mathematics plus Chemistry/Biology/Biotech/Technical Vocational subject. No minimum board % required solely to sit JEE Main.' },
          { label: 'NIT / IIIT / GFTI Admission Rule', detail: 'Minimum 75% aggregate in Class 12 board exams (65% for SC/ST) OR top 20 percentile of the respective state/central board.' },
          { label: 'Attempts & Years', detail: 'Candidates can appear in JEE Main for 3 consecutive years starting from the year of passing Class 12 (up to 6 session attempts total).' },
          { label: 'Age Limit', detail: 'No upper or lower age limit set by NTA for JEE Main.' },
        ],
        patternRows: [
          { stage: 'Paper 1 (B.E./B.Tech)', paperOrSection: 'Physics · Chemistry · Mathematics (20 MCQ + 5 Numerical each)', questions: '75', marks: '300', duration: '180 min', markingRule: '+4 / −1 (both sections)' },
          { stage: 'Paper 2A (B.Arch)', paperOrSection: 'Mathematics (25) + Aptitude (50) + Drawing (2 offline)', questions: '77', marks: '400', duration: '180 min', markingRule: '+4 / −1 (Drawing 100M)' },
          { stage: 'Paper 2B (B.Plan)', paperOrSection: 'Mathematics (25) + Aptitude (50) + Planning (25)', questions: '100', marks: '400', duration: '180 min', markingRule: '+4 / −1' },
        ],
        syllabus: [
          {
            subject: 'Physics (Class 11 & 12 Rationalised PCM)',
            tag: 'Core',
            weightage: '100 Marks · High Modern Physics & Mechanics ROI',
            topics: ['Units, Dimensions, Kinematics & Laws of Motion', 'Work, Energy, Power & Rotational Motion', 'Gravitation, Properties of Solids/Fluids & Thermodynamics', 'Electrostatics, Capacitance & Current Electricity', 'Magnetism, EMI, AC & Electromagnetic Waves', 'Ray & Wave Optics, Dual Nature, Atoms, Nuclei & Semiconductors'],
            linkedSubjectId: 'c12-phy',
            linkedClassLevel: 12,
          },
          {
            subject: 'Chemistry (Physical, Organic & Inorganic)',
            tag: 'Core',
            weightage: '100 Marks · NCERT Line-by-Line Advantage',
            topics: ['Atomic Structure, Bonding, Thermodynamics & Equilibrium', 'Solutions, Electrochemistry & Chemical Kinetics', 'p-Block (selected), d- & f-Block, Coordination Compounds', 'GOC, Hydrocarbons, Haloalkanes, Alcohols/Ethers/Aldehydes', 'Amines, Biomolecules & Practical Organic Analysis'],
            linkedSubjectId: 'c12-chem',
            linkedClassLevel: 12,
          },
          {
            subject: 'Mathematics',
            tag: 'Core',
            weightage: '100 Marks · Calculus, Algebra & Vectors/3D',
            topics: ['Sets, Relations, Functions, Complex Numbers & Quadratics', 'Matrices, Determinants, P&C, Binomial & Sequences', 'Limits, Continuity, Differentiability & Applications', 'Indefinite/Definite Integration & Differential Equations', 'Coordinate Geometry (Straight Line, Circle, Conics)', 'Vectors, 3D Geometry, Probability & Statistics'],
            linkedSubjectId: 'c12-math',
            linkedClassLevel: 12,
          },
        ],
        schedule: [
          { event: 'Session 1 Registration', window: 'Oct – Nov 2026', status: 'Annual Cycle' },
          { event: 'JEE Main Session 1 (CBT)', window: 'Late Jan 2027', status: 'Expected' },
          { event: 'Session 2 (April Attempt)', window: 'Early April 2027', status: 'Expected' },
          { event: 'Final NTA Rank & Cut-off for JEE Adv', window: 'Late April 2027', status: 'Expected' },
        ],
      },
      {
        id: 'jee-advanced',
        label: 'JEE Advanced',
        shortTitle: 'JEE Advanced — Gateway to the 23 IITs',
        tagline: 'India’s toughest multi-concept engineering exam testing analytical depth across two compulsory 3-hour papers.',
        conductingBody: 'Organising IIT (under JAB)',
        mode: 'Computer Based Test (Paper 1 + Paper 2 Compulsory)',
        testPresetId: 'jee_adv',
        highlights: [
          { label: 'Qualifier Rule', value: 'Top 2,50,000 (JEE Main)' },
          { label: 'Max Attempts', value: '2 in 2 Consecutive Yrs' },
          { label: 'Papers', value: 'Paper 1 & Paper 2 (6 hrs)' },
          { label: 'Question Types', value: 'Multi-Correct, Int, Match' },
        ],
        eligibility: [
          { label: 'JEE Main Rank Cutoff', detail: 'Must rank among the top 2,50,000 successful candidates (across all categories: ~1,01,250 Open, 25,000 EWS, 67,500 OBC-NCL, 37,500 SC, 18,750 ST) in JEE Main Paper 1.' },
          { label: 'Attempt Limit', detail: 'Maximum TWO attempts in two consecutive years (strict rule; must pass Class 12 for the first time in the current or immediately preceding year).' },
          { label: 'Class 12 IIT Admission Criteria', detail: 'Minimum 75% aggregate in Class 12 board exams (65% for SC/ST/PwD) OR within the top 20 percentile of the qualifying board.' },
          { label: 'Prior IIT Admission Bar', detail: 'Must NOT have been admitted to any IIT previously (except preparatory courses or cancelled seat before final JoSAA round).' },
        ],
        patternRows: [
          { stage: 'Paper 1 (Morning · 3 hrs)', paperOrSection: 'Physics · Chemistry · Mathematics (variable format each year)', questions: '~51–54', marks: '180 (typical)', duration: '180 min', markingRule: 'Partial marking on Multi-correct (+4/+3/+2/+1/−2)' },
          { stage: 'Paper 2 (Afternoon · 3 hrs)', paperOrSection: 'Physics · Chemistry · Mathematics (integer, stem, matrix match)', questions: '~51–54', marks: '180 (typical)', duration: '180 min', markingRule: 'Variable; no negative on non-negative integer Qs' },
        ],
        syllabus: [
          {
            subject: 'Physics (Multi-Concept Analytical)',
            tag: 'Core',
            weightage: 'Rotational, Electrodynamics, Optics & Thermo',
            topics: ['Rigid Body Dynamics, Angular Momentum & Rolling', 'Fluid Mechanics, Surface Tension & Thermal Conduction', 'Electrostatics (Non-uniform fields, Gauss + Cavity)', 'Magnetism, EMI, AC & RC/LR Transient Circuits', 'Geometrical Optics, YDSE Interference & Thin Films', 'Modern Physics, Photoelectric, X-Rays & Nuclear Decay'],
            linkedSubjectId: 'c12-phy',
            linkedClassLevel: 12,
          },
          {
            subject: 'Chemistry (Mechanisms & Physical Depth)',
            tag: 'Core',
            weightage: 'Physical Electro/Thermo + Multi-Step Organic',
            topics: ['Mole Concept, Real Gases, Chemical & Ionic Equilibrium', 'Thermodynamics, Second Law, Entropy & Kinetics', 'Qualitative Salt Analysis (Group I–V Cations & Anions)', 'Coordination Chemistry (CFT, Isomerism, Magnetic Moment)', 'Named Organic Reactions, Stereochemistry & Synthesis Maps', 'Polymers, Biomolecules & Surface Chemistry'],
            linkedSubjectId: 'c12-chem',
            linkedClassLevel: 12,
          },
          {
            subject: 'Mathematics (Proof & Synthesis)',
            tag: 'Core',
            weightage: 'Calculus, Matrices, Probability & Conics',
            topics: ['Complex Numbers (Geometry & Roots of Unity)', 'Quadratic Equations, Matrices, Eigen-concepts & P&C', 'Differential Calculus, MVT, Monotonicity & Functional Eq.', 'Definite Integration (Properties, Area & Differential Eq.)', 'Parabola, Ellipse, Hyperbola Tangents & Normals', 'Vector Triple Product, 3D Planes/Lines & Bayes Probability'],
            linkedSubjectId: 'c12-math',
            linkedClassLevel: 12,
          },
        ],
        optionalNote: {
          title: 'JEE Main vs JEE Advanced — Strategy Split',
          items: [
            'JEE Main rewards speed, breadth of syllabus, and zero silly errors across 75 predictable questions.',
            'JEE Advanced rewards deep multi-chapter synthesis, careful reading of partial marking rules, and high question selection discipline.',
            'Both exams strictly require mastering NCERT Class 11–12 Inorganic & Organic Chemistry first.',
          ],
        },
        schedule: [
          { event: 'JEE Advanced Registration', window: 'Late April – Early May 2027', status: 'Annual Cycle' },
          { event: 'Admit Card Release', window: 'Mid May 2027', status: 'Expected' },
          { event: 'Paper 1 & Paper 2 Exam Day', window: 'Late May 2027 (Sunday)', status: 'Expected' },
          { event: 'Result & JoSAA IIT Counselling', window: 'June 2027', status: 'Expected' },
        ],
      },
    ],
  },

  // =========================================================================
  // UPSC CSE — SEPARATE PRELIMS, MAINS & OPTIONAL/INTERVIEW
  // =========================================================================
  upsc: {
    portalId: 'upsc',
    subExams: [
      {
        id: 'upsc-prelims',
        label: 'Prelims (GS + CSAT)',
        shortTitle: 'UPSC CSE Preliminary Examination — Stage 1',
        tagline: 'Objective screening stage comprising General Studies Paper I (Merit) and CSAT Paper II (33% Qualifying).',
        conductingBody: 'Union Public Service Commission (UPSC)',
        mode: 'Pen & Paper (OMR) · Bilingual (English & Hindi)',
        testPresetId: 'upsc_gs',
        highlights: [
          { label: 'GS Paper I', value: '100 Qs · 200 Marks (Merit)' },
          { label: 'CSAT Paper II', value: '80 Qs · 33% Qualifying' },
          { label: 'Penalty', value: '−1/3rd Negative Marking' },
          { label: 'Eligibility', value: 'Graduate · 21–32 yrs (Gen)' },
        ],
        eligibility: [
          { label: 'Educational Qualification', detail: 'Degree of any recognised University in India (final-year candidates awaiting result may appear in Prelims).' },
          { label: 'Age Limit (as on Aug 1)', detail: '21 to 32 years (General/EWS). Upper limit relaxable: 35 yrs (OBC), 37 yrs (SC/ST), 42 yrs (PwBD).' },
          { label: 'Number of Attempts', detail: 'General / EWS: 6 attempts · OBC / PwBD: 9 attempts · SC / ST: Unlimited up to age limit.' },
          { label: 'Nationality', detail: 'For IAS, IPS, IFS: Must be a citizen of India.' },
        ],
        patternRows: [
          { stage: 'GS Paper I (Morning)', paperOrSection: 'History, Polity, Geo, Economy, Environment, S&T, Current Events', questions: '100', marks: '200', duration: '120 min', markingRule: '+2 / −0.66 (Determines cutoff)' },
          { stage: 'CSAT Paper II (Afternoon)', paperOrSection: 'Reading Comprehension, Logical Reasoning, Basic Numeracy (Class 10)', questions: '80', marks: '200', duration: '120 min', markingRule: '+2.5 / −0.83 (66/200 req.)' },
        ],
        syllabus: [
          {
            subject: 'GS Paper I — Core Static & Current Pillars',
            tag: 'Core',
            weightage: '200 Marks (Sets Mains Cutoff)',
            topics: ['Current Events of National & International Importance', 'History of India & Indian National Movement (Ancient, Medieval, Modern)', 'Indian & World Geography — Physical, Social & Economic', 'Indian Polity & Governance — Constitution, Panchayati Raj, Rights', 'Economic & Social Development — Poverty, Demographics, Sectors', 'Environment, Biodiversity, Climate Change & Conventions', 'General Science & Emerging Tech (AI, Space, Biotech, Defence)'],
            linkedSubjectId: 'c12-polsci',
            linkedClassLevel: 12,
          },
          {
            subject: 'CSAT Paper II — Qualifying Aptitude',
            tag: 'Qualifying',
            weightage: '33% (66 Marks) Mandatory',
            topics: ['Inference & Assumption-based Reading Comprehension', 'Interpersonal Skills, Logical Reasoning & Analytical Ability', 'Data Interpretation (Charts, Graphs, Tables)', 'Basic Numeracy: Number System, Percentages, Ratio, P&C, Probability'],
            linkedSubjectId: 'c12-app-math',
            linkedClassLevel: 12,
          },
        ],
        schedule: [
          { event: 'UPSC CSE Notification & Form', window: 'January – February 2027', status: 'Annual Cycle' },
          { event: 'Preliminary Exam (GS I + CSAT)', window: 'Late May 2027 (Sunday)', status: 'Expected' },
          { event: 'Prelims Result & DAF-I Window', window: 'June 2027', status: 'Expected' },
        ],
      },
      {
        id: 'upsc-mains',
        label: 'Mains (GS I–IV + Essay)',
        shortTitle: 'UPSC CSE Mains Written Examination — Stage 2',
        tagline: 'Nine descriptive pen-and-paper exams testing analytical depth, constitutional clarity, ethics & structured writing (1,750 merit marks).',
        conductingBody: 'Union Public Service Commission (UPSC)',
        mode: 'Descriptive Written Examination (5 Days)',
        testPresetId: 'upsc_gs',
        highlights: [
          { label: 'Merit Papers', value: '7 Papers · 1,750 Marks' },
          { label: 'Qualifying Papers', value: '2 Language Papers (25%)' },
          { label: 'GS Weightage', value: '4 × 250 = 1,000 Marks' },
          { label: 'Word Limit', value: '150 / 250 words per Q' },
        ],
        eligibility: [
          { label: 'Prelims Cutoff Clearance', detail: 'Must clear GS Paper I merit cutoff AND score minimum 66/200 (33%) in CSAT Paper II.' },
          { label: 'Language Paper Rule', detail: 'Papers A (Indian Language from 8th Schedule) and B (English) must both achieve at least 25% (75/300) for remaining merit papers to be evaluated.' },
        ],
        patternRows: [
          { stage: 'Paper A (Qualifying)', paperOrSection: 'One Indian Language (8th Schedule)', questions: 'Descriptive', marks: '300', duration: '180 min', markingRule: '25% Qualifying only' },
          { stage: 'Paper B (Qualifying)', paperOrSection: 'English Language', questions: 'Descriptive', marks: '300', duration: '180 min', markingRule: '25% Qualifying only' },
          { stage: 'Paper I (Merit)', paperOrSection: 'Essay (2 essays: Philosophical + Socio-economic)', questions: '2 Essays', marks: '250', duration: '180 min', markingRule: 'Counted in Merit' },
          { stage: 'Paper II (GS I)', paperOrSection: 'Heritage, History, Society & Geography', questions: '20 Qs', marks: '250', duration: '180 min', markingRule: 'Counted in Merit' },
          { stage: 'Paper III (GS II)', paperOrSection: 'Polity, Governance, Social Justice & IR', questions: '20 Qs', marks: '250', duration: '180 min', markingRule: 'Counted in Merit' },
          { stage: 'Paper IV (GS III)', paperOrSection: 'Economy, Agri, S&T, Environment & Security', questions: '20 Qs', marks: '250', duration: '180 min', markingRule: 'Counted in Merit' },
          { stage: 'Paper V (GS IV)', paperOrSection: 'Ethics, Integrity, Aptitude & Case Studies', questions: '12+ Qs', marks: '250', duration: '180 min', markingRule: 'Counted in Merit' },
          { stage: 'Papers VI & VII', paperOrSection: 'Optional Subject Paper I & Paper II', questions: 'Descriptive', marks: '500 (2×250)', duration: '2 × 180 min', markingRule: 'Counted in Merit' },
        ],
        syllabus: [
          {
            subject: 'GS I — Culture, History, Society & Geography',
            tag: 'Core',
            weightage: '250 Marks',
            topics: ['Indian Art, Architecture & Literature from Ancient to Modern', 'Modern History (1757–1947), Post-Independence Consolidation & World History', 'Indian Society: Diversity, Women, Urbanisation & Secularism', 'Physical Geography, Geophysical Phenomena, Resources & Industrial Location'],
            linkedSubjectId: 'c12-hist',
            linkedClassLevel: 12,
          },
          {
            subject: 'GS II — Polity, Governance & International Relations',
            tag: 'Core',
            weightage: '250 Marks',
            topics: ['Constitutional Framework, Federalism, Separation of Powers & Amendments', 'Parliament, Judiciary, Statutory & Quasi-Judicial Bodies', 'Welfare Schemes, Health, Education, E-Governance & Civil Services Role', 'India’s Neighbourhood, Bilateral Groupings, UN Reforms & Diaspora'],
            linkedSubjectId: 'c12-polsci',
            linkedClassLevel: 12,
          },
          {
            subject: 'GS III — Economy, Tech, Environment & Security',
            tag: 'Core',
            weightage: '250 Marks',
            topics: ['Inclusive Growth, Budgeting, Infrastructure, Investment & Agri Subsidies', 'Science & Tech Developments, IT, Space, IPR & Indigenisation', 'Conservation, Pollution, EIA & Disaster Management (NDMA)', 'Internal Security, Border Management, Cyber Security & Money Laundering'],
            linkedSubjectId: 'c12-eco',
            linkedClassLevel: 12,
          },
          {
            subject: 'GS IV — Ethics, Integrity & Case Studies',
            tag: 'Core',
            weightage: '250 Marks',
            topics: ['Ethics & Human Interface, Attitude, Emotional Intelligence', 'Moral Thinkers from India & World (Gandhi, Kautilya, Aristotle, Kant)', 'Probity in Governance, RTI, Citizen’s Charters & Code of Conduct', '6 Applied Administrative Dilemma Case Studies'],
            linkedSubjectId: 'c12-psych',
            linkedClassLevel: 12,
          },
        ],
        schedule: [
          { event: 'UPSC CSE Mains Examination', window: 'August – September 2027', status: 'Annual Cycle' },
          { event: 'Mains Written Result', window: 'November – December 2027', status: 'Expected' },
        ],
      },
      {
        id: 'upsc-optional',
        label: 'Optional & Interview',
        shortTitle: 'Optional Subject (500M) & Personality Test (275M)',
        tagline: 'High-leverage rank deciders: Optional carries 24.7% and Interview carries 13.6% of the 2,025-mark final merit.',
        conductingBody: 'Union Public Service Commission (UPSC)',
        mode: '2 Written Papers (500M) + UPSC Board Interview (275M)',
        testPresetId: 'upsc_csat',
        highlights: [
          { label: 'Optional Weight', value: '500 / 2,025 (24.7%)' },
          { label: 'Interview Weight', value: '275 / 2,025 (13.6%)' },
          { label: 'Final Merit Total', value: '2,025 Marks' },
          { label: 'Optional Choices', value: '48 Subjects (inc. Lit.)' },
        ],
        eligibility: [
          { label: 'Optional Subject Selection', detail: 'Choose any ONE optional from 26 core disciplines (e.g., PSIR, Sociology, Geography, Anthropology, History, Public Administration, Economics, Maths) OR 23 Literature subjects.' },
          { label: 'Personality Test Evaluation', detail: 'Evaluated at Dholpur House, New Delhi — tests mental alertness, clear logical exposition, balance of judgement, intellectual & moral integrity.' },
        ],
        patternRows: [
          { stage: 'Optional Paper I', paperOrSection: 'Foundations / Theory / Paper 1 syllabus', questions: '8 Qs (answer 5)', marks: '250', duration: '180 min', markingRule: 'Merit' },
          { stage: 'Optional Paper II', paperOrSection: 'Indian Context / Applied Paper 2 syllabus', questions: '8 Qs (answer 5)', marks: '250', duration: '180 min', markingRule: 'Merit' },
          { stage: 'Personality Test', paperOrSection: 'UPSC Board Interview (No minimum cutoff)', questions: 'Live Panel', marks: '275', duration: '~30 min', markingRule: 'Final Rank' },
        ],
        syllabus: [
          {
            subject: 'Most Popular Scoring Optionals (with NCERT Links)',
            tag: 'Optional',
            weightage: '500 Marks · Overlap with GS',
            topics: ['PSIR (Political Science & International Relations) — high GS II overlap', 'Sociology — crisp syllabus, strong GS I & Essay synergy', 'Geography — strong GS I/III + map scoring potential', 'Anthropology & Public Administration — concise structured units', 'History, Economics, Mathematics & Literature (Hindi/English/Regional)'],
            linkedSubjectId: 'c12-soc',
            linkedClassLevel: 12,
          },
        ],
        schedule: [
          { event: 'Personality Test (Interviews)', window: 'Jan – April 2028', status: 'Annual Cycle' },
          { event: 'Final Service Allocation List', window: 'April – May 2028', status: 'Expected' },
        ],
      },
    ],
  },

  // =========================================================================
  // NEET UG
  // =========================================================================
  neet: {
    portalId: 'neet',
    subExams: [
      {
        id: 'neet-ug',
        label: 'NEET UG',
        shortTitle: 'National Eligibility cum Entrance Test (UG) — 2026–27',
        tagline: 'Single national medical entrance for MBBS, BDS, BAMS, BHMS, BUMS & allied seats across AIIMS, JIPMER & Govt Colleges.',
        conductingBody: 'National Testing Agency (NTA)',
        mode: 'Pen & Paper (OMR) · 180 Compulsory Qs · 720 Marks',
        testPresetId: 'neet',
        highlights: [
          { label: 'Total Marks', value: '720 (180 Qs × 4)' },
          { label: 'Biology Share', value: '360 Marks (50%)' },
          { label: 'Duration', value: '180 Minutes (3 hrs)' },
          { label: 'Negative Marking', value: '+4 / −1 per MCQ' },
        ],
        eligibility: [
          { label: 'Educational Qualification', detail: 'Passed/appearing Class 12 with Physics, Chemistry, Biology/Biotechnology & English as core subjects.' },
          { label: 'Minimum Board Aggregate (PCB)', detail: '50% (General/EWS), 40% (OBC-NCL/SC/ST), 45% (Gen-PwD).' },
          { label: 'Age & Attempts', detail: 'Minimum 17 years by Dec 31 of admission year. No upper age limit and no fixed cap on attempts.' },
        ],
        patternRows: [
          { stage: 'Biology — Botany', paperOrSection: 'NCERT Class 11 & 12 Botany', questions: '45', marks: '180', duration: 'Combined 180 min', markingRule: '+4 / −1' },
          { stage: 'Biology — Zoology', paperOrSection: 'NCERT Class 11 & 12 Zoology', questions: '45', marks: '180', duration: 'Combined 180 min', markingRule: '+4 / −1' },
          { stage: 'Physics', paperOrSection: 'Class 11 & 12 Conceptual + Numerical', questions: '45', marks: '180', duration: 'Combined 180 min', markingRule: '+4 / −1' },
          { stage: 'Chemistry', paperOrSection: 'Physical, Organic & Inorganic', questions: '45', marks: '180', duration: 'Combined 180 min', markingRule: '+4 / −1' },
        ],
        syllabus: [
          {
            subject: 'Biology (Botany + Zoology)',
            tag: 'Core',
            weightage: '360 Marks — Rank Decider',
            topics: ['Diversity in Living World & Structural Organisation', 'Cell Structure, Biomolecules & Cell Division', 'Plant Physiology & Human Physiology (Neural, Endocrine, Excretion)', 'Reproduction, Genetics & Molecular Basis of Inheritance', 'Human Health, Disease, Immunity & Biotechnology', 'Ecology, Ecosystem & Biodiversity Conservation'],
            linkedSubjectId: 'c12-bio',
            linkedClassLevel: 12,
          },
          {
            subject: 'Chemistry (NCERT Class 11 & 12)',
            tag: 'Core',
            weightage: '180 Marks',
            topics: ['Physical: Mole, Thermo, Equilibrium, Solutions, Electrochemistry, Kinetics', 'Inorganic: Periodic Trends, Bonding, p/d/f-Block, Coordination', 'Organic: GOC, Hydrocarbons, Carbonyls, Amines & Biomolecules'],
            linkedSubjectId: 'c12-chem',
            linkedClassLevel: 12,
          },
          {
            subject: 'Physics (Formula + Application)',
            tag: 'Core',
            weightage: '180 Marks',
            topics: ['Kinematics, Laws of Motion, Work–Energy & Rotational', 'Thermodynamics, Oscillations & Waves', 'Electrostatics, Current Electricity, Magnetism & AC', 'Ray/Wave Optics, Dual Nature, Atoms, Nuclei & Semiconductors'],
            linkedSubjectId: 'c12-phy',
            linkedClassLevel: 12,
          },
        ],
        schedule: [
          { event: 'NEET UG Registration Window', window: 'Feb – March 2027', status: 'Annual Cycle' },
          { event: 'Exam Date (Single Shift Offline)', window: 'First Sunday of May 2027', status: 'Expected' },
          { event: 'Result & MCC All-India Counselling', window: 'June – July 2027', status: 'Expected' },
        ],
      },
    ],
  },

  // =========================================================================
  // CUET UG
  // =========================================================================
  cuet: {
    portalId: 'cuet',
    subExams: [
      {
        id: 'cuet-ug',
        label: 'CUET UG',
        shortTitle: 'Common University Entrance Test (CUET UG) — 2026–27',
        tagline: 'Unified CBT gateway to DU, BHU, JNU, Jamia, Allahabad University & 250+ participating universities.',
        conductingBody: 'National Testing Agency (NTA)',
        mode: 'Computer Based Test (CBT) · NCERT Class 12 Syllabus',
        testPresetId: 'cuet',
        highlights: [
          { label: 'Max Subjects', value: 'Up to 5 (Lang + Domain + GT)' },
          { label: 'Marks / Paper', value: '250 (50 Qs × 5)' },
          { label: 'Marking', value: '+5 / −1 per Question' },
          { label: 'Syllabus Basis', value: 'Class 12 NCERT Strictly' },
        ],
        eligibility: [
          { label: 'Board Qualification', detail: 'Passed or appearing in Class 12 from any recognised Board (university-specific % and subject-mapping criteria apply — e.g., DU requires appearing in the subjects studied in Class 12).' },
          { label: 'Age Limit', detail: 'No age limit for CUET UG (individual university rules may apply).' },
        ],
        patternRows: [
          { stage: 'Section I — Languages', paperOrSection: '13 Languages (English, Hindi & regional)', questions: '50 (all compulsory)', marks: '250', duration: '60 min', markingRule: '+5 / −1' },
          { stage: 'Section II — Domain Subjects', paperOrSection: '23 Domains (Physics, Accounts, Pol Sci, History, etc.)', questions: '50 (all compulsory)', marks: '250 each', duration: '60 min each', markingRule: '+5 / −1' },
          { stage: 'Section III — General Test', paperOrSection: 'GK, Current Affairs, Quant, Reasoning & Numerical Ability', questions: '50 (all compulsory)', marks: '250', duration: '60 min', markingRule: '+5 / −1' },
        ],
        syllabus: [
          {
            subject: 'Science, Commerce & Humanities Domains',
            tag: 'Core',
            weightage: '100% Class 12 NCERT Mapped',
            topics: ['Science: Physics, Chemistry, Mathematics, Applied Maths, Biology, CS/IP', 'Commerce: Accountancy, Business Studies, Economics, Entrepreneurship', 'Humanities: Political Science, History, Geography, Psychology, Sociology, Legal Studies'],
            linkedSubjectId: 'c12-eco',
            linkedClassLevel: 12,
          },
          {
            subject: 'General Aptitude Test (Optional / Course-specific)',
            tag: 'Optional',
            weightage: 'Required for BBA/BMS/BHU/Mass Comm courses',
            topics: ['Static GK & Current Affairs (National & International)', 'Quantitative Reasoning (Arithmetic, Ratio, Geometry)', 'Logical & Analytical Reasoning'],
          },
        ],
        schedule: [
          { event: 'CUET UG Application Form', window: 'March 2027', status: 'Annual Cycle' },
          { event: 'CBT Examination Window', window: 'May – June 2027', status: 'Expected' },
          { event: 'Result & DU CSAS Counselling', window: 'June – July 2027', status: 'Expected' },
        ],
      },
    ],
  },

  // =========================================================================
  // CLAT UG
  // =========================================================================
  clat: {
    portalId: 'clat',
    subExams: [
      {
        id: 'clat-ug',
        label: 'CLAT UG',
        shortTitle: 'Common Law Admission Test (CLAT UG) — 2027 Cycle',
        tagline: 'Passage-based entrance test for admission to 5-Year Integrated LL.B. across India’s 24 National Law Universities.',
        conductingBody: 'Consortium of National Law Universities',
        mode: 'Pen & Paper (Offline) · 120 Passage-Based MCQs',
        testPresetId: 'clat',
        highlights: [
          { label: 'Questions', value: '120 MCQs (120 min)' },
          { label: 'Marking', value: '+1 / −0.25' },
          { label: 'Legal + GK Share', value: '~50% of Paper' },
          { label: 'Exam Month', value: 'December (Yearly)' },
        ],
        eligibility: [
          { label: 'Class 12 Qualification', detail: '45% aggregate in Class 12 (40% for SC/ST/PwD). Students appearing in upcoming board exams are eligible.' },
          { label: 'Age Limit', detail: 'No upper age limit for CLAT UG.' },
        ],
        patternRows: [
          { stage: 'English Language', paperOrSection: 'Reading passages (~450 words)', questions: '22–26', marks: '22–26', duration: '120 min total', markingRule: '+1 / −0.25' },
          { stage: 'Current Affairs & GK', paperOrSection: 'Passages from contemporary news & legal developments', questions: '28–32', marks: '28–32', duration: '120 min total', markingRule: '+1 / −0.25' },
          { stage: 'Legal Reasoning', paperOrSection: 'Principle–fact application (No prior law degree needed)', questions: '28–32', marks: '28–32', duration: '120 min total', markingRule: '+1 / −0.25' },
          { stage: 'Logical Reasoning', paperOrSection: 'Critical arguments, inference & strengthening', questions: '22–26', marks: '22–26', duration: '120 min total', markingRule: '+1 / −0.25' },
          { stage: 'Quantitative Techniques', paperOrSection: 'Data sets, ratios, percentages & DI passages', questions: '10–14', marks: '10–14', duration: '120 min total', markingRule: '+1 / −0.25' },
        ],
        syllabus: [
          {
            subject: 'Legal Reasoning & Constitutional Literacy',
            tag: 'Core',
            weightage: '~25% Weightage',
            topics: ['Law of Torts, Contracts & Criminal Law Principles', 'Indian Constitution (Fundamental Rights, Writs, PILs)', 'Landmark Supreme Court Judgments & Contemporary Legal Issues'],
            linkedSubjectId: 'c12-legal',
            linkedClassLevel: 12,
          },
          {
            subject: 'English, Logical Reasoning & Current Affairs',
            tag: 'Core',
            weightage: '~65% Combined Weightage',
            topics: ['Main Idea, Tone, Author’s Purpose & Vocabulary in Context', 'Critical Reasoning: Premise, Conclusion, Assumption & Paradox', 'National/International Affairs, Bills, Treaties & Economic Policy'],
            linkedSubjectId: 'c12-eng-core',
            linkedClassLevel: 12,
          },
        ],
        schedule: [
          { event: 'CLAT Registration Window', window: 'July – Oct 2026', status: 'Annual Cycle' },
          { event: 'CLAT Exam Date', window: 'Early December 2026', status: 'Expected' },
          { event: 'NLU Merit List & Counselling', window: 'Dec 2026 – Jan 2027', status: 'Expected' },
        ],
      },
    ],
  },
};
