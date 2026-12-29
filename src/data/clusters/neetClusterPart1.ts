import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const NEET_SRC = [
  { label: 'neet.nta.nic.in', url: 'https://neet.nta.nic.in' },
  { label: 'mcc.nic.in', url: 'https://mcc.nic.in' },
];

export const NEET_CLUSTER_PART_1: ExamClusterArticle[] = [
  {
    slug: '',
    blogId: 'NEET-01',
    order: 1,
    shortLabel: { en: 'Overview', hi: 'परिचय' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'what is neet ug exam',
    seoTitle: 'NEET UG Complete Guide: MBBS/BDS Admission, Pattern, Eligibility & Syllabus | SatyaRaj ONE',
    metaDescription: 'Complete bilingual guide to NEET UG for MBBS, BDS, BAMS, BHMS admissions: 720-mark pattern, NCERT-based syllabus, MCC counselling, and eligibility.',
    h1: { en: 'NEET UG Complete Guide: Medical Admissions, Pattern & NCERT Roadmap', hi: 'NEET UG संपूर्ण गाइड: MBBS/BDS प्रवेश, पैटर्न एवं NCERT रोडमैप' },
    deck: { en: 'India’s single national entrance exam for MBBS, BDS, BAMS, BHMS, BUMS, BSMS, and select B.Sc. Nursing seats — explained clearly in English and Hindi.', hi: 'भारत में MBBS, BDS, BAMS, BHMS व B.Sc. नर्सिंग प्रवेश के लिए एकल राष्ट्रीय परीक्षा की पूरी जानकारी हिंदी और अंग्रेज़ी में।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Conducting Body', hi: 'संचालन संस्था' }, value: { en: 'NTA (neet.nta.nic.in)', hi: 'राष्ट्रीय परीक्षा एजेंसी (NTA)' } },
      { label: { en: 'Mode', hi: 'परीक्षा माध्यम' }, value: { en: 'Offline Pen & Paper (OMR)', hi: 'ऑफ़लाइन पेन-पेपर (OMR)' } },
      { label: { en: 'Questions & Marks', hi: 'प्रश्न व कुल अंक' }, value: { en: '180 Q · 720 Marks · 180 min', hi: '180 प्रश्न · 720 अंक · 180 मिनट' } },
      { label: { en: 'Biology Share', hi: 'जीव विज्ञान वेटेज' }, value: { en: '360 / 720 (50% of paper)', hi: '360 / 720 (कुल का 50%)' } },
    ],
    diagramKind: 'neet-counselling',
    sections: [
      {
        id: 'what-is-neet',
        heading: { en: 'What Is NEET UG & Which Courses Does It Cover?', hi: 'NEET UG क्या है और इसके तहत कौन-से कोर्स आते हैं?' },
        paragraphs: [
          {
            en: 'National Eligibility cum Entrance Test (Undergraduate) is India’s sole entrance test for MBBS and BDS admissions across government, private, deemed, AIIMS, and JIPMER institutes, as well as AYUSH programmes (BAMS, BHMS, BUMS, BSMS) and AFMC/select Nursing seats.',
            hi: 'NEET UG भारत के सरकारी, निजी, डीम्ड मेडिकल कॉलेजों, AIIMS और JIPMER में MBBS, BDS तथा AYUSH (BAMS, BHMS, BUMS, BSMS) पाठ्यक्रमों में प्रवेश के लिए एकल राष्ट्रीय परीक्षा है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Buying heavy outside Biology modules before mastering every diagram, caption, and line of NCERT Class 11–12 Biology.', hi: 'कक्षा 11–12 की NCERT जीव विज्ञान के प्रत्येक चित्र व पंक्ति को पक्का किए बिना अतिरिक्त कोचिंग मॉड्यूल पढ़ना।' },
      { en: 'Delaying OMR bubbling practice until the final week — bubbling errors waste hard-earned marks.', hi: 'OMR शीट भरने का अभ्यास अंतिम सप्ताह तक टालना।' },
    ],
    definitions: [
      { term: { en: 'AIQ (All India Quota)', hi: 'अखिल भारतीय कोटा (AIQ)' }, meaning: { en: '15% of government medical seats in states plus 100% seats in AIIMS, JIPMER, BHU, AMU, and Central Universities filled by MCC.', hi: 'राज्यों के सरकारी कॉलेजों की 15% सीटें और AIIMS/JIPMER की 100% सीटें जिनकी काउंसलिंग MCC करता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-ov-q1',
        prompt: { en: 'What percentage of total marks in NEET UG comes from Biology (Botany + Zoology)?', hi: 'NEET UG के कुल अंकों में जीव विज्ञान (वनस्पति + जंतु) का कितना हिस्सा होता है?' },
        options: [
          { en: '25%', hi: '25%' },
          { en: '33%', hi: '33%' },
          { en: '50% (360 out of 720)', hi: '50% (720 में से 360)' },
          { en: '66%', hi: '66%' },
        ],
        correctIndex: 2,
        explanation: { en: 'Botany (45 Q, 180 M) and Zoology (45 Q, 180 M) together account for 360 out of 720 marks (50%).', hi: 'वनस्पति (180 अंक) और जंतु विज्ञान (180 अंक) मिलकर 720 में से 360 अंक (50%) बनाते हैं।' },
        distractorNote: { en: 'Physics and Chemistry each contribute 25% (180 marks).', hi: 'भौतिकी और रसायन विज्ञान प्रत्येक 25% (180 अंक) रखते हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Read NCERT Biology Class 11 & 12 at least 4–5 times including summary boxes and diagrams.', hi: 'NCERT जीव विज्ञान के सारांश बॉक्स और चित्रों सहित कम से कम 4–5 बार दोहराएँ।' },
      { en: 'Confirm your state domicile rules early for 85% State Quota counselling.', hi: '85% राज्य कोटा काउंसलिंग के लिए अपने राज्य के निवास नियम पहले जांच लें।' },
    ],
    faqs: [
      { question: { en: 'Is NEET UG conducted online or offline?', hi: 'क्या NEET UG ऑनलाइन होती है या ऑफ़लाइन?' }, answer: { en: 'NEET UG is conducted offline in pen-and-paper OMR mode in 13 languages including English and Hindi.', hi: 'NEET UG ऑफ़लाइन पेन-पेपर (OMR) माध्यम में अंग्रेज़ी और हिंदी सहित 13 भाषाओं में होती है।' } },
    ],
    relatedSlugs: ['eligibility', 'syllabus', 'exam-pattern', 'preparation-strategy'],
  },
  {
    slug: 'eligibility',
    blogId: 'NEET-02',
    order: 2,
    shortLabel: { en: 'Eligibility', hi: 'पात्रता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'neet ug eligibility criteria',
    seoTitle: 'NEET UG Eligibility Criteria: PCB %, Minimum Age & Attempts | SatyaRaj ONE',
    metaDescription: 'Official NMC & NTA NEET UG eligibility rules: minimum 17 years age, no upper age limit, unlimited attempts, and category-wise PCB percentage.',
    h1: { en: 'NEET UG Eligibility Criteria: Age, Attempts & PCB Percentage Rules', hi: 'NEET UG पात्रता मानदंड: आयु, प्रयास एवं PCB प्रतिशत नियम' },
    deck: { en: 'Everything Indian, NRI, and OCI aspirants need to know about NMC’s updated NEET UG eligibility framework.', hi: 'भारतीय, NRI और OCI अभ्यर्थियों के लिए NMC के नवीनतम NEET UG पात्रता नियम।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Minimum Age', hi: 'न्यूनतम आयु' }, value: { en: '17 yrs by 31 Dec of admission yr', hi: 'प्रवेश वर्ष की 31 दिसम्बर तक 17 वर्ष' } },
      { label: { en: 'Upper Age / Attempts', hi: 'अधिकतम आयु / प्रयास' }, value: { en: 'No upper limit · Unlimited', hi: 'कोई ऊपरी सीमा नहीं · असीमित' } },
      { label: { en: 'PCB Aggregate (UR)', hi: 'PCB अंक (सामान्य)' }, value: { en: '50% (40% SC/ST/OBC)', hi: '50% (SC/ST/OBC: 40%)' } },
    ],
    sections: [
      {
        id: 'pcb-rules',
        heading: { en: 'Class 12 Subject & Minimum Percentage Matrix', hi: 'कक्षा 12 विषय एवं न्यूनतम प्रतिशत' },
        paragraphs: [
          { en: 'Candidates must have passed (or be appearing in) Class 12 with Physics, Chemistry, Biology/Biotechnology, and English individually. Note that the minimum aggregate applies to Physics, Chemistry, and Biology/Biotechnology taken together.', hi: 'छात्र को भौतिकी, रसायन, जीव विज्ञान/बायोटेक्नोलॉजी और अंग्रेज़ी प्रत्येक विषय में उत्तीर्ण होना आवश्यक है। प्रतिशत मानदंड PCB के योग पर लागू होता है।' },
        ],
        table: {
          caption: { en: 'Category-wise minimum PCB aggregate in Class 12', hi: 'श्रेणीवार न्यूनतम PCB प्रतिशत' },
          headers: [{ en: 'Category', hi: 'श्रेणी' }, { en: 'Min. PCB Aggregate', hi: 'न्यूनतम PCB प्रतिशत' }],
          rows: [
            [{ en: 'General / EWS', hi: 'सामान्य / EWS' }, { en: '50%', hi: '50%' }],
            [{ en: 'OBC (NCL) / SC / ST', hi: 'OBC (NCL) / SC / ST' }, { en: '40%', hi: '40%' }],
            [{ en: 'General-PwBD', hi: 'सामान्य-PwBD' }, { en: '45%', hi: '45%' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Using overall 5-subject percentage instead of calculating PCB-only aggregate.', hi: '5 विषयों का कुल प्रतिशत देखना जबकि पात्रता केवल PCB योग से तय होती है।' },
    ],
    definitions: [
      { term: { en: 'NMC (National Medical Commission)', hi: 'राष्ट्रीय आयुर्विज्ञान आयोग (NMC)' }, meaning: { en: 'Statutory regulator setting MBBS admission rules, age criteria, and medical education standards in India.', hi: 'भारत में MBBS प्रवेश नियम और चिकित्सा शिक्षा मानक तय करने वाली सर्वोच्च संस्था।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-el-q1',
        prompt: { en: 'What is the maximum upper age limit and attempt cap for NEET UG as per NMC rules?', hi: 'NMC नियमों के अनुसार NEET UG में अधिकतम आयु सीमा और प्रयास संख्या क्या है?' },
        options: [
          { en: '25 years, 3 attempts', hi: '25 वर्ष, 3 प्रयास' },
          { en: 'No upper age limit and no attempt cap', hi: 'कोई ऊपरी आयु सीमा व प्रयास सीमा नहीं' },
          { en: '22 years, 2 attempts', hi: '22 वर्ष, 2 प्रयास' },
          { en: '30 years, 5 attempts', hi: '30 वर्ष, 5 प्रयास' },
        ],
        correctIndex: 1,
        explanation: { en: 'NMC removed the upper age limit and attempt cap for NEET UG; only the minimum age of 17 years applies.', hi: 'NMC ने अधिकतम आयु सीमा और प्रयास सीमा हटा दी है; केवल न्यूनतम 17 वर्ष की शर्त लागू है।' },
        distractorNote: { en: 'Earlier 25-year and 3-attempt proposals were officially withdrawn.', hi: '25 वर्ष व 3 प्रयास वाले पुराने प्रस्ताव निरस्त किए जा चुके हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Verify you will complete 17 years of age on or before 31 December of the admission year.', hi: 'पुष्टि करें कि प्रवेश वर्ष की 31 दिसम्बर तक आपकी आयु 17 वर्ष पूर्ण हो रही है।' },
    ],
    faqs: [
      { question: { en: 'Can additional-subject Biology students take NEET UG?', hi: 'क्या अतिरिक्त विषय के रूप में जीव विज्ञान लेने वाले छात्र पात्र हैं?' }, answer: { en: 'Per NMC Public Notice, candidates who cleared Biology/Biotechnology as an additional subject from a recognized board are eligible subject to the current-cycle bulletin rules.', hi: 'NMC सार्वजनिक सूचना के अनुसार मान्यता प्राप्त बोर्ड से अतिरिक्त विषय के रूप में जीव विज्ञान उत्तीर्ण छात्र पात्रता नियमों के अंतर्गत आवेदन कर सकते हैं।' } },
    ],
    relatedSlugs: ['age-limit', 'qualification', 'exam-pattern', ''],
  },
  {
    slug: 'age-limit',
    blogId: 'NEET-03',
    order: 3,
    shortLabel: { en: 'Age Limit', hi: 'आयु सीमा' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'neet ug age limit',
    seoTitle: 'NEET UG Age Limit: 17-Year Rule & No Upper Age Cap | SatyaRaj ONE',
    metaDescription: 'Check official NEET UG minimum age calculation (31 December rule) and confirmation that there is no upper age limit.',
    h1: { en: 'NEET UG Age Limit: Minimum 17 Years Rule & Upper Age Status', hi: 'NEET UG आयु सीमा: न्यूनतम 17 वर्ष नियम व ऊपरी सीमा की स्थिति' },
    deck: { en: 'Simple guide to checking your exact birth-date cutoff for NEET UG eligibility.', hi: 'NEET UG पात्रता के लिए अपनी सटीक जन्मतिथि कट-ऑफ जांचने की सरल मार्गदर्शिका।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Minimum Age', hi: 'न्यूनतम आयु' }, value: { en: '17 years (by 31 Dec)', hi: '17 वर्ष (31 दिसम्बर तक)' } },
      { label: { en: 'Upper Age Limit', hi: 'अधिकतम आयु' }, value: { en: 'None (removed by NMC)', hi: 'कोई सीमा नहीं' } },
    ],
    sections: [
      {
        id: 'dob-check',
        heading: { en: 'How the 31 December Minimum Age Rule Works', hi: '31 दिसम्बर न्यूनतम आयु नियम कैसे काम करता है' },
        paragraphs: [
          { en: 'You do not have to be 17 on the day of the exam itself — you must complete 17 years of age on or before 31 December of the year of admission to the first year of MBBS/BDS.', hi: 'परीक्षा के दिन 17 वर्ष होना आवश्यक नहीं है; प्रथम वर्ष के प्रवेश वर्ष की 31 दिसम्बर तक आपकी आयु 17 वर्ष पूर्ण होनी चाहिए।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Assuming you must turn 17 before the May exam date.', hi: 'यह मान लेना कि मई में परीक्षा के दिन ही 17 वर्ष पूरे होने चाहिए।' },
    ],
    definitions: [
      { term: { en: 'Year of Admission', hi: 'प्रवेश वर्ष' }, meaning: { en: 'The calendar year in which the academic MBBS/BDS batch starts following counselling.', hi: 'वह कैलेंडर वर्ष जिसमें काउंसलिंग के बाद MBBS/BDS कक्षाएँ शुरू होती हैं।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-age-q1',
        prompt: { en: 'By which date must a NEET UG candidate complete 17 years of age?', hi: 'NEET UG उम्मीदवार को किस तिथि तक 17 वर्ष पूरे करने चाहिए?' },
        options: [
          { en: '1 January of exam year', hi: 'परीक्षा वर्ष की 1 जनवरी' },
          { en: 'Day of the exam', hi: 'परीक्षा का दिन' },
          { en: '31 December of the year of admission', hi: 'प्रवेश वर्ष की 31 दिसम्बर' },
          { en: '1 August of exam year', hi: 'परीक्षा वर्ष की 1 अगस्त' },
        ],
        correctIndex: 2,
        explanation: { en: 'Official NMC/NTA rules require turning 17 on or before 31 December of the admission year.', hi: 'आधिकारिक नियमों के अनुसार प्रवेश वर्ष की 31 दिसम्बर तक 17 वर्ष पूरे होने चाहिए।' },
        distractorNote: { en: '1 August is used by UPSC CSE, not NEET UG.', hi: '1 अगस्त कट-ऑफ UPSC CSE में लागू होता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Confirm your Class 10 certificate DOB satisfies the 31 December rule.', hi: 'कक्षा 10 प्रमाण-पत्र की जन्मतिथि की पुष्टि करें।' },
    ],
    faqs: [
      { question: { en: 'Can a 28-year-old graduate take NEET UG?', hi: 'क्या 28 वर्षीय स्नातक NEET UG दे सकता है?' }, answer: { en: 'Yes, provided they meet the PCB and English Class 12 qualification requirements.', hi: 'हाँ, यदि वे कक्षा 12 की PCB और अंग्रेज़ी पात्रता पूरी करते हों।' } },
    ],
    relatedSlugs: ['eligibility', 'qualification', '', 'application-process'],
  },
  {
    slug: 'qualification',
    blogId: 'NEET-04',
    order: 4,
    shortLabel: { en: 'Qualification', hi: 'योग्यता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'neet ug educational qualification',
    seoTitle: 'NEET UG Educational Qualification: PCB, English, NIOS & Additional Biology | SatyaRaj ONE',
    metaDescription: 'Detailed guide to accepted boards (CBSE, State Boards, ICSE, NIOS) and qualifying code rules for NEET UG.',
    h1: { en: 'NEET UG Qualification: Accepted Boards & Qualifying Exam Codes', hi: 'NEET UG शैक्षणिक योग्यता: मान्य बोर्ड और योग्यता कोड' },
    deck: { en: 'Choose the right NTA Qualifying Examination Code (01–07) without confusion during online registration.', hi: 'ऑनलाइन आवेदन में सही योग्यता परीक्षा कोड (01–07) चुनने की स्पष्ट मार्गदर्शिका।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Code 01', hi: 'कोड 01' }, value: { en: 'Appearing in Class 12', hi: 'कक्षा 12 में शामिल छात्र' } },
      { label: { en: 'Code 02', hi: 'कोड 02' }, value: { en: 'Passed Class 12 (Droppers)', hi: 'कक्षा 12 उत्तीर्ण (ड्रॉपर)' } },
      { label: { en: 'Core Subjects', hi: 'अनिवार्य विषय' }, value: { en: 'Phy, Chem, Bio/Biotech, Eng', hi: 'भौतिकी, रसायन, जीव विज्ञान, अंग्रेज़ी' } },
    ],
    sections: [
      {
        id: 'codes-explained',
        heading: { en: 'Common Qualifying Codes Simplified', hi: 'प्रमुख योग्यता कोड का सरल अर्थ' },
        paragraphs: [
          { en: 'Students appearing in Class 12 select Code 01. Repeaters who have passed Class 12 from CBSE/ICSE/State Board select Code 02. Verify Codes 03–07 in the NTA Information Bulletin if you hold B.Sc., Pre-Medical, or foreign board credentials.', hi: 'कक्षा 12 दे रहे छात्र कोड 01 तथा उत्तीर्ण ड्रॉपर छात्र कोड 02 चुनते हैं। B.Sc./विदेशी बोर्ड के लिए कोड 03–07 की जाँच आधिकारिक बुलेटिन में करें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Forgetting English as a compulsory passing subject alongside PCB.', hi: 'PCB के साथ अंग्रेज़ी उत्तीर्ण होने की अनिवार्यता को भूल जाना।' },
    ],
    definitions: [
      { term: { en: 'Qualification Code', hi: 'योग्यता कोड' }, meaning: { en: 'Two-digit NTA registration code declaring your highest qualifying academic stage.', hi: 'आपकी शैक्षणिक स्थिति दर्शाने वाला NTA का दो-अंकीय आवेदन कोड।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-qual-q1',
        prompt: { en: 'Which NTA Qualifying Code do fresh students currently appearing in Class 12 Board exams select?', hi: 'वर्तमान में कक्षा 12 बोर्ड दे रहे छात्र कौन-सा कोड चुनते हैं?' },
        options: [
          { en: 'Code 01', hi: 'कोड 01' },
          { en: 'Code 02', hi: 'कोड 02' },
          { en: 'Code 05', hi: 'कोड 05' },
          { en: 'Code 07', hi: 'कोड 07' },
        ],
        correctIndex: 0,
        explanation: { en: 'Code 01 applies to candidates appearing in the Class 12 qualifying examination whose results are awaited.', hi: 'जिन छात्रों की कक्षा 12 परीक्षा का परिणाम प्रतीक्षित है, वे कोड 01 चुनते हैं।' },
        distractorNote: { en: 'Code 02 is for students who have already passed Class 12.', hi: 'कोड 02 कक्षा 12 उत्तीर्ण कर चुके छात्रों के लिए है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Confirm practical + theory passing status in Physics, Chemistry, and Biology.', hi: 'तीनों विज्ञान विषयों में लिखित व प्रायोगिक उत्तीर्णता सुनिश्चित करें।' },
    ],
    faqs: [
      { question: { en: 'Is PCMB required for NEET UG?', hi: 'क्या NEET UG के लिए PCMB अनिवार्य है?' }, answer: { en: 'No. Mathematics is NOT required; PCB + English satisfies NEET UG eligibility.', hi: 'नहीं। गणित अनिवार्य नहीं है; PCB + अंग्रेज़ी पर्याप्त है।' } },
    ],
    relatedSlugs: ['eligibility', 'syllabus', 'exam-pattern', ''],
  },
  {
    slug: 'syllabus',
    blogId: 'NEET-05',
    order: 5,
    shortLabel: { en: 'Syllabus', hi: 'सिलेबस' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 9,
    primaryKeyword: 'neet ug syllabus physics chemistry biology',
    seoTitle: 'NEET UG Syllabus (Physics, Chemistry & Biology — Updated NMC) | SatyaRaj ONE',
    metaDescription: 'Updated NMC-approved NEET UG syllabus aligned to NCERT Class 11 & 12 across Biology (Botany & Zoology), Chemistry, and Physics.',
    h1: { en: 'NEET UG Syllabus: Biology, Chemistry & Physics (Updated NMC)', hi: 'NEET UG सिलेबस: जीव विज्ञान, रसायन विज्ञान एवं भौतिकी (NMC)' },
    deck: { en: 'Unit-by-unit breakdown of the NMC rationalized syllabus anchored tightly to NCERT Classes 11 and 12.', hi: 'कक्षा 11 व 12 की NCERT पर आधारित NMC द्वारा स्वीकृत अद्यतन सिलेबस।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Biology Units', hi: 'जीव विज्ञान इकाइयाँ' }, value: { en: '10 Units (Class 11 & 12)', hi: '10 इकाइयाँ (11वीं व 12वीं)' } },
      { label: { en: 'Physics Units', hi: 'भौतिकी इकाइयाँ' }, value: { en: '20 Units (incl. Experimental)', hi: '20 इकाइयाँ' } },
      { label: { en: 'Chemistry Units', hi: 'रसायन इकाइयाँ' }, value: { en: '20 Units (Phys/Inorg/Org)', hi: '20 इकाइयाँ' } },
    ],
    diagramKind: 'neet-pattern',
    sections: [
      {
        id: 'pcb-syllabus',
        heading: { en: 'Highest-Yield Chapters Across PCB', hi: 'PCB में सर्वाधिक महत्वपूर्ण अध्याय' },
        paragraphs: [
          { en: 'In Biology, Genetics, Biotechnology, Human Physiology, Cell Biology, Ecology, and Reproduction routinely drive a massive portion of the 360 marks.', hi: 'जीव विज्ञान में आनुवंशिकी, जैव प्रौद्योगिकी, मानव शरीरक्रिया विज्ञान, कोशिका विज्ञान, पारिस्थितिकी और जनन सर्वाधिक अंक दिलाते हैं।' },
        ],
        table: {
          caption: { en: 'Core high-weightage NEET UG units', hi: 'NEET UG उच्च-वेटेज इकाइयाँ' },
          headers: [{ en: 'Subject', hi: 'विषय' }, { en: 'High-Yield Units', hi: 'प्रमुख इकाइयाँ' }],
          rows: [
            [{ en: 'Biology', hi: 'जीव विज्ञान' }, { en: 'Human Reproduction, Genetics & Molecular Basis, Biotech, Human Physiology, Cell Cycle, Ecology, Plant Physiology', hi: 'मानव जनन, आनुवंशिकी, जैव प्रौद्योगिकी, मानव शरीरक्रिया, कोशिका चक्र, पारिस्थितिकी' }],
            [{ en: 'Chemistry', hi: 'रसायन विज्ञान' }, { en: 'Equilibrium, Thermodynamics, Chemical Bonding, Coordination Compounds, GOC, Aldehydes/Ketones, Biomolecules', hi: 'साम्यावस्था, ऊष्मागतिकी, रासायनिक आबंधन, उपसहसंयोजन यौगिक, GOC, जैव-अणु' }],
            [{ en: 'Physics', hi: 'भौतिक विज्ञान' }, { en: 'Electrostatics, Current Electricity, Optics, Modern Physics, Semiconductors, Magnetism, Laws of Motion', hi: 'स्थिरवैद्युतिकी, धारा विद्युत, प्रकाशिकी, आधुनिक भौतिकी, अर्धचालक, चुंबकत्व' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Ignoring Statement-based and Assertion-Reason traps straight out of NCERT footnotes and tables.', hi: 'NCERT की सारणियों और टिप्पणियों से बने Assertion-Reason प्रश्नों की अनदेखी करना।' },
    ],
    definitions: [
      { term: { en: 'Assertion-Reason MCQ', hi: 'कथन-कारण (Assertion-Reason)' }, meaning: { en: 'Format testing whether Reason (R) both is true AND accurately explains Assertion (A).', hi: 'ऐसा प्रश्न जो जाँचता है कि क्या कारण (R) सत्य है और अभिकथन (A) की सही व्याख्या करता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-syl-q1',
        prompt: { en: 'Which textbook series forms the primary authoritative source for NEET UG Biology?', hi: 'NEET UG जीव विज्ञान के लिए सबसे प्रामाणिक प्राथमिक स्रोत कौन-सा है?' },
        options: [
          { en: 'NCERT Class 11 & 12 Biology', hi: 'NCERT कक्षा 11 व 12 जीव विज्ञान' },
          { en: 'Graduate medical journals', hi: 'मेडिकल शोध पत्रिकाएँ' },
          { en: 'Random quiz blogs', hi: 'अनौपचारिक क्विज़ ब्लॉग' },
          { en: 'Class 8 Science only', hi: 'केवल कक्षा 8 विज्ञान' },
        ],
        correctIndex: 0,
        explanation: { en: 'Nearly every NEET UG Biology question maps directly to NCERT Class 11 and 12 text, diagrams, and tables.', hi: 'NEET UG जीव विज्ञान के अधिकांश प्रश्न सीधे कक्षा 11–12 की NCERT पर आधारित होते हैं।' },
        distractorNote: { en: 'Graduate journals exceed the syllabus and waste crucial revision time.', hi: 'उच्च स्तरीय शोध पत्रिकाएँ सिलेबस से बाहर हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Highlight every "only", "except", scientific name, and enzyme listed in NCERT Biology.', hi: 'NCERT में दिए सभी वैज्ञानिक नाम, एंज़ाइम और अपवाद रेखांकित करें।' },
    ],
    faqs: [
      { question: { en: 'Is the NMC NEET syllabus updated?', hi: 'क्या NMC NEET सिलेबस संशोधित है?' }, answer: { en: 'Yes, always download the latest official syllabus notice from nmc.org.in or neet.nta.nic.in.', hi: 'हाँ, नवीनतम आधिकारिक सिलेबस सदैव nmc.org.in या neet.nta.nic.in से ही देखें।' } },
    ],
    relatedSlugs: ['exam-pattern', 'preparation-strategy', 'pyq-analysis', ''],
  },
  {
    slug: 'exam-pattern',
    blogId: 'NEET-06',
    order: 6,
    shortLabel: { en: 'Exam Pattern', hi: 'परीक्षा पैटर्न' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'neet ug exam pattern 720 marks',
    seoTitle: 'NEET UG Exam Pattern (180 Questions, 180 Minutes, 720 Marks) | SatyaRaj ONE',
    metaDescription: 'Updated NEET UG exam pattern: 180 compulsory questions (45 each in Physics, Chemistry, Botany, Zoology), 180 min duration, +4/−1 marking.',
    h1: { en: 'NEET UG Exam Pattern, 180-Question Structure & Marking Scheme', hi: 'NEET UG परीक्षा पैटर्न, 180 प्रश्न संरचना एवं अंक योजना' },
    deck: { en: 'Complete breakdown of the restored 180 compulsory questions and 3-hour (180-minute) OMR exam format.', hi: 'पुनर्स्थापित 180 अनिवार्य प्रश्नों और 180 मिनट के OMR परीक्षा पैटर्न का सटीक विवरण।' },
    officialSources: NEET_SRC,
    quickFacts: [
      { label: { en: 'Total Questions', hi: 'कुल प्रश्न' }, value: { en: '180 (All compulsory)', hi: '180 (सभी अनिवार्य)' } },
      { label: { en: 'Duration', hi: 'समयावधि' }, value: { en: '180 minutes (3 hours)', hi: '180 मिनट (3 घंटे)' } },
      { label: { en: 'Marking Scheme', hi: 'अंक योजना' }, value: { en: '+4 Correct | −1 Wrong', hi: '+4 सही | −1 गलत' } },
    ],
    diagramKind: 'neet-pattern',
    sections: [
      {
        id: 'updated-180-pattern',
        heading: { en: 'Updated Mandatory 180-Question Format', hi: 'नया अनिवार्य 180-प्रश्न प्रारूप' },
        paragraphs: [
          { en: 'NTA restored the streamlined 180-question, 180-minute pattern with zero optional Section B choices: 45 Physics, 45 Chemistry, 45 Botany, and 45 Zoology questions — all compulsory. Every correct answer earns +4 marks and every incorrect answer loses −1 mark.', hi: 'NTA ने बिना वैकल्पिक सेक्शन-B के 180 अनिवार्य प्रश्नों व 180 मिनट का पैटर्न लागू किया है: भौतिकी, रसायन, वनस्पति व जंतु प्रत्येक से 45 अनिवार्य प्रश्न। सही उत्तर पर +4 व गलत पर −1 अंक।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Pacing mocks for the older 200-minute format instead of practicing strict 180-minute (1 min/question) speed.', hi: 'पुराने 200 मिनट के अनुसार अभ्यास करना जबकि वास्तविक परीक्षा 180 मिनट की है।' },
    ],
    definitions: [
      { term: { en: 'Double-Bubbling', hi: 'डबल बबलिंग' }, meaning: { en: 'Marking two circles for one question on OMR — scored strictly as invalid/negative.', hi: 'एक प्रश्न पर दो गोले भर देना, जिसे गलत या अमान्य माना जाता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'neet-pat-q1',
        prompt: { en: 'Under the updated 180-question NEET UG pattern, how many minutes do candidates get in total?', hi: 'नए 180-प्रश्न NEET UG पैटर्न में कुल कितना समय मिलता है?' },
        options: [
          { en: '150 minutes', hi: '150 मिनट' },
          { en: '180 minutes (3 hours)', hi: '180 मिनट (3 घंटे)' },
          { en: '200 minutes', hi: '200 मिनट' },
          { en: '240 minutes', hi: '240 मिनट' },
        ],
        correctIndex: 1,
        explanation: { en: '180 compulsory questions are answered in 180 minutes (3 hours).', hi: '180 अनिवार्य प्रश्न हल करने हेतु कुल 180 मिनट (3 घंटे) मिलते हैं।' },
        distractorNote: { en: '200 minutes was part of the older temporary COVID-era optional Section B format.', hi: '200 मिनट पुराना अस्थायी पैटर्न था।' },
      },
    ],
    revisionChecklist: [
      { en: 'Reserve the last 15 minutes of every mock purely for calm OMR bubble checking.', hi: 'हर मॉक के अंतिम 15 मिनट OMR जाँच के लिए आरक्षित रखें।' },
    ],
    faqs: [
      { question: { en: 'Is Biology split into Botany and Zoology?', hi: 'क्या जीव विज्ञान वनस्पति व जंतु में बँटा है?' }, answer: { en: 'Yes, 45 compulsory questions from Botany (180 marks) and 45 from Zoology (180 marks).', hi: 'हाँ, वनस्पति से 45 और जंतु विज्ञान से 45 अनिवार्य प्रश्न पूछे जाते हैं।' } },
    ],
    relatedSlugs: ['syllabus', 'preparation-strategy', 'selection-process', ''],
  },
];
