import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const CUET_SRC = [{ label: 'cuet.nta.nic.in', url: 'https://cuet.nta.nic.in' }];

export const CUET_CLUSTER_PART_1: ExamClusterArticle[] = [
  {
    slug: '',
    blogId: 'CUET-01',
    order: 1,
    shortLabel: { en: 'Overview', hi: 'परिचय' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'what is cuet ug exam',
    seoTitle: 'CUET UG Complete Guide: Central Universities, Pattern & Subject Mapping | SatyaRaj ONE',
    metaDescription: 'Complete bilingual guide to CUET UG for DU, BHU, JNU, Jamia & Central University admissions: 3-section structure, NCERT syllabus, and +5/−1 marking.',
    h1: { en: 'CUET UG Complete Guide: Central University Admissions & Pattern', hi: 'CUET UG संपूर्ण गाइड: केंद्रीय विश्वविद्यालय प्रवेश एवं पैटर्न' },
    deck: { en: 'Understand how one NCERT Class 12-based entrance exam opens doors to DU, BHU, JNU, Jamia, Allahabad University, and 250+ participating universities.', hi: 'जानें कि कक्षा 12 NCERT पर आधारित यह एकल परीक्षा DU, BHU, JNU और 250+ विश्वविद्यालयों में प्रवेश कैसे दिलाती है।' },
    officialSources: CUET_SRC,
    quickFacts: [
      { label: { en: 'Conducting Body', hi: 'संचालन संस्था' }, value: { en: 'NTA (cuet.nta.nic.in)', hi: 'राष्ट्रीय परीक्षा एजेंसी (NTA)' } },
      { label: { en: 'Mode', hi: 'परीक्षा माध्यम' }, value: { en: 'Computer-Based Test (CBT)', hi: 'कंप्यूटर आधारित (CBT)' } },
      { label: { en: 'Max Subjects', hi: 'अधिकतम विषय' }, value: { en: 'Up to 5 subjects', hi: 'अधिकतम 5 विषय' } },
      { label: { en: 'Marking Scheme', hi: 'अंक योजना' }, value: { en: '+5 Correct | −1 Incorrect', hi: '+5 सही | −1 गलत' } },
    ],
    diagramKind: 'cuet-admission',
    sections: [
      {
        id: 'what-is-cuet',
        heading: { en: 'What Is CUET UG & Who Needs It?', hi: 'CUET UG क्या है और यह किसे देनी चाहिए?' },
        paragraphs: [
          {
            en: 'Common University Entrance Test (Undergraduate) is conducted by NTA for undergraduate admissions (BA, BSc, BCom, BBA, Integrated PG) across India’s Central Universities — including University of Delhi (DU), BHU, JNU, JMI, AMU (select courses), and participating state/deemed/private universities.',
            hi: 'CUET UG भारत के केंद्रीय विश्वविद्यालयों (DU, BHU, JNU, जामिया आदि) तथा सहभागी राज्य व निजी विश्वविद्यालयों के स्नातक पाठ्यक्रमों में प्रवेश हेतु आयोजित राष्ट्रीय परीक्षा है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Selecting CUET subjects without checking each target university’s specific mapping rule (for example, DU requires subjects studied & passed in Class 12).', hi: 'लक्ष्य विश्वविद्यालय की विषय मैपिंग देखे बिना CUET विषय चुन लेना।' },
      { en: 'Assuming CUET score automatically applies to universities — you MUST register separately on each university’s counselling portal (e.g., DU CSAS).', hi: 'यह मान लेना कि CUET के बाद विश्वविद्यालय पोर्टल पर अलग आवेदन नहीं करना पड़ता।' },
    ],
    definitions: [
      { term: { en: 'Subject Mapping', hi: 'विषय मैपिंग' }, meaning: { en: 'Matching the exact Languages, Domain Subjects, and General Aptitude Test required by your target degree at each university.', hi: 'अपने लक्ष्य कोर्स हेतु विश्वविद्यालय द्वारा निर्धारित भाषा, डोमेन विषय व जनरल टेस्ट का सही संयोजन चुनना।' } },
    ],
    practiceMcqs: [
      {
        id: 'cuet-ov-q1',
        prompt: { en: 'How many marks are awarded for each correct answer and deducted for each wrong answer in CUET UG?', hi: 'CUET UG में सही और गलत उत्तर के लिए कितने अंक मिलते/कटते हैं?' },
        options: [
          { en: '+4 correct, −1 wrong', hi: '+4 सही, −1 गलत' },
          { en: '+5 correct, −1 wrong', hi: '+5 सही, −1 गलत' },
          { en: '+2 correct, −0.5 wrong', hi: '+2 सही, −0.5 गलत' },
          { en: '+3 correct, 0 negative', hi: '+3 सही, कोई कटौती नहीं' },
        ],
        correctIndex: 1,
        explanation: { en: 'CUET UG awards +5 marks per correct answer and deducts −1 mark per incorrect answer across all papers.', hi: 'CUET UG में प्रत्येक सही उत्तर पर +5 अंक और गलत पर −1 अंक कटता है।' },
        distractorNote: { en: '+4/−1 is used in JEE Main and NEET UG, not CUET UG.', hi: '+4/−1 अंक योजना JEE Main व NEET UG में लागू होती है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Check the exact subject requirement PDF of your top 5 universities on cuet.nta.nic.in before choosing subjects.', hi: 'विषय चुनने से पहले cuet.nta.nic.in पर अपने शीर्ष विश्वविद्यालयों की पात्रता सूची जांच लें।' },
    ],
    faqs: [
      { question: { en: 'Are Class 12 Board marks used for DU admission?', hi: 'क्या DU प्रवेश में कक्षा 12 के अंक जुड़ते हैं?' }, answer: { en: 'No. Admission merit is based on CUET UG scores; Class 12 marks serve as passing eligibility and tie-breaker criteria.', hi: 'नहीं। प्रवेश मेरिट CUET UG स्कोर से बनती है; कक्षा 12 के अंक केवल पात्रता और टाई-ब्रेकर में उपयोग होते हैं।' } },
    ],
    relatedSlugs: ['eligibility', 'syllabus', 'exam-pattern', 'preparation-strategy'],
  },
  {
    slug: 'eligibility',
    blogId: 'CUET-02',
    order: 2,
    shortLabel: { en: 'Eligibility', hi: 'पात्रता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'cuet ug eligibility criteria',
    seoTitle: 'CUET UG Eligibility Criteria: Age Limit, Qualification & DU Rules | SatyaRaj ONE',
    metaDescription: 'Check official CUET UG eligibility: no age bar, Class 12 passed or appearing from any recognized board, and university-specific subject mapping.',
    h1: { en: 'CUET UG Eligibility Criteria: Boards, Stream & University Rules', hi: 'CUET UG पात्रता मानदंड: बोर्ड, संकाय एवं विश्वविद्यालय नियम' },
    deck: { en: 'NTA has zero age restriction to appear in CUET UG, while each participating university sets its own subject and passing criteria.', hi: 'NTA ने CUET UG हेतु कोई आयु सीमा नहीं रखी है, किंतु प्रत्येक विश्वविद्यालय अपने विषय नियम स्वयं तय करता है।' },
    officialSources: CUET_SRC,
    quickFacts: [
      { label: { en: 'Age Limit', hi: 'आयु सीमा' }, value: { en: 'No age limit (NTA rule)', hi: 'कोई आयु सीमा नहीं' } },
      { label: { en: 'Qualification', hi: 'शैक्षणिक योग्यता' }, value: { en: 'Class 12 passed / appearing', hi: 'कक्षा 12 उत्तीर्ण / शामिल' } },
      { label: { en: 'University Rule', hi: 'विश्वविद्यालय नियम' }, value: { en: 'Varies by course & college', hi: 'कोर्स व कॉलेज अनुसार भिन्न' } },
    ],
    sections: [
      {
        id: 'uni-specific',
        heading: { en: 'Why University Eligibility Matters Most', hi: 'विश्वविद्यालय-विशेष पात्रता सबसे महत्वपूर्ण क्यों है' },
        paragraphs: [
          { en: 'For example, the University of Delhi generally accepts only those domain subjects in which the candidate appeared and passed in Class 12. Meanwhile, BHU and JNU specify their own combinations of Language, Domain, and General Aptitude Test.', hi: 'उदाहरण के लिए DU सामान्यतः केवल वही डोमेन विषय स्वीकार करता है जिनमें छात्र ने कक्षा 12 उत्तीर्ण की है, जबकि BHU व JNU के अपने संयोजन नियम होते हैं।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Choosing a random domain subject for DU that you did not study in Class 12 Boards.', hi: 'DU के लिए ऐसा डोमेन विषय चुन लेना जो कक्षा 12 बोर्ड में नहीं पढ़ा गया हो।' },
    ],
    definitions: [
      { term: { en: 'CUET Participating List', hi: 'सहभागी विश्वविद्यालय सूची' }, meaning: { en: 'Live directory on cuet.nta.nic.in detailing course-wise subject requirements for every Central, State, and Private university.', hi: 'cuet.nta.nic.in पर उपलब्ध प्रत्येक विश्वविद्यालय के कोर्सवार विषय नियमों की सूची।' } },
    ],
    practiceMcqs: [
      {
        id: 'cuet-el-q1',
        prompt: { en: 'Which rule typically governs University of Delhi (DU) CUET domain subject selection?', hi: 'दिल्ली विश्वविद्यालय (DU) के लिए CUET डोमेन विषय चयन का मुख्य नियम क्या है?' },
        options: [
          { en: 'Choose only subjects passed in Class 12 Board', hi: 'केवल कक्षा 12 बोर्ड में उत्तीर्ण विषय चुनें' },
          { en: 'Pick any unrelated subject freely', hi: 'कोई भी असंबद्ध विषय चुन लें' },
          { en: 'Mandatory Physics for BA History', hi: 'BA इतिहास हेतु भौतिकी अनिवार्य' },
          { en: 'Only General Test is allowed', hi: 'केवल जनरल टेस्ट मान्य है' },
        ],
        correctIndex: 0,
        explanation: { en: 'DU requires candidates to appear in CUET domain subjects corresponding to those studied and passed in Class 12.', hi: 'DU में उन्हीं डोमेन विषयों के अंक मान्य होते हैं जिनमें छात्र ने कक्षा 12 उत्तीर्ण की है।' },
        distractorNote: { en: 'Choosing unrelated subjects can disqualify your DU course preference.', hi: 'असंबद्ध विषय चुनने पर DU में अयोग्यता हो सकती है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Verify eligibility separately on DU CSAS, BHU, and JNU bulletins before locking CUET form.', hi: 'फॉर्म लॉक करने से पहले DU, BHU और JNU की पात्रता अलग-अलग जांच लें।' },
    ],
    faqs: [
      { question: { en: 'Can Science students switch to Humanities or Commerce courses through CUET?', hi: 'क्या विज्ञान के छात्र CUET से कला या वाणिज्य कोर्स ले सकते हैं?' }, answer: { en: 'Yes! Many universities allow stream switching as long as you write the required Class 12 subjects and/or General Test specified for that course.', hi: 'हाँ! यदि आप विश्वविद्यालय द्वारा निर्धारित विषय/जनरल टेस्ट देते हैं तो स्ट्रीम परिवर्तन संभव है।' } },
    ],
    relatedSlugs: ['age-limit', 'qualification', 'exam-pattern', ''],
  },
  {
    slug: 'age-limit',
    blogId: 'CUET-03',
    order: 3,
    shortLabel: { en: 'Age Limit', hi: 'आयु सीमा' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'cuet ug age limit',
    seoTitle: 'CUET UG Age Limit & Drop-Year Eligibility | SatyaRaj ONE',
    metaDescription: 'Official NTA policy on CUET UG age limit: zero upper or lower age restriction; gap/drop-year students remain eligible.',
    h1: { en: 'CUET UG Age Limit: NTA Rules & Gap-Year Eligibility', hi: 'CUET UG आयु सीमा: NTA नियम और ड्रॉप-ईयर पात्रता' },
    deck: { en: 'Clear confirmation for Class 12 students and gap-year applicants planning Central University admissions.', hi: 'कक्षा 12 व गैप-ईयर छात्रों के लिए CUET UG आयु नियम।' },
    officialSources: CUET_SRC,
    quickFacts: [
      { label: { en: 'NTA Age Limit', hi: 'NTA आयु सीमा' }, value: { en: 'None (No age bar)', hi: 'कोई आयु सीमा नहीं' } },
      { label: { en: 'Gap-Year Students', hi: 'ड्रॉप-ईयर छात्र' }, value: { en: 'Generally eligible', hi: 'सामान्यतः पात्र' } },
    ],
    sections: [
      {
        id: 'gap-years',
        heading: { en: 'Do Gap Years Affect CUET UG?', hi: 'क्या गैप ईयर CUET UG में बाधक है?' },
        paragraphs: [
          { en: 'Most Central Universities including DU, BHU, and JNU accept gap-year students without age penalty. Always review individual university admission brochures for any course-specific exception.', hi: 'DU, BHU व JNU सहित अधिकांश केंद्रीय विश्वविद्यालय गैप-ईयर छात्रों को बिना आयु बाधा के स्वीकार करते हैं।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Failing to check if a specific professional university imposes its own age rule.', hi: 'किसी विशिष्ट विश्वविद्यालय के निजी आयु नियम की जाँच न करना।' },
    ],
    definitions: [
      { term: { en: 'Gap Certificate', hi: 'गैप प्रमाण-पत्र' }, meaning: { en: 'Simple affidavit occasionally requested at physical reporting to explain a year between Class 12 and university admission.', hi: 'कक्षा 12 और प्रवेश के बीच अंतराल समझाने हेतु कभी-कभी माँगा जाने वाला शपथ-पत्र।' } },
    ],
    practiceMcqs: [
      {
        id: 'cuet-age-q1',
        prompt: { en: 'Is there an upper age limit to write CUET UG?', hi: 'क्या CUET UG देने के लिए कोई अधिकतम आयु सीमा है?' },
        options: [
          { en: 'No upper age limit prescribed by NTA', hi: 'NTA द्वारा कोई अधिकतम आयु सीमा नहीं है' },
          { en: '19 years', hi: '19 वर्ष' },
          { en: '20 years', hi: '20 वर्ष' },
          { en: '21 years', hi: '21 वर्ष' },
        ],
        correctIndex: 0,
        explanation: { en: 'NTA imposes no age restriction for appearing in CUET UG; verify individual university criteria if applicable.', hi: 'NTA ने कोई आयु सीमा तय नहीं की है; केवल विश्वविद्यालय-विशेष नियम देख लें।' },
        distractorNote: { en: 'Fixed caps of 19–21 do not apply to CUET UG.', hi: '19–21 वर्ष की कोई सामान्य सीमा CUET UG में नहीं है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Confirm your desired university accepts your Class 12 passing year.', hi: 'अपने लक्ष्य विश्वविद्यालय में उत्तीर्ण वर्ष की स्वीकार्यता जांचें।' },
    ],
    faqs: [
      { question: { en: 'Can a student who passed Class 12 last year write CUET UG again?', hi: 'क्या पिछले वर्ष कक्षा 12 उत्तीर्ण छात्र दोबारा CUET UG दे सकता है?' }, answer: { en: 'Yes, gap-year students can write CUET UG subject to individual university admission rules.', hi: 'हाँ, विश्वविद्यालय नियमों के अंतर्गत गैप-ईयर छात्र पुनः परीक्षा दे सकते हैं।' } },
    ],
    relatedSlugs: ['eligibility', 'qualification', '', 'application-process'],
  },
  {
    slug: 'qualification',
    blogId: 'CUET-04',
    order: 4,
    shortLabel: { en: 'Qualification', hi: 'योग्यता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'cuet ug educational qualification',
    seoTitle: 'CUET UG Educational Qualification: Accepted Boards & Streams | SatyaRaj ONE',
    metaDescription: 'Accepted Class 12 boards (CBSE, ICSE, State Boards, NIOS, IB) and subject eligibility rules for CUET UG.',
    h1: { en: 'CUET UG Qualification: Accepted Boards & Minimum Marks Rules', hi: 'CUET UG शैक्षणिक योग्यता: मान्य बोर्ड एवं न्यूनतम अंक नियम' },
    deck: { en: 'Confirm your school board recognition and passing criteria before applying to Central Universities.', hi: 'केंद्रीय विश्वविद्यालयों में आवेदन से पहले अपने बोर्ड की मान्यता व उत्तीर्णता नियम जानें।' },
    officialSources: CUET_SRC,
    quickFacts: [
      { label: { en: 'Accepted Boards', hi: 'मान्य बोर्ड' }, value: { en: 'CBSE, ICSE, State, NIOS, IB', hi: 'CBSE, ICSE, राज्य, NIOS, IB' } },
      { label: { en: 'Streams Eligible', hi: 'पात्र संकाय' }, value: { en: 'Science, Commerce, Humanities', hi: 'विज्ञान, वाणिज्य, कला' } },
    ],
    sections: [
      {
        id: 'boards-valid',
        heading: { en: 'All Recognized Indian & International Boards Accepted', hi: 'सभी मान्यता प्राप्त भारतीय व अंतर्राष्ट्रीय बोर्ड मान्य' },
        paragraphs: [
          { en: 'Any student who has passed or is appearing in Class 12 (10+2) from COBSE/AIU-recognized boards — including CBSE, CISCE, State Boards, NIOS, and IB/Cambridge — can appear in CUET UG.', hi: 'CBSE, CISCE, राज्य बोर्ड, NIOS व IB सहित सभी मान्यता प्राप्त बोर्डों के कक्षा 12 उत्तीर्ण/शामिल छात्र CUET UG के पात्र हैं।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Skipping the minimum pass requirement in Class 12 practicals/theory while preparing solely for CUET.', hi: 'केवल CUET की तैयारी में कक्षा 12 बोर्ड उत्तीर्ण करने की शर्त को हल्के में लेना।' },
    ],
    definitions: [
      { term: { en: 'COBSE', hi: 'COBSE' }, meaning: { en: 'Council of Boards of School Education in India listing officially recognized Class 12 school boards.', hi: 'भारत में मान्यता प्राप्त विद्यालय शिक्षा बोर्डों की परिषद।' } },
    ],
    practiceMcqs: [
      {
        id: 'cuet-qual-q1',
        prompt: { en: 'Are NIOS Class 12 students eligible for CUET UG?', hi: 'क्या NIOS कक्षा 12 छात्र CUET UG के लिए पात्र हैं?' },
        options: [
          { en: 'Yes, recognized by Indian universities', hi: 'हाँ, मान्यता प्राप्त बोर्ड होने के कारण पात्र' },
          { en: 'No, strictly banned', hi: 'नहीं, पूर्णतः वर्जित' },
          { en: 'Only for diploma courses', hi: 'केवल डिप्लोमा हेतु' },
          { en: 'Only after age 25', hi: 'केवल 25 वर्ष के बाद' },
        ],
        correctIndex: 0,
        explanation: { en: 'NIOS is an officially recognized national board accepted by NTA and Central Universities.', hi: 'NIOS एक मान्यता प्राप्त राष्ट्रीय बोर्ड है जिसे NTA और केंद्रीय विश्वविद्यालय स्वीकार करते हैं।' },
        distractorNote: { en: 'No ban or age-25 condition exists for NIOS.', hi: 'NIOS पर ऐसी कोई रोक नहीं है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Ensure you pass every Class 12 subject required for your chosen university course.', hi: 'लक्ष्य कोर्स हेतु आवश्यक कक्षा 12 के सभी विषयों में उत्तीर्णता सुनिश्चित करें।' },
    ],
    faqs: [
      { question: { en: 'Do I need 60% in Class 12 to write CUET UG?', hi: 'क्या CUET UG देने के लिए 60% अंक अनिवार्य हैं?' }, answer: { en: 'No minimum aggregate is required by NTA to write CUET; simply passing Class 12 satisfies most Central Universities (check specific honours/professional programmes).', hi: 'परीक्षा देने हेतु कोई न्यूनतम प्रतिशत सीमा नहीं है; अधिकांश कोर्सों के लिए केवल उत्तीर्ण होना पर्याप्त है।' } },
    ],
    relatedSlugs: ['eligibility', 'syllabus', 'exam-pattern', ''],
  },
  {
    slug: 'syllabus',
    blogId: 'CUET-05',
    order: 5,
    shortLabel: { en: 'Syllabus', hi: 'सिलेबस' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'cuet ug syllabus ncert domain subjects',
    seoTitle: 'CUET UG Syllabus: Language, Domain Subjects (Class 12 NCERT) & General Test | SatyaRaj ONE',
    metaDescription: 'Complete CUET UG syllabus guide across 13 Languages, 23 Domain Subjects (strictly Class 12 NCERT), and the General Aptitude Test.',
    h1: { en: 'CUET UG Syllabus: Languages, Domain Subjects & General Aptitude Test', hi: 'CUET UG सिलेबस: भाषा, डोमेन विषय एवं जनरल एप्टीट्यूड टेस्ट' },
    deck: { en: 'Every Domain Subject paper is anchored strictly to the Class 12 NCERT syllabus — align your Board revision and CUET prep together.', hi: 'प्रत्येक डोमेन विषय सीधे कक्षा 12 NCERT सिलेबस पर आधारित है — अपनी बोर्ड और CUET तैयारी एक साथ करें।' },
    officialSources: CUET_SRC,
    quickFacts: [
      { label: { en: 'Languages', hi: 'भाषा विकल्प' }, value: { en: '13 Languages', hi: '13 भाषाएँ' } },
      { label: { en: 'Domain Subjects', hi: 'डोमेन विषय' }, value: { en: '23 Subjects (Class 12 NCERT)', hi: '23 विषय (कक्षा 12 NCERT)' } },
      { label: { en: 'General Test', hi: 'जनरल टेस्ट' }, value: { en: 'GK, Current, Reasoning, Quant', hi: 'GK, करेंट अफेयर्स, रीजनिंग, गणित' } },
    ],
    diagramKind: 'cuet-structure',
    sections: [
      {
        id: 'three-sections',
        heading: { en: 'Three Core Syllabus Pillars', hi: 'सिलेबस के तीन मुख्य स्तंभ' },
        paragraphs: [
          { en: 'Languages test reading comprehension (factual, narrative, literary), vocabulary, synonyms/antonyms, and verbal ability. Domain subjects strictly follow the rationalized Class 12 NCERT syllabus only (NOT Class 11). The General Aptitude Test spans GK, Current Affairs, General Mental Ability, Numerical Ability, and Logical/Analytical Reasoning.', hi: 'भाषा अनुभाग में रीडिंग कॉम्प्रिहेंशन, शब्दावली व व्याकरण पूछा जाता है। डोमेन विषय केवल कक्षा 12 की NCERT पर आधारित होते हैं। जनरल एप्टीट्यूड टेस्ट में GK, करेंट अफेयर्स, मानसिक क्षमता और तर्कशक्ति शामिल हैं।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Revising entire Class 11 textbooks for CUET Domain Subjects when official Domain syllabuses focus strictly on Class 12.', hi: 'डोमेन विषयों में कक्षा 11 पढ़ना जबकि CUET डोमेन मुख्यतः कक्षा 12 NCERT पर आधारित है।' },
    ],
    definitions: [
      { term: { en: 'Domain Subject', hi: 'डोमेन विषय' }, meaning: { en: 'Core academic subject such as Physics, Chemistry, Maths, Biology, Accountancy, Economics, History, or Political Science.', hi: 'भौतिकी, रसायन, गणित, जीव विज्ञान, लेखाशास्त्र, अर्थशास्त्र, इतिहास या राजनीति विज्ञान जैसे मुख्य विषय।' } },
    ],
    practiceMcqs: [
      {
        id: 'cuet-syl-q1',
        prompt: { en: 'CUET UG Domain Subject syllabuses are based strictly on which NCERT class?', hi: 'CUET UG डोमेन विषयों का सिलेबस मुख्यतः किस NCERT कक्षा पर आधारित है?' },
        options: [
          { en: 'Class 12 NCERT only', hi: 'केवल कक्षा 12 NCERT' },
          { en: 'Class 9 NCERT only', hi: 'केवल कक्षा 9 NCERT' },
          { en: 'Class 10 NCERT only', hi: 'केवल कक्षा 10 NCERT' },
          { en: 'Undergraduate Honours textbooks', hi: 'स्नातक ऑनर्स पुस्तकें' },
        ],
        correctIndex: 0,
        explanation: { en: 'Unlike JEE/NEET (which span 11 & 12), CUET UG Domain syllabuses are strictly anchored to Class 12 NCERT.', hi: 'JEE/NEET के विपरीत, CUET UG डोमेन सिलेबस केवल कक्षा 12 NCERT पर आधारित है।' },
        distractorNote: { en: 'Classes 9, 10, and UG textbooks are not the basis of CUET domain papers.', hi: 'कक्षा 9, 10 या स्नातक पुस्तकें आधार नहीं हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Download exact chapter PDFs for each of your selected Domain Subjects from cuet.nta.nic.in.', hi: 'cuet.nta.nic.in से अपने प्रत्येक डोमेन विषय की सिलेबस PDF डाउनलोड करें।' },
    ],
    faqs: [
      { question: { en: 'Is the General Aptitude Test mandatory for all courses?', hi: 'क्या जनरल टेस्ट सभी कोर्सों के लिए अनिवार्य है?' }, answer: { en: 'No. Only select universities and programmes (like BHU/BBA/BMS/general BA) require GAT; verify per university.', hi: 'नहीं। केवल कुछ विशिष्ट विश्वविद्यालय और कोर्स (जैसे BHU, BBA/BMS) इसे अनिवार्य करते हैं।' } },
    ],
    relatedSlugs: ['exam-pattern', 'preparation-strategy', 'pyq-analysis', ''],
  },
  {
    slug: 'exam-pattern',
    blogId: 'CUET-06',
    order: 6,
    shortLabel: { en: 'Exam Pattern', hi: 'परीक्षा पैटर्न' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'cuet ug exam pattern marking scheme',
    seoTitle: 'CUET UG Exam Pattern (50 Q / 60 Min / 250 Marks per Subject) | SatyaRaj ONE',
    metaDescription: 'Updated CUET UG CBT exam pattern: up to 5 subjects, 50 compulsory questions per paper, 60 minutes duration, +5/−1 marking scheme.',
    h1: { en: 'CUET UG Exam Pattern, Standardized 60-Min Timing & Marking Scheme', hi: 'CUET UG परीक्षा पैटर्न, 60-मिनट अवधि और अंक योजना' },
    deck: { en: 'Clear overview of NTA’s unified CBT structure: 50 compulsory questions per subject in 60 minutes.', hi: 'NTA के एकीकृत CBT पैटर्न का सरल विवरण — प्रति विषय 50 अनिवार्य प्रश्न और 60 मिनट।' },
    officialSources: CUET_SRC,
    quickFacts: [
      { label: { en: 'Max Subjects', hi: 'अधिकतम विषय' }, value: { en: '5 Subjects total', hi: 'कुल 5 विषय' } },
      { label: { en: 'Questions / Subject', hi: 'प्रश्न / विषय' }, value: { en: '50 (All compulsory)', hi: '50 (सभी अनिवार्य)' } },
      { label: { en: 'Time / Subject', hi: 'समय / विषय' }, value: { en: '60 minutes per paper', hi: 'प्रति पेपर 60 मिनट' } },
      { label: { en: 'Max Marks / Paper', hi: 'अधिकतम अंक' }, value: { en: '250 (+5 / −1)', hi: '250 (+5 / −1)' } },
    ],
    diagramKind: 'cuet-structure',
    sections: [
      {
        id: 'unified-cbt',
        heading: { en: 'Standardized CBT Format Across All Papers', hi: 'सभी पेपरों के लिए एकसमान CBT प्रारूप' },
        paragraphs: [
          { en: 'Under the updated streamlined CUET UG pattern, every paper — Language, Domain Subject, and General Aptitude Test — consists of 50 compulsory objective MCQs to be solved in 60 minutes (maximum 250 marks each). Correct answers earn +5 and wrong answers deduct −1.', hi: 'अपडेटेड CUET UG पैटर्न के अनुसार भाषा, डोमेन और जनरल टेस्ट प्रत्येक में 50 अनिवार्य प्रश्न होते हैं जिन्हें 60 मिनट में हल करना होता है (अधिकतम 250 अंक)। सही पर +5 और गलत पर −1 अंक।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Training on the old 45-minute format with 10 optional skips instead of 50 compulsory questions in 60 minutes.', hi: 'पुराने वैकल्पिक प्रश्न पैटर्न से अभ्यास करना।' },
    ],
    definitions: [
      { term: { en: 'Equi-Percentile Normalization', hi: 'इक्वि-पर्सेंटाइल नॉर्मलाइज़ेशन' }, meaning: { en: 'Method ensuring multi-shift CUET scores stay fair regardless of slight shift difficulty differences.', hi: 'विभिन्न शिफ्टों के स्कोर को न्यायसंगत बनाने की सांख्यिकीय विधि।' } },
    ],
    practiceMcqs: [
      {
        id: 'cuet-pat-q1',
        prompt: { en: 'How many maximum subjects can a candidate choose in CUET UG under the updated streamlined format?', hi: 'नए पैटर्न में उम्मीदवार CUET UG में अधिकतम कितने विषय चुन सकता है?' },
        options: [
          { en: '3 subjects', hi: '3 विषय' },
          { en: '5 subjects', hi: '5 विषय' },
          { en: '9 subjects', hi: '9 विषय' },
          { en: '12 subjects', hi: '12 विषय' },
        ],
        correctIndex: 1,
        explanation: { en: 'Candidates may select up to 5 subjects across Languages, Domain Subjects, and General Aptitude Test.', hi: 'उम्मीदवार भाषा, डोमेन व जनरल टेस्ट मिलाकर अधिकतम 5 विषय चुन सकते हैं।' },
        distractorNote: { en: 'Older 6–10 subject limits were streamlined down to 5.', hi: 'पुरानी 6–10 विषयों की सीमा को घटाकर 5 कर दिया गया है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Practice solving 50 NCERT-based MCQs in under 50 minutes to keep 10 min for review.', hi: '50 NCERT आधारित MCQs को 50 मिनट में हल करने का अभ्यास करें।' },
    ],
    faqs: [
      { question: { en: 'Is CUET UG offered in Hindi?', hi: 'क्या CUET UG हिंदी में होती है?' }, answer: { en: 'Yes. All domain papers and the General Test are offered in English, Hindi, and 11 regional languages.', hi: 'हाँ। सभी डोमेन और जनरल टेस्ट हिंदी व अंग्रेज़ी सहित 13 भाषाओं में उपलब्ध हैं।' } },
    ],
    relatedSlugs: ['syllabus', 'preparation-strategy', 'selection-process', ''],
  },
];
