import { SscCglClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const PUBLISHED = '2026-12-29';
const SSC_SRC = [{ label: 'Staff Selection Commission (ssc.gov.in)', url: 'https://ssc.gov.in' }];

export const SSC_CGL_CLUSTER_PART_1: SscCglClusterArticle[] = [
  /* ------------------------------------------------------------------------
     01. SSC CGL Pillar Hub — Overview
     ------------------------------------------------------------------------ */
  {
    slug: '',
    blogId: 'SR1-001',
    order: 1,
    shortLabel: { en: 'Overview', hi: 'परिचय' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 7,
    primaryKeyword: 'what is ssc cgl exam',
    seoTitle: 'SSC CGL Complete Guide (EN & HI): Overview, Posts, Stages & Preparation | SatyaRaj ONE',
    metaDescription:
      'Complete bilingual (English & Hindi) SSC CGL guide covering what the exam is, Group B & C posts, Tier-I and Tier-II stages, eligibility snapshot, and step-by-step preparation path.',
    h1: {
      en: 'SSC CGL Complete Guide: Overview, Posts, Stages & How the Exam Works',
      hi: 'SSC CGL संपूर्ण मार्गदर्शिका: परीक्षा परिचय, प्रमुख पद, चरण और तैयारी की दिशा',
    },
    deck: {
      en: 'Everything a serious graduate aspirant needs to understand the Staff Selection Commission Combined Graduate Level examination — connected to 11 deep-dive bilingual guides so you never need five open browser tabs.',
      hi: 'कर्मचारी चयन आयोग (SSC) की संयुक्त स्नातक स्तरीय परीक्षा (CGL) को गहराई से समझने के लिए एक संपूर्ण द्विभाषी केंद्र — 11 विस्तृत जुड़े हुए लेखों के साथ।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'selection-pipeline',
    diagramCaption: {
      en: 'Fig. 1 — Complete end-to-end SSC CGL selection pipeline from One-Time Registration to departmental joining.',
      hi: 'चित्र 1 — वन-टाइम रजिस्ट्रेशन से लेकर अंतिम नियुक्ति तक SSC CGL की पूरी चयन प्रक्रिया।',
    },
    quickFacts: [
      { label: { en: 'Exam Name', hi: 'परीक्षा का नाम' }, value: { en: 'Combined Graduate Level Examination (CGL)', hi: 'संयुक्त स्नातक स्तरीय परीक्षा (CGL)' } },
      { label: { en: 'Conducting Body', hi: 'आयोजक संस्था' }, value: { en: 'Staff Selection Commission (SSC)', hi: 'कर्मचारी चयन आयोग (SSC)' } },
      { label: { en: 'Cadre / Posts', hi: 'पद वर्ग' }, value: { en: 'Group B (Non-Gazetted / select Gazetted) & Group C', hi: 'ग्रुप B और ग्रुप C केंद्रीय मंत्रालय पद' } },
      { label: { en: 'Minimum Qualification', hi: 'न्यूनतम योग्यता' }, value: { en: 'Bachelor’s degree (stream-specific for JSO/SI Gr-II)', hi: 'स्नातक डिग्री (JSO/SI हेतु विषय शर्तें)' } },
      { label: { en: 'Mode of Exam', hi: 'परीक्षा का माध्यम' }, value: { en: 'Computer-Based Test (CBT) + Typing (DEST)', hi: 'कंप्यूटर आधारित परीक्षा (CBT) + टाइपिंग (DEST)' } },
      { label: { en: 'Languages', hi: 'भाषा विकल्प' }, value: { en: 'English & Hindi (except English comprehension)', hi: 'अंग्रेज़ी और हिंदी (अंग्रेज़ी खंड को छोड़कर)' } },
      { label: { en: 'Stages', hi: 'चयन चरण' }, value: { en: 'Tier-I (Qualifying) + Tier-II (Merit) + DV', hi: 'टियर-I (क्वालिफाइंग) + टियर-II (मेरिट) + DV' } },
      { label: { en: 'Official Website', hi: 'आधिकारिक वेबसाइट' }, value: { en: 'ssc.gov.in', hi: 'ssc.gov.in' } },
    ],
    sections: [
      {
        id: 'what-is-ssc-cgl',
        heading: { en: '1. What Is the SSC CGL Examination?', hi: '1. SSC CGL परीक्षा क्या है?' },
        paragraphs: [
          {
            en: 'The Combined Graduate Level Examination (SSC CGL) is one of India’s most respected national recruitment examinations for graduate candidates. Conducted annually by the Staff Selection Commission, it recruits officers and assistants across central government ministries, departments, and constitutional bodies such as the Central Secretariat, Ministry of External Affairs, Income Tax Department, CBIC (GST & Customs), CAG, and CBI.',
            hi: 'संयुक्त स्नातक स्तरीय परीक्षा (SSC CGL) भारत की सबसे प्रतिष्ठित राष्ट्रीय स्नातक भर्ती परीक्षाओं में से एक है। कर्मचारी चयन आयोग (SSC) द्वारा प्रतिवर्ष आयोजित इस परीक्षा के माध्यम से केंद्रीय सचिवालय, विदेश मंत्रालय, आयकर विभाग, CBIC (GST व कस्टम्स), CAG और CBI जैसे विभागों में नियुक्तियाँ होती हैं।',
          },
          {
            en: 'Unlike interview-heavy civil services selections, SSC CGL evaluates candidates transparently through objective computer-based testing, a computer knowledge qualifier, and a data entry speed test (DEST). Merit depends entirely on your Tier-II performance.',
            hi: 'साक्षात्कार आधारित सिविल सेवा परीक्षाओं के विपरीत, SSC CGL में चयन पूरी तरह वस्तुनिष्ठ कंप्यूटर आधारित परीक्षा (CBT), कंप्यूटर ज्ञान परीक्षण और टाइपिंग टेस्ट (DEST) के माध्यम से होता है। अंतिम मेरिट केवल टियर-II के अंकों पर बनती है।',
          },
        ],
      },
      {
        id: 'major-posts',
        heading: { en: '2. Popular Ministries & Posts Filled Through SSC CGL', hi: '2. SSC CGL से मिलने वाले प्रमुख पद और विभाग' },
        paragraphs: [
          {
            en: 'The exact list of notified posts changes slightly each recruitment cycle based on ministry vacancies. Broadly, posts fall into four career families:',
            hi: 'हर भर्ती चक्र में रिक्तियों के अनुसार पदों की सटीक सूची बदलती है, लेकिन मुख्य रूप से पद चार श्रेणियों में आते हैं:',
          },
        ],
        table: {
          caption: { en: 'Overview of Major SSC CGL Post Families', hi: 'SSC CGL की प्रमुख पद श्रेणियों का अवलोकन' },
          headers: [
            { en: 'Post Family', hi: 'पद श्रेणी' },
            { en: 'Representative Roles', hi: 'प्रमुख पद' },
            { en: 'Pay Level (7th CPC)', hi: 'पे लेवल (7th CPC)' },
          ],
          rows: [
            [{ en: 'Secretariat & Policy', hi: 'सचिवालय व नीति' }, { en: 'ASO in CSS, MEA, IB, Railway Board, AFHQ', hi: 'ASO (CSS, MEA, IB, रेलवे बोर्ड)' }, { en: 'Level 7', hi: 'लेवल 7' }],
            [{ en: 'Enforcement & Revenue', hi: 'प्रवर्तन व राजस्व' }, { en: 'Income Tax Inspector, GST/Excise Inspector, Examiner, ED', hi: 'आयकर निरीक्षक, GST निरीक्षक, एग्जामिनर' }, { en: 'Level 7', hi: 'लेवल 7' }],
            [{ en: 'Statistics & Audit', hi: 'सांख्यिकी व लेखा' }, { en: 'Junior Statistical Officer (JSO), Auditor, Accountant', hi: 'JSO, ऑडिटर, अकाउंटेंट' }, { en: 'Level 5–6', hi: 'लेवल 5–6' }],
            [{ en: 'Clerical & Tax Support', hi: 'लिपिकीय व कर सहायता' }, { en: 'Tax Assistant, Postal/Sorting Assistant, UDC/SSA', hi: 'टैक्स असिस्टेंट, डाक सहायक, UDC' }, { en: 'Level 4', hi: 'लेवल 4' }],
          ],
        },
      },
      {
        id: 'how-stages-work',
        heading: { en: '3. How the Two-Tier Examination Works', hi: '3. दो-स्तरीय परीक्षा प्रणाली कैसे काम करती है?' },
        paragraphs: [
          {
            en: 'SSC streamlined the CGL selection system to reduce multi-year delays. Tier-I acts strictly as a screening test: candidates must clear the Tier-I cut-off to sit for Tier-II, but Tier-I marks are not added to the final merit list.',
            hi: 'भर्ती प्रक्रिया में देरी कम करने के लिए SSC ने दो-स्तरीय पैटर्न लागू किया है। टियर-I केवल प्रारंभिक छँटनी परीक्षा है: इसके अंक अंतिम मेरिट में नहीं जुड़ते।',
          },
          {
            en: 'Tier-II Paper-I determines selection for almost all posts. Its 390-mark merit score combines Mathematical Abilities (90), Reasoning & General Intelligence (90), English Language & Comprehension (135), and General Awareness (75). Note that English carries the largest single share (34.6%) — a critical insight many beginners miss.',
            hi: 'अधिकांश पदों की अंतिम मेरिट टियर-II पेपर-I के 390 अंकों से बनती है — गणित (90), रीजनिंग (90), अंग्रेज़ी (135) और सामान्य जागरूकता (75)। ध्यान दें कि अंग्रेज़ी का हिस्सा सबसे बड़ा (34.6%) है।',
          },
        ],
        callout: {
          title: { en: 'Smart Beginner Insight', hi: 'शुरुआती छात्रों के लिए ज़रूरी बात' },
          body: {
            en: 'Many candidates spend 80% of their time only on Maths shortcuts while ignoring English comprehension and Computer basics. Treating English (34.6% merit weight) and daily Computer revision seriously yields higher rank gains in less time.',
            hi: 'कई अभ्यर्थी केवल गणित के शॉर्टकट पर अधिक समय लगाते हैं और अंग्रेज़ी व कंप्यूटर को अनदेखा करते हैं। अंग्रेज़ी (34.6% मेरिट) और कंप्यूटर पर संतुलित समय देने से रैंक तेज़ी से सुधरती है।',
          },
        },
      },
    ],
    commonMistakes: [
      { en: 'Starting preparation with random mock tests before finishing foundational NCERT concepts and arithmetic basics.', hi: 'बुनियादी कॉन्सेप्ट और अंकगणित पूरा किए बिना सीधे रैंडम मॉक टेस्ट देना।' },
      { en: 'Assuming Tier-I marks add to the final selection score.', hi: 'यह मान लेना कि टियर-I के अंक अंतिम मेरिट में जुड़ते हैं।' },
      { en: 'Ignoring the Computer Knowledge module and DEST typing test until the final week.', hi: 'कंप्यूटर ज्ञान और टाइपिंग टेस्ट (DEST) को आखिरी सप्ताह तक टाल देना।' },
    ],
    definitions: [
      { term: { en: 'Qualifying Stage', hi: 'क्वालिफाइंग चरण' }, meaning: { en: 'A test or module you must pass to remain eligible, without its marks counting in the final ranking.', hi: 'ऐसा परीक्षण जिसे पास करना अनिवार्य है, परंतु इसके अंक अंतिम रैंक में नहीं जुड़ते।' } },
      { term: { en: 'DEST', hi: 'DEST (डेटा एंट्री स्पीड टेस्ट)' }, meaning: { en: 'A 15-minute typing test measuring accuracy and speed on a computer keyboard in Tier-II.', hi: 'टियर-II में 15 मिनट का टाइपिंग परीक्षण जो कंप्यूटर पर गति और सटीकता मापता है।' } },
      { term: { en: 'OTR', hi: 'OTR (वन-टाइम रजिस्ट्रेशन)' }, meaning: { en: 'A permanent candidate profile created once on ssc.gov.in used across all SSC exams.', hi: 'ssc.gov.in पर एक बार बनने वाला स्थायी प्रोफ़ाइल जो सभी SSC परीक्षाओं में उपयोग होता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-ov-1',
        prompt: { en: 'Which subject carries the highest single weightage in the SSC CGL Tier-II Paper-I merit score (390 marks)?', hi: 'SSC CGL टियर-II पेपर-I (390 अंक मेरिट) में किस विषय का सर्वाधिक वेटेज होता है?' },
        options: [
          { en: 'Mathematical Abilities', hi: 'गणितीय क्षमता' },
          { en: 'Reasoning & General Intelligence', hi: 'रीजनिंग व सामान्य बुद्धिमत्ता' },
          { en: 'English Language & Comprehension', hi: 'अंग्रेज़ी भाषा और बोध' },
          { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'English has 45 questions × 3 marks = 135 marks out of 390 (~34.6%), higher than Maths (90), Reasoning (90), and GA (75).',
          hi: 'अंग्रेज़ी में 45 प्रश्न × 3 अंक = 135 अंक (कुल 390 में से लगभग 34.6%) होते हैं, जो अन्य सभी विषयों से अधिक है।',
        },
        distractorNote: {
          en: 'Maths and Reasoning are tied at 90 marks each; GA carries 75 marks.',
          hi: 'गणित और रीजनिंग दोनों 90-90 अंक के होते हैं तथा GA 75 अंक का होता है।',
        },
      },
      {
        id: 'ssc-ov-2',
        prompt: { en: 'Are SSC CGL Tier-I marks included in the final merit list?', hi: 'क्या SSC CGL टियर-I के अंक अंतिम मेरिट सूची में जोड़े जाते हैं?' },
        options: [
          { en: 'Yes, 50% of Tier-I is added', hi: 'हाँ, टियर-I के 50% अंक जुड़ते हैं' },
          { en: 'Yes, 100% of Tier-I is added', hi: 'हाँ, टियर-I के 100% अंक जुड़ते हैं' },
          { en: 'No, Tier-I is qualifying in nature only', hi: 'नहीं, टियर-I केवल क्वालिफाइंग है' },
          { en: 'Only for Group C posts', hi: 'केवल ग्रुप C पदों के लिए' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Tier-I is strictly a screening/qualifying examination to shortlist candidates for Tier-II.',
          hi: 'टियर-I केवल अभ्यर्थियों को टियर-II के लिए चुनने हेतु एक क्वालिफाइंग परीक्षा है।',
        },
        distractorNote: {
          en: 'Since the revised pattern, no percentage of Tier-I marks counts toward final ranking.',
          hi: 'नए पैटर्न में टियर-I के कोई भी अंक अंतिम रैंक में नहीं जोड़े जाते।',
        },
      },
    ],
    revisionChecklist: [
      { en: 'I know whether I qualify for general graduate posts or also JSO/SI posts.', hi: 'मुझे पता है कि मैं सामान्य स्नातक पदों के लिए योग्य हूँ या JSO/SI के लिए भी।' },
      { en: 'I understand Tier-I is qualifying and Tier-II Paper-I (390 marks) decides rank.', hi: 'मैं समझता/समझती हूँ कि टियर-I क्वालिफाइंग है और टियर-II (390 अंक) रैंक तय करता है।' },
      { en: 'I have bookmarked ssc.gov.in to verify official notices directly.', hi: 'मैंने आधिकारिक सूचनाएँ जाँचने के लिए ssc.gov.in को बुकमार्क किया है।' },
    ],
    faqs: [
      {
        question: { en: 'Is SSC CGL conducted every year?', hi: 'क्या SSC CGL परीक्षा हर साल होती है?' },
        answer: {
          en: 'Yes, SSC publishes an annual tentative calendar on ssc.gov.in listing the notification window and Tier-I schedule for CGL.',
          hi: 'हाँ, SSC हर वर्ष ssc.gov.in पर वार्षिक कैलेंडर जारी करता है जिसमें CGL की आवेदन व परीक्षा तिथियाँ दी जाती हैं।',
        },
      },
      {
        question: { en: 'Is there an interview in SSC CGL?', hi: 'क्या SSC CGL में इंटरव्यू होता है?' },
        answer: {
          en: 'No. There is no personal interview for SSC CGL posts. Final selection is based on Tier-II scores, qualifying Computer/DEST modules, and document verification.',
          hi: 'नहीं, SSC CGL में कोई व्यक्तिगत इंटरव्यू नहीं होता। अंतिम चयन टियर-II, कंप्यूटर/DEST और दस्तावेज़ सत्यापन के आधार पर होता है।',
        },
      },
    ],
    relatedSlugs: ['eligibility', 'age-limit', 'syllabus', 'exam-pattern', 'salary-career', 'preparation-strategy'],
  },

  /* ------------------------------------------------------------------------
     02. SSC CGL Eligibility
     ------------------------------------------------------------------------ */
  {
    slug: 'eligibility',
    blogId: 'SR1-002',
    order: 2,
    shortLabel: { en: 'Eligibility', hi: 'पात्रता' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'ssc cgl eligibility criteria',
    seoTitle: 'SSC CGL Eligibility Criteria (EN & HI): Nationality, Attempts & Rules | SatyaRaj ONE',
    metaDescription:
      'Verify SSC CGL eligibility criteria in English and Hindi — nationality rules, number of attempts allowed, physical standards for Inspector posts, and PwBD guidelines.',
    h1: {
      en: 'SSC CGL Eligibility Criteria: Nationality, Attempts & Post-Wise Rules',
      hi: 'SSC CGL पात्रता मानदंड: राष्ट्रीयता, प्रयासों की संख्या और पदवार नियम',
    },
    deck: {
      en: 'Check whether you are eligible to apply for SSC CGL before starting preparation — covering nationality, attempt limits, physical standards for specific enforcement posts, and disability exemptions.',
      hi: 'तैयारी शुरू करने से पहले जानें कि आप SSC CGL के लिए पात्र हैं या नहीं — राष्ट्रीयता, प्रयास सीमा, शारीरिक मानक और दिव्यांगजन नियमों की स्पष्ट जानकारी।',
    },
    officialSources: SSC_SRC,
    quickFacts: [
      { label: { en: 'Number of Attempts', hi: 'अधिकतम प्रयास' }, value: { en: 'No fixed cap (bounded only by upper age limit)', hi: 'कोई निश्चित सीमा नहीं (आयु सीमा तक आवेदन संभव)' } },
      { label: { en: 'Citizenship', hi: 'राष्ट्रीयता' }, value: { en: 'Indian citizen (or eligible Nepal/Bhutan/refugee categories)', hi: 'भारतीय नागरिक (या मान्य नेपाल/भूटान/शरणार्थी श्रेणी)' } },
      { label: { en: 'Base Age Range', hi: 'सामान्य आयु सीमा' }, value: { en: '18–27, 20–30, 18–30 or 18–32 yrs (post-wise)', hi: '18–27, 20–30, 18–30 या 18–32 वर्ष (पदानुसार)' } },
      { label: { en: 'Degree Stream', hi: 'स्नातक विषय' }, value: { en: 'Any discipline for most posts', hi: 'अधिकांश पदों के लिए किसी भी विषय में स्नातक' } },
      { label: { en: 'Physical Standards', hi: 'शारीरिक मानक' }, value: { en: 'Required only for select posts (Inspector CBIC, CBN, etc.)', hi: 'केवल कुछ पदों हेतु (CBIC निरीक्षक, CBN आदि)' } },
    ],
    sections: [
      {
        id: 'three-pillars',
        heading: { en: '1. The Three Pillars of SSC CGL Eligibility', hi: '1. SSC CGL पात्रता के तीन मुख्य आधार' },
        paragraphs: [
          {
            en: 'To remain eligible through document verification, a candidate must satisfy all three dimensions simultaneously: Nationality, Age Limit (as on the official crucial date), and Educational Qualification (awarded before the cut-off date stated in the notice).',
            hi: 'दस्तावेज़ सत्यापन तक पात्र बने रहने के लिए अभ्यर्थी को तीन शर्तें एक साथ पूरी करनी होंगी: राष्ट्रीयता, आधिकारिक कट-ऑफ तिथि तक आयु सीमा, और शैक्षणिक योग्यता।',
          },
        ],
        bullets: [
          { en: 'Nationality: Must be a citizen of India, or a subject of Nepal/Bhutan, or a person of Indian origin migrated from specified countries with an eligibility certificate issued by the Government of India.', hi: 'राष्ट्रीयता: भारत का नागरिक, अथवा नेपाल/भूटान का नागरिक, अथवा भारत सरकार के पात्रता प्रमाणपत्र धारक निर्दिष्ट देशों से प्रवासी भारतीय मूल का व्यक्ति।' },
          { en: 'Attempt Limit: Unlike UPSC CSE (which limits attempts), SSC CGL imposes NO limit on the number of attempts. You may appear every year as long as you remain within the age limit for your category and chosen post.', hi: 'प्रयास सीमा: UPSC के विपरीत SSC CGL में प्रयासों की कोई तय संख्या नहीं है। आप आयु सीमा के भीतर हर वर्ष परीक्षा दे सकते हैं।' },
          { en: 'Physical & Medical Tests: Ordinary desk posts (ASO, Auditor, Tax Assistant) require standard medical fitness only. Enforcement posts such as Inspector (Central Excise/Examiner/Preventive Officer) and Sub-Inspector (CBN/CBI) require notified height, chest, vision, and walking/cycling standards.', hi: 'शारीरिक व मेडिकल मानक: ASO, ऑडिटर और टैक्स असिस्टेंट के लिए सामान्य मेडिकल फिटनेस पर्याप्त है। CBIC निरीक्षक, प्रिवेंटिव ऑफिसर व CBI/CBN SI पदों के लिए ऊँचाई, सीना व शारीरिक परीक्षण लागू होते हैं।' },
        ],
      },
      {
        id: 'post-eligibility-table',
        heading: { en: '2. Quick Eligibility Comparison Table', hi: '2. त्वरित पात्रता तुलना तालिका' },
        paragraphs: [
          {
            en: 'Use this matrix to confirm whether special physical or subject requirements apply to your target roles:',
            hi: 'इस तालिका से जानें कि आपके पसंदीदा पद पर कोई विशेष विषय या शारीरिक शर्त लागू है या नहीं:',
          },
        ],
        table: {
          caption: { en: 'SSC CGL Eligibility Differences by Post Group', hi: 'पद समूह के अनुसार पात्रता अंतर' },
          headers: [
            { en: 'Post Group', hi: 'पद समूह' },
            { en: 'Degree Rule', hi: 'डिग्री नियम' },
            { en: 'Physical Test?', hi: 'शारीरिक परीक्षण?' },
          ],
          rows: [
            [{ en: 'ASO (CSS, MEA, AFHQ, IB)', hi: 'ASO (CSS, MEA, AFHQ, IB)' }, { en: 'Any Bachelor’s', hi: 'कोई भी स्नातक' }, { en: 'No', hi: 'नहीं' }],
            [{ en: 'Income Tax Inspector', hi: 'आयकर निरीक्षक' }, { en: 'Any Bachelor’s', hi: 'कोई भी स्नातक' }, { en: 'No (standard medical)', hi: 'नहीं (सामान्य मेडिकल)' }],
            [{ en: 'CBIC Inspector (GST / Examiner / PO)', hi: 'CBIC निरीक्षक (GST / एग्जामिनर / PO)' }, { en: 'Any Bachelor’s', hi: 'कोई भी स्नातक' }, { en: 'Yes (Height / Walking)', hi: 'हाँ (ऊँचाई / पैदल चाल)' }],
            [{ en: 'Junior Statistical Officer (JSO)', hi: 'कनिष्ठ सांख्यिकी अधिकारी (JSO)' }, { en: '60% Maths in 12th OR Statistics in Degree', hi: '12वीं में 60% गणित या स्नातक में सांख्यिकी' }, { en: 'No', hi: 'नहीं' }],
            [{ en: 'Tax Assistant / Auditor / Accountant', hi: 'टैक्स असिस्टेंट / ऑडिटर' }, { en: 'Any Bachelor’s', hi: 'कोई भी स्नातक' }, { en: 'No (DEST typing required)', hi: 'नहीं (DEST टाइपिंग ज़रूरी)' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Ignoring colour-blindness restrictions for Examiner/Preventive Officer/CBN posts when filling post preferences.', hi: 'पोस्ट वरीयता भरते समय एग्जामिनर/प्रिवेंटिव ऑफिसर पदों पर कलर ब्लाइंडनेस नियम न देखना।' },
      { en: 'Assuming you have only 6 attempts (that rule belongs to UPSC CSE General, not SSC CGL).', hi: 'यह भ्रम रखना कि केवल 6 प्रयास मिलते हैं (वह नियम UPSC CSE के लिए है, SSC CGL में नहीं)।' },
    ],
    definitions: [
      { term: { en: 'Crucial Date', hi: 'निर्णायक तिथि (Crucial Date)' }, meaning: { en: 'The specific date listed in the official notification on which your age, degree, and category certificate validity are verified.', hi: 'अधिसूचना में दी गई वह तिथि जिस पर आपकी आयु और डिग्री की पात्रता गिनी जाती है।' } },
      { term: { en: 'PwBD', hi: 'PwBD (दिव्यांगजन श्रेणी)' }, meaning: { en: 'Persons with Benchmark Disabilities (40% or more notified disability) eligible for age relaxation, scribe assistance, and identified posts.', hi: '40% या अधिक निर्दिष्ट दिव्यांगता वाले अभ्यर्थी जिन्हें आयु छूट व स्क्राइब सुविधा मिलती है।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-el-1',
        prompt: { en: 'How many maximum attempts are allowed for a General (UR) candidate in SSC CGL?', hi: 'SSC CGL में सामान्य (UR) वर्ग के अभ्यर्थी को अधिकतम कितने प्रयास मिलते हैं?' },
        options: [
          { en: '4 attempts', hi: '4 प्रयास' },
          { en: '6 attempts', hi: '6 प्रयास' },
          { en: '9 attempts', hi: '9 प्रयास' },
          { en: 'No fixed limit (until upper age limit)', hi: 'कोई तय सीमा नहीं (आयु सीमा तक)' },
        ],
        correctIndex: 3,
        explanation: {
          en: 'SSC CGL has no attempt cap; eligibility ends only when you cross the upper age limit for your category and post.',
          hi: 'SSC CGL में प्रयासों की कोई संख्या तय नहीं है; आप अपनी श्रेणी और पद की अधिकतम आयु सीमा तक आवेदन कर सकते हैं।',
        },
        distractorNote: {
          en: '6 attempts (UR) and 9 attempts (OBC) apply to UPSC Civil Services, not SSC CGL.',
          hi: '6 प्रयास (UR) और 9 प्रयास (OBC) UPSC CSE के नियम हैं, SSC CGL के नहीं।',
        },
      },
    ],
    revisionChecklist: [
      { en: 'Verified nationality and ID proof match my matriculation certificate.', hi: 'राष्ट्रीयता और पहचान पत्र मेरे 10वीं प्रमाणपत्र से मेल खाते हैं।' },
      { en: 'Checked whether my chosen posts have height/vision requirements.', hi: 'मैंने अपने पसंदीदा पदों की शारीरिक/दृष्टि शर्तें जाँच ली हैं।' },
    ],
    faqs: [
      {
        question: { en: 'Are final-year graduation students eligible to apply?', hi: 'क्या अंतिम वर्ष के छात्र आवेदन कर सकते हैं?' },
        answer: {
          en: 'Yes, provisionally — provided your final result is officially declared on or before the crucial date mentioned in that year’s SSC CGL notification.',
          hi: 'हाँ, बशर्ते आपका अंतिम परिणाम उस वर्ष की आधिकारिक अधिसूचना में दी गई निर्णायक तिथि तक घोषित हो जाए।',
        },
      },
    ],
    relatedSlugs: ['age-limit', 'qualification', 'application-process', 'salary-career'],
  },

  /* ------------------------------------------------------------------------
     03. SSC CGL Age Limit & Relaxation
     ------------------------------------------------------------------------ */
  {
    slug: 'age-limit',
    blogId: 'SR1-003',
    order: 3,
    shortLabel: { en: 'Age Limit', hi: 'आयु सीमा' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'ssc cgl age limit',
    seoTitle: 'SSC CGL Age Limit & Category Relaxation (Post-Wise Guide in EN & HI) | SatyaRaj ONE',
    metaDescription:
      'Post-wise SSC CGL age limits (18–27, 20–30, 18–30, 18–32 years) and category relaxation chart for OBC, SC, ST, PwBD, Ex-Servicemen, and Central Government employees.',
    h1: {
      en: 'SSC CGL Age Limit & Category Relaxation (Post-Wise Breakdown)',
      hi: 'SSC CGL आयु सीमा और श्रेणीवार छूट (पोस्टवार संपूर्ण विवरण)',
    },
    deck: {
      en: 'Because SSC CGL groups dozens of posts under one exam, the upper age limit depends on the exact post you target — and whether you qualify for government category relaxation.',
      hi: 'SSC CGL एक ही परीक्षा के माध्यम से कई पदों पर भर्ती करती है, इसलिए अधिकतम आयु सीमा आपके लक्षित पद और श्रेणी के अनुसार अलग-अलग होती है।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'age-relaxation-scale',
    diagramCaption: {
      en: 'Fig. 2 — Visual comparison of upper age relaxation added on top of each post’s base General (UR) age limit.',
      hi: 'चित्र 2 — प्रत्येक पद की सामान्य (UR) आयु सीमा के ऊपर मिलने वाली श्रेणीवार अतिरिक्त छूट।',
    },
    quickFacts: [
      { label: { en: 'Minimum Age', hi: 'न्यूनतम आयु' }, value: { en: '18 years (20 yrs for CSS/MEA/IB/Railway ASO)', hi: '18 वर्ष (कुछ ASO पदों हेतु 20 वर्ष)' } },
      { label: { en: 'Maximum Age (UR)', hi: 'अधिकतम आयु (UR)' }, value: { en: '27, 30, or 32 years depending on post', hi: 'पदानुसार 27, 30 या 32 वर्ष' } },
      { label: { en: 'OBC Relaxation', hi: 'OBC छूट' }, value: { en: '+3 years (Non-Creamy Layer only)', hi: '+3 वर्ष (केवल नॉन-क्रीमी लेयर)' } },
      { label: { en: 'SC / ST Relaxation', hi: 'SC / ST छूट' }, value: { en: '+5 years', hi: '+5 वर्ष' } },
      { label: { en: 'PwBD Relaxation', hi: 'PwBD छूट' }, value: { en: '+10 (UR), +13 (OBC), +15 (SC/ST) years', hi: '+10 (UR), +13 (OBC), +15 (SC/ST) वर्ष' } },
    ],
    sections: [
      {
        id: 'post-wise-age',
        heading: { en: '1. Four Standard Age Bands in SSC CGL', hi: '1. SSC CGL की चार मानक आयु श्रेणियाँ' },
        paragraphs: [
          {
            en: 'Even if you cross 27 years of age as a General (UR) candidate, you are NOT locked out of SSC CGL — several Group B posts such as Income Tax Inspector, GST Inspector, and ASO remain open until age 30, and JSO goes up to 32.',
            hi: 'यदि आप सामान्य वर्ग में 27 वर्ष के हो चुके हैं, तब भी आप पूरी तरह बाहर नहीं होते — आयकर/GST निरीक्षक और ASO जैसे कई ग्रुप B पद 30 वर्ष तक तथा JSO पद 32 वर्ष तक खुले रहते हैं।',
          },
        ],
        table: {
          caption: { en: 'Representative Post-Wise Age Limits (General / UR)', hi: 'प्रमुख पदवार आयु सीमाएँ (सामान्य / UR)' },
          headers: [
            { en: 'Age Band', hi: 'आयु सीमा' },
            { en: 'Representative Posts', hi: 'प्रमुख पद' },
          ],
          rows: [
            [{ en: '18 – 27 years', hi: '18 – 27 वर्ष' }, { en: 'Auditor, Accountant, Tax Assistant, Postal/Sorting Assistant, UDC', hi: 'ऑडिटर, अकाउंटेंट, टैक्स असिस्टेंट, डाक सहायक, UDC' }],
            [{ en: '20 – 30 years', hi: '20 – 30 वर्ष' }, { en: 'ASO in CSS, MEA, IB, Railway Board, AFHQ', hi: 'ASO (CSS, MEA, IB, रेलवे बोर्ड, AFHQ)' }],
            [{ en: '18 – 30 years', hi: '18 – 30 वर्ष' }, { en: 'Income Tax Inspector, CBIC GST/Excise Inspector, Examiner, Preventive Officer, ED AEO', hi: 'आयकर निरीक्षक, GST निरीक्षक, एग्जामिनर, ED AEO' }],
            [{ en: 'Up to 32 years', hi: '32 वर्ष तक' }, { en: 'Junior Statistical Officer (JSO)', hi: 'कनिष्ठ सांख्यिकी अधिकारी (JSO)' }],
          ],
        },
      },
      {
        id: 'relaxation-matrix',
        heading: { en: '2. Category-Wise Upper Age Relaxation Table', hi: '2. श्रेणीवार अधिकतम आयु छूट तालिका' },
        paragraphs: [
          {
            en: 'Age relaxation applies to valid Central Government category certificates (not solely state-list OBC formats). Always verify your certificate format before document verification.',
            hi: 'आयु छूट केवल केंद्र सरकार के मान्य श्रेणी प्रमाणपत्रों पर ही लागू होती है। दस्तावेज़ सत्यापन से पहले प्रमाणपत्र प्रारूप ज़रूर जाँच लें।',
          },
        ],
        table: {
          caption: { en: 'Central Government Age Relaxation Norms', hi: 'केंद्र सरकार आयु छूट मानदंड' },
          headers: [
            { en: 'Category', hi: 'श्रेणी' },
            { en: 'Permissible Relaxation Beyond Upper Limit', hi: 'अधिकतम आयु से अतिरिक्त छूट' },
          ],
          rows: [
            [{ en: 'SC / ST', hi: 'SC / ST' }, { en: '5 years', hi: '5 वर्ष' }],
            [{ en: 'OBC (Central Non-Creamy Layer)', hi: 'OBC (केंद्रीय नॉन-क्रीमी लेयर)' }, { en: '3 years', hi: '3 वर्ष' }],
            [{ en: 'PwBD (Unreserved)', hi: 'PwBD (अनारक्षित)' }, { en: '10 years', hi: '10 वर्ष' }],
            [{ en: 'PwBD (OBC)', hi: 'PwBD (OBC)' }, { en: '13 years', hi: '13 वर्ष' }],
            [{ en: 'PwBD (SC/ST)', hi: 'PwBD (SC/ST)' }, { en: '15 years', hi: '15 वर्ष' }],
            [{ en: 'Ex-Servicemen (ESM)', hi: 'भूतपूर्व सैनिक (ESM)' }, { en: '3 years after deduction of military service', hi: 'सैन्य सेवा घटाने के बाद 3 वर्ष' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Using a State OBC certificate instead of the Central Government Non-Creamy Layer OBC format.', hi: 'केंद्रीय नॉन-क्रीमी लेयर प्रारूप की जगह केवल राज्य स्तर का OBC प्रमाणपत्र लगाना।' },
      { en: 'Forgetting that crossing 27 disqualifies only 18–27 posts, not 18–30 Inspector/ASO posts.', hi: 'यह भूल जाना कि 27 पार करने पर केवल 18–27 वाले पद बंद होते हैं, 30 वर्ष वाले पद नहीं।' },
    ],
    definitions: [
      { term: { en: 'Date of Birth Proof', hi: 'जन्मतिथि प्रमाण' }, meaning: { en: 'SSC accepts ONLY the date of birth recorded in your Matriculation (Class 10) certificate.', hi: 'SSC केवल कक्षा 10 (मैट्रिक) प्रमाणपत्र में दर्ज जन्मतिथि को ही अंतिम मानता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-ag-1',
        prompt: { en: 'What is the maximum upper age relaxation for an OBC (Non-Creamy Layer) candidate applying for SSC CGL?', hi: 'SSC CGL में OBC (नॉन-क्रीमी लेयर) अभ्यर्थी को अधिकतम आयु में कितने वर्ष की छूट मिलती है?' },
        options: [
          { en: '2 years', hi: '2 वर्ष' },
          { en: '3 years', hi: '3 वर्ष' },
          { en: '5 years', hi: '5 वर्ष' },
          { en: '10 years', hi: '10 वर्ष' },
        ],
        correctIndex: 1,
        explanation: { en: 'OBC (Non-Creamy Layer) candidates receive +3 years beyond the post’s General upper age limit.', hi: 'OBC (नॉन-क्रीमी लेयर) अभ्यर्थियों को सामान्य अधिकतम आयु सीमा से +3 वर्ष की छूट मिलती है।' },
        distractorNote: { en: '+5 years is for SC/ST; +10 years is for PwBD (UR).', hi: '+5 वर्ष SC/ST और +10 वर्ष PwBD (UR) के लिए होता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Calculated exact age against the official crucial date in the latest notification.', hi: 'आधिकारिक निर्णायक तिथि के अनुसार अपनी सटीक आयु की गणना की है।' },
      { en: 'Prepared Central-format category certificate (if claiming relaxation).', hi: 'छूट लेने हेतु केंद्र सरकार के प्रारूप में प्रमाणपत्र तैयार रखा है।' },
    ],
    faqs: [
      {
        question: { en: 'Does EWS get age relaxation in SSC CGL?', hi: 'क्या EWS वर्ग को SSC CGL में आयु छूट मिलती है?' },
        answer: {
          en: 'No. EWS provides 10% reservation in vacancies, not relaxation in the upper age limit.',
          hi: 'नहीं, EWS में 10% रिक्ति आरक्षण मिलता है, अधिकतम आयु सीमा में छूट नहीं मिलती।',
        },
      },
    ],
    relatedSlugs: ['eligibility', 'qualification', 'salary-career'],
  },

  /* ------------------------------------------------------------------------
     04. SSC CGL Educational Qualification
     ------------------------------------------------------------------------ */
  {
    slug: 'qualification',
    blogId: 'SR1-004',
    order: 4,
    shortLabel: { en: 'Qualification', hi: 'शैक्षणिक योग्यता' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'ssc cgl educational qualification',
    seoTitle: 'SSC CGL Educational Qualification: Degrees Required for All Posts | SatyaRaj ONE',
    metaDescription:
      'Learn exact SSC CGL educational qualification rules in English & Hindi for ASO, Inspector, Auditor, JSO, Statistical Investigator, and final-year students.',
    h1: {
      en: 'SSC CGL Educational Qualification: Required Degrees for ASO, Inspector & JSO',
      hi: 'SSC CGL शैक्षणिक योग्यता: ASO, निरीक्षक और JSO के लिए आवश्यक डिग्रियाँ',
    },
    deck: {
      en: 'Most SSC CGL posts accept any Bachelor’s degree without minimum percentage barriers — except a few specialized statistical posts.',
      hi: 'SSC CGL के अधिकांश पदों पर किसी भी विषय में स्नातक पर्याप्त है और कोई न्यूनतम प्रतिशत शर्त नहीं होती — केवल कुछ सांख्यिकी पदों को छोड़कर।',
    },
    officialSources: SSC_SRC,
    quickFacts: [
      { label: { en: 'General Posts', hi: 'सामान्य पद' }, value: { en: 'Bachelor’s Degree in any discipline', hi: 'किसी भी मान्यता प्राप्त विषय में स्नातक' } },
      { label: { en: 'Minimum Percentage', hi: 'न्यूनतम प्रतिशत' }, value: { en: 'None for general posts (60% in 12th Maths option for JSO)', hi: 'सामान्य पदों हेतु कोई न्यूनतम प्रतिशत नहीं' } },
      { label: { en: 'Open University Degrees', hi: 'ओपन यूनिवर्सिटी डिग्री' }, value: { en: 'Accepted if UGC-DEB recognised', hi: 'UGC-DEB मान्यता प्राप्त होने पर मान्य' } },
      { label: { en: 'Final-Year Students', hi: 'अंतिम वर्ष छात्र' }, value: { en: 'Eligible if result arrives by cut-off date', hi: 'कट-ऑफ तिथि तक परिणाम आने पर पात्र' } },
    ],
    sections: [
      {
        id: 'degree-matrix',
        heading: { en: '1. Post-Wise Qualification Matrix', hi: '1. पदवार शैक्षणिक योग्यता तालिका' },
        paragraphs: [
          {
            en: 'Whether you hold a BA, BSc, BCom, BTech, BBA, BCA, or distance degree from a UGC-recognised university, you qualify for nearly every SSC CGL post.',
            hi: 'चाहे आपकी डिग्री BA, BSc, BCom, BTech, BBA, BCA हो या UGC से मान्यता प्राप्त दूरस्थ शिक्षा डिग्री, आप लगभग सभी SSC CGL पदों के लिए पात्र हैं।',
          },
        ],
        table: {
          caption: { en: 'Essential Qualification Requirements', hi: 'अनिवार्य शैक्षणिक योग्यता' },
          headers: [
            { en: 'Post', hi: 'पद' },
            { en: 'Required Qualification', hi: 'आवश्यक योग्यता' },
          ],
          rows: [
            [{ en: 'All General Posts (ASO, Inspector, Auditor, TA)', hi: 'सभी सामान्य पद (ASO, निरीक्षक, ऑडिटर, TA)' }, { en: 'Bachelor’s degree from a recognised university (no percentage cap)', hi: 'मान्यता प्राप्त विश्वविद्यालय से स्नातक डिग्री (कोई % सीमा नहीं)' }],
            [{ en: 'Junior Statistical Officer (JSO)', hi: 'कनिष्ठ सांख्यिकी अधिकारी (JSO)' }, { en: 'Bachelor’s with 60%+ in Class 12 Maths OR Bachelor’s with Statistics as a subject', hi: '12वीं गणित में 60%+ अंकों सहित स्नातक या स्नातक में सांख्यिकी विषय' }],
            [{ en: 'Statistical Investigator Grade-II', hi: 'सांख्यिकी अन्वेषक ग्रेड-II' }, { en: 'Bachelor’s degree with Statistics as a subject in all 3 years/6 semesters', hi: 'स्नातक में सभी 3 वर्ष / 6 सेमेस्टर सांख्यिकी विषय' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Ticking “JSO” preference without checking the 60% Class 12 Maths / Statistics degree rule.', hi: '12वीं गणित में 60% या सांख्यिकी विषय की शर्त देखे बिना JSO विकल्प चुनना।' },
      { en: 'Confusing provisional marksheets with degrees issued after the crucial date.', hi: 'कट-ऑफ तिथि के बाद घोषित परिणाम को मान्य मान लेना।' },
    ],
    definitions: [
      { term: { en: 'UGC-DEB Recognition', hi: 'UGC-DEB मान्यता' }, meaning: { en: 'Approval required for distance/open university degrees to be valid for central government jobs.', hi: 'केंद्रीय सरकारी नौकरियों के लिए दूरस्थ/ओपन डिग्री हेतु आवश्यक मान्यता।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-q-1',
        prompt: { en: 'Which post requires either 60% in Class 12 Mathematics or Statistics in graduation?', hi: 'किस पद के लिए 12वीं गणित में 60% या स्नातक में सांख्यिकी आवश्यक है?' },
        options: [
          { en: 'ASO in CSS', hi: 'ASO (CSS)' },
          { en: 'Income Tax Inspector', hi: 'आयकर निरीक्षक' },
          { en: 'Junior Statistical Officer (JSO)', hi: 'कनिष्ठ सांख्यिकी अधिकारी (JSO)' },
          { en: 'Tax Assistant', hi: 'टैक्स असिस्टेंट' },
        ],
        correctIndex: 2,
        explanation: { en: 'JSO requires a Bachelor’s degree with at least 60% in Class 12 Maths OR Statistics at degree level.', hi: 'JSO के लिए स्नातक के साथ 12वीं गणित में 60%+ अथवा स्नातक स्तर पर सांख्यिकी अनिवार्य है।' },
        distractorNote: { en: 'ASO, Inspector, and Tax Assistant accept any recognised Bachelor’s degree.', hi: 'ASO, निरीक्षक और टैक्स असिस्टेंट में किसी भी विषय में स्नातक मान्य है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Confirmed my university holds valid UGC recognition.', hi: 'पुष्टि कर ली है कि मेरा विश्वविद्यालय UGC से मान्यता प्राप्त है।' },
      { en: 'Verified degree completion date against SSC notification cut-off.', hi: 'अधिसूचना की कट-ऑफ तिथि से अपनी डिग्री तिथि का मिलान कर लिया है।' },
    ],
    faqs: [
      {
        question: { en: 'Can a BTech or BA student with 50% marks apply for Income Tax Inspector?', hi: 'क्या 50% अंक वाला BTech या BA छात्र आयकर निरीक्षक के लिए आवेदन कर सकता है?' },
        answer: { en: 'Yes. There is no minimum percentage requirement in graduation for Income Tax Inspector or other general SSC CGL posts.', hi: 'हाँ, आयकर निरीक्षक सहित सभी सामान्य SSC CGL पदों में स्नातक में कोई न्यूनतम प्रतिशत सीमा नहीं है।' },
      },
    ],
    relatedSlugs: ['eligibility', 'age-limit', 'application-process', 'syllabus'],
  },

  /* ------------------------------------------------------------------------
     05. SSC CGL Syllabus
     ------------------------------------------------------------------------ */
  {
    slug: 'syllabus',
    blogId: 'SR1-005',
    order: 5,
    shortLabel: { en: 'Syllabus', hi: 'सिलेबस' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 8,
    primaryKeyword: 'ssc cgl syllabus',
    seoTitle: 'SSC CGL Syllabus (Tier-I & Tier-II): Subject-Wise Topics in EN & HI | SatyaRaj ONE',
    metaDescription:
      'Complete bilingual SSC CGL syllabus for Tier-I and Tier-II: Quantitative Aptitude, Reasoning, English, General Awareness, Computer Knowledge, and JSO Statistics.',
    h1: {
      en: 'SSC CGL Syllabus (Tier-I & Tier-II): Complete Subject-Wise Topics',
      hi: 'SSC CGL सिलेबस (टियर-I व टियर-II): संपूर्ण विषयवार अध्याय सूची',
    },
    deck: {
      en: 'Because Tier-I and Tier-II largely share the same core syllabus (with Tier-II adding deeper problem-solving, Probability/Statistics, and Computer Knowledge), mastering one structured list covers both stages.',
      hi: 'टियर-I और टियर-II का मुख्य सिलेबस लगभग एक जैसा है — टियर-II में केवल उच्च स्तरीय प्रश्न, प्रायिकता/सांख्यिकी और कंप्यूटर ज्ञान जुड़ता है।',
    },
    officialSources: SSC_SRC,
    quickFacts: [
      { label: { en: 'Core Subjects', hi: 'मुख्य विषय' }, value: { en: 'Maths, Reasoning, English, General Awareness', hi: 'गणित, रीजनिंग, अंग्रेज़ी, सामान्य जागरूकता' } },
      { label: { en: 'Tier-II Additions', hi: 'टियर-II में अतिरिक्त' }, value: { en: 'Statistics/Probability basics, Computer Knowledge, DEST', hi: 'सांख्यिकी/प्रायिकता, कंप्यूटर ज्ञान, DEST' } },
      { label: { en: 'Optional Paper-II', hi: 'वैकल्पिक पेपर-II' }, value: { en: 'Statistics (only for JSO / SI Gr-II candidates)', hi: 'सांख्यिकी (केवल JSO / SI Gr-II हेतु)' } },
      { label: { en: 'Level', hi: 'कठिनाई स्तर' }, value: { en: 'Matriculation to Graduation (speed-focused)', hi: '10वीं से स्नातक स्तर (गति व सटीकता केंद्रित)' } },
    ],
    sections: [
      {
        id: 'quant-reasoning',
        heading: { en: '1. Quantitative Aptitude & Reasoning Topics', hi: '1. गणितीय क्षमता और रीजनिंग के विषय' },
        paragraphs: [
          {
            en: 'Quantitative Aptitude splits roughly evenly between Arithmetic (Percentage, Ratio, Profit–Loss, Time & Work, SI/CI, Mixtures, Averages, Time–Speed–Distance) and Advance Maths (Algebra, Geometry, Mensuration 2D/3D, Trigonometry, Number System, Statistics & Probability basics in Tier-II).',
            hi: 'गणित लगभग बराबर दो भागों में बँटा होता है: अंकगणित (प्रतिशत, अनुपात, लाभ-हानि, समय-कार्य, ब्याज, मिश्रण, औसत, चाल-दूरी) और एडवांस गणित (बीजगणित, ज्यामिति, क्षेत्रमिति 2D/3D, त्रिकोणमिति, संख्या पद्धति, तथा टियर-II में सांख्यिकी/प्रायिकता)।',
          },
        ],
        table: {
          caption: { en: 'Subject-Wise Core Topic Breakdown', hi: 'विषयवार मुख्य अध्याय सूची' },
          headers: [
            { en: 'Subject', hi: 'विषय' },
            { en: 'Key Chapters to Master', hi: 'प्रमुख अध्याय' },
          ],
          rows: [
            [{ en: 'Mathematical Abilities', hi: 'गणितीय क्षमता' }, { en: 'Number System, Percentage, Profit–Loss, SI/CI, Ratio, Time & Work, TSD, Algebra, Geometry, Mensuration, Trigonometry, DI, Mean/Median/Mode, Probability', hi: 'संख्या पद्धति, प्रतिशत, लाभ-हानि, SI/CI, अनुपात, समय-कार्य, बीजगणित, ज्यामिति, क्षेत्रमिति, त्रिकोणमिति, DI, माध्य/माध्यिका/बहुलक, प्रायिकता' }],
            [{ en: 'Reasoning & GI', hi: 'रीजनिंग व सामान्य बुद्धिमत्ता' }, { en: 'Analogy, Number/Letter Series, Coding-Decoding, Syllogism, Blood Relations, Seating, Venn Diagrams, Paper Folding, Mirror/Water Image, Critical Thinking', hi: 'सादृश्यता, श्रृंखला, कोडिंग-डिकोडिंग, न्याय निगमन, रक्त संबंध, वेन आरेख, कागज़ मोड़ना, दर्पण प्रतिबिंब, तार्किक कथन' }],
            [{ en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, { en: 'Reading Comprehension, Cloze Test, Error Spotting, Active/Passive Voice, Direct/Indirect Narration, Sentence Rearrangement (PQRS), Synonyms/Antonyms, Idioms, One-Word Substitutions', hi: 'रीडिंग कॉम्प्रिहेंशन, क्लोज़ टेस्ट, एरर स्पॉटिंग, वॉइस, नरेशन, PQRS, पर्यायवाची/विलोम, मुहावरे, वन-वर्ड' }],
            [{ en: 'General Awareness', hi: 'सामान्य जागरूकता' }, { en: 'Indian Polity & Constitution, Modern/Ancient/Medieval History, Geography, Economics, Physics/Chemistry/Biology (NCERT basis), Static GK, Current Affairs (6–12 months)', hi: 'भारतीय राजव्यवस्था व संविधान, इतिहास, भूगोल, अर्थशास्त्र, विज्ञान (NCERT आधारित), स्टैटिक GK, करेंट अफेयर्स' }],
            [{ en: 'Computer Knowledge (Tier-II)', hi: 'कंप्यूटर ज्ञान (टियर-II)' }, { en: 'CPU/Memory basics, OS (Windows), MS Word/Excel/PowerPoint shortcuts, Internet, Email, Networking, Cyber Security & Malware basics', hi: 'CPU/मेमोरी, ऑपरेटिंग सिस्टम, MS Word/Excel/PowerPoint शॉर्टकट, इंटरनेट, ईमेल, नेटवर्किंग, साइबर सुरक्षा' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Leaving Geometry, Trigonometry, or Mensuration untouched — they consistently account for heavy Tier-I and Tier-II marks.', hi: 'ज्यामिति, त्रिकोणमिति और क्षेत्रमिति छोड़ देना — जबकि इनमें लगातार अच्छे प्रश्न आते हैं।' },
      { en: 'Memorising random GK PDFs without mastering Polity Articles, Modern History timelines, and NCERT Science facts.', hi: 'संविधान के अनुच्छेद, आधुनिक इतिहास और NCERT विज्ञान की जगह केवल रैंडम GK PDF रटना।' },
    ],
    definitions: [
      { term: { en: 'Advance Maths', hi: 'एडवांस गणित' }, meaning: { en: 'Non-arithmetic topics including Algebra, Geometry, Trigonometry, Mensuration, and Coordinate basics.', hi: 'बीजगणित, ज्यामिति, त्रिकोणमिति, क्षेत्रमिति और निर्देशांक जैसे गैर-अंकगणितीय अध्याय।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-sy-1',
        prompt: { en: 'Which new mathematical unit was explicitly elevated inside SSC CGL Tier-II Paper-I?', hi: 'SSC CGL टियर-II पेपर-I में कौन-सा गणितीय विषय विशेष रूप से शामिल किया गया है?' },
        options: [
          { en: 'Integral Calculus', hi: 'समाकलन कलन' },
          { en: 'Statistics & Probability basics', hi: 'सांख्यिकी और प्रायिकता के मूल तत्व' },
          { en: 'Differential Equations', hi: 'अवकल समीकरण' },
          { en: 'Boolean Algebra only', hi: 'केवल बूलियन बीजगणित' },
        ],
        correctIndex: 1,
        explanation: { en: 'Mean, median, mode, standard deviation, and basic probability appear regularly in Tier-II Paper-I.', hi: 'टियर-II पेपर-I में माध्य, माध्यिका, बहुलक, मानक विचलन और मूल प्रायिकता से प्रश्न पूछे जाते हैं।' },
        distractorNote: { en: 'Engineering-level calculus and differential equations are not part of SSC CGL Quant.', hi: 'उच्च कलन व अवकल समीकरण SSC CGL गणित में शामिल नहीं हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Downloaded/printed the syllabus list to track finished chapters.', hi: 'पूर्ण किए गए अध्यायों को ट्रैक करने हेतु सिलेबस सूची रख ली है।' },
      { en: 'Scheduled weekly revision for Advance Maths formulas & English idioms.', hi: 'एडवांस गणित के सूत्रों और अंग्रेज़ी मुहावरों के साप्ताहिक दोहराव की योजना है।' },
    ],
    faqs: [
      {
        question: { en: 'Should I study for Tier-I and Tier-II separately?', hi: 'क्या टियर-I और टियर-II की तैयारी अलग-अलग करनी चाहिए?' },
        answer: { en: 'No. Prepare the integrated Tier-II syllabus from day one while keeping 20–30 minutes weekly for Computer Knowledge once fundamentals stabilize.', hi: 'नहीं। पहले दिन से ही एकीकृत टियर-II सिलेबस पढ़ें और बुनियादी पकड़ बनने पर हर सप्ताह कंप्यूटर ज्ञान भी जोड़ लें।' },
      },
    ],
    relatedSlugs: ['exam-pattern', 'preparation-strategy', 'pyq-analysis', 'official-updates'],
  },

  /* ------------------------------------------------------------------------
     06. SSC CGL Exam Pattern
     ------------------------------------------------------------------------ */
  {
    slug: 'exam-pattern',
    blogId: 'SR1-006',
    order: 6,
    shortLabel: { en: 'Exam Pattern', hi: 'परीक्षा पैटर्न' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'ssc cgl exam pattern',
    seoTitle: 'SSC CGL Exam Pattern, Negative Marking & Tier-II Scoring Explained | SatyaRaj ONE',
    metaDescription:
      'Complete SSC CGL Tier-I and Tier-II exam pattern in English & Hindi with exact question counts, marks, sectional timers, negative marking, Computer qualifier, and DEST rules.',
    h1: {
      en: 'SSC CGL Exam Pattern, Marking Scheme & Normalization Explained',
      hi: 'SSC CGL परीक्षा पैटर्न, नेगेटिव मार्किंग और नॉर्मलाइज़ेशन की व्याख्या',
    },
    deck: {
      en: 'Understand exactly how every mark is scored — and how a single careless mistake costs −1 in Tier-II versus −0.5 in Tier-I.',
      hi: 'सटीक रूप से समझें कि प्रत्येक प्रश्न के अंक कैसे जुड़ते हैं और टियर-II में एक गलत उत्तर पर कैसे −1 अंक कटता है।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'tier2-architecture',
    diagramCaption: {
      en: 'Fig. 3 — SSC CGL Tier-II Paper-I scoring architecture showing merit modules (390 marks) vs. mandatory qualifying modules.',
      hi: 'चित्र 3 — टियर-II पेपर-I में मेरिट मॉड्यूल (390 अंक) बनाम अनिवार्य क्वालिफाइंग मॉड्यूल।',
    },
    quickFacts: [
      { label: { en: 'Tier-I Total', hi: 'टियर-I कुल' }, value: { en: '100 Q · 200 Marks · 60 min (Qualifying)', hi: '100 प्रश्न · 200 अंक · 60 मिनट' } },
      { label: { en: 'Tier-I Negative', hi: 'टियर-I नेगेटिव मार्किंग' }, value: { en: '+2 Correct | −0.50 Wrong', hi: '+2 सही | −0.50 गलत' } },
      { label: { en: 'Tier-II Merit Total', hi: 'टियर-II मेरिट योग' }, value: { en: '130 Q · 390 Marks (Sec I + Sec II)', hi: '130 प्रश्न · 390 अंक (सेक्शन I + II)' } },
      { label: { en: 'Tier-II Negative', hi: 'टियर-II नेगेटिव मार्किंग' }, value: { en: '+3 Correct | −1.00 Wrong', hi: '+3 सही | −1.00 गलत' } },
      { label: { en: 'Computer + DEST', hi: 'कंप्यूटर + DEST' }, value: { en: '20 Q (60 M, 15 min) + 15 min typing', hi: '20 प्रश्न (60 अंक) + 15 मिनट टाइपिंग' } },
    ],
    sections: [
      {
        id: 'tier1-tier2-tables',
        heading: { en: '1. Complete Tier-I & Tier-II Pattern Table', hi: '1. टियर-I व टियर-II संपूर्ण पैटर्न तालिका' },
        paragraphs: [
          {
            en: 'Tier-I uses a combined 60-minute clock across all four sections, letting you jump freely. Tier-II switches to strict sectional timers (1 hour for Section I, 1 hour for Section II, 15 minutes for Computer, and 15 minutes for DEST).',
            hi: 'टियर-I में चारों विषयों के लिए कुल 60 मिनट का संयुक्त समय मिलता है। जबकि टियर-II में हर सेक्शन का अलग टाइमर होता है (सेक्शन-I: 1 घंटा, सेक्शन-II: 1 घंटा, कंप्यूटर: 15 मिनट, DEST: 15 मिनट)।',
          },
        ],
        table: {
          caption: { en: 'SSC CGL Tier-I & Tier-II Question Distribution', hi: 'SSC CGL टियर-I व टियर-II प्रश्न वितरण' },
          headers: [
            { en: 'Stage / Section', hi: 'चरण / सेक्शन' },
            { en: 'Questions & Marks', hi: 'प्रश्न व अंक' },
            { en: 'Duration', hi: 'समय' },
            { en: 'Nature', hi: 'प्रकृति' },
          ],
          rows: [
            [{ en: 'Tier-I (Reasoning, GA, Quant, English)', hi: 'टियर-I (रीजनिंग, GA, गणित, अंग्रेज़ी)' }, { en: '25×4 = 100 Q (200 M)', hi: '25×4 = 100 प्रश्न (200 अंक)' }, { en: '60 min', hi: '60 मिनट' }, { en: 'Qualifying', hi: 'क्वालिफाइंग' }],
            [{ en: 'Tier-II Sec-I (Maths + Reasoning)', hi: 'टियर-II सेक्शन-I (गणित + रीजनिंग)' }, { en: '30+30 = 60 Q (180 M)', hi: '30+30 = 60 प्रश्न (180 अंक)' }, { en: '60 min', hi: '60 मिनट' }, { en: 'Merit', hi: 'मेरिट' }],
            [{ en: 'Tier-II Sec-II (English + GA)', hi: 'टियर-II सेक्शन-II (अंग्रेज़ी + GA)' }, { en: '45+25 = 70 Q (210 M)', hi: '45+25 = 70 प्रश्न (210 अंक)' }, { en: '60 min', hi: '60 मिनट' }, { en: 'Merit', hi: 'मेरिट' }],
            [{ en: 'Tier-II Sec-III (Computer)', hi: 'टियर-II सेक्शन-III (कंप्यूटर)' }, { en: '20 Q (60 M)', hi: '20 प्रश्न (60 अंक)' }, { en: '15 min', hi: '15 मिनट' }, { en: 'Qualifying (Higher cut-off for CPT posts)', hi: 'क्वालिफाइंग' }],
            [{ en: 'Tier-II Session-II (DEST Typing)', hi: 'टियर-II सत्र-II (DEST टाइपिंग)' }, { en: '~2000 key depressions', hi: '~2000 की-डिप्रेशन' }, { en: '15 min', hi: '15 मिनट' }, { en: 'Qualifying', hi: 'क्वालिफाइंग' }],
          ],
        },
      },
      {
        id: 'normalization',
        heading: { en: '2. Why Normalization Happens', hi: '2. नॉर्मलाइज़ेशन क्यों होता है?' },
        paragraphs: [
          {
            en: 'Because Tier-I (and occasionally Tier-II) runs across multiple shifts, raw scores from harder shifts are statistically adjusted to maintain fairness across all candidates. Focus on accuracy rather than blind guessing: a high-accuracy score avoids compounding negative marks.',
            hi: 'एक से अधिक शिफ्ट में परीक्षा होने पर कठिन व आसान शिफ्ट के बीच समानता रखने हेतु नॉर्मलाइज़ेशन किया जाता है। अंधाधुंध अनुमान से बचें और सटीकता (accuracy) पर ध्यान दें।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Spending 35+ minutes on Tier-I Reasoning/Maths and leaving English rushed.', hi: 'टियर-I में गणित/रीजनिंग में 35+ मिनट लगाकर अंग्रेज़ी के लिए समय कम छोड़ना।' },
      { en: 'Forgetting Tier-II deducts 1 full mark per wrong answer (one-third penalty).', hi: 'यह भूल जाना कि टियर-II में प्रत्येक गलत उत्तर पर पूरा 1 अंक कटता है।' },
    ],
    definitions: [
      { term: { en: 'CPT Posts', hi: 'CPT पद' }, meaning: { en: 'Computer Proficiency Test posts (such as ASO in CSS/MEA/AFHQ, GST Inspector) that require a higher qualifying score in the Computer module and lower error % in DEST.', hi: 'वे पद जिनमें कंप्यूटर ज्ञान में उच्च क्वालिफाइंग कट-ऑफ और टाइपिंग में कम त्रुटि सीमा लागू होती है।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-ep-1',
        prompt: { en: 'What is the penalty for one incorrect answer in SSC CGL Tier-II Paper-I?', hi: 'SSC CGL टियर-II पेपर-I में एक गलत उत्तर पर कितने अंक कटते हैं?' },
        options: [
          { en: '−0.25 mark', hi: '−0.25 अंक' },
          { en: '−0.50 mark', hi: '−0.50 अंक' },
          { en: '−1.00 mark', hi: '−1.00 अंक' },
          { en: 'No negative marking', hi: 'कोई नेगेटिव मार्किंग नहीं' },
        ],
        correctIndex: 2,
        explanation: { en: 'Each correct answer in Tier-II awards +3 marks and each wrong answer deducts 1 mark (−1/3rd penalty).', hi: 'टियर-II में प्रत्येक सही उत्तर के +3 अंक मिलते हैं और प्रत्येक गलत उत्तर पर 1 अंक कटता है।' },
        distractorNote: { en: '−0.50 applies to Tier-I (where each question is worth 2 marks).', hi: '−0.50 अंक की कटौती टियर-I में होती है जहाँ हर प्रश्न 2 अंक का होता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Practiced at least one sectional-timer mock matching Tier-II 60-min splits.', hi: 'टियर-II के 60 मिनट के सेक्शनल टाइमर के अनुसार कम-से-कम एक मॉक दिया है।' },
      { en: 'Verified typing speed toward ~27–30 WPM cleanly with minimal errors.', hi: 'कम त्रुटि के साथ ~27–30 WPM की टाइपिंग गति का अभ्यास शुरू कर दिया है।' },
    ],
    faqs: [
      {
        question: { en: 'Can I switch back from Section II to Section I in Tier-II?', hi: 'क्या टियर-II में सेक्शन-II से वापस सेक्शन-I पर जा सकते हैं?' },
        answer: { en: 'No. Once a section’s 60-minute timer ends, it locks automatically and advances to the next section.', hi: 'नहीं, सेक्शन का टाइमर समाप्त होते ही वह स्वतः लॉक हो जाता है और अगला सेक्शन शुरू होता है।' },
      },
    ],
    relatedSlugs: ['syllabus', 'selection-process', 'pyq-analysis', 'preparation-strategy'],
  },
];
