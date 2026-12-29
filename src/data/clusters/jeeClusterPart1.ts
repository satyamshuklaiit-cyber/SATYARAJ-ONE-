import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const JEE_SRC = [
  { label: 'jeemain.nta.nic.in', url: 'https://jeemain.nta.nic.in' },
  { label: 'jeeadv.ac.in', url: 'https://jeeadv.ac.in' },
];

export const JEE_CLUSTER_PART_1: ExamClusterArticle[] = [
  {
    slug: '',
    blogId: 'JEE-01',
    order: 1,
    shortLabel: { en: 'Overview', hi: 'परिचय' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'what is jee main exam',
    seoTitle: 'JEE Main Complete Guide: Pattern, Eligibility, Syllabus & IIT/NIT Pathway | SatyaRaj ONE',
    metaDescription: 'Complete bilingual guide to JEE Main (B.E./B.Tech, B.Arch, B.Plan): eligibility, 2 sessions, 300-mark pattern, JoSAA admission, and JEE Advanced link.',
    h1: { en: 'JEE Main Complete Guide: Engineering Admissions, Sessions & Pattern', hi: 'JEE Main संपूर्ण गाइड: इंजीनियरिंग प्रवेश, सत्र और परीक्षा पैटर्न' },
    deck: { en: 'Understand how NTA’s JEE Main opens admissions to NITs, IIITs, and GFTIs and serves as the qualifying gateway to JEE Advanced (IITs).', hi: 'जानें कि NTA की JEE Main परीक्षा NIT, IIIT व GFTI में प्रवेश कैसे दिलाती है और IIT (JEE Advanced) का द्वार कैसे खोलती है।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Conducting Body', hi: 'संचालन संस्था' }, value: { en: 'NTA (jeemain.nta.nic.in)', hi: 'राष्ट्रीय परीक्षा एजेंसी (NTA)' } },
      { label: { en: 'Frequency', hi: 'आयोजन सत्र' }, value: { en: '2 Sessions / year', hi: 'वर्ष में 2 सत्र' } },
      { label: { en: 'Paper 1 Pattern', hi: 'पेपर-1 पैटर्न' }, value: { en: '75 Q · 300 M · 180 min', hi: '75 प्रश्न · 300 अंक · 180 मिनट' } },
      { label: { en: 'Mode', hi: 'माध्यम' }, value: { en: 'Computer-Based Test (CBT)', hi: 'कंप्यूटर आधारित (CBT)' } },
    ],
    diagramKind: 'jee-pathway',
    sections: [
      {
        id: 'what-is-jee-main',
        heading: { en: 'What Is JEE Main & Why Are There Two Sessions?', hi: 'JEE Main क्या है और इसमें दो सत्र क्यों होते हैं?' },
        paragraphs: [
          {
            en: 'Joint Entrance Examination (Main) is India’s national undergraduate engineering entrance examination conducted by the National Testing Agency (NTA). Paper 1 admits students to B.E./B.Tech programmes at NITs, IIITs, and CFTIs/GFTIs through JoSAA counselling.',
            hi: 'संयुक्त प्रवेश परीक्षा (Main) NTA द्वारा आयोजित राष्ट्रीय इंजीनियरिंग प्रवेश परीक्षा है। पेपर-1 के माध्यम से JoSAA काउंसलिंग द्वारा NIT, IIIT व GFTI के B.E./B.Tech पाठ्यक्रमों में प्रवेश मिलता है।',
          },
          {
            en: 'Candidates may appear in Session 1, Session 2, or both. When a student writes both sessions, the higher of the two NTA percentile scores is used for the All India Rank (AIR).',
            hi: 'उम्मीदवार सत्र-1, सत्र-2 या दोनों में शामिल हो सकते हैं। दोनों सत्र देने पर सर्वश्रेष्ठ NTA पर्सेंटाइल स्कोर अंतिम रैंक के लिए माना जाता है।',
          },
        ],
      },
      {
        id: 'papers-overview',
        heading: { en: 'Papers Offered Under JEE Main', hi: 'JEE Main के अंतर्गत प्रमुख पेपर' },
        paragraphs: [
          { en: 'Choose the paper matching your target degree during online registration.', hi: 'आवेदन करते समय अपने लक्ष्य पाठ्यक्रम के अनुसार पेपर चुनें।' },
        ],
        table: {
          caption: { en: 'JEE Main Paper 1, 2A & 2B overview', hi: 'JEE Main पेपर 1, 2A व 2B विवरण' },
          headers: [
            { en: 'Paper', hi: 'पेपर' },
            { en: 'Target Degree', hi: 'लक्ष्य पाठ्यक्रम' },
            { en: 'Subjects Tested', hi: 'परीक्षित विषय' },
          ],
          rows: [
            [{ en: 'Paper 1', hi: 'पेपर 1' }, { en: 'B.E. / B.Tech', hi: 'B.E. / B.Tech' }, { en: 'Physics, Chemistry, Mathematics', hi: 'भौतिकी, रसायन, गणित' }],
            [{ en: 'Paper 2A', hi: 'पेपर 2A' }, { en: 'B.Arch', hi: 'B.Arch' }, { en: 'Mathematics, Aptitude, Drawing', hi: 'गणित, एप्टीट्यूड, ड्राइंग' }],
            [{ en: 'Paper 2B', hi: 'पेपर 2B' }, { en: 'B.Planning', hi: 'B.Planning' }, { en: 'Mathematics, Aptitude, Planning', hi: 'गणित, एप्टीट्यूड, प्लानिंग' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Skipping Session 1 hoping to peak only in Session 2 — Session 1 gives real CBT calibration with zero downside.', hi: 'केवल सत्र-2 देने की सोच से सत्र-1 छोड़ देना — सत्र-1 बिना नुकसान के वास्तविक CBT अनुभव देता है।' },
      { en: 'Ignoring Class 11 NCERT chapters while preparing only Class 12 Boards.', hi: 'केवल कक्षा 12 बोर्ड पर ध्यान देकर कक्षा 11 की NCERT नींव छोड़ देना।' },
    ],
    definitions: [
      { term: { en: 'NTA Percentile Score', hi: 'NTA पर्सेंटाइल स्कोर' }, meaning: { en: 'Normalized relative score showing the percentage of candidates scoring equal to or below you in a shift.', hi: 'सामान्यीकृत स्कोर जो दर्शाता है कि आपकी शिफ्ट में कितने प्रतिशत छात्र आपसे बराबर या कम अंक लाए।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-ov-q1',
        prompt: { en: 'If a candidate appears in both Session 1 and Session 2 of JEE Main, which score determines their final rank?', hi: 'दोनों सत्र देने पर अंतिम रैंक किस स्कोर से तय होती है?' },
        options: [
          { en: 'Average of both sessions', hi: 'दोनों सत्रों का औसत' },
          { en: 'Session 2 score only', hi: 'केवल सत्र-2 का स्कोर' },
          { en: 'Best (highest) of the two NTA scores', hi: 'दोनों में से सर्वश्रेष्ठ (उच्चतम) NTA स्कोर' },
          { en: 'Sum of both sessions', hi: 'दोनों सत्रों का योग' },
        ],
        correctIndex: 2,
        explanation: { en: 'NTA always selects the better of the two session percentile scores to compile the final rank list.', hi: 'अंतिम रैंक सूची के लिए NTA दोनों सत्रों में से उच्चतम स्कोर चुनता है।' },
        distractorNote: { en: 'Scores are never averaged, summed, or restricted to Session 2 alone.', hi: 'स्कोर न तो जोड़े जाते हैं और न ही औसत निकाले जाते हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Download the latest rationalized JEE Main syllabus PDF from jeemain.nta.nic.in.', hi: 'jeemain.nta.nic.in से नवीनतम JEE Main सिलेबस PDF डाउनलोड करें।' },
      { en: 'Pair Session 1 prep cleanly with Class 12 Board practicals and pre-boards.', hi: 'सत्र-1 की तैयारी को कक्षा 12 प्री-बोर्ड व प्रैक्टिकल के साथ संतुलित करें।' },
    ],
    faqs: [
      { question: { en: 'Can I enter IIT directly through JEE Main?', hi: 'क्या JEE Main से सीधे IIT में प्रवेश मिलता है?' }, answer: { en: 'No. JEE Main qualifies the top ~2.5 lakh candidates to write JEE Advanced, which controls IIT B.Tech admissions.', hi: 'नहीं। JEE Main के शीर्ष ~2.5 लाख छात्र JEE Advanced देने योग्य होते हैं, जिससे IIT प्रवेश मिलता है।' } },
    ],
    relatedSlugs: ['eligibility', 'syllabus', 'exam-pattern', 'preparation-strategy'],
  },
  {
    slug: 'eligibility',
    blogId: 'JEE-02',
    order: 2,
    shortLabel: { en: 'Eligibility', hi: 'पात्रता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'jee main eligibility criteria',
    seoTitle: 'JEE Main Eligibility Criteria: Attempts, Passing Year & 75% Board Rule | SatyaRaj ONE',
    metaDescription: 'Check official JEE Main eligibility rules: no upper age bar, 3 consecutive years of attempts, Class 12 subjects, and 75% admission criterion.',
    h1: { en: 'JEE Main Eligibility Criteria: Attempts, Subjects & 75% Criterion', hi: 'JEE Main पात्रता मानदंड: प्रयास, विषय और 75% बोर्ड नियम' },
    deck: { en: 'Understand the crucial difference between eligibility to WRITE JEE Main and the 75% / Top 20 percentile rule required for NIT/IIIT/IIT ADMISSION.', hi: 'JEE Main परीक्षा देने की पात्रता और NIT/IIIT/IIT में प्रवेश के लिए आवश्यक 75% / शीर्ष 20 पर्सेंटाइल नियम का अंतर समझें।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Upper Age Limit', hi: 'अधिकतम आयु सीमा' }, value: { en: 'No age bar for JEE Main', hi: 'कोई आयु सीमा नहीं' } },
      { label: { en: 'Attempts Window', hi: 'प्रयास अवधि' }, value: { en: '3 consecutive years', hi: 'लगातार 3 वर्ष (6 सत्र)' } },
      { label: { en: 'NIT/IIIT/IIT Rule', hi: 'NIT/IIIT/IIT नियम' }, value: { en: '75% (65% SC/ST) or Top 20%', hi: '75% (SC/ST 65%) या शीर्ष 20%' } },
    ],
    sections: [
      {
        id: 'writing-vs-admission',
        heading: { en: 'Exam Eligibility vs Admission Eligibility', hi: 'परीक्षा पात्रता बनाम प्रवेश पात्रता' },
        paragraphs: [
          {
            en: 'To appear in JEE Main, there is NO minimum percentage requirement in Class 12 Boards. However, to take admission to NITs, IIITs, and CFTIs via JoSAA (and for IITs via JEE Advanced), candidates must generally score 75% aggregate (65% for SC/ST) in Class 12 or be in the Top 20 percentile of their respective Board.',
            hi: 'JEE Main परीक्षा देने के लिए कक्षा 12 में कोई न्यूनतम प्रतिशत सीमा नहीं है। परंतु JoSAA के माध्यम से NIT, IIIT व GFTI (तथा IIT) में प्रवेश के लिए कक्षा 12 में 75% (SC/ST के लिए 65%) अथवा अपने बोर्ड के शीर्ष 20 पर्सेंटाइल में होना आवश्यक है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Forgetting to register for required Board subjects (Physics + Mathematics + one qualifying subject such as Chemistry/Biotech/Biology/CS/Vocational).', hi: 'भौतिकी व गणित के साथ आवश्यक तीसरे विषय की जांच न करना।' },
    ],
    definitions: [
      { term: { en: 'Top 20 Percentile', hi: 'शीर्ष 20 पर्सेंटाइल' }, meaning: { en: 'Alternative Board-wise cutoff published for students whose Board grading curves are stricter than 75%.', hi: 'उन छात्रों के लिए वैकल्पिक मानदंड जिनके राज्य बोर्ड में 75% से कम पर शीर्ष 20% कटऑफ बनती है।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-el-q1',
        prompt: { en: 'For how many consecutive years after passing Class 12 can a student appear in JEE Main?', hi: 'कक्षा 12 उत्तीर्ण करने के बाद छात्र लगातार कितने वर्षों तक JEE Main दे सकता है?' },
        options: [
          { en: '2 consecutive years', hi: 'लगातार 2 वर्ष' },
          { en: '3 consecutive years (passing year + next 2 years)', hi: 'लगातार 3 वर्ष (उत्तीर्ण वर्ष + अगले 2 वर्ष)' },
          { en: '5 consecutive years', hi: 'लगातार 5 वर्ष' },
          { en: 'Unlimited years', hi: 'असीमित वर्ष' },
        ],
        correctIndex: 1,
        explanation: { en: 'Students can write JEE Main in the year of passing Class 12 and the two subsequent consecutive years.', hi: 'छात्र कक्षा 12 उत्तीर्ण होने के वर्ष और उसके अगले दो लगातार वर्षों तक JEE Main दे सकते हैं।' },
        distractorNote: { en: 'JEE Advanced allows only 2 consecutive years, whereas JEE Main allows 3.', hi: 'JEE Advanced लगातार 2 वर्ष मान्य है, जबकि JEE Main 3 वर्ष।' },
      },
    ],
    revisionChecklist: [
      { en: 'Check JoSAA’s official Top 20 percentile cutoff list if you are below 75% in a State Board.', hi: 'यदि राज्य बोर्ड में 75% से कम हों तो JoSAA की शीर्ष 20 पर्सेंटाइल सूची देखें।' },
    ],
    faqs: [
      { question: { en: 'Can NIOS students appear for JEE Main?', hi: 'क्या NIOS छात्र JEE Main दे सकते हैं?' }, answer: { en: 'Yes, NIOS Class 12 students with PCM are eligible subject to the passing-year and admission criteria.', hi: 'हाँ, PCM विषय वाले NIOS छात्र पात्रता नियमों के अंतर्गत आवेदन कर सकते हैं।' } },
    ],
    relatedSlugs: ['age-limit', 'qualification', 'exam-pattern', ''],
  },
  {
    slug: 'age-limit',
    blogId: 'JEE-03',
    order: 3,
    shortLabel: { en: 'Age Limit', hi: 'आयु सीमा' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'jee main age limit',
    seoTitle: 'JEE Main Age Limit & Class 12 Passing-Year Rule | SatyaRaj ONE',
    metaDescription: 'Official NTA rule on JEE Main age limit: no upper or lower age restriction, only 3 consecutive Class 12 passing years apply.',
    h1: { en: 'JEE Main Age Limit: Official NTA & JoSAA Institute Rules', hi: 'JEE Main आयु सीमा: आधिकारिक NTA एवं संस्थान नियम' },
    deck: { en: 'Clear clarification on age requirements for both JEE Main and participating engineering institutes.', hi: 'JEE Main और सहभागी इंजीनियरिंग संस्थानों में आयु सीमा से जुड़े सटीक नियम।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'JEE Main Age Limit', hi: 'JEE Main आयु सीमा' }, value: { en: 'None (No age bar)', hi: 'कोई आयु सीमा नहीं' } },
      { label: { en: 'Year Restriction', hi: 'वर्ष सीमा' }, value: { en: 'Passing year + 2 next yrs', hi: 'उत्तीर्ण वर्ष + अगले 2 वर्ष' } },
    ],
    sections: [
      {
        id: 'age-clarification',
        heading: { en: 'Why Year of Passing Matters More Than Age', hi: 'आयु से अधिक उत्तीर्ण वर्ष क्यों महत्वपूर्ण है' },
        paragraphs: [
          {
            en: 'For appearing in JEE Main, NTA imposes no age limit whatsoever. However, you must satisfy the 3-consecutive-year Class 12 rule and any age clause specified by individual participating institutes during JoSAA counselling.',
            hi: 'JEE Main परीक्षा देने के लिए NTA ने कोई आयु सीमा निर्धारित नहीं की है, किंतु कक्षा 12 उत्तीर्ण करने की 3 लगातार वर्षों की सीमा लागू होती है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Confusing JEE Advanced’s stricter age rules with JEE Main — always check the jeeadv.ac.in Information Brochure separately.', hi: 'JEE Advanced के आयु नियम को JEE Main का नियम मान लेना — हमेशा दोनों के अलग ब्रोशर जांचें।' },
    ],
    definitions: [
      { term: { en: 'Consecutive Year Cap', hi: 'लगातार वर्ष सीमा' }, meaning: { en: 'Eligibility tied to calendar years of Class 12 passing rather than number of individual sessions attended.', hi: 'सत्रों की संख्या के बजाय कक्षा 12 उत्तीर्ण करने के कैलेंडर वर्षों से जुड़ी पात्रता।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-age-q1',
        prompt: { en: 'What is NTA’s official age limit to appear in JEE Main?', hi: 'JEE Main में शामिल होने के लिए NTA की आधिकारिक आयु सीमा क्या है?' },
        options: [
          { en: 'No age limit', hi: 'कोई आयु सीमा नहीं' },
          { en: 'Minimum 18, maximum 21', hi: 'न्यूनतम 18, अधिकतम 21' },
          { en: 'Maximum 20 years', hi: 'अधिकतम 20 वर्ष' },
          { en: 'Maximum 22 years', hi: 'अधिकतम 22 वर्ष' },
        ],
        correctIndex: 0,
        explanation: { en: 'NTA has no age bar for JEE Main; only the Class 12 passing-year window applies.', hi: 'JEE Main के लिए NTA की कोई आयु सीमा नहीं है; केवल उत्तीर्ण वर्ष सीमा लागू होती है।' },
        distractorNote: { en: 'No minimum 18 or maximum 20/22 cap exists in JEE Main.', hi: 'JEE Main में 18 या 20/22 वर्ष की सीमा नहीं है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Verify your Class 12 passing year against the 3-year window in the official JEE Main bulletin.', hi: 'आधिकारिक बुलेटिन में अपनी कक्षा 12 उत्तीर्ण वर्ष सीमा की पुष्टि करें।' },
    ],
    faqs: [
      { question: { en: 'Can a 16-year-old passing Class 12 take JEE Main?', hi: 'क्या 16 वर्ष की आयु में कक्षा 12 उत्तीर्ण छात्र JEE Main दे सकता है?' }, answer: { en: 'Yes, there is no minimum age bar as long as you are appearing in or have passed Class 12.', hi: 'हाँ, कक्षा 12 में शामिल या उत्तीर्ण छात्र के लिए कोई न्यूनतम आयु सीमा नहीं है।' } },
    ],
    relatedSlugs: ['eligibility', 'qualification', '', 'application-process'],
  },
  {
    slug: 'qualification',
    blogId: 'JEE-04',
    order: 4,
    shortLabel: { en: 'Qualification', hi: 'योग्यता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'jee main educational qualification subjects',
    seoTitle: 'JEE Main Qualification & Class 12 Subject Combinations | SatyaRaj ONE',
    metaDescription: 'Required Class 12 subjects for JEE Main Paper 1 (B.Tech), Paper 2A (B.Arch), and Paper 2B (B.Plan) plus improvement-exam rules.',
    h1: { en: 'JEE Main Qualification: Required Class 12 Subjects & Improvement Rules', hi: 'JEE Main शैक्षणिक योग्यता: आवश्यक विषय एवं इम्प्रूवमेंट नियम' },
    deck: { en: 'Exact subject requirements for B.E./B.Tech, B.Arch, and B.Planning admissions through JoSAA and CSAB.', hi: 'B.E./B.Tech, B.Arch और B.Planning प्रवेश के लिए आवश्यक विषय संयोजन।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Paper 1 (B.Tech)', hi: 'पेपर-1 (B.Tech)' }, value: { en: 'Physics + Maths + 3rd req.', hi: 'भौतिकी + गणित + 3रा विषय' } },
      { label: { en: 'Paper 2A (B.Arch)', hi: 'पेपर-2A (B.Arch)' }, value: { en: 'PCM (50% min. agg.)', hi: 'PCM (न्यूनतम 50%)' } },
      { label: { en: 'Paper 2B (B.Plan)', hi: 'पेपर-2B (B.Plan)' }, value: { en: 'Mathematics (50% min.)', hi: 'गणित (न्यूनतम 50%)' } },
    ],
    sections: [
      {
        id: 'subject-combos',
        heading: { en: 'Accepted 3rd Subject for Paper 1 (B.E./B.Tech)', hi: 'पेपर-1 के लिए मान्य तीसरा विषय' },
        paragraphs: [
          {
            en: 'For NITs/IIITs/CFTIs, Physics and Mathematics are compulsory along with one of Chemistry, Biotechnology, Biology, or a recognized Technical Vocational subject. Note that IITs (JEE Advanced) specifically require Physics, Chemistry, and Mathematics.',
            hi: 'NIT/IIIT/GFTI के लिए भौतिकी और गणित के साथ रसायन, बायोटेक्नोलॉजी, जीव विज्ञान या तकनीकी व्यावसायिक विषय अनिवार्य है। IIT प्रवेश (JEE Advanced) के लिए PCM होना आवश्यक है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Taking a single-subject improvement exam when your Board/JoSAA requires appearing in all 5 subjects for updated aggregate.', hi: 'इम्प्रूवमेंट परीक्षा के लिए सभी 5 विषयों की शर्त न जाँचना।' },
    ],
    definitions: [
      { term: { en: 'CSAB', hi: 'CSAB' }, meaning: { en: 'Central Seat Allocation Board conducting special vacant-seat rounds after JoSAA for NITs/IIITs/GFTIs.', hi: 'JoSAA के बाद रिक्त सीटों के लिए विशेष काउंसलिंग आयोजित करने वाला बोर्ड।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-qual-q1',
        prompt: { en: 'Which two Class 12 subjects are compulsory for JEE Main Paper 1 (B.E./B.Tech)?', hi: 'JEE Main पेपर-1 (B.E./B.Tech) के लिए कौन-से दो विषय अनिवार्य हैं?' },
        options: [
          { en: 'Physics and Chemistry', hi: 'भौतिकी और रसायन' },
          { en: 'Physics and Mathematics', hi: 'भौतिकी और गणित' },
          { en: 'Chemistry and Biology', hi: 'रसायन और जीव विज्ञान' },
          { en: 'Mathematics and Computer Science', hi: 'गणित और कंप्यूटर साइंस' },
        ],
        correctIndex: 1,
        explanation: { en: 'Physics and Mathematics are mandatory along with one qualifying 3rd subject (Chemistry/Biotech/Biology/Vocational).', hi: 'भौतिकी और गणित अनिवार्य हैं, साथ में एक मान्य तीसरा विषय आवश्यक है।' },
        distractorNote: { en: 'Chemistry can be substituted by Biology/Biotech/Vocational for NITs, whereas Physics & Maths cannot.', hi: 'NIT हेतु रसायन के स्थान पर अन्य मान्य विषय चल सकता है, पर भौतिकी व गणित अनिवार्य हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Keep your Class 12 marksheet showing 5 subjects ready for JoSAA verification.', hi: 'JoSAA सत्यापन के लिए 5 विषयों वाली कक्षा 12 मार्कशीट तैयार रखें।' },
    ],
    faqs: [
      { question: { en: 'Can a Diploma holder apply for JEE Main?', hi: 'क्या पॉलिटेक्निक डिप्लोमा धारक JEE Main दे सकता है?' }, answer: { en: 'Yes, a 3-year AICTE-recognized Diploma satisfies the qualifying exam to appear in JEE Main (primarily relevant for IIT eligibility via JEE Advanced).', hi: 'हाँ, मान्यता प्राप्त 3-वर्षीय डिप्लोमा धारक JEE Main दे सकते हैं।' } },
    ],
    relatedSlugs: ['eligibility', 'syllabus', 'exam-pattern', ''],
  },
  {
    slug: 'syllabus',
    blogId: 'JEE-05',
    order: 5,
    shortLabel: { en: 'Syllabus', hi: 'सिलेबस' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 9,
    primaryKeyword: 'jee main syllabus physics chemistry maths',
    seoTitle: 'JEE Main Syllabus (Physics, Chemistry & Mathematics — Updated) | SatyaRaj ONE',
    metaDescription: 'Complete chapter-wise JEE Main Paper 1 syllabus aligned to rationalized NCERT Classes 11 & 12 for Physics, Chemistry, and Mathematics.',
    h1: { en: 'JEE Main Syllabus: Physics, Chemistry & Mathematics (Classes 11–12)', hi: 'JEE Main सिलेबस: भौतिकी, रसायन विज्ञान और गणित (कक्षा 11–12)' },
    deck: { en: 'Unit-by-unit roadmap of the rationalized NTA syllabus so you focus 100% on high-weightage chapters.', hi: 'संशोधित NTA सिलेबस का इकाईवार विवरण ताकि आपका पूरा ध्यान उच्च-वेटेज अध्यायों पर रहे।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Core Base', hi: 'मुख्य आधार' }, value: { en: 'Rationalized NCERT 11–12', hi: 'संशोधित NCERT 11–12' } },
      { label: { en: 'Physics Units', hi: 'भौतिकी इकाइयाँ' }, value: { en: '20 Units (incl. Experimental)', hi: '20 इकाइयाँ (प्रायोगिक सहित)' } },
      { label: { en: 'Chemistry Split', hi: 'रसायन विभाजन' }, value: { en: 'Physical, Inorganic, Organic', hi: 'भौतिक, अकार्बनिक, कार्बनिक' } },
    ],
    diagramKind: 'jee-pattern',
    sections: [
      {
        id: 'pcm-units',
        heading: { en: 'High-Return Units Across PCM', hi: 'PCM में उच्च-वेटेज इकाइयाँ' },
        paragraphs: [
          {
            en: 'Prioritize conceptual mastery in overlapping Class 12 chapters first, then reinforce foundational Class 11 units.',
            hi: 'पहले कक्षा 12 के मुख्य अध्यायों में महारत हासिल करें और साथ ही कक्षा 11 की मूल इकाइयों को मजबूत रखें।',
          },
        ],
        table: {
          caption: { en: 'Core JEE Main subject-wise units', hi: 'JEE Main विषयवार मुख्य इकाइयाँ' },
          headers: [
            { en: 'Subject', hi: 'विषय' },
            { en: 'High-Yield Units', hi: 'प्रमुख इकाइयाँ' },
          ],
          rows: [
            [{ en: 'Physics', hi: 'भौतिक विज्ञान' }, { en: 'Electrostatics, Current Electricity, Magnetism, Optics, Modern Physics, Kinematics, Thermodynamics, Rotation', hi: 'स्थिरवैद्युतिकी, धारा विद्युत, चुंबकत्व, प्रकाशिकी, आधुनिक भौतिकी, गतिकी, ऊष्मागतिकी' }],
            [{ en: 'Chemistry', hi: 'रसायन विज्ञान' }, { en: 'Coordination Compounds, d/f-Block, Thermodynamics, Equilibrium, Electrochemistry, GOC, Aldehydes/Ketones, Biomolecules', hi: 'उपसहसंयोजन यौगिक, d/f-ब्लॉक, ऊष्मागतिकी, साम्यावस्था, विद्युत रसायन, GOC, जैव-अणु' }],
            [{ en: 'Mathematics', hi: 'गणित' }, { en: 'Vectors & 3D, Matrices & Determinants, Calculus (Limits/Definite Integration), Quadratic, Sequences, Coordinate Geometry, Probability', hi: 'सदिश व 3D, आव्यूह, कलन, द्विघात समीकरण, अनुक्रम, निर्देशांक ज्यामिति, प्रायिकता' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Studying removed syllabus chapters blindly instead of cross-checking the official current-cycle NTA PDF.', hi: 'आधिकारिक PDF जाँचे बिना हटाए गए अध्यायों पर समय व्यर्थ करना।' },
      { en: 'Skipping Experimental Skills in Physics (Vernier Callipers, Screw Gauge, Meter Bridge).', hi: 'भौतिकी की प्रायोगिक कौशल इकाई (वर्नियर कैलिपर्स, स्क्रू गेज) को छोड़ देना।' },
    ],
    definitions: [
      { term: { en: 'Experimental Skills (Unit 20)', hi: 'प्रायोगिक कौशल (इकाई 20)' }, meaning: { en: 'Dedicated Physics unit testing lab instruments, error analysis, and practical circuit measurements.', hi: 'प्रयोगशाला उपकरणों, त्रुटि विश्लेषण और परिपथ मापन पर आधारित भौतिकी की विशेष इकाई।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-syl-q1',
        prompt: { en: 'Which branch of Mathematics consistently holds strong weightage in JEE Main Paper 1?', hi: 'JEE Main पेपर-1 में गणित के किस भाग का वेटेज लगातार उच्च रहता है?' },
        options: [
          { en: 'Calculus, Vectors & 3D, and Matrices', hi: 'कलन, सदिश व 3D, तथा आव्यूह' },
          { en: 'Only Mathematical Induction', hi: 'केवल गणितीय आगमन' },
          { en: 'Only Boolean Algebra', hi: 'केवल बूलियन बीजगणित' },
          { en: 'Only Spherical Trigonometry', hi: 'केवल गोलीय त्रिकोणमिति' },
        ],
        correctIndex: 0,
        explanation: { en: 'Calculus, Vectors & 3D Geometry, and Matrices & Determinants routinely make up a large share of Mathematics questions.', hi: 'कलन, सदिश-3D और आव्यूह-सारणिक से नियमित रूप से सर्वाधिक प्रश्न पूछे जाते हैं।' },
        distractorNote: { en: 'The other options are either excluded or not part of the JEE Main syllabus.', hi: 'अन्य विकल्प मुख्य सिलेबस का भाग नहीं हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Master every NCERT Chemistry example, table, and exception before extra coaching sheets.', hi: 'रसायन में NCERT की प्रत्येक सारणी, अपवाद और उदाहरण को पहले पक्का करें।' },
    ],
    faqs: [
      { question: { en: 'Is JEE Main syllabus the same as NCERT?', hi: 'क्या JEE Main का सिलेबस NCERT के समान है?' }, answer: { en: 'Almost completely aligned with rationalized NCERT Classes 11–12, plus Physics Experimental Skills. Problem difficulty in Maths/Physics is higher than Board level.', hi: 'लगभग पूरी तरह संशोधित NCERT कक्षा 11–12 पर आधारित है, किंतु प्रश्नों का स्तर बोर्ड से अधिक गहरा होता है।' } },
    ],
    relatedSlugs: ['exam-pattern', 'preparation-strategy', 'pyq-analysis', ''],
  },
  {
    slug: 'exam-pattern',
    blogId: 'JEE-06',
    order: 6,
    shortLabel: { en: 'Exam Pattern', hi: 'परीक्षा पैटर्न' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'jee main exam pattern marking scheme',
    seoTitle: 'JEE Main Exam Pattern (300 Marks, Mandatory Section B) & Negative Marking | SatyaRaj ONE',
    metaDescription: 'Updated JEE Main Paper 1 exam pattern: 75 compulsory questions (20 MCQ + 5 Numerical per subject), +4/−1 marking scheme, and CBT rules.',
    h1: { en: 'JEE Main Exam Pattern, Marking Scheme & Updated Section B Rule', hi: 'JEE Main परीक्षा पैटर्न, अंक योजना व नया सेक्शन-B नियम' },
    deck: { en: 'Clear breakdown of the 300-mark Paper 1 structure with zero optional questions in Section B and −1 negative marking for both sections.', hi: '300 अंकों के पेपर-1 की संरचना — सेक्शन-A व B के अनिवार्य प्रश्न और दोनों में −1 नेगेटिव मार्किंग।' },
    officialSources: JEE_SRC,
    quickFacts: [
      { label: { en: 'Total Questions', hi: 'कुल प्रश्न' }, value: { en: '75 (All compulsory)', hi: '75 (सभी अनिवार्य)' } },
      { label: { en: 'Section A / B split', hi: 'सेक्शन A / B' }, value: { en: '20 MCQ + 5 Numerical / subj', hi: '20 MCQ + 5 न्यूमेरिकल / विषय' } },
      { label: { en: 'Marking Scheme', hi: 'अंक योजना' }, value: { en: '+4 Correct | −1 Incorrect', hi: '+4 सही | −1 गलत' } },
    ],
    diagramKind: 'jee-pattern',
    sections: [
      {
        id: 'updated-section-b',
        heading: { en: 'Section A (MCQ) & Section B (Numerical Value)', hi: 'सेक्शन-A (MCQ) व सेक्शन-B (न्यूमेरिकल)' },
        paragraphs: [
          {
            en: 'Under the updated NTA format, each subject (Physics, Chemistry, Mathematics) contains exactly 20 single-choice MCQs (Section A) and 5 compulsory Numerical Value questions (Section B). There are no optional choices inside Section B.',
            hi: 'अपडेटेड NTA पैटर्न के तहत प्रत्येक विषय में 20 अनिवार्य MCQ (सेक्शन-A) और 5 अनिवार्य न्यूमेरिकल प्रश्न (सेक्शन-B) होते हैं। सेक्शन-B में अब अतिरिक्त विकल्प नहीं मिलते।',
          },
          {
            en: 'Both Section A and Section B carry +4 for a correct answer and −1 for an incorrect answer. Zero marks are deducted for unattempted questions.',
            hi: 'सेक्शन-A और सेक्शन-B दोनों में सही उत्तर पर +4 और गलत उत्तर पर −1 अंक मिलता है। छोड़े गए प्रश्नों पर कोई कटौती नहीं होती।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Guessing blindly in Section B numericals assuming there is no negative marking — −1 DOES apply to Section B.', hi: 'यह मानकर सेक्शन-B में तुक्का लगाना कि वहाँ नेगेटिव मार्किंग नहीं है — सेक्शन-B में भी −1 लागू है।' },
    ],
    definitions: [
      { term: { en: 'Normalization', hi: 'नॉर्मलाइज़ेशन' }, meaning: { en: 'Statistical percentile method ensuring fairness across multiple shifts with slightly varying difficulty.', hi: 'अलग-अलग शिफ्ट के कठिनाई स्तर को संतुलित करने की सांख्यिकीय पर्सेंटाइल विधि।' } },
    ],
    practiceMcqs: [
      {
        id: 'jee-pat-q1',
        prompt: { en: 'What is the maximum mark total in JEE Main Paper 1 (B.E./B.Tech)?', hi: 'JEE Main पेपर-1 (B.E./B.Tech) के अधिकतम कुल अंक कितने हैं?' },
        options: [
          { en: '240 Marks', hi: '240 अंक' },
          { en: '300 Marks', hi: '300 अंक' },
          { en: '360 Marks', hi: '360 अंक' },
          { en: '720 Marks', hi: '720 अंक' },
        ],
        correctIndex: 1,
        explanation: { en: '75 compulsory questions × 4 marks each = 300 maximum marks (100 per subject).', hi: '75 अनिवार्य प्रश्न × 4 अंक = कुल 300 अंक (प्रति विषय 100 अंक)।' },
        distractorNote: { en: '720 marks is NEET UG; 360 was an older pre-2020 JEE Main format.', hi: '720 अंक NEET UG का पैटर्न है; 360 पुराना पैटर्न था।' },
      },
    ],
    revisionChecklist: [
      { en: 'Rehearse the official CBT interface (Mark for Review, Save & Next, integer entry) on SatyaRaj ONE Mock Centre.', hi: 'CBT इंटरफ़ेस और समय प्रबंधन का मॉक टेस्ट में अभ्यास करें।' },
    ],
    faqs: [
      { question: { en: 'Is JEE Main available in Hindi?', hi: 'क्या JEE Main हिंदी में उपलब्ध है?' }, answer: { en: 'Yes. JEE Main is offered in 13 languages including English, Hindi, and major regional languages.', hi: 'हाँ। JEE Main अंग्रेज़ी, हिंदी सहित 13 भाषाओं में आयोजित की जाती है।' } },
    ],
    relatedSlugs: ['syllabus', 'preparation-strategy', 'selection-process', ''],
  },
];
