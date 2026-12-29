import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const NEET_SRC = [
  { label: 'neet.nta.nic.in', url: 'https://neet.nta.nic.in' },
  { label: 'mcc.nic.in', url: 'https://mcc.nic.in' },
];

export const NEET_CLUSTER_PART_2: ExamClusterArticle[] = [
  {
    slug: 'application-process',
    blogId: 'NEET-07',
    order: 7,
    shortLabel: { en: 'Application', hi: 'आवेदन' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'neet ug application form process',
    seoTitle: 'NEET UG Application Form Process, Documents & Photo Specs | SatyaRaj ONE',
    metaDescription: 'Step-by-step guide to completing NEET UG registration on neet.nta.nic.in including postcard photo, thumb impressions, and category certificates.',
    h1: { en: 'NEET UG Application Process: Documents, Photo Specs & Fee Guide', hi: 'NEET UG आवेदन प्रक्रिया: दस्तावेज़, फ़ोटो नियम एवं शुल्क सूची' },
    deck: { en: 'Prepare every required upload — passport photo, postcard photo, signature, and finger impressions — cleanly before submitting.', hi: 'आवेदन से पहले पासपोर्ट/पोस्टकार्ड फ़ोटो, हस्ताक्षर और उंगलियों के निशान तैयार रखें।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Portal', hi: 'पोर्टल' }, value: { en: 'neet.nta.nic.in', hi: 'neet.nta.nic.in' } },
      { label: { en: 'Special Upload', hi: 'विशेष दस्तावेज़' }, value: { en: 'Postcard (4"×6") + Thumbprint', hi: 'पोस्टकार्ड फ़ोटो + अंगूठा निशान' } },
    ],
    sections: [
      {
        id: 'neet-uploads',
        heading: { en: 'Key Documents to Keep Ready', hi: 'आवेदन हेतु आवश्यक दस्तावेज़' },
        paragraphs: [
          { en: 'Unlike many exams, NEET UG specifically asks for both a passport-size photo AND a 4"×6" postcard-size photo alongside left & right hand finger/thumb impressions.', hi: 'NEET UG में पासपोर्ट फ़ोटो के साथ 4"×6" पोस्टकार्ड फ़ोटो और दोनों हाथों की उंगलियों/अंगूठों के निशान भी अपलोड करने होते हैं।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Taking fewer extra copies of the exact same photo uploaded online — keep 6–8 copies for admit card and counselling.', hi: 'अपलोड की गई फ़ोटो की अतिरिक्त प्रतियाँ न रखना — काउंसलिंग तक 6–8 समान प्रतियाँ सुरक्षित रखें।' },
    ],
    definitions: [
      { term: { en: 'Postcard-Size Photo (4"×6")', hi: 'पोस्टकार्ड फ़ोटो (4"×6")' }, meaning: { en: 'White-background photograph pasted onto the downloaded NEET UG Admit Card proforma for exam-day identity check.', hi: 'सफ़ेद पृष्ठभूमि वाली फ़ोटो जो प्रवेश पत्र प्रोफ़ार्मा पर चिपकाकर परीक्षा केंद्र ले जाई जाती है।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-app-q1',
        prompt: { en: 'Which extra photograph size must NEET UG candidates upload and carry to the exam hall?', hi: 'NEET UG उम्मीदवारों को किस अतिरिक्त आकार की फ़ोटो अपलोड व साथ ले जानी होती है?' },
        options: [
          { en: '4" × 6" Postcard-size photo', hi: '4" × 6" पोस्टकार्ड आकार फ़ोटो' },
          { en: 'A3 poster photo', hi: 'A3 पोस्टर फ़ोटो' },
          { en: 'Square social avatar', hi: 'वर्गाकार सोशल फ़ोटो' },
          { en: 'No photo required', hi: 'कोई फ़ोटो आवश्यक नहीं' },
        ],
        correctIndex: 0,
        explanation: { en: 'NTA mandates a 4"×6" postcard-size colour photograph pasted on the Admit Card proforma.', hi: 'NTA एडमिट कार्ड प्रोफ़ार्मा पर 4"×6" पोस्टकार्ड रंगीन फ़ोटो अनिवार्य करता है।' },
        distractorNote: { en: 'Poster and social avatars are rejected.', hi: 'अन्य आकार स्वीकार नहीं किए जाते।' },
      },
    ],
    revisionChecklist: [
      { en: 'Keep 6–8 printed copies of your uploaded photo safely until counselling finishes.', hi: 'काउंसलिंग पूरी होने तक अपलोड की गई फ़ोटो की 6–8 प्रतियाँ सुरक्षित रखें।' },
    ],
    faqs: [
      { question: { en: 'Should I choose my exam medium carefully?', hi: 'क्या परीक्षा माध्यम सावधानी से चुनना चाहिए?' }, answer: { en: 'Yes. Choosing Hindi/regional language gives a bilingual booklet (English + selected language), whereas choosing English gives English only.', hi: 'हाँ। हिंदी या क्षेत्रीय भाषा चुनने पर द्विभाषी (अंग्रेज़ी + हिंदी) प्रश्न-पत्रिका मिलती है।' } },
    ],
    relatedSlugs: ['eligibility', 'selection-process', 'official-updates', ''],
  },
  {
    slug: 'selection-process',
    blogId: 'NEET-08',
    order: 8,
    shortLabel: { en: 'Counselling', hi: 'काउंसलिंग' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'neet ug counselling mcc state quota',
    seoTitle: 'NEET UG Counselling Process: 15% AIQ (MCC) vs 85% State Quota | SatyaRaj ONE',
    metaDescription: 'Understand MCC All India Quota (15%), AIIMS/JIPMER (100%), Deemed Universities, and 85% State Quota MBBS/BDS counselling rounds.',
    h1: { en: 'NEET UG Selection & Counselling: 15% AIQ (MCC) vs 85% State Quota', hi: 'NEET UG चयन व काउंसलिंग: 15% AIQ (MCC) बनाम 85% राज्य कोटा' },
    deck: { en: 'Clear roadmap from receiving your AIR to securing an MBBS, BDS, or AYUSH seat across Central and State rounds.', hi: 'आपकी ऑल इंडिया रैंक (AIR) से MBBS, BDS या AYUSH सीट आवंटन तक की पूरी काउंसलिंग प्रक्रिया।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: '15% AIQ Authority', hi: '15% AIQ संस्था' }, value: { en: 'MCC (mcc.nic.in)', hi: 'MCC (mcc.nic.in)' } },
      { label: { en: 'AIIMS / JIPMER / BHU', hi: 'AIIMS / JIPMER / BHU' }, value: { en: '100% via MCC', hi: '100% MCC द्वारा' } },
      { label: { en: '85% Govt Seats', hi: '85% सरकारी सीटें' }, value: { en: 'State Counselling Boards', hi: 'राज्य काउंसलिंग पोर्टल' } },
    ],
    diagramKind: 'neet-counselling',
    sections: [
      {
        id: 'counselling-split',
        heading: { en: 'MCC vs State Counselling Explained', hi: 'MCC बनाम राज्य काउंसलिंग का अंतर' },
        paragraphs: [
          { en: 'Separate registrations are required for MCC (15% AIQ, AIIMS, JIPMER, Central/Deemed Universities, ESIC, AFMC) and your home state’s 85% government + private medical college portal.', hi: 'MCC (15% AIQ, AIIMS, JIPMER, डीम्ड) और अपने राज्य के 85% कोटे के लिए अलग-अलग ऑनलाइन पंजीकरण करना होता है।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Registering only on MCC and missing the state counselling registration deadline for your home state’s 85% quota.', hi: 'केवल MCC पर पंजीकरण करना और अपने राज्य की 85% कोटा काउंसलिंग की अंतिम तिथि चूक जाना।' },
    ],
    definitions: [
      { term: { en: 'Qualifying Percentile', hi: 'क्वालिफाइंग पर्सेंटाइल' }, meaning: { en: 'Minimum percentile (50th UR/EWS, 40th SC/ST/OBC) required to become eligible for medical counselling.', hi: 'काउंसलिंग में भाग लेने के लिए आवश्यक न्यूनतम पर्सेंटाइल (सामान्य 50वाँ, आरक्षित 40वाँ)।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-sel-q1',
        prompt: { en: 'Which authority conducts counselling for 100% of AIIMS and JIPMER MBBS seats?', hi: 'AIIMS और JIPMER की 100% MBBS सीटों की काउंसलिंग कौन करता है?' },
        options: [
          { en: 'MCC (Medical Counselling Committee)', hi: 'MCC (मेडिकल काउंसलिंग कमेटी)' },
          { en: 'NTA directly', hi: 'सीधे NTA' },
          { en: 'State Board only', hi: 'केवल राज्य बोर्ड' },
          { en: 'JoSAA', hi: 'JoSAA' },
        ],
        correctIndex: 0,
        explanation: { en: 'MCC conducts centralized counselling for AIIMS, JIPMER, BHU, AMU, Deemed Universities, and 15% AIQ state seats.', hi: 'AIIMS, JIPMER, BHU, AMU व 15% AIQ की केंद्रीकृत काउंसलिंग MCC करता है।' },
        distractorNote: { en: 'NTA only conducts the exam and declares ranks; JoSAA is for engineering.', hi: 'NTA केवल परीक्षा व रैंक जारी करता है; JoSAA इंजीनियरिंग हेतु है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Keep domicile, category, migration, and 10th/12th originals scanned before Round 1.', hi: 'राउंड-1 से पहले निवास, श्रेणी व मूल शैक्षणिक प्रमाण-पत्र तैयार रखें।' },
    ],
    faqs: [
      { question: { en: 'Can I apply to AYUSH courses via NEET UG?', hi: 'क्या NEET UG स्कोर से AYUSH कोर्स में प्रवेश मिलता है?' }, answer: { en: 'Yes. BAMS, BHMS, BUMS, and BSMS admissions are conducted through AACCC (aaccc.gov.in) and state AYUSH boards using NEET UG scores.', hi: 'हाँ। BAMS, BHMS, BUMS, BSMS प्रवेश NEET UG स्कोर से AACCC एवं राज्य पोर्टलों द्वारा होते हैं।' } },
    ],
    relatedSlugs: ['exam-pattern', 'salary-career', 'eligibility', ''],
  },
  {
    slug: 'salary-career',
    blogId: 'NEET-09',
    order: 9,
    shortLabel: { en: 'Medical Scope', hi: 'मेडिकल करियर' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'courses and career after neet ug',
    seoTitle: 'Courses & Career Pathways After NEET UG: MBBS, BDS, AYUSH & PG | SatyaRaj ONE',
    metaDescription: 'Honest overview of medical pathways through NEET UG including MBBS, BDS, BAMS, BHMS, clinical practice, PG specializations, and public health.',
    h1: { en: 'Medical Courses & Career Pathways After NEET UG', hi: 'NEET UG के बाद मेडिकल पाठ्यक्रम एवं करियर विकल्प' },
    deck: { en: 'Beyond MBBS: compare BDS, AYUSH, Veterinary, and Nursing pathways with realistic academic timelines.', hi: 'MBBS के अतिरिक्त BDS, AYUSH, पशु चिकित्सा और नर्सिंग करियर मार्गों की यथार्थ तुलना।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'MBBS Duration', hi: 'MBBS अवधि' }, value: { en: '4.5 yrs + 1 yr Internship', hi: '4.5 वर्ष + 1 वर्ष इंटर्नशिप' } },
      { label: { en: 'BDS Duration', hi: 'BDS अवधि' }, value: { en: '4 yrs + 1 yr Internship', hi: '4 वर्ष + 1 वर्ष इंटर्नशिप' } },
      { label: { en: 'Next Exams', hi: 'आगामी विकल्प' }, value: { en: 'NEET PG / INI-CET / UPSC CMS', hi: 'NEET PG / INI-CET / UPSC CMS' } },
    ],
    sections: [
      {
        id: 'medical-paths',
        heading: { en: 'Core Degree Options Accepting NEET UG', hi: 'NEET UG स्वीकार करने वाले मुख्य पाठ्यक्रम' },
        paragraphs: [
          { en: 'Medicine is a marathon degree requiring lifelong learning. Plan realistically for internship, residency, or specialization (MD/MS/MDS) after graduation.', hi: 'चिकित्सा क्षेत्र निरंतर अध्ययन की यात्रा है। स्नातक के बाद इंटर्नशिप और विशेषज्ञता (MD/MS/MDS) की योजना पहले से समझें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Overlooking annual tuition + bond conditions at private or state medical colleges before locking counselling choices.', hi: 'काउंसलिंग विकल्प लॉक करने से पहले फीस और राज्य सेवा बॉन्ड शर्तों को न पढ़ना।' },
    ],
    definitions: [
      { term: { en: 'Service Bond', hi: 'सेवा बॉन्ड' }, meaning: { en: 'Mandatory rural/state-hospital posting period required by select state medical colleges after MBBS completion.', hi: 'कुछ राज्यों के मेडिकल कॉलेजों में MBBS के बाद अनिवार्य सरकारी/ग्रामीण सेवा अवधि।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-car-q1',
        prompt: { en: 'What is the total duration of the MBBS degree including compulsory rotating internship in India?', hi: 'भारत में अनिवार्य इंटर्नशिप सहित MBBS की कुल अवधि कितनी होती है?' },
        options: [
          { en: '3.5 years', hi: '3.5 वर्ष' },
          { en: '4 years', hi: '4 वर्ष' },
          { en: '5.5 years (4.5 academic + 1 internship)', hi: '5.5 वर्ष (4.5 अध्ययन + 1 इंटर्नशिप)' },
          { en: '7 years', hi: '7 वर्ष' },
        ],
        correctIndex: 2,
        explanation: { en: 'MBBS consists of 4.5 academic years plus 1 year of compulsory rotating medical internship.', hi: 'MBBS में 4.5 वर्ष का अध्ययन और 1 वर्ष की अनिवार्य इंटर्नशिप शामिल होती है।' },
        distractorNote: { en: 'BDS is 4 + 1 = 5 years, whereas MBBS is 4.5 + 1 = 5.5 years.', hi: 'BDS की अवधि 5 वर्ष है और MBBS की 5.5 वर्ष।' },
      },
    ],
    revisionChecklist: [
      { en: 'Verify state bond clauses and fee structure on official counselling brochures.', hi: 'आधिकारिक काउंसलिंग ब्रोशर में फीस व बॉन्ड शर्तें जांच लें।' },
    ],
    faqs: [
      { question: { en: 'Can MBBS graduates join central government medical jobs?', hi: 'क्या MBBS स्नातक केंद्रीय सरकारी चिकित्सा सेवा में जा सकते हैं?' }, answer: { en: 'Yes, via UPSC Combined Medical Services (CMS) and Armed Forces Medical Services.', hi: 'हाँ, UPSC CMS और सशस्त्र बल चिकित्सा सेवाओं के माध्यम से।' } },
    ],
    relatedSlugs: ['selection-process', 'preparation-strategy', '', 'syllabus'],
  },
  {
    slug: 'preparation-strategy',
    blogId: 'NEET-10',
    order: 10,
    shortLabel: { en: 'Strategy', hi: 'रणनीति' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'how to prepare for neet ug',
    seoTitle: 'NEET UG Preparation Strategy: NCERT Mastery, Timetable & Physics Plan | SatyaRaj ONE',
    metaDescription: 'Balanced NEET UG preparation strategy prioritizing NCERT Biology line-by-line, Chemistry reactions, Physics numericals, and timed OMR mocks.',
    h1: { en: 'How to Prepare for NEET UG: NCERT-First Roadmap & Daily Routine', hi: 'NEET UG की तैयारी कैसे करें: NCERT-आधारित रोडमैप व दैनिक योजना' },
    deck: { en: 'Score steadily across all 720 marks by combining Biology accuracy with disciplined Physics and Chemistry numerical practice.', hi: 'जीव विज्ञान की सटीकता और भौतिकी-रसायन के नियमित अभ्यास से 720 अंकों की संतुलित तैयारी।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Biology Goal', hi: 'जीव विज्ञान लक्ष्य' }, value: { en: 'NCERT line-by-line recall', hi: 'NCERT पूर्ण स्मरण' } },
      { label: { en: 'Physics Habit', hi: 'भौतिकी अभ्यास' }, value: { en: '30–40 timed Qs daily', hi: 'प्रतिदिन 30–40 प्रश्न' } },
      { label: { en: 'Mock Mode', hi: 'मॉक माध्यम' }, value: { en: 'Offline OMR (180 min)', hi: 'ऑफ़लाइन OMR (180 मिनट)' } },
    ],
    diagramKind: 'neet-allocation',
    sections: [
      {
        id: 'balanced-pcb',
        heading: { en: 'Why Physics Decides Ranks While Biology Secures Base', hi: 'जीव विज्ञान आधार बनाता है और भौतिकी रैंक तय करती है' },
        paragraphs: [
          { en: 'High-scoring Biology alone is rarely enough when competition is dense. Pair daily NCERT Biology revision with consistent formula application in Physics and reaction mechanisms in Chemistry.', hi: 'केवल जीव विज्ञान काफी नहीं है — इसके साथ भौतिकी के सूत्र-आधारित न्यूमेरिकल और रसायन की अभिक्रियाओं का नियमित अभ्यास आवश्यक है।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Avoiding Physics numericals out of fear and waiting until the last 2 months.', hi: 'डर के कारण भौतिकी के न्यूमेरिकल अंतिम 2 महीनों तक टाल देना।' },
    ],
    definitions: [
      { term: { en: 'Active Recall', hi: 'सक्रिय पुनरावृत्ति (Active Recall)' }, meaning: { en: 'Testing yourself from memory using flashcards/closed-book notes instead of passively re-reading highlighted pages.', hi: 'हाइलाइट किए गए पन्ने दोबारा पढ़ने के बजाय बंद किताब से स्वयं को परखना।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-prep-q1',
        prompt: { en: 'Which revision method produces the strongest long-term recall for NCERT Biology?', hi: 'NCERT जीव विज्ञान की दीर्घकालिक याददाश्त के लिए सबसे प्रभावी तरीका क्या है?' },
        options: [
          { en: 'Highlighting every line in bright markers', hi: 'हर पंक्ति को हाइलाइट करना' },
          { en: 'Active recall flashcards + Day 1/7/30 spaced revision', hi: 'फ़्लैशकार्ड + Day 1/7/30 अंतराल दोहराव' },
          { en: 'Reading once before exam day', hi: 'परीक्षा से एक दिन पहले एक बार पढ़ना' },
          { en: 'Skipping NCERT diagrams', hi: 'NCERT चित्र छोड़ देना' },
        ],
        correctIndex: 1,
        explanation: { en: 'Spaced active recall directly strengthens retrieval under time pressure.', hi: 'अंतराल आधारित सक्रिय दोहराव परीक्षा समय में सटीक याददाश्त बढ़ाता है।' },
        distractorNote: { en: 'Over-highlighting creates passive familiarity without exam recall.', hi: 'केवल हाइलाइट करने से वास्तविक याददाश्त मजबूत नहीं होती।' },
      },
    ],
    revisionChecklist: [
      { en: 'Practice full 180-question OMR papers between 2:00 PM and 5:00 PM to match real exam hours.', hi: 'वास्तविक परीक्षा समय (दोपहर 2 से 5) के अनुसार OMR मॉक हल करें।' },
    ],
    faqs: [
      { question: { en: 'Is NCERT enough for NEET UG Physics?', hi: 'क्या NEET भौतिकी के लिए केवल NCERT पर्याप्त है?' }, answer: { en: 'NCERT builds theory and solved examples; supplement it with focused MCQ numerical practice and 10+ years of PYQs.', hi: 'NCERT सिद्धांत मजबूत करती है; गति व सटीकता हेतु अतिरिक्त न्यूमेरिकल MCQs और PYQs आवश्यक हैं।' } },
    ],
    relatedSlugs: ['syllabus', 'pyq-analysis', 'exam-pattern', ''],
  },
  {
    slug: 'pyq-analysis',
    blogId: 'NEET-11',
    order: 11,
    shortLabel: { en: 'PYQ Analysis', hi: 'PYQ विश्लेषण' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'neet ug previous year paper analysis',
    seoTitle: 'NEET UG PYQ Analysis: NCERT Mapping & Assertion-Reason Trends | SatyaRaj ONE',
    metaDescription: 'Analyze 10 years of NEET UG question papers to spot high-yield NCERT statements, match-the-column formats, and Physics formula patterns.',
    h1: { en: 'NEET UG Previous-Year Paper Analysis & High-Yield NCERT Traps', hi: 'NEET UG पिछले वर्षों के प्रश्नपत्रों का विश्लेषण व NCERT ट्रैप' },
    deck: { en: 'See why Match-the-Column, Statement I/II, and Assertion-Reason formats dominate recent NEET UG Biology and Chemistry papers.', hi: 'हाल के NEET UG पेपरों में मिलान-प्रकार, कथन-I/II और कथन-कारण प्रश्नों का बढ़ता महत्व समझें।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Archive Depth', hi: 'संदर्भ वर्ष' }, value: { en: 'Last 10 Years (2016–2026)', hi: 'पिछले 10 वर्ष' } },
      { label: { en: 'Key Formats', hi: 'प्रमुख प्रारूप' }, value: { en: 'Match-list & Assertion-Reason', hi: 'मिलान व कथन-कारण' } },
    ],
    sections: [
      {
        id: 'statement-traps',
        heading: { en: 'How to Master Statement I / II & Assertion-Reason', hi: 'कथन-कारण प्रश्नों में महारत कैसे पाएँ' },
        paragraphs: [
          { en: 'Insert the word "because" between Assertion (A) and Reason (R). If both statements are individually true AND the combined sentence reads logically, R explains A.', hi: 'अभिकथन (A) और कारण (R) के बीच "क्योंकि" जोड़कर पढ़ें। यदि दोनों सत्य हों और वाक्य तार्किक रूप से सही हो, तो R, A की सही व्याख्या है।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Rushing past the word "NOT" or "INCORRECT" in NEET Biology stems.', hi: 'प्रश्न में लिखे "नहीं" या "असत्य" शब्दों को जल्दबाज़ी में अनदेखा करना।' },
    ],
    definitions: [
      { term: { en: 'Because-Test', hi: 'क्योंकि-परीक्षण' }, meaning: { en: 'Quick logical check distinguishing causal explanation from two unrelated true statements in Assertion-Reason MCQs.', hi: 'दो स्वतंत्र सत्य कथनों और कारण-प्रभाव संबंध के बीच अंतर परखने की त्वरित विधि।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-pyq-q1',
        prompt: { en: 'What is the smartest way to test if Reason (R) correctly explains Assertion (A)?', hi: 'यह जाँचने की सर्वोत्तम विधि क्या है कि कारण (R), अभिकथन (A) की सही व्याख्या है?' },
        options: [
          { en: 'Read A and R connected with the word "because"', hi: 'A और R को "क्योंकि" शब्द से जोड़कर पढ़ें' },
          { en: 'Always pick Option A', hi: 'हमेशा विकल्प A चुनें' },
          { en: 'Count word length of R', hi: 'R के शब्दों की लंबाई गिनें' },
          { en: 'Ignore Assertion A', hi: 'अभिकथन A को अनदेखा करें' },
        ],
        correctIndex: 0,
        explanation: { en: 'Connecting A and R with "because" immediately tests cause-and-effect validity.', hi: '"क्योंकि" जोड़कर पढ़ने से कारण-प्रभाव संबंध तुरंत स्पष्ट हो जाता है।' },
        distractorNote: { en: 'Guessing by option letter or length causes avoidable −1 penalties.', hi: 'तुक्का लगाने से −1 नेगेटिव अंक का नुकसान होता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Solve Assertion-Reason drills inside SatyaRaj ONE’s Universal 7-Tab Human Reproduction chapter.', hi: 'SatyaRaj ONE के मानव जनन 7-टैब अध्याय में Assertion-Reason अभ्यास करें।' },
    ],
    faqs: [
      { question: { en: 'Are older AIPMT questions still helpful?', hi: 'क्या पुराने AIPMT प्रश्न अभी भी उपयोगी हैं?' }, answer: { en: 'Only keep those matching the updated NMC/NCERT syllabus; skip removed chapters.', hi: 'केवल संशोधित NMC/NCERT सिलेबस से मेल खाने वाले प्रश्न ही हल करें।' } },
    ],
    relatedSlugs: ['syllabus', 'preparation-strategy', 'exam-pattern', ''],
  },
  {
    slug: 'official-updates',
    blogId: 'NEET-12',
    order: 12,
    shortLabel: { en: 'Updates & FAQs', hi: 'अपडेट व FAQs' },
    contentType: 'news',
    isTentativeNotice: true,
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'neet ug official updates dates',
    seoTitle: 'NEET UG Official Updates, Exam Dates & Counselling Notice Check | SatyaRaj ONE',
    metaDescription: 'Verify official NEET UG notifications, admit cards, OMR response sheets, answer keys, and MCC counselling schedules on official portals.',
    h1: { en: 'NEET UG Official Updates & Counselling Verification Guide', hi: 'NEET UG आधिकारिक अपडेट एवं काउंसलिंग सूचना सत्यापन' },
    deck: { en: 'Always verify exam dates, syllabus updates, and seat-matrix schedules directly from neet.nta.nic.in and mcc.nic.in.', hi: 'परीक्षा तिथियाँ, सिलेबस अपडेट व सीट मैट्रिक्स सदैव neet.nta.nic.in और mcc.nic.in से सत्यापित करें।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Exam Portal', hi: 'परीक्षा पोर्टल' }, value: { en: 'neet.nta.nic.in', hi: 'neet.nta.nic.in' } },
      { label: { en: 'Counselling Portal', hi: 'काउंसलिंग पोर्टल' }, value: { en: 'mcc.nic.in', hi: 'mcc.nic.in' } },
      { label: { en: 'Typical Exam Month', hi: 'सामान्य परीक्षा माह' }, value: { en: 'May (Confirm officially)', hi: 'मई (आधिकारिक पुष्टि करें)' } },
    ],
    sections: [
      {
        id: 'verify-neet',
        heading: { en: 'Verify Both NTA & MCC Portals', hi: 'NTA और MCC दोनों पोर्टलों की जाँच करें' },
        paragraphs: [
          { en: 'NTA manages registration, admit cards, answer keys, and results on neet.nta.nic.in. Once results arrive, seat allotment shifts completely to mcc.nic.in (15% AIQ/AIIMS/JIPMER) and your respective State Counselling portal.', hi: 'परीक्षा और परिणाम neet.nta.nic.in पर तथा सीट आवंटन mcc.nic.in एवं राज्य काउंसलिंग पोर्टलों पर प्रकाशित होता है।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Waiting for NTA to send counselling emails — candidates must proactively track MCC and State portals.', hi: 'काउंसलिंग ईमेल का इंतज़ार करना — छात्रों को स्वयं MCC व राज्य पोर्टल पर नियमित नज़र रखनी चाहिए।' },
    ],
    definitions: [
      { term: { en: 'OMR Display Window', hi: 'OMR प्रदर्शन विंडो' }, meaning: { en: 'Short NTA window letting candidates download their scanned answer sheet and challenge recorded responses.', hi: 'स्कैन की गई OMR शीट देखने और आपत्ति दर्ज करने की NTA की सीमित समय-सीमा।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-upd-q1',
        prompt: { en: 'Which portal hosts official All India Quota (15%) MBBS counselling notices after NEET UG results?', hi: 'NEET UG परिणाम के बाद 15% AIQ MBBS काउंसलिंग सूचनाएँ कहाँ आती हैं?' },
        options: [
          { en: 'mcc.nic.in', hi: 'mcc.nic.in' },
          { en: 'ssc.gov.in', hi: 'ssc.gov.in' },
          { en: 'upsc.gov.in', hi: 'upsc.gov.in' },
          { en: 'josaa.nic.in', hi: 'josaa.nic.in' },
        ],
        correctIndex: 0,
        explanation: { en: 'Medical Counselling Committee (mcc.nic.in) runs all 15% AIQ and Central institute rounds.', hi: 'MCC (mcc.nic.in) 15% AIQ और केंद्रीय संस्थानों की काउंसलिंग करता है।' },
        distractorNote: { en: 'JoSAA is engineering; SSC and UPSC conduct government job recruitments.', hi: 'अन्य पोर्टल अलग परीक्षाओं के लिए हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Bookmark both neet.nta.nic.in and mcc.nic.in before exam season begins.', hi: 'परीक्षा सत्र से पहले neet.nta.nic.in और mcc.nic.in बुकमार्क करें।' },
    ],
    faqs: [
      { question: { en: 'Where do I download my scanned OMR sheet?', hi: 'स्कैन की गई OMR शीट कहाँ मिलेगी?' }, answer: { en: 'Inside your candidate login on neet.nta.nic.in during the official answer-key display window.', hi: 'आधिकारिक उत्तर कुंजी विंडो के दौरान neet.nta.nic.in पर लॉगिन करके।' } },
    ],
    relatedSlugs: ['application-process', 'selection-process', '', 'exam-pattern'],
  },
];
