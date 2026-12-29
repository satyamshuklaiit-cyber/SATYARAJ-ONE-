import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const JEE_SRC = [
  { label: 'jeemain.nta.nic.in', url: 'https://jeemain.nta.nic.in' },
  { label: 'josaa.nic.in', url: 'https://josaa.nic.in' },
];

export const JEE_CLUSTER_PART_2: ExamClusterArticle[] = [
  {
    slug: 'application-process',
    blogId: 'JEE-07',
    order: 7,
    shortLabel: { en: 'Application', hi: 'आवेदन' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'jee main application form process',
    seoTitle: 'JEE Main Application Process, Documents & Fee Guide | SatyaRaj ONE',
    metaDescription: 'Step-by-step JEE Main online registration guide on jeemain.nta.nic.in with photo/signature rules, fee guidelines, and correction window tips.',
    h1: { en: 'JEE Main Application Process, Documents & Fee Checklist', hi: 'JEE Main आवेदन प्रक्रिया, दस्तावेज़ और शुल्क सूची' },
    deck: { en: 'Avoid registration errors by preparing identity proof, category certificates, and photo scans before opening the NTA portal.', hi: 'आवेदन त्रुटियों से बचने के लिए पंजीकरण से पहले पहचान पत्र, श्रेणी प्रमाण-पत्र और स्कैन फ़ोटो तैयार रखें।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Portal', hi: 'आधिकारिक पोर्टल' }, value: { en: 'jeemain.nta.nic.in', hi: 'jeemain.nta.nic.in' } },
      { label: { en: 'Registration', hi: 'पंजीकरण' }, value: { en: 'Separate window per session', hi: 'प्रति सत्र आवेदन विंडो' } },
      { label: { en: 'Medium Option', hi: 'भाषा विकल्प' }, value: { en: '13 Languages incl. Hindi', hi: 'हिंदी सहित 13 भाषाएँ' } },
    ],
    sections: [
      {
        id: 'app-steps',
        heading: { en: '4-Step NTA Registration Flow', hi: '4-चरणीय NTA पंजीकरण प्रक्रिया' },
        paragraphs: [
          { en: 'Double-check your name, parents’ names, and date of birth against your Class 10 marksheet — these appear identically on your admit card and JoSAA seat letter.', hi: 'अपना नाम, माता-पिता का नाम और जन्मतिथि कक्षा 10 मार्कशीट के अनुरूप बिल्कुल सही भरें।' },
        ],
        bullets: [
          { en: 'Generate Application Number with verified mobile & email.', hi: 'सत्यापित मोबाइल व ईमेल से एप्लीकेशन नंबर जनरेट करें।' },
          { en: 'Select Paper (1, 2A, 2B), medium, and 4 preferred exam cities.', hi: 'पेपर, भाषा माध्यम और 4 पसंदीदा परीक्षा शहर चुनें।' },
          { en: 'Upload clear passport photograph, signature, and category/PwD certificate as per PDF pixel limits.', hi: 'निर्धारित आकार में स्पष्ट फ़ोटो, हस्ताक्षर और श्रेणी प्रमाण-पत्र अपलोड करें।' },
          { en: 'Save Confirmation Page PDF immediately after online fee payment.', hi: 'ऑनलाइन शुल्क भुगतान के तुरंत बाद कन्फर्मेशन पेज की PDF सुरक्षित रखें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Uploading selfies or blurred signatures causing admit-card holds.', hi: 'धुंधली फ़ोटो या हस्ताक्षर अपलोड करना जिससे एडमिट कार्ड रुक सकता है।' },
    ],
    definitions: [
      { term: { en: 'Confirmation Page', hi: 'कन्फर्मेशन पेज' }, meaning: { en: 'Official proof that NTA received both your application form and exam fee successfully.', hi: 'आधिकारिक प्रमाण कि आपका फॉर्म और शुल्क सफलतापूर्वक जमा हो गया है।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-app-q1',
        prompt: { en: 'Which document must your JEE Main registration name and date of birth match exactly?', hi: 'JEE Main फॉर्म में नाम व जन्मतिथि किस दस्तावेज़ से हूबहू मेल खाने चाहिए?' },
        options: [
          { en: 'Class 10 Board certificate', hi: 'कक्षा 10 बोर्ड प्रमाण-पत्र' },
          { en: 'Coaching ID card', hi: 'कोचिंग आईडी कार्ड' },
          { en: 'Library membership card', hi: 'लाइब्रेरी कार्ड' },
          { en: 'School bus pass', hi: 'स्कूल बस पास' },
        ],
        correctIndex: 0,
        explanation: { en: 'Class 10 certificate is the primary accepted statutory record for identity and DOB.', hi: 'पहचान और जन्मतिथि के लिए कक्षा 10 प्रमाण-पत्र मुख्य आधिकारिक दस्तावेज़ है।' },
        distractorNote: { en: 'Informal cards are never accepted for identity matching.', hi: 'अनौपचारिक कार्ड पहचान मिलान हेतु मान्य नहीं हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Verify exact exam fee by category and paper count in the current Information Bulletin.', hi: 'नवीनतम बुलेटिन में श्रेणी व पेपर अनुसार सटीक शुल्क जाँच लें।' },
    ],
    faqs: [
      { question: { en: 'Do I have to create a new account for Session 2?', hi: 'क्या सत्र-2 के लिए नया खाता बनाना होता है?' }, answer: { en: 'Candidates who registered in Session 1 log in using the same Application Number to apply and pay for Session 2.', hi: 'सत्र-1 में पंजीकृत छात्र उसी एप्लीकेशन नंबर से लॉगिन कर सत्र-2 का चयन करते हैं।' } },
    ],
    relatedSlugs: ['eligibility', 'selection-process', 'official-updates', ''],
  },
  {
    slug: 'selection-process',
    blogId: 'JEE-08',
    order: 8,
    shortLabel: { en: 'Counselling', hi: 'काउंसलिंग' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'jee main selection process josaa counselling',
    seoTitle: 'JEE Main Selection Process: AIR, JoSAA Counselling & NIT/IIIT Allotment | SatyaRaj ONE',
    metaDescription: 'How JEE Main NTA percentile converts into All India Rank (AIR), Home State vs Other State NIT quotas, JoSAA rounds, and CSAB vacant rounds.',
    h1: { en: 'JEE Main Selection Process: AIR, JoSAA Counselling & CSAB Rounds', hi: 'JEE Main चयन प्रक्रिया: AIR, JoSAA काउंसलिंग एवं CSAB राउंड' },
    deck: { en: 'From percentile scores to sitting inside an NIT, IIIT, GFTI, or qualifying for JEE Advanced (IITs).', hi: 'पर्सेंटाइल स्कोर से NIT, IIIT, GFTI सीट आवंटन और JEE Advanced योग्यता तक की पूरी प्रक्रिया।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Central Authority', hi: 'काउंसलिंग संस्था' }, value: { en: 'JoSAA (josaa.nic.in)', hi: 'JoSAA (josaa.nic.in)' } },
      { label: { en: 'NIT Quota Split', hi: 'NIT कोटा विभाजन' }, value: { en: '50% Home State · 50% Other', hi: '50% गृह राज्य · 50% अन्य राज्य' } },
      { label: { en: 'JEE Adv Qualifiers', hi: 'JEE Adv पात्र' }, value: { en: 'Top ~2,50,000 candidates', hi: 'शीर्ष ~2,50,000 छात्र' } },
    ],
    diagramKind: 'jee-pathway',
    sections: [
      {
        id: 'josaa-options',
        heading: { en: 'Freeze, Float & Slide Options in JoSAA', hi: 'JoSAA में Freeze, Float व Slide विकल्प' },
        paragraphs: [
          { en: 'After receiving a seat in a counselling round, candidates confirm willingness by uploading documents, paying seat-acceptance fees, and selecting one of three options.', hi: 'सीट मिलने के बाद दस्तावेज़ सत्यापन, शुल्क भुगतान के साथ तीन में से एक विकल्प चुना जाता है।' },
        ],
        bullets: [
          { en: 'Freeze: Accept the allotted institute and branch; exit further upgradation.', hi: 'Freeze: आवंटित कॉलेज व ब्रांच को अंतिम रूप से स्वीकार करें।' },
          { en: 'Slide: Keep the same institute, but stay open to higher-preference branches inside it.', hi: 'Slide: वही कॉलेज रखें, केवल उच्च वरीयता की ब्रांच के लिए अपग्रेड चाहें।' },
          { en: 'Float: Accept provisionally while remaining eligible for higher-preference choices across any institute.', hi: 'Float: किसी भी संस्थान में उच्च वरीयता के विकल्प हेतु अपग्रेड में बने रहें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Placing low-preference colleges above dream branches during choice filling — JoSAA never moves downward.', hi: 'चॉइस फिलिंग में गलत क्रम भरना — अपग्रेड केवल ऊपर के विकल्पों की ओर होता है।' },
    ],
    definitions: [
      { term: { en: 'Home State Quota', hi: 'गृह राज्य कोटा (HS)' }, meaning: { en: '50% of NIT seats reserved for candidates who passed Class 12 within that NIT’s state (not birth state).', hi: 'उस राज्य के लिए 50% NIT सीटें जहाँ से छात्र ने कक्षा 12 उत्तीर्ण की है।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-sel-q1',
        prompt: { en: 'In JoSAA counselling, which option keeps your allotted college fixed while seeking a higher-preference branch in the SAME college?', hi: 'उसी कॉलेज में बेहतर ब्रांच पाने के लिए JoSAA में कौन-सा विकल्प चुनते हैं?' },
        options: [
          { en: 'Freeze', hi: 'Freeze' },
          { en: 'Slide', hi: 'Slide' },
          { en: 'Float', hi: 'Float' },
          { en: 'Withdraw', hi: 'Withdraw' },
        ],
        correctIndex: 1,
        explanation: { en: 'Slide restricts upgradation strictly to higher-preference branches within the already allotted institute.', hi: 'Slide केवल आवंटित संस्थान के भीतर उच्च वरीयता की ब्रांच में अपग्रेड करता है।' },
        distractorNote: { en: 'Freeze locks both college & branch; Float checks all institutes above the allotted choice.', hi: 'Freeze दोनों लॉक करता है; Float सभी संस्थानों के उच्च विकल्प देखता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Build your JoSAA choice list strictly in true preference order, not based on last year’s cutoff.', hi: 'पिछले वर्ष के कटऑफ के बजाय अपनी वास्तविक पसंद के क्रम में चॉइस लिस्ट बनाएँ।' },
    ],
    faqs: [
      { question: { en: 'How is NIT Home State determined?', hi: 'NIT गृह राज्य कैसे तय होता है?' }, answer: { en: 'By the state where you completed your Class 12 Board examination, not your permanent address.', hi: 'उस राज्य से जहाँ से आपने कक्षा 12 परीक्षा उत्तीर्ण की है।' } },
    ],
    relatedSlugs: ['exam-pattern', 'salary-career', 'eligibility', ''],
  },
  {
    slug: 'salary-career',
    blogId: 'JEE-09',
    order: 9,
    shortLabel: { en: 'Colleges & Scope', hi: 'कॉलेज व करियर' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'jee main colleges and career opportunities',
    seoTitle: 'Top Colleges Through JEE Main (NITs, IIITs, GFTIs) & Career Paths | SatyaRaj ONE',
    metaDescription: 'Honest overview of engineering institutes accepting JEE Main ranks, core vs software pathways, research, GATE, and UPSC ESE options.',
    h1: { en: 'Colleges & Career Pathways After JEE Main (NITs, IIITs & Beyond)', hi: 'JEE Main के बाद प्रमुख कॉलेज व करियर विकल्प (NIT, IIIT व अन्य)' },
    deck: { en: 'A balanced look at institutes accepting JEE Main ranks and the diverse technical, research, and public-service careers open to B.Tech graduates.', hi: 'JEE Main रैंक स्वीकार करने वाले प्रमुख संस्थान और B.Tech के बाद उपलब्ध करियर विकल्प।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Premier Institutes', hi: 'प्रमुख संस्थान' }, value: { en: '31 NITs · 26 IIITs · GFTIs', hi: '31 NIT · 26 IIIT · GFTI' } },
      { label: { en: 'Other Accepts', hi: 'अन्य संस्थान' }, value: { en: 'DTU, NSUT, IIIT-H (separate)', hi: 'DTU, NSUT, राज्य कॉलेज' } },
      { label: { en: 'Post-B.Tech Paths', hi: 'आगामी विकल्प' }, value: { en: 'Industry, M.Tech/MS, GATE, UPSC', hi: 'इंडस्ट्री, GATE, M.Tech, UPSC' } },
    ],
    sections: [
      {
        id: 'career-scope',
        heading: { en: 'Choosing Between Branch and Institute', hi: 'ब्रांच बनाम संस्थान का संतुलित चुनाव' },
        paragraphs: [
          { en: 'Avoid chasing placement headlines blindly. Evaluate curriculum depth, accreditation, coding/lab culture, alumni network, and your own aptitude for core engineering versus computing or management.', hi: 'केवल पैकेज के आंकड़ों पर नहीं, बल्कि पाठ्यक्रम, लैब सुविधा, संस्थान संस्कृति और अपनी रुचि के आधार पर निर्णय लें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Ignoring strong core branches (Mechanical, Electrical, Civil, Chemical) or state universities with great ROI.', hi: 'अच्छे राजकीय संस्थानों व कोर इंजीनियरिंग शाखाओं के अवसरों की अनदेखी करना।' },
    ],
    definitions: [
      { term: { en: 'GFTI / CFTI', hi: 'GFTI / CFTI' }, meaning: { en: 'Government-Funded Technical Institutes participating in JoSAA counselling alongside NITs and IIITs.', hi: 'JoSAA में शामिल सरकार द्वारा वित्तपोषित तकनीकी संस्थान।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-car-q1',
        prompt: { en: 'Which group of institutes admits students strictly via JEE Advanced (not JEE Main rank alone)?', hi: 'निम्न में से कौन-से संस्थान केवल JEE Advanced के आधार पर प्रवेश देते हैं?' },
        options: [
          { en: 'NITs', hi: 'NIT' },
          { en: 'IIITs', hi: 'IIIT' },
          { en: 'IITs', hi: 'IIT' },
          { en: 'GFTIs', hi: 'GFTI' },
        ],
        correctIndex: 2,
        explanation: { en: 'All 23 IITs admit B.Tech students exclusively through JEE Advanced ranks.', hi: 'सभी IIT संस्थान केवल JEE Advanced रैंक से B.Tech प्रवेश देते हैं।' },
        distractorNote: { en: 'NITs, IIITs, and GFTIs admit through JEE Main ranks via JoSAA.', hi: 'NIT, IIIT और GFTI में JEE Main रैंक से प्रवेश होता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Check official NIRF & institute placement reports before locking counselling choices.', hi: 'काउंसलिंग से पहले आधिकारिक रिपोर्ट और पाठ्यक्रम की जाँच करें।' },
    ],
    faqs: [
      { question: { en: 'Can B.Tech graduates write UPSC CSE or GATE later?', hi: 'क्या B.Tech स्नातक आगे UPSC CSE या GATE दे सकते हैं?' }, answer: { en: 'Yes. Engineering graduates qualify for GATE (PSUs/M.Tech), UPSC CSE, CAT, and defence technical entries.', hi: 'हाँ। इंजीनियरिंग स्नातक GATE, PSU, UPSC CSE और CAT सहित अनेक परीक्षाओं के पात्र हैं।' } },
    ],
    relatedSlugs: ['selection-process', 'preparation-strategy', '', 'syllabus'],
  },
  {
    slug: 'preparation-strategy',
    blogId: 'JEE-10',
    order: 10,
    shortLabel: { en: 'Strategy', hi: 'रणनीति' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'how to prepare for jee main',
    seoTitle: 'JEE Main Preparation Strategy: Subject Roadmap, Time Split & Books | SatyaRaj ONE',
    metaDescription: 'Realistic JEE Main study strategy balancing Class 11–12 NCERT, Physics/Maths problem-solving drills, Chemistry revision, and CBT mocks.',
    h1: { en: 'How to Prepare for JEE Main: Practical PCM Roadmap & Daily Routine', hi: 'JEE Main की तैयारी कैसे करें: व्यावहारिक PCM रोडमैप व दैनिक समय-सारणी' },
    deck: { en: 'Master NCERT Chemistry, build numerical intuition in Physics, and sharpen speed-accuracy in Mathematics without burning out.', hi: 'रसायन में NCERT पकड़, भौतिकी में न्यूमेरिकल समझ और गणित में गति-सटीकता के लिए संतुलित योजना।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Daily Target', hi: 'दैनिक लक्ष्य' }, value: { en: '6–8 focused hrs (non-school)', hi: '6–8 केंद्रित घंटे' } },
      { label: { en: 'Quickest Scorer', hi: 'सर्वाधिक स्कोरिंग' }, value: { en: 'NCERT Chemistry', hi: 'NCERT रसायन विज्ञान' } },
      { label: { en: 'Mock Frequency', hi: 'मॉक आवृत्ति' }, value: { en: 'Weekly → Alternate days', hi: 'साप्ताहिक → अंतिम माह में नियमित' } },
    ],
    diagramKind: 'jee-allocation',
    sections: [
      {
        id: 'subject-tactics',
        heading: { en: 'Subject-Wise Execution Plan', hi: 'विषयवार तैयारी रणनीति' },
        paragraphs: [
          { en: 'Avoid treating Physics, Chemistry, and Maths identically: Chemistry rewards accurate recall, Physics rewards free-body/principle visualization, and Mathematics rewards timed multi-step fluency.', hi: 'तीनों विषयों को अलग-अलग रणनीति से पढ़ें: रसायन में सटीक याददाश्त, भौतिकी में अवधारणात्मक चित्रण और गणित में समयबद्ध अभ्यास।' },
        ],
        bullets: [
          { en: 'Chemistry: Read Inorganic & Organic NCERT line-by-line; maintain a single formula & reaction notebook.', hi: 'रसायन: अकार्बनिक व कार्बनिक NCERT को लाइन-बाय-लाइन पढ़ें और अभिक्रिया नोटबुक रखें।' },
          { en: 'Physics: Derive formulas once, then solve 5–8 years of JEE Main PYQs per chapter.', hi: 'भौतिकी: सूत्र की उत्पत्ति समझें और प्रति अध्याय 5–8 वर्ष के PYQs हल करें।' },
          { en: 'Mathematics: Practice mixed sets under a 2.5-minute-per-question timer to build selection judgment.', hi: 'गणित: प्रति प्रश्न 2.5 मिनट टाइमर के साथ मिश्रित प्रश्नों का अभ्यास करें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Spending 3 hours on a single Olympiad-level problem while leaving high-weightage NCERT chapters unfinished.', hi: 'कठिन प्रश्नों में उलझकर उच्च-वेटेज NCERT अध्याय अधूरे छोड़ देना।' },
    ],
    definitions: [
      { term: { en: 'Mistake Notebook', hi: 'त्रुटि नोटबुक (Mistake Bank)' }, meaning: { en: 'Log categorizing every wrong mock question into Concept Gap, Formula Slip, or Calculation Error.', hi: 'प्रत्येक गलत प्रश्न को अवधारणा कमी, सूत्र चूक या गणना त्रुटि के रूप में दर्ज करने की डायरी।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-prep-q1',
        prompt: { en: 'Which subject generally yields the fastest marks-per-minute return inside the 3-hour JEE Main exam hall?', hi: '3 घंटे की परीक्षा में सामान्यतः सबसे कम समय में अधिक अंक किस विषय से मिलते हैं?' },
        options: [
          { en: 'Chemistry', hi: 'रसायन विज्ञान' },
          { en: 'Lengthy Calculus', hi: 'लंबे कलन प्रश्न' },
          { en: '3D Geometry derivations', hi: '3D ज्यामिति व्युत्पत्ति' },
          { en: 'Random guessing', hi: 'अंधाधुंध तुक्के' },
        ],
        correctIndex: 0,
        explanation: { en: 'Direct NCERT-based Chemistry questions take 30–60 seconds, freeing valuable minutes for Physics and Mathematics.', hi: 'सीधे NCERT आधारित रसायन के प्रश्न 30–60 सेकंड में हल हो जाते हैं, जिससे भौतिकी व गणित हेतु समय बचता है।' },
        distractorNote: { en: 'Mathematics is usually the longest section per question in JEE Main.', hi: 'गणित सामान्यतः प्रति प्रश्न सबसे अधिक समय लेता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Keep a 1-page formula sheet per chapter revised at Day 1, Day 7, and Day 30.', hi: 'प्रत्येक अध्याय की 1-पेज सूत्र शीट Day 1, 7 और 30 पर दोहराएँ।' },
    ],
    faqs: [
      { question: { en: 'How many mock tests should I take before Session 1?', hi: 'सत्र-1 से पहले कितने मॉक टेस्ट देने चाहिए?' }, answer: { en: '12–15 full-length timed CBT mocks with thorough 2-hour post-test error analysis beat 50 unanalysed tests.', hi: '12–15 पूर्ण CBT मॉक टेस्ट और उनका गहन त्रुटि विश्लेषण 50 बिना विश्लेषण किए गए टेस्ट से बेहतर है।' } },
    ],
    relatedSlugs: ['syllabus', 'pyq-analysis', 'exam-pattern', ''],
  },
  {
    slug: 'pyq-analysis',
    blogId: 'JEE-11',
    order: 11,
    shortLabel: { en: 'PYQ Analysis', hi: 'PYQ विश्लेषण' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'jee main previous year paper analysis',
    seoTitle: 'JEE Main Previous-Year Paper Analysis & Chapter Weightage Trends | SatyaRaj ONE',
    metaDescription: 'Learn how to turn the last 5–6 years of JEE Main shift-wise PYQs into your highest-impact revision resource.',
    h1: { en: 'JEE Main PYQ Analysis: Shift Patterns & High-Return Concepts', hi: 'JEE Main PYQ विश्लेषण: शिफ्ट पैटर्न व उच्च-वेटेज अवधारणाएँ' },
    deck: { en: 'Why multi-shift JEE Main PYQs repeat core conceptual archetypes across years — and how to review them scientifically.', hi: 'जानें कि विभिन्न शिफ्टों के PYQs में कौन-से अवधारणात्मक पैटर्न दोहराए जाते हैं।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Target Archive', hi: 'मुख्य संग्रह' }, value: { en: 'Last 5–6 years (all shifts)', hi: 'पिछले 5–6 वर्ष (सभी शिफ्ट)' } },
      { label: { en: 'Physics Repeaters', hi: 'भौतिकी प्रमुख' }, value: { en: 'Modern Physics, Current, Electrostatics', hi: 'आधुनिक भौतिकी, धारा विद्युत, स्थिरवैद्युतिकी' } },
      { label: { en: 'Maths Trend', hi: 'गणित रुझान' }, value: { en: 'Calculation-intensive; pick smartly', hi: 'गणना-प्रधान; चयन समझदारी से करें' } },
    ],
    sections: [
      {
        id: 'how-to-use-pyq',
        heading: { en: 'Use Recent PYQs as Timed Full Mocks', hi: 'नवीनतम PYQs को समयबद्ध मॉक की तरह हल करें' },
        paragraphs: [
          { en: 'Hold back the 4–5 most recent shift papers purely as full 3-hour dress rehearsals in the final month before Session 1.', hi: 'अंतिम महीने में 3 घंटे के पूर्ण मॉक टेस्ट के लिए हाल की 4–5 शिफ्ट के पेपर अलग बचाकर रखें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Peeking at the solution within 30 seconds instead of wrestling with the concept for 3–4 minutes first.', hi: '30 सेकंड में ही समाधान देख लेना और स्वयं प्रयास न करना।' },
    ],
    definitions: [
      { term: { en: 'Archetype Question', hi: 'मॉडल प्रश्न पैटर्न' }, meaning: { en: 'Recurring problem structure where values change across shifts while the governing formula stays identical.', hi: 'बार-बार आने वाला प्रश्न ढाँचा जिसमें संख्याएँ बदलती हैं परंतु मूल सूत्र वही रहता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-pyq-q1',
        prompt: { en: 'What is the best time to solve the latest year’s full JEE Main shift papers?', hi: 'नवीनतम वर्ष के पूर्ण शिफ्ट पेपर हल करने का सर्वोत्तम समय कब है?' },
        options: [
          { en: 'As timed 3-hour mock exams in the final 4–6 weeks', hi: 'अंतिम 4–6 सप्ताह में 3 घंटे के मॉक टेस्ट के रूप में' },
          { en: 'Only after the exam is over', hi: 'परीक्षा समाप्त होने के बाद' },
          { en: 'Never; skip official papers', hi: 'कभी नहीं' },
          { en: 'Read answers directly without solving', hi: 'बिना हल किए केवल उत्तर पढ़ें' },
        ],
        correctIndex: 0,
        explanation: { en: 'Solving recent shifts under exam conditions accurately calibrates pacing, accuracy, and question selection.', hi: 'परीक्षा जैसी समय-सीमा में हाल के पेपर हल करने से गति और सटीकता सटीक रूप से मापी जाती है।' },
        distractorNote: { en: 'Reading solutions passively creates false confidence.', hi: 'केवल समाधान पढ़ने से वास्तविक परीक्षा प्रदर्शन नहीं सुधरता।' },
      },
    ],
    revisionChecklist: [
      { en: 'Solve at least 100 chapter-wise PYQs per high-weightage chapter before Session 1.', hi: 'प्रत्येक उच्च-वेटेज अध्याय से कम से कम 100 PYQs हल करें।' },
    ],
    faqs: [
      { question: { en: 'Are older pre-2020 JEE Main papers still useful?', hi: 'क्या 2020 से पहले के पेपर उपयोगी हैं?' }, answer: { en: 'Yes for conceptual practice, while prioritizing 2021–2026 papers to match modern syllabus and difficulty.', hi: 'अवधारणा अभ्यास के लिए उपयोगी हैं; आधुनिक पैटर्न हेतु 2021–2026 के पेपरों को प्राथमिकता दें।' } },
    ],
    relatedSlugs: ['syllabus', 'preparation-strategy', 'exam-pattern', ''],
  },
  {
    slug: 'official-updates',
    blogId: 'JEE-12',
    order: 12,
    shortLabel: { en: 'Updates & FAQs', hi: 'अपडेट व FAQs' },
    contentType: 'news',
    isTentativeNotice: true,
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'jee main official updates dates',
    seoTitle: 'JEE Main Official Updates, Exam Schedule & Notice Check | SatyaRaj ONE',
    metaDescription: 'Verify official JEE Main Session 1 & 2 dates, city-intimation slips, admit cards, answer keys, and results directly from jeemain.nta.nic.in.',
    h1: { en: 'JEE Main Official Updates & NTA Notice Verification Guide', hi: 'JEE Main आधिकारिक अपडेट व NTA सूचना सत्यापन गाइड' },
    deck: { en: 'Always cross-check session dates, admit card links, and provisional answer-key challenge windows on NTA’s official website.', hi: 'सत्र तिथियों, एडमिट कार्ड और उत्तर कुंजी चुनौती विंडो की पुष्टि सदैव NTA की आधिकारिक वेबसाइट से करें।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Official Notice Desk', hi: 'आधिकारिक पोर्टल' }, value: { en: 'jeemain.nta.nic.in', hi: 'jeemain.nta.nic.in' } },
      { label: { en: 'Typical Windows', hi: 'सामान्य सत्र' }, value: { en: 'Session 1 (Jan) · Session 2 (Apr)', hi: 'सत्र-1 (जन) · सत्र-2 (अप्रै)' } },
      { label: { en: 'Public Notices', hi: 'सार्वजनिक सूचना' }, value: { en: 'nta.ac.in → Latest', hi: 'nta.ac.in → Latest' } },
    ],
    sections: [
      {
        id: 'check-nta',
        heading: { en: 'How to Verify Official NTA Announcements', hi: 'आधिकारिक NTA घोषणाओं को कैसे सत्यापित करें' },
        paragraphs: [
          { en: 'NTA releases city-intimation slips before admit cards, followed by response sheets and provisional answer-key challenge windows. Confirm every deadline solely inside official PDFs hosted on jeemain.nta.nic.in.', hi: 'NTA एडमिट कार्ड से पहले सिटी स्लिप और परीक्षा के बाद रिस्पॉन्स शीट व उत्तर कुंजी जारी करता है। सभी तिथियों की पुष्टि आधिकारिक PDF से ही करें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Confusing the Advance City Intimation Slip with the actual Admit Card required for centre entry.', hi: 'सिटी इंटिमेशन स्लिप को वास्तविक एडमिट कार्ड समझकर परीक्षा केंद्र पहुँच जाना।' },
    ],
    definitions: [
      { term: { en: 'City Intimation Slip', hi: 'सिटी इंटिमेशन स्लिप' }, meaning: { en: 'Pre-admit notice revealing your exam city for travel planning — NOT valid for exam hall entry.', hi: 'यात्रा योजना हेतु परीक्षा शहर की पूर्व सूचना — यह प्रवेश पत्र का विकल्प नहीं है।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-upd-q1',
        prompt: { en: 'Can a student enter the JEE Main exam centre using only the Advance City Intimation Slip?', hi: 'क्या केवल सिटी इंटिमेशन स्लिप से परीक्षा केंद्र में प्रवेश मिलता है?' },
        options: [
          { en: 'No — the official Admit Card and valid Photo ID are mandatory', hi: 'नहीं — आधिकारिक एडमिट कार्ड और वैध फोटो ID अनिवार्य हैं' },
          { en: 'Yes, always valid', hi: 'हाँ, हमेशा मान्य है' },
          { en: 'Only for Session 2', hi: 'केवल सत्र-2 में' },
          { en: 'Only with coaching ID', hi: 'केवल कोचिंग कार्ड के साथ' },
        ],
        correctIndex: 0,
        explanation: { en: 'The City Intimation Slip is purely for advance travel planning; entry requires the official printed Admit Card.', hi: 'सिटी स्लिप केवल यात्रा योजना के लिए है; प्रवेश हेतु मुद्रित एडमिट कार्ड आवश्यक है।' },
        distractorNote: { en: 'City slips lack reporting gate timing and barcode authorization.', hi: 'सिटी स्लिप में रिपोर्टिंग समय व अधिकृत बारकोड नहीं होता।' },
      },
    ],
    revisionChecklist: [
      { en: 'Print 2 copies of your Admit Card and carry the original Photo ID listed in your application.', hi: 'एडमिट कार्ड की 2 प्रतियाँ और आवेदन में दर्ज मूल फोटो पहचान पत्र साथ रखें।' },
    ],
    faqs: [
      { question: { en: 'Where do JEE Main provisional answer keys appear?', hi: 'JEE Main उत्तर कुंजी कहाँ जारी होती है?' }, answer: { en: 'Inside the candidate login dashboard on jeemain.nta.nic.in along with the official Public Notice.', hi: 'jeemain.nta.nic.in के उम्मीदवार डैशबोर्ड पर आधिकारिक सूचना के साथ।' } },
    ],
    relatedSlugs: ['application-process', 'selection-process', '', 'exam-pattern'],
  },
];
