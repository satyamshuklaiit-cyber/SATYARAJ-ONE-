import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const UPSC_SRC = [{ label: 'upsc.gov.in', url: 'https://upsc.gov.in' }];

export const UPSC_CLUSTER_PART_2: ExamClusterArticle[] = [
  {
    slug: 'application-process',
    blogId: 'UPSC-07',
    order: 7,
    shortLabel: { en: 'Application', hi: 'आवेदन' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'upsc cse application form process',
    seoTitle: 'UPSC CSE Application Process, OTR, Fees & Document Checklist | SatyaRaj ONE',
    metaDescription: 'Step-by-step guide to applying on upsconline.nic.in: One Time Registration (OTR), exam fee exemptions, photo guidelines, and centre choice.',
    h1: { en: 'UPSC CSE Application Process, OTR Registration & Fee Rules', hi: 'UPSC CSE आवेदन प्रक्रिया, OTR पंजीकरण एवं शुल्क नियम' },
    deck: { en: 'Complete walkthrough of UPSC’s One Time Registration (OTR), photo/ID rules, fee exemptions, and how to prevent form errors.', hi: 'UPSC के वन टाइम रजिस्ट्रेशन (OTR), फोटो/पहचान पत्र नियम, शुल्क छूट और सामान्य गलतियों से बचने की मार्गदर्शिका।' },
    officialSources: [{ label: 'upsconline.nic.in', url: 'https://upsconline.nic.in' }, ...UPSC_SRC],
    quickFacts: [
      { label: { en: 'Application Portal', hi: 'आवेदन पोर्टल' }, value: { en: 'upsconline.nic.in', hi: 'upsconline.nic.in' } },
      { label: { en: 'Standard Fee', hi: 'मानक शुल्क' }, value: { en: '₹100 (UR/OBC/EWS Male)', hi: '₹100 (सामान्य/OBC/EWS पुरुष)' } },
      { label: { en: 'Fee Exempt', hi: 'शुल्क छूट' }, value: { en: 'Female / SC / ST / PwBD', hi: 'महिला / SC / ST / PwBD' } },
    ],
    sections: [
      {
        id: 'otr-steps',
        heading: { en: 'Step-by-Step Application via OTR', hi: 'OTR के माध्यम से चरणबद्ध आवेदन' },
        paragraphs: [
          {
            en: 'UPSC uses a permanent One Time Registration (OTR) profile at upsconline.nic.in. Once verified, you reuse the same OTR ID for CSE, CDS, NDA, and CAPF applications.',
            hi: 'UPSC upsconline.nic.in पर स्थायी वन टाइम रजिस्ट्रेशन (OTR) प्रणाली उपयोग करता है। एक बार सत्यापित होने पर यही OTR आईडी अन्य UPSC परीक्षाओं में भी काम आती है।',
          },
        ],
        bullets: [
          { en: 'Step 1: Register on OTR with Aadhaar/valid ID, email, and mobile matching your Class 10 certificate.', hi: 'चरण 1: कक्षा 10 प्रमाण-पत्र से मेल खाने वाले नाम, ईमेल और मोबाइल से OTR पंजीकरण करें।' },
          { en: 'Step 2: Select exam centre early — popular cities follow a first-apply, first-allot ceiling.', hi: 'चरण 2: परीक्षा केंद्र पहले चुनें — प्रमुख शहरों में पहले आओ-पहले पाओ की सीमा होती है।' },
          { en: 'Step 3: Upload a recent photograph meeting the official date/name/background specifications stated in that cycle’s notice.', hi: 'चरण 3: अधिसूचना में बताए गए आकार एवं तिथि नियमों के अनुरूप नवीनतम फ़ोटो अपलोड करें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Waiting until the final 24 hours when server traffic peaks or preferred exam centres fill up.', hi: 'अंतिम 24 घंटों का इंतज़ार करना जब सर्वर व्यस्त हो जाता है या पसंदीदा केंद्र भर जाते हैं।' },
      { en: 'Entering spelling differences between your OTR profile and Photo ID proof.', hi: 'OTR प्रोफ़ाइल और पहचान पत्र के नाम की वर्तनी में अंतर रखना।' },
    ],
    definitions: [
      { term: { en: 'OTR (One Time Registration)', hi: 'OTR (वन टाइम रजिस्ट्रेशन)' }, meaning: { en: 'Permanent UPSC candidate profile storing basic identity and academic data for faster applications.', hi: 'स्थायी UPSC अभ्यर्थी प्रोफ़ाइल जो भविष्य के सभी आवेदनों के लिए डेटा सुरक्षित रखती है।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-app-q1',
        prompt: { en: 'Which categories are exempt from paying the standard ₹100 UPSC CSE application fee?', hi: 'UPSC CSE के ₹100 मानक आवेदन शुल्क से किन श्रेणियों को छूट है?' },
        options: [
          { en: 'Female, SC, ST, and PwBD candidates', hi: 'महिला, SC, ST एवं PwBD उम्मीदवार' },
          { en: 'Only SC and ST male candidates', hi: 'केवल SC व ST पुरुष उम्मीदवार' },
          { en: 'EWS and OBC candidates', hi: 'EWS एवं OBC उम्मीदवार' },
          { en: 'No category is exempt', hi: 'किसी को छूट नहीं है' },
        ],
        correctIndex: 0,
        explanation: { en: 'Female candidates (all categories), SC, ST, and Persons with Benchmark Disability (PwBD) are exempt from the application fee.', hi: 'सभी वर्गों की महिला अभ्यर्थियों तथा SC, ST और PwBD उम्मीदवारों को आवेदन शुल्क से छूट है।' },
        distractorNote: { en: 'EWS and OBC male candidates pay the standard fee unless eligible under PwBD.', hi: 'EWS और OBC पुरुष उम्मीदवारों को सामान्य शुल्क देना होता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Download and save your final submitted application PDF and transaction receipt.', hi: 'अंतिम सबमिट किए गए आवेदन की PDF और भुगतान रसीद सुरक्षित रखें।' },
    ],
    faqs: [
      { question: { en: 'Can I change my Mains optional subject or medium later?', hi: 'क्या बाद में वैकल्पिक विषय या माध्यम बदला जा सकता है?' }, answer: { en: 'Review the exact correction window dates inside the annual notification; some fields remain locked after final submission.', hi: 'वार्षिक अधिसूचना में दी गई सुधार विंडो देखें; कई विवरण अंतिम सबमिशन के बाद लॉक रहते हैं।' } },
    ],
    relatedSlugs: ['eligibility', 'selection-process', 'official-updates', ''],
  },
  {
    slug: 'selection-process',
    blogId: 'UPSC-08',
    order: 8,
    shortLabel: { en: 'Selection', hi: 'चयन प्रक्रिया' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'upsc cse selection process',
    seoTitle: 'UPSC CSE Selection Process: Prelims, Mains, Interview & LBSNAA Training | SatyaRaj ONE',
    metaDescription: 'Follow the complete UPSC selection timeline from Prelims screening to Mains, Personality Test, medical check, service allocation, and Foundation Course.',
    h1: { en: 'UPSC CSE Selection Process: From Prelims to Service Allocation', hi: 'UPSC CSE चयन प्रक्रिया: प्रारंभिक से सेवा आवंटन तक' },
    deck: { en: 'Step-by-step overview of how UPSC filters lakhs of applicants into roughly 1,000 recommended officers each cycle.', hi: 'जानें कि लाखों आवेदकों में से प्रारंभिक, मुख्य, साक्षात्कार और चिकित्सकीय जाँच के बाद अधिकारियों का चयन कैसे होता है।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Total Cycle Duration', hi: 'कुल चक्र अवधि' }, value: { en: 'Approx. 10–12 months', hi: 'लगभग 10–12 महीने' } },
      { label: { en: 'Interview Board', hi: 'साक्षात्कार बोर्ड' }, value: { en: 'UPSC, Dholpur House, New Delhi', hi: 'धौलपुर हाउस, नई दिल्ली' } },
      { label: { en: 'Foundation Training', hi: 'फाउंडेशन प्रशिक्षण' }, value: { en: 'LBSNAA, Mussoorie (common)', hi: 'LBSNAA, मसूरी' } },
    ],
    diagramKind: 'upsc-stages',
    sections: [
      {
        id: 'three-stage-walkthrough',
        heading: { en: 'How Each Stage Shortlists Candidates', hi: 'प्रत्येक चरण में छंटनी की प्रक्रिया' },
        paragraphs: [
          {
            en: 'Approximately 12–13 times the total vacancies qualify from Prelims to Mains. Around 2.5–3 times the vacancies advance from Mains to the Personality Test (Interview) at UPSC’s New Delhi headquarters.',
            hi: 'कुल रिक्तियों के लगभग 12–13 गुना अभ्यर्थी प्रारंभिक से मुख्य परीक्षा में पहुँचते हैं, और लगभग 2.5–3 गुना साक्षात्कार के लिए बुलाए जाते हैं।',
          },
          {
            en: 'After final merit publication, selected candidates undergo medical examination, final service allocation, and join the common Foundation Course (usually at LBSNAA, Mussoorie) before cadre-specific training.',
            hi: 'अंतिम मेरिट सूची के बाद चिकित्सकीय परीक्षण और सेवा आवंटन होता है, जिसके पश्चात चयनित अधिकारी फाउंडेशन कोर्स के लिए LBSNAA मसूरी जाते हैं।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Thinking the Interview tests rote facts — it assesses mental alertness, balanced judgment, integrity, and clarity of thought.', hi: 'साक्षात्कार को केवल तथ्यात्मक परीक्षा समझना — यह संतुलित निर्णय, स्पष्ट सोच और ईमानदारी को परखता है।' },
    ],
    definitions: [
      { term: { en: 'Cadre Allocation', hi: 'कैडर आवंटन' }, meaning: { en: 'State/region assignment for IAS and IPS officers based on rank, preference, and DoPT roster policy.', hi: 'रैंक, वरीयता और DoPT रोस्टर नीति के अनुसार IAS/IPS अधिकारियों को राज्य आवंटित करना।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-sel-q1',
        prompt: { en: 'What does the UPSC Personality Test primarily evaluate?', hi: 'UPSC व्यक्तित्व परीक्षण मुख्यतः किस चीज़ का मूल्यांकन करता है?' },
        options: [
          { en: 'Speed of mental arithmetic', hi: 'मानसिक गणित की गति' },
          { en: 'Mental alertness, balanced judgment, and moral integrity', hi: 'मानसिक सतर्कता, संतुलित निर्णय व नैतिक सत्यनिष्ठा' },
          { en: 'Memorized textbook dates', hi: 'रटी हुई पाठ्यपुस्तक तिथियाँ' },
          { en: 'Handwriting neatness', hi: 'हस्तलेखन की सुंदरता' },
        ],
        correctIndex: 1,
        explanation: { en: 'The official UPSC notification describes the Interview as a test of personal suitability: balance of judgment, intellectual/moral integrity, and leadership.', hi: 'आधिकारिक अधिसूचना के अनुसार साक्षात्कार निर्णय संतुलन, बौद्धिक व नैतिक सत्यनिष्ठा और नेतृत्व क्षमता का परीक्षण है।' },
        distractorNote: { en: 'Arithmetic speed and handwriting are never scored in the Interview.', hi: 'गणित की गति और हस्तलेखन का साक्षात्कार से संबंध नहीं है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Keep your DAF entries honest, concise, and thoroughly revised before the Interview.', hi: 'साक्षात्कार से पहले अपने DAF में दर्ज प्रत्येक विवरण की गहन तैयारी करें।' },
    ],
    faqs: [
      { question: { en: 'Is there a minimum passing mark in the UPSC Interview?', hi: 'क्या UPSC साक्षात्कार में न्यूनतम पासिंग अंक होते हैं?' }, answer: { en: 'No. Your final score is the sum of Mains (1,750) and Interview (275).', hi: 'नहीं। अंतिम अंक मुख्य परीक्षा (1,750) और साक्षात्कार (275) के योग से तय होते हैं।' } },
    ],
    relatedSlugs: ['exam-pattern', 'salary-career', 'application-process', ''],
  },
  {
    slug: 'salary-career',
    blogId: 'UPSC-09',
    order: 9,
    shortLabel: { en: 'Salary & Career', hi: 'वेतन व करियर' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'upsc ias salary and career growth',
    seoTitle: 'IAS, IPS & IFS Salary (7th CPC), Pay Levels & Career Progression | SatyaRaj ONE',
    metaDescription: 'Honest 7th CPC pay matrix for IAS, IPS, and Central Group A officers from Junior Time Scale (Level 10) to Cabinet Secretary (Level 18).',
    h1: { en: 'IAS, IPS & Central Services Salary, Pay Levels & Career Growth', hi: 'IAS, IPS एवं केंद्रीय सेवाओं का वेतन (7th CPC) व करियर विकास' },
    deck: { en: 'Factual overview of 7th Pay Commission basic pay bands from entry Level 10 through senior secretariat leadership.', hi: 'प्रवेश स्तर लेवल-10 से शीर्ष सचिवालय पदों (लेवल-18) तक 7वें वेतन आयोग की मूल वेतन संरचना।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Entry Pay Level', hi: 'प्रवेश वेतन स्तर' }, value: { en: 'Level 10 (₹56,100 basic)', hi: 'लेवल 10 (₹56,100 मूल)' } },
      { label: { en: 'Apex Level (IAS)', hi: 'शीर्ष स्तर (IAS)' }, value: { en: 'Level 18 (₹2,50,000 fixed)', hi: 'लेवल 18 (₹2,50,000 नियत)' } },
      { label: { en: 'Allowances', hi: 'अतिरिक्त भत्ते' }, value: { en: 'DA, HRA/Govt Quarters, TA', hi: 'DA, आवास/HRA, TA' } },
    ],
    sections: [
      {
        id: 'pay-matrix',
        heading: { en: '7th CPC Basic Pay Progression (IAS Example)', hi: '7वें वेतन आयोग के अंतर्गत मूल वेतन प्रगति' },
        paragraphs: [
          {
            en: 'Actual in-hand pay varies with Dearness Allowance (DA), city posting (HRA or official residence), NPS deductions, and income tax. Below is the official statutory Basic Pay progression.',
            hi: 'हाथ में मिलने वाला वास्तविक वेतन महंगाई भत्ते (DA), तैनाती शहर, NPS कटौती और आयकर के अनुसार बदलता है। नीचे आधिकारिक मूल वेतन स्तर दिए गए हैं।',
          },
        ],
        table: {
          caption: { en: '7th CPC Pay Levels across civil service career stages', hi: 'सिविल सेवा करियर चरणों में 7th CPC वेतन स्तर' },
          headers: [
            { en: 'Grade / Stage', hi: 'ग्रेड / चरण' },
            { en: 'Pay Level', hi: 'वेतन स्तर' },
            { en: 'Basic Pay (₹/month)', hi: 'मूल वेतन (₹/माह)' },
          ],
          rows: [
            [{ en: 'Junior Time Scale (SDM / ASP)', hi: 'जूनियर टाइम स्केल (SDM / ASP)' }, { en: 'Level 10', hi: 'लेवल 10' }, { en: '₹56,100', hi: '₹56,100' }],
            [{ en: 'Senior Time Scale (DM / SP)', hi: 'सीनियर टाइम स्केल (DM / SP)' }, { en: 'Level 11', hi: 'लेवल 11' }, { en: '₹67,700', hi: '₹67,700' }],
            [{ en: 'Junior Administrative Grade', hi: 'जूनियर एडमिनिस्ट्रेटिव ग्रेड' }, { en: 'Level 12', hi: 'लेवल 12' }, { en: '₹78,800', hi: '₹78,800' }],
            [{ en: 'Selection Grade / DIG', hi: 'सिलेक्शन ग्रेड / DIG' }, { en: 'Level 13', hi: 'लेवल 13' }, { en: '₹1,18,500', hi: '₹1,18,500' }],
            [{ en: 'Apex / Chief Secretary', hi: 'मुख्य सचिव / एपेक्स' }, { en: 'Level 17', hi: 'लेवल 17' }, { en: '₹2,25,000', hi: '₹2,25,000' }],
            [{ en: 'Cabinet Secretary of India', hi: 'कैबिनेट सचिव' }, { en: 'Level 18', hi: 'लेवल 18' }, { en: '₹2,50,000', hi: '₹2,50,000' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Confusing Basic Pay with total CTC or ignoring statutory NPS and tax deductions.', hi: 'मूल वेतन को कुल इन-हैंड वेतन मान लेना और NPS/कर कटौतियों को अनदेखा करना।' },
    ],
    definitions: [
      { term: { en: 'Deputation', hi: 'प्रतिनियुक्ति (Deputation)' }, meaning: { en: 'Fixed-term tenure serving in Central Ministries or autonomous bodies outside an officer’s parent state cadre.', hi: 'मूल राज्य कैडर से बाहर केंद्रीय मंत्रालयों या स्वायत्त संस्थानों में निश्चित अवधि की सेवा।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-sal-q1',
        prompt: { en: 'What is the entry-level Basic Pay (7th CPC, Level 10) for newly selected IAS, IPS, and IFS officers?', hi: 'नव-चयनित IAS, IPS व IFS अधिकारियों का प्रारंभिक मूल वेतन (लेवल 10) कितना है?' },
        options: [
          { en: '₹44,900', hi: '₹44,900' },
          { en: '₹56,100', hi: '₹56,100' },
          { en: '₹67,700', hi: '₹67,700' },
          { en: '₹78,800', hi: '₹78,800' },
        ],
        correctIndex: 1,
        explanation: { en: 'All Group A services recruited via UPSC CSE start at Pay Level 10 with a basic pay of ₹56,100 plus applicable DA and allowances.', hi: 'सभी ग्रुप A सेवाएँ वेतन लेवल 10 (₹56,100 मूल वेतन + भत्ते) से प्रारंभ होती हैं।' },
        distractorNote: { en: '₹44,900 is Level 7 (common in SSC CGL ASO/Inspector); ₹67,700 is Level 11.', hi: '₹44,900 लेवल 7 है और ₹67,700 लेवल 11 है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Compare IAS, IPS, IFS, and IRS job responsibilities honestly before locking service preferences in DAF.', hi: 'DAF में सेवा वरीयता भरने से पहले IAS, IPS, IFS और IRS की ज़िम्मेदारियों की तुलना करें।' },
    ],
    faqs: [
      { question: { en: 'Do IAS, IPS, and IFS share the same starting basic pay?', hi: 'क्या IAS, IPS व IFS का प्रारंभिक मूल वेतन समान है?' }, answer: { en: 'Yes, all three begin at Pay Level 10 (₹56,100 basic). Career timelines and allowances diverge later by cadre and posting.', hi: 'हाँ, तीनों लेवल 10 (₹56,100 मूल) से शुरू होते हैं।' } },
    ],
    relatedSlugs: ['selection-process', 'eligibility', 'preparation-strategy', ''],
  },
  {
    slug: 'preparation-strategy',
    blogId: 'UPSC-10',
    order: 10,
    shortLabel: { en: 'Strategy', hi: 'रणनीति' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 9,
    primaryKeyword: 'how to prepare for upsc cse',
    seoTitle: 'How to Prepare for UPSC CSE: 12-Month Beginner Roadmap & Booklist | SatyaRaj ONE',
    metaDescription: 'Structured 12-month UPSC CSE beginner strategy covering NCERT foundation, standard reference books, newspaper habits, optional choice, and answer writing.',
    h1: { en: 'How to Prepare for UPSC CSE: 12-Month Beginner Roadmap & Booklist', hi: 'UPSC CSE की तैयारी कैसे करें: 12-माही रोडमैप व मानक पुस्तकें' },
    deck: { en: 'A calm, repeatable daily plan built around fewer books, multiple revisions, PYQs, and weekly answer writing.', hi: 'कम पुस्तकों, बहुस्तरीय दोहराव, PYQs और साप्ताहिक उत्तर-लेखन पर आधारित व्यावहारिक कार्ययोजना।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Foundation Phase', hi: 'आधार चरण' }, value: { en: 'Months 1–4 (NCERTs)', hi: 'माह 1–4 (NCERT आधार)' } },
      { label: { en: 'Core & Optional', hi: 'मुख्य व वैकल्पिक' }, value: { en: 'Months 5–8', hi: 'माह 5–8' } },
      { label: { en: 'Revision & Mocks', hi: 'दोहराव व मॉक' }, value: { en: 'Months 9–12', hi: 'माह 9–12' } },
    ],
    diagramKind: 'upsc-allocation',
    sections: [
      {
        id: 'booklist',
        heading: { en: 'Minimalist Standard Booklist (One Source Per Subject)', hi: 'मानक पुस्तक सूची (प्रति विषय एक मुख्य स्रोत)' },
        paragraphs: [
          {
            en: 'Depth and recall beat volume. Master one trusted standard source alongside NCERT Classes 6–12 and revise it at least three times before chasing supplementary material.',
            hi: 'अधिक किताबें पढ़ने से बेहतर है एक विश्वसनीय स्रोत को कम से कम तीन बार दोहराना।',
          },
        ],
        table: {
          caption: { en: 'Core GS foundation book mapping', hi: 'मुख्य GS विषयों की मानक पुस्तकें' },
          headers: [
            { en: 'Subject', hi: 'विषय' },
            { en: 'Recommended Core Source', hi: 'अनुशंसित मुख्य स्रोत' },
          ],
          rows: [
            [{ en: 'Indian Polity', hi: 'भारतीय राजव्यवस्था' }, { en: 'Class 11 NCERT + M. Laxmikanth', hi: 'कक्षा 11 NCERT + एम. लक्ष्मीकांत' }],
            [{ en: 'Modern History', hi: 'आधुनिक इतिहास' }, { en: 'Class 12 NCERT Themes + Spectrum', hi: 'कक्षा 12 NCERT + स्पेक्ट्रम' }],
            [{ en: 'Geography', hi: 'भूगोल' }, { en: 'Class 11–12 NCERTs + Atlas', hi: 'कक्षा 11–12 NCERT + एटलस' }],
            [{ en: 'Indian Economy', hi: 'भारतीय अर्थव्यवस्था' }, { en: 'Class 11 NCERT + Economic Survey / Budget', hi: 'कक्षा 11 NCERT + आर्थिक सर्वेक्षण / बजट' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Spending 3+ hours daily passively highlighting newspapers instead of limiting reading to 45–60 minutes.', hi: 'समाचार पत्र को 3+ घंटे पढ़ने के बजाय 45–60 मिनट में संपादकीय व मुख्य मुद्दों तक सीमित न रखना।' },
      { en: 'Choosing an Optional subject solely by trending scores rather than genuine interest and available guidance.', hi: 'रुचि और समझ देखे बिना केवल चर्चित ट्रेंड के आधार पर वैकल्पिक विषय चुनना।' },
    ],
    definitions: [
      { term: { en: 'Integrated Preparation', hi: 'एकीकृत तैयारी' }, meaning: { en: 'Studying Prelims facts and Mains analytical dimensions together for overlapping GS subjects.', hi: 'समान GS विषयों के लिए प्रारंभिक तथ्यों और मुख्य परीक्षा के विश्लेषणात्मक पक्ष को एक साथ पढ़ना।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-prep-q1',
        prompt: { en: 'Which strategy gives the strongest return in the first 4 months of UPSC preparation?', hi: 'UPSC तैयारी के प्रथम 4 महीनों में कौन-सी रणनीति सबसे अधिक लाभ देती है?' },
        options: [
          { en: 'Memorising 10 different monthly current-affairs magazines', hi: '10 अलग-अलग मासिक पत्रिकाएँ रटना' },
          { en: 'Building NCERT Class 6–12 basics alongside PYQ reading', hi: 'PYQs के साथ कक्षा 6–12 की NCERT नींव मजबूत करना' },
          { en: 'Taking full-length mock tests every single day', hi: 'हर दिन पूर्ण लंबाई के मॉक टेस्ट देना' },
          { en: 'Skipping syllabus analysis entirely', hi: 'सिलेबस विश्लेषण को पूरी तरह छोड़ देना' },
        ],
        correctIndex: 1,
        explanation: { en: 'NCERTs establish precise terminology and conceptual clarity while PYQs show exactly how UPSC frames questions.', hi: 'NCERT अवधारणात्मक स्पष्टता देती है और PYQs आयोग की प्रश्न-शैली स्पष्ट करते हैं।' },
        distractorNote: { en: 'Multiple magazines and blind daily mocks cause burnout without core conceptual grounding.', hi: 'अनेक पत्रिकाएँ व बिना आधार के दैनिक मॉक थकान व भ्रम बढ़ाते हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Read one newspaper daily (max 60 minutes) and link articles to GS syllabus keywords.', hi: 'प्रतिदिन अधिकतम 60 मिनट समाचार पत्र पढ़ें और उसे GS सिलेबस से जोड़ें।' },
      { en: 'Write at least 2 structured Mains answers every week starting Month 3.', hi: 'तीसरे महीने से प्रति सप्ताह कम से कम 2 मुख्य परीक्षा उत्तर लिखें।' },
    ],
    faqs: [
      { question: { en: 'Is coaching mandatory to clear UPSC CSE?', hi: 'क्या UPSC CSE पास करने के लिए कोचिंग अनिवार्य है?' }, answer: { en: 'No. With disciplined syllabus tracking, NCERTs, PYQs, official reports, and consistent answer-writing review, self-study aspirants clear every stage regularly.', hi: 'नहीं। अनुशासित सिलेबस योजना, NCERT, PYQs और नियमित उत्तर-लेखन अभ्यास से स्व-अध्ययन से भी सफलता संभव है।' } },
    ],
    relatedSlugs: ['syllabus', 'pyq-analysis', 'exam-pattern', ''],
  },
  {
    slug: 'pyq-analysis',
    blogId: 'UPSC-11',
    order: 11,
    shortLabel: { en: 'PYQ Analysis', hi: 'PYQ विश्लेषण' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 7,
    primaryKeyword: 'upsc previous year question paper analysis',
    seoTitle: 'UPSC CSE Prelims & Mains PYQ Analysis & Trend Guide | SatyaRaj ONE',
    metaDescription: 'Understand how UPSC Prelims shifted toward statement-count questions and how to analyze 10 years of PYQs for maximum retention.',
    h1: { en: 'UPSC CSE Previous-Year Paper Analysis & Question-Trend Guide', hi: 'UPSC CSE पिछले वर्षों के प्रश्नपत्रों (PYQ) का विश्लेषण' },
    deck: { en: 'Why analysing 10 years of official papers is the single most accurate compass for both Prelims elimination and Mains answer structure.', hi: 'प्रारंभिक व मुख्य परीक्षा के लिए पिछले 10 वर्षों के आधिकारिक प्रश्नपत्रों का विश्लेषण सबसे सटीक दिशासूचक क्यों है।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Recommended Window', hi: 'अनुशंसित अवधि' }, value: { en: 'Last 10 Years (2016–2026)', hi: 'पिछले 10 वर्ष' } },
      { label: { en: 'High-Return Subjects', hi: 'उच्च-वेटेज विषय' }, value: { en: 'Polity, Economy, Env., History', hi: 'राजव्यवस्था, अर्थव्यवस्था, पर्यावरण, इतिहास' } },
      { label: { en: 'Key Shift', hi: 'प्रमुख बदलाव' }, value: { en: 'Statement-count & pair matching', hi: 'कथन-संख्या व युग्म मिलान' } },
    ],
    sections: [
      {
        id: 'prelims-shift',
        heading: { en: 'Understanding the Modern Prelims Pattern', hi: 'आधुनिक प्रारंभिक परीक्षा पैटर्न को समझें' },
        paragraphs: [
          {
            en: 'Recent Prelims papers frequently ask "How many of the above statements/pairs are correct?" rather than pairing options like "1 and 2 only". This rewards genuine conceptual clarity over superficial option-elimination shortcuts.',
            hi: 'हाल की प्रारंभिक परीक्षाओं में "उपर्युक्त में से कितने कथन सही हैं?" जैसे प्रश्न अधिक आते हैं, जो सतही शॉर्टकट के बजाय गहन अवधारणात्मक स्पष्टता की मांग करते हैं।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Checking only the right option key instead of researching the incorrect options/pairs in each PYQ.', hi: 'केवल सही उत्तर देखना और गलत विकल्पों के पीछे के तथ्यों का अध्ययन न करना।' },
    ],
    definitions: [
      { term: { en: 'Statement-Count MCQ', hi: 'कथन-संख्या MCQ' }, meaning: { en: 'Question format asking how many listed statements (Only one / Only two / All three / None) are accurate.', hi: 'प्रश्न प्रारूप जिसमें पूछा जाता है कि दिए गए कितने कथन सही हैं।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-pyq-q1',
        prompt: { en: 'What is the most effective way to revise a UPSC Prelims PYQ?', hi: 'UPSC प्रारंभिक PYQ को दोहराने का सबसे प्रभावी तरीका क्या है?' },
        options: [
          { en: 'Memorize only the option letter', hi: 'केवल विकल्प अक्षर याद करना' },
          { en: 'Study why every true and false statement is right or wrong', hi: 'प्रत्येक सही व गलत कथन के कारण का विश्लेषण करना' },
          { en: 'Skip questions older than 1 year', hi: '1 वर्ष से पुराने प्रश्न छोड़ देना' },
          { en: 'Never revisit solved papers', hi: 'हल किए गए पेपर दोबारा न देखना' },
        ],
        correctIndex: 1,
        explanation: { en: 'UPSC frequently recycles themes embedded inside distractor options of earlier years.', hi: 'UPSC अक्सर पिछले वर्षों के गलत विकल्पों में छुपे विषयों पर नए प्रश्न बनाता है।' },
        distractorNote: { en: 'Option letters hold zero conceptual value in the real exam.', hi: 'केवल विकल्प अक्षर याद करने से कोई अवधारणात्मक लाभ नहीं होता।' },
      },
    ],
    revisionChecklist: [
      { en: 'Tag every mock error in the SatyaRaj ONE Mistake Bank by subject and trap type.', hi: 'मॉक टेस्ट की प्रत्येक गलती को विषय व कारण सहित Mistake Bank में दर्ज करें।' },
    ],
    faqs: [
      { question: { en: 'How many years of UPSC PYQs should I solve?', hi: 'UPSC के कितने वर्षों के PYQ हल करने चाहिए?' }, answer: { en: 'Start with the most recent 10 years of Prelims and Mains GS papers from upsc.gov.in.', hi: 'upsc.gov.in से पिछले 10 वर्षों के प्रारंभिक और मुख्य GS पेपरों से शुरुआत करें।' } },
    ],
    relatedSlugs: ['syllabus', 'preparation-strategy', 'exam-pattern', ''],
  },
  {
    slug: 'official-updates',
    blogId: 'UPSC-12',
    order: 12,
    shortLabel: { en: 'Updates & FAQs', hi: 'अपडेट व FAQs' },
    contentType: 'news',
    isTentativeNotice: true,
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'upsc cse official updates dates',
    seoTitle: 'UPSC CSE Official Calendar Updates & Verification Checklist | SatyaRaj ONE',
    metaDescription: 'How to verify official UPSC CSE annual calendar dates, notifications, admit cards, and final results directly from upsc.gov.in.',
    h1: { en: 'UPSC CSE Official Calendar Updates & Notice Verification Guide', hi: 'UPSC CSE आधिकारिक कैलेंडर अपडेट व सूचना सत्यापन गाइड' },
    deck: { en: 'Verify every exam date, notification release, and result notice directly from UPSC’s official portal without falling for social-media rumours.', hi: 'सोशल मीडिया अफवाहों से बचकर हर परीक्षा तिथि, अधिसूचना और परिणाम को सीधे upsc.gov.in से सत्यापित करें।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Official Notice Board', hi: 'आधिकारिक सूचना पट्ट' }, value: { en: 'upsc.gov.in → What’s New', hi: 'upsc.gov.in → What’s New' } },
      { label: { en: 'Application Portal', hi: 'आवेदन पोर्टल' }, value: { en: 'upsconline.nic.in', hi: 'upsconline.nic.in' } },
      { label: { en: 'Typical Notification', hi: 'सामान्य अधिसूचना' }, value: { en: 'January–February (Verify)', hi: 'जनवरी–फरवरी (पुष्टि करें)' } },
    ],
    sections: [
      {
        id: 'verify-checklist',
        heading: { en: '3-Step Official Notice Verification Protocol', hi: 'आधिकारिक सूचना सत्यापन के 3 चरण' },
        paragraphs: [
          {
            en: 'Because UPSC occasionally reschedules dates or issues corrigenda, never plan travel or form submission off screenshots alone.',
            hi: 'UPSC समय-समय पर तिथियों में संशोधन या शुद्धिपत्र जारी करता है, इसलिए केवल स्क्रीनशॉट पर भरोसा न करें।',
          },
        ],
        bullets: [
          { en: 'Open upsc.gov.in directly and check the "Examinations → Active Examinations / Calendar" section.', hi: 'सीधे upsc.gov.in खोलें और Examinations → Calendar अनुभाग देखें।' },
          { en: 'Confirm the PDF carries the official notification number, year, and Controller of Examinations signature.', hi: 'PDF में आधिकारिक अधिसूचना संख्या, वर्ष और हस्ताक्षर की पुष्टि करें।' },
          { en: 'Track live verified headlines in SatyaRaj ONE’s top Exam Alerts ticker and Current Affairs desk.', hi: 'SatyaRaj ONE के लाइव Exam Alerts और Current Affairs अनुभाग पर नवीनतम सत्यापित सूचनाएँ देखें।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Sharing edited exam-date PDFs on messaging apps before checking upsc.gov.in.', hi: 'upsc.gov.in पर जाँचे बिना मैसेजिंग ऐप की अधूरी PDF को आगे साझा करना।' },
    ],
    definitions: [
      { term: { en: 'Corrigendum', hi: 'शुद्धिपत्र (Corrigendum)' }, meaning: { en: 'Official amendment published by UPSC updating an existing notification, vacancy count, or exam date.', hi: 'किसी पूर्व अधिसूचना, रिक्ति या तिथि में UPSC द्वारा किया गया आधिकारिक संशोधन।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-upd-q1',
        prompt: { en: 'Where should you verify a viral claim about UPSC Prelims postponement?', hi: 'UPSC प्रारंभिक परीक्षा स्थगित होने की वायरल खबर की पुष्टि कहाँ करनी चाहिए?' },
        options: [
          { en: 'Forwarded messaging app PDFs', hi: 'फॉरवर्ड की गई मैसेज PDF' },
          { en: 'Official UPSC website (upsc.gov.in)', hi: 'आधिकारिक वेबसाइट (upsc.gov.in)' },
          { en: 'Unverified social comments', hi: 'असत्यापित सोशल कमेंट्स' },
          { en: 'Random blog speculation', hi: 'अटकलें लगाने वाले ब्लॉग' },
        ],
        correctIndex: 1,
        explanation: { en: 'All official rescheduling notices appear solely on upsc.gov.in.', hi: 'परीक्षा तिथि परिवर्तन की सभी आधिकारिक सूचनाएँ केवल upsc.gov.in पर प्रकाशित होती हैं।' },
        distractorNote: { en: 'Unofficial forwards frequently circulate outdated or fabricated notices.', hi: 'अनौपचारिक फॉरवर्ड में प्रायः पुरानी या गलत सूचनाएँ होती हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Bookmark upsc.gov.in and check it weekly during notification and admit-card months.', hi: 'upsc.gov.in को बुकमार्क करें और अधिसूचना के दौरान साप्ताहिक जाँच करें।' },
    ],
    faqs: [
      { question: { en: 'When does UPSC release the Annual Exam Calendar?', hi: 'UPSC वार्षिक परीक्षा कैलेंडर कब जारी करता है?' }, answer: { en: 'UPSC typically publishes its next-year annual calendar in advance on upsc.gov.in under Examinations → Calendar.', hi: 'UPSC सामान्यतः आगामी वर्ष का वार्षिक कैलेंडर अग्रिम रूप से upsc.gov.in पर जारी करता है।' } },
    ],
    relatedSlugs: ['application-process', 'eligibility', '', 'selection-process'],
  },
];
