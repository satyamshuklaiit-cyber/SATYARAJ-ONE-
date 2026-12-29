import { ExamClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const UPSC_SRC = [{ label: 'upsc.gov.in', url: 'https://upsc.gov.in' }];

export const UPSC_CLUSTER_PART_1: ExamClusterArticle[] = [
  {
    slug: '',
    blogId: 'UPSC-01',
    order: 1,
    shortLabel: { en: 'Overview', hi: 'परिचय' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 9,
    primaryKeyword: 'what is upsc civil services exam',
    seoTitle: 'UPSC CSE Complete Guide: Stages, Services, Eligibility & Pattern | SatyaRaj ONE',
    metaDescription: 'Complete bilingual guide to UPSC Civil Services Examination (IAS, IPS, IFS, IRS): 3-stage process, eligibility, syllabus, pattern, and beginner strategy.',
    h1: {
      en: 'UPSC Civil Services Examination (CSE): Complete Overview & Beginner Guide',
      hi: 'UPSC सिविल सेवा परीक्षा (CSE): संपूर्ण परिचय एवं प्रारंभिक मार्गदर्शिका',
    },
    deck: {
      en: 'Understand how India’s premier administrative recruitment examination selects IAS, IPS, IFS, and Group A/B officers through Prelims, Mains, and Personality Test.',
      hi: 'जानें कि भारत की सर्वोच्च प्रशासनिक परीक्षा (UPSC CSE) प्रारंभिक, मुख्य और साक्षात्कार के माध्यम से IAS, IPS, IFS एवं ग्रुप A/B अधिकारियों का चयन कैसे करती है।',
    },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Conducting Body', hi: 'संचालन संस्था' }, value: { en: 'UPSC (upsc.gov.in)', hi: 'संघ लोक सेवा आयोग' } },
      { label: { en: 'Selection Stages', hi: 'चयन चरण' }, value: { en: 'Prelims → Mains → Interview', hi: 'प्रारंभिक → मुख्य → साक्षात्कार' } },
      { label: { en: 'Merit Total', hi: 'अंतिम मेरिट' }, value: { en: '2,025 Marks (1750 + 275)', hi: '2,025 अंक (1750 + 275)' } },
      { label: { en: 'Qualification', hi: 'शैक्षणिक योग्यता' }, value: { en: 'Bachelor’s degree (any stream)', hi: 'किसी भी विषय में स्नातक' } },
      { label: { en: 'General Age & Attempts', hi: 'सामान्य आयु व प्रयास' }, value: { en: '21–32 yrs · 6 attempts', hi: '21–32 वर्ष · 6 प्रयास' } },
    ],
    diagramKind: 'upsc-stages',
    diagramCaption: {
      en: 'Official three-stage UPSC CSE recruitment flow from Preliminary screening to final service allocation.',
      hi: 'प्रारंभिक स्क्रीनिंग से अंतिम सेवा आवंटन तक UPSC CSE का आधिकारिक त्रि-स्तरीय प्रवाह।',
    },
    sections: [
      {
        id: 'what-is-upsc',
        heading: { en: 'What is the UPSC Civil Services Examination?', hi: 'UPSC सिविल सेवा परीक्षा क्या है?' },
        paragraphs: [
          {
            en: 'The Civil Services Examination (CSE) is conducted annually by the Union Public Service Commission (UPSC) to recruit officers for India’s All India Services (IAS, IPS, IFoS separately), Central Group A services (IFS, IRS, IAAS, IRMS), and selected Group B services.',
            hi: 'सिविल सेवा परीक्षा (CSE) प्रतिवर्ष संघ लोक सेवा आयोग (UPSC) द्वारा अखिल भारतीय सेवाओं (IAS, IPS), केंद्रीय ग्रुप A सेवाओं (IFS, IRS, IAAS आदि) और चयनित ग्रुप B सेवाओं के लिए आयोजित की जाती है।',
          },
          {
            en: 'Unlike purely speed-based objective tests, UPSC CSE tests breadth of understanding across Indian Polity, Economy, History, Geography, Environment, Science & Technology, Ethics, and structured analytical writing over a year-long cycle.',
            hi: 'केवल गति-आधारित वस्तुनिष्ठ परीक्षाओं के विपरीत, UPSC CSE पूरे वर्ष चलने वाले चक्र में राजव्यवस्था, अर्थव्यवस्था, इतिहास, भूगोल, पर्यावरण, विज्ञान-प्रौद्योगिकी, नैतिकता और विश्लेषणात्मक उत्तर-लेखन की गहराई परखती है।',
          },
        ],
        table: {
          caption: { en: 'Three stages of UPSC CSE at a glance', hi: 'UPSC CSE के तीन चरणों का संक्षिप्त विवरण' },
          headers: [
            { en: 'Stage', hi: 'चरण' },
            { en: 'Mode', hi: 'माध्यम' },
            { en: 'Marks / Role', hi: 'अंक / भूमिका' },
          ],
          rows: [
            [{ en: 'Prelims (GS-I + CSAT)', hi: 'प्रारंभिक (GS-I + CSAT)' }, { en: 'Offline OMR (Objective)', hi: 'ऑफ़लाइन OMR (वस्तुनिष्ठ)' }, { en: '400 (Screening; CSAT 33% qualifying)', hi: '400 (स्क्रीनिंग; CSAT 33% अनिवार्य)' }],
            [{ en: 'Mains (9 Papers)', hi: 'मुख्य परीक्षा (9 पेपर)' }, { en: 'Offline Descriptive', hi: 'ऑफ़लाइन वर्णनात्मक' }, { en: '1,750 Merit + 600 Qualifying', hi: '1,750 मेरिट + 600 क्वालिफाइंग' }],
            [{ en: 'Personality Test', hi: 'व्यक्तित्व परीक्षण' }, { en: 'In-Person Board', hi: 'प्रत्यक्ष बोर्ड साक्षात्कार' }, { en: '275 Marks (Added to Merit)', hi: '275 अंक (मेरिट में जुड़ते हैं)' }],
          ],
        },
      },
      {
        id: 'services-offered',
        heading: { en: 'Key Services Recruited Through CSE', hi: 'CSE के अंतर्गत प्रमुख सेवाएँ' },
        paragraphs: [
          {
            en: 'Final service allocation depends on your combined Mains + Interview rank, category, medical fitness, and the service preferences submitted in your Detailed Application Form (DAF).',
            hi: 'अंतिम सेवा आवंटन आपकी मुख्य परीक्षा + साक्षात्कार की संयुक्त रैंक, श्रेणी, चिकित्सकीय उपयुक्तता और DAF में भरी गई सेवा वरीयता पर निर्भर करता है।',
          },
        ],
        bullets: [
          { en: 'All India Services: Indian Administrative Service (IAS) and Indian Police Service (IPS).', hi: 'अखिल भारतीय सेवाएँ: भारतीय प्रशासनिक सेवा (IAS) और भारतीय पुलिस सेवा (IPS)।' },
          { en: 'Central Services (Group A): Indian Foreign Service (IFS), IRS (Income Tax & Customs), IAAS, IPoS, IDAS, and more.', hi: 'केंद्रीय सेवाएँ (ग्रुप A): भारतीय विदेश सेवा (IFS), IRS (आयकर एवं सीमा शुल्क), IAAS, IPoS आदि।' },
          { en: 'Note: Indian Forest Service (IFoS) uses the same Prelims exam, followed by a separate Mains examination.', hi: 'नोट: भारतीय वन सेवा (IFoS) की प्रारंभिक परीक्षा CSE के साथ होती है, किंतु मुख्य परीक्षा अलग होती है।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Ignoring CSAT until the final week — scoring below 33% disqualifies you even with a high GS-I score.', hi: 'CSAT को अंतिम सप्ताह तक टालना — 33% से कम अंक आने पर GS-I में उच्च स्कोर के बावजूद अयोग्य घोषित हो जाते हैं।' },
      { en: 'Collecting dozens of coaching notes instead of mastering NCERT foundations and one standard book per subject.', hi: 'NCERT और एक मानक पुस्तक को दोहराने के बजाय बहुत सारी अध्ययन सामग्री जमा करना।' },
      { en: 'Delaying answer-writing practice until after Prelims results.', hi: 'उत्तर लेखन का अभ्यास प्रारंभिक परीक्षा के परिणाम तक टालना।' },
    ],
    definitions: [
      { term: { en: 'DAF (Detailed Application Form)', hi: 'DAF (विस्तृत आवेदन पत्र)' }, meaning: { en: 'Form submitted after clearing Prelims/Mains capturing education, optional subject, cadre, and service preferences.', hi: 'प्रारंभिक/मुख्य परीक्षा उत्तीर्ण करने के बाद भरा जाने वाला फॉर्म जिसमें शिक्षा, वैकल्पिक विषय और सेवा वरीयता दर्ज होती है।' } },
      { term: { en: 'CSAT (GS Paper II)', hi: 'CSAT (GS पेपर-II)' }, meaning: { en: 'Qualifying aptitude paper in Prelims testing comprehension, logical reasoning, and basic numeracy (33% required).', hi: 'प्रारंभिक परीक्षा का क्वालिफाइंग एप्टीट्यूड पेपर जिसमें बोधगम्यता, तर्कशक्ति और आधारभूत गणित पूछा जाता है (33% अनिवार्य)।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-ov-q1',
        prompt: { en: 'Which papers contribute directly to the final UPSC CSE merit list?', hi: 'UPSC CSE की अंतिम मेरिट सूची में किन पेपरों के अंक सीधे जुड़ते हैं?' },
        options: [
          { en: 'Prelims GS-I, Mains, and Interview', hi: 'प्रारंभिक GS-I, मुख्य व साक्षात्कार' },
          { en: 'Mains (7 merit papers) and Personality Test', hi: 'मुख्य परीक्षा (7 मेरिट पेपर) और व्यक्तित्व परीक्षण' },
          { en: 'All 9 Mains papers and CSAT', hi: 'सभी 9 मुख्य पेपर और CSAT' },
          { en: 'Only GS Papers I–IV and Optional', hi: 'केवल GS पेपर I–IV और वैकल्पिक विषय' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Final merit is out of 2,025 marks: 1,750 from 7 Mains merit papers (Essay + 4 GS + 2 Optional) plus 275 from the Personality Test.',
          hi: 'अंतिम मेरिट 2,025 अंकों की होती है: 7 मुख्य मेरिट पेपर (निबंध + 4 GS + 2 वैकल्पिक = 1,750) और व्यक्तित्व परीक्षण (275)।',
        },
        distractorNote: {
          en: 'Prelims GS-I, CSAT, and Mains language papers (A & B) are strictly screening/qualifying and never enter final merit.',
          hi: 'प्रारंभिक GS-I, CSAT और मुख्य भाषा पेपर (A व B) केवल स्क्रीनिंग/क्वालिफाइंग हैं।',
        },
      },
    ],
    revisionChecklist: [
      { en: 'Download the latest official UPSC CSE notification syllabus PDF from upsc.gov.in.', hi: 'upsc.gov.in से नवीनतम आधिकारिक UPSC CSE सिलेबस डाउनलोड करें।' },
      { en: 'Verify your age, category, and remaining attempt count before selecting your target year.', hi: 'लक्ष्य वर्ष चुनने से पहले अपनी आयु, श्रेणी और शेष प्रयासों की संख्या जांच लें।' },
      { en: 'Start with Class 6–12 NCERTs alongside daily newspaper reading.', hi: 'दैनिक समाचार पत्र के साथ कक्षा 6–12 की NCERT पुस्तकों से शुरुआत करें।' },
    ],
    faqs: [
      {
        question: { en: 'Can a candidate from any graduation stream become an IAS officer?', hi: 'क्या किसी भी विषय का स्नातक IAS अधिकारी बन सकता है?' },
        answer: {
          en: 'Yes. Any Bachelor’s degree from a recognised university (BA, BSc, BCom, BTech, MBBS, BBA, etc.) meets the educational requirement for UPSC CSE.',
          hi: 'हाँ। मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में स्नातक डिग्री (BA, BSc, BCom, BTech, MBBS आदि) UPSC CSE के लिए मान्य है।',
        },
      },
      {
        question: { en: 'Can I write UPSC CSE Mains in Hindi medium?', hi: 'क्या मैं UPSC CSE मुख्य परीक्षा हिंदी माध्यम में दे सकता/सकती हूँ?' },
        answer: {
          en: 'Yes. UPSC permits writing Mains in Hindi, English, or any language listed in the Eighth Schedule of the Indian Constitution.',
          hi: 'हाँ। UPSC मुख्य परीक्षा को हिंदी, अंग्रेज़ी या संविधान की आठवीं अनुसूची में शामिल किसी भी भाषा में लिखने की अनुमति देता है।',
        },
      },
    ],
    relatedSlugs: ['eligibility', 'age-limit', 'syllabus', 'exam-pattern'],
  },
  {
    slug: 'eligibility',
    blogId: 'UPSC-02',
    order: 2,
    shortLabel: { en: 'Eligibility', hi: 'पात्रता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 7,
    primaryKeyword: 'upsc cse eligibility criteria',
    seoTitle: 'UPSC CSE Eligibility Criteria: Nationality, Degree, Age & Attempts | SatyaRaj ONE',
    metaDescription: 'Check official UPSC CSE eligibility rules for IAS, IPS, IFS including nationality, graduation, age limit, and attempt limits.',
    h1: { en: 'UPSC CSE Eligibility Criteria: Nationality, Degree & Attempt Rules', hi: 'UPSC CSE पात्रता मानदंड: राष्ट्रीयता, डिग्री और प्रयास नियम' },
    deck: { en: 'A clear breakdown of who can apply for IAS, IPS, IFS, and Central Services under official UPSC Civil Services rules.', hi: 'आधिकारिक UPSC नियमों के तहत IAS, IPS, IFS और केंद्रीय सेवाओं के लिए आवेदन की पूरी पात्रता।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'For IAS / IPS / IFS', hi: 'IAS / IPS / IFS हेतु' }, value: { en: 'Citizen of India', hi: 'भारत का नागरिक' } },
      { label: { en: 'Min. Qualification', hi: 'न्यूनतम योग्यता' }, value: { en: 'Graduation (any stream)', hi: 'स्नातक (कोई भी विषय)' } },
      { label: { en: 'Final-Year Students', hi: 'अंतिम वर्ष छात्र' }, value: { en: 'Eligible provisionally', hi: 'अस्थायी रूप से पात्र' } },
      { label: { en: 'Min. Percentage', hi: 'न्यूनतम प्रतिशत' }, value: { en: 'No minimum % bar', hi: 'कोई न्यूनतम % सीमा नहीं' } },
    ],
    diagramKind: 'upsc-attempts',
    diagramCaption: { en: 'Upper age limit and attempt cap differ strictly by reservation category.', hi: 'अधिकतम आयु और प्रयासों की संख्या श्रेणी के अनुसार बदलती है।' },
    sections: [
      {
        id: 'nationality-rules',
        heading: { en: 'Nationality Requirements', hi: 'राष्ट्रीयता संबंधी नियम' },
        paragraphs: [
          {
            en: 'For IAS, IPS, and IFS, a candidate must strictly be a citizen of India. For other Central Services, subjects of Nepal or Bhutan and certain Tibetan refugees or specified Indian-origin migrants meeting Government of India eligibility certificates may also apply.',
            hi: 'IAS, IPS और IFS के लिए उम्मीदवार का भारत का नागरिक होना अनिवार्य है। अन्य सेवाओं के लिए नेपाल/भूटान के नागरिक तथा निर्धारित प्रमाण-पत्र धारक कुछ विशेष श्रेणियों के अभ्यर्थी भी पात्र हो सकते हैं।',
          },
        ],
      },
      {
        id: 'what-counts-as-attempt',
        heading: { en: 'When Is an Attempt Counted?', hi: 'एक प्रयास (Attempt) कब गिना जाता है?' },
        paragraphs: [
          {
            en: 'Simply filling out the UPSC Prelims form does NOT consume an attempt. An attempt is officially counted only if you actually sit and appear in at least one paper of the Preliminary Examination.',
            hi: 'केवल प्रारंभिक परीक्षा का फॉर्म भरने से प्रयास नहीं गिना जाता। आपका प्रयास तभी गिना जाता है जब आप प्रारंभिक परीक्षा के कम से कम एक पेपर में उपस्थित होते हैं।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Assuming a minimum 50% or 60% in graduation is required — UPSC sets no minimum graduation percentage.', hi: 'यह मान लेना कि स्नातक में 50% या 60% अनिवार्य हैं — UPSC ने कोई न्यूनतम प्रतिशत सीमा नहीं रखी है।' },
      { en: 'Appearing casually in Prelims without preparation and accidentally consuming a scarce General/OBC attempt.', hi: 'बिना तैयारी के प्रारंभिक परीक्षा में बैठकर अपना सीमित प्रयास व्यर्थ कर देना।' },
    ],
    definitions: [
      { term: { en: 'Provisional Eligibility', hi: 'अस्थायी पात्रता' }, meaning: { en: 'Final-year students may sit for Prelims, but must submit proof of passing their degree before the Mains DAF deadline.', hi: 'अंतिम वर्ष के छात्र प्रारंभिक परीक्षा दे सकते हैं, परंतु मुख्य परीक्षा DAF तक उत्तीर्ण होने का प्रमाण देना होता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-el-q1',
        prompt: { en: 'If a candidate fills the UPSC Prelims form but stays absent on exam day, is an attempt counted?', hi: 'यदि कोई उम्मीदवार प्रारंभिक परीक्षा का फॉर्म भरता है किंतु परीक्षा देने नहीं जाता, तो क्या प्रयास गिना जाता है?' },
        options: [
          { en: 'Yes, always counted on registration', hi: 'हाँ, पंजीकरण पर ही गिना जाता है' },
          { en: 'No, counted only if appearing in at least one Prelims paper', hi: 'नहीं, कम से कम एक पेपर में उपस्थित होने पर ही गिना जाता है' },
          { en: 'Counted as half an attempt', hi: 'आधा प्रयास गिना जाता है' },
          { en: 'Counted only for General category', hi: 'केवल सामान्य वर्ग के लिए गिना जाता है' },
        ],
        correctIndex: 1,
        explanation: { en: 'UPSC counts an attempt only upon appearing in at least one paper of the Preliminary Examination.', hi: 'UPSC प्रारंभिक परीक्षा के कम से कम एक पेपर में बैठने पर ही प्रयास की गिनती करता है।' },
        distractorNote: { en: 'Form submission alone never deducts an attempt for any category.', hi: 'केवल आवेदन करने से किसी भी श्रेणी का प्रयास कम नहीं होता।' },
      },
    ],
    revisionChecklist: [
      { en: 'Confirm your degree university is recognized by UGC / Central Act.', hi: 'सुनिश्चित करें कि आपका विश्वविद्यालय UGC या संसद अधिनियम द्वारा मान्यता प्राप्त है।' },
      { en: 'Keep valid category (EWS/OBC-NCL/SC/ST/PwBD) certificates updated for the relevant financial year.', hi: 'अपना वैध श्रेणी प्रमाण-पत्र (EWS/OBC-NCL/SC/ST/PwBD) अद्यतन रखें।' },
    ],
    faqs: [
      {
        question: { en: 'Are already-appointed IAS or IFS officers allowed to re-appear?', hi: 'क्या पहले से नियुक्त IAS या IFS अधिकारी दोबारा परीक्षा दे सकते हैं?' },
        answer: { en: 'Candidates already appointed to IAS or IFS cannot re-appear in the same examination while remaining in those services; IPS/IRS officers may re-appear subject to remaining age/attempts and cadre rules.', hi: 'IAS या IFS में नियुक्त अधिकारी सेवा में रहते हुए दोबारा परीक्षा नहीं दे सकते; IPS/IRS अधिकारी शेष आयु व प्रयास सीमा के भीतर आवेदन कर सकते हैं।' },
      },
    ],
    relatedSlugs: ['age-limit', 'qualification', 'application-process', ''],
  },
  {
    slug: 'age-limit',
    blogId: 'UPSC-03',
    order: 3,
    shortLabel: { en: 'Age Limit', hi: 'आयु सीमा' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'upsc age limit and attempts',
    seoTitle: 'UPSC CSE Age Limit, Category Relaxation & Attempt Limits | SatyaRaj ONE',
    metaDescription: 'Official category-wise UPSC CSE age limits (21–32 base) and attempt caps for General, EWS, OBC, SC, ST, Defence, and PwBD candidates.',
    h1: { en: 'UPSC CSE Age Limit, Relaxations & Number of Attempts', hi: 'UPSC CSE आयु सीमा, श्रेणीवार छूट और प्रयासों की संख्या' },
    deck: { en: 'Complete category-wise matrix explaining the standard 1 August cut-off date, upper age relaxations, and attempt rules.', hi: '1 अगस्त कट-ऑफ नियम, अधिकतम आयु में छूट और श्रेणीवार प्रयास सीमा की पूरी तालिका।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Base Age Range', hi: 'आधार आयु सीमा' }, value: { en: '21 to 32 years', hi: '21 से 32 वर्ष' } },
      { label: { en: 'Reference Cut-Off', hi: 'मानक कट-ऑफ तिथि' }, value: { en: '1 August of exam year', hi: 'परीक्षा वर्ष की 1 अगस्त' } },
      { label: { en: 'OBC (NCL)', hi: 'OBC (NCL)' }, value: { en: 'Up to 35 yrs · 9 attempts', hi: '35 वर्ष तक · 9 प्रयास' } },
      { label: { en: 'SC / ST', hi: 'SC / ST' }, value: { en: 'Up to 37 yrs · Unlimited', hi: '37 वर्ष तक · आयु तक असीमित' } },
    ],
    diagramKind: 'upsc-attempts',
    sections: [
      {
        id: 'age-matrix',
        heading: { en: 'Category-Wise Age Limit & Attempts Table', hi: 'श्रेणीवार आयु सीमा एवं प्रयास तालिका' },
        paragraphs: [
          {
            en: 'UPSC determines age eligibility as on 1 August of the year of the examination. Matriculation / Class 10 certificate date of birth is treated as final proof.',
            hi: 'UPSC आयु की गणना परीक्षा वर्ष की 1 अगस्त के आधार पर करता है। कक्षा 10 (मैट्रिक) प्रमाण-पत्र में दर्ज जन्मतिथि ही अंतिम प्रमाण मानी जाती है।',
          },
        ],
        table: {
          caption: { en: 'Standard UPSC CSE age & attempt rules (verify annually in notification)', hi: 'UPSC CSE आयु व प्रयास नियम (वार्षिक अधिसूचना से पुष्टि करें)' },
          headers: [
            { en: 'Category', hi: 'श्रेणी' },
            { en: 'Upper Age Limit', hi: 'अधिकतम आयु' },
            { en: 'Max Attempts', hi: 'अधिकतम प्रयास' },
          ],
          rows: [
            [{ en: 'General / EWS', hi: 'सामान्य / EWS' }, { en: '32 Years', hi: '32 वर्ष' }, { en: '6 Attempts', hi: '6 प्रयास' }],
            [{ en: 'OBC (Non-Creamy Layer)', hi: 'OBC (नॉन-क्रीमी लेयर)' }, { en: '35 Years (+3)', hi: '35 वर्ष (+3)' }, { en: '9 Attempts', hi: '9 प्रयास' }],
            [{ en: 'SC / ST', hi: 'SC / ST' }, { en: '37 Years (+5)', hi: '37 वर्ष (+5)' }, { en: 'Unlimited (up to age limit)', hi: 'आयु सीमा तक असीमित' }],
            [{ en: 'PwBD (GL/EWS/OBC)', hi: 'PwBD (सामान्य/EWS/OBC)' }, { en: '42 Years (+10)', hi: '42 वर्ष (+10)' }, { en: '9 Attempts', hi: '9 प्रयास' }],
            [{ en: 'PwBD (SC/ST)', hi: 'PwBD (SC/ST)' }, { en: '42 Years (+10)* / check notice', hi: 'अधिसूचना के अनुसार जांचें' }, { en: 'Unlimited (up to age limit)', hi: 'आयु सीमा तक असीमित' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Misreading the 1 August age cut-off date by using the application closing date instead.', hi: 'आवेदन की अंतिम तिथि को आयु कट-ऑफ मान लेना जबकि मानक तिथि 1 अगस्त होती है।' },
      { en: 'Assuming EWS receives extra attempts — EWS shares the same 32-year / 6-attempt cap as General.', hi: 'यह सोचना कि EWS को अतिरिक्त प्रयास मिलते हैं — EWS की सीमा भी सामान्य वर्ग जैसी (32 वर्ष / 6 प्रयास) है।' },
    ],
    definitions: [
      { term: { en: 'Non-Creamy Layer (NCL)', hi: 'नॉन-क्रीमी लेयर (NCL)' }, meaning: { en: 'Income/status criteria required for OBC candidates to claim age relaxation and reservation benefits.', hi: 'OBC अभ्यर्थियों को आयु छूट व आरक्षण लेने के लिए निर्धारित आय/स्थिति प्रमाण।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-age-q1',
        prompt: { en: 'How many maximum attempts are permitted for an EWS category candidate in UPSC CSE?', hi: 'UPSC CSE में EWS श्रेणी के उम्मीदवार को अधिकतम कितने प्रयास मिलते हैं?' },
        options: [
          { en: '6 attempts', hi: '6 प्रयास' },
          { en: '9 attempts', hi: '9 प्रयास' },
          { en: '7 attempts', hi: '7 प्रयास' },
          { en: 'Unlimited', hi: 'असीमित' },
        ],
        correctIndex: 0,
        explanation: { en: 'EWS candidates have the same 6-attempt limit and 32-year upper age limit as General category.', hi: 'EWS उम्मीदवारों के लिए सामान्य वर्ग की भाँति 6 प्रयास और 32 वर्ष अधिकतम आयु सीमा है।' },
        distractorNote: { en: '9 attempts apply to OBC (NCL) and eligible PwBD categories, not EWS.', hi: '9 प्रयास OBC (NCL) और पात्र PwBD के लिए हैं, EWS के लिए नहीं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Match your Class 10 DOB precisely against the notification’s date-of-birth window.', hi: 'अपनी कक्षा 10 की जन्मतिथि का आधिकारिक अधिसूचना की तिथि सीमा से मिलान करें।' },
    ],
    faqs: [
      { question: { en: 'Do Defence Services personnel get age relaxation?', hi: 'क्या रक्षा सेवा कर्मियों को आयु में छूट मिलती है?' }, answer: { en: 'Yes, eligible ex-servicemen and defence personnel disabled in operations qualify for specific relaxations defined in the annual UPSC CSE notification.', hi: 'हाँ, पात्र पूर्व सैनिकों एवं सेवा के दौरान दिव्यांग कर्मियों को वार्षिक अधिसूचना के अनुसार विशेष छूट मिलती है।' } },
    ],
    relatedSlugs: ['eligibility', 'qualification', 'official-updates', ''],
  },
  {
    slug: 'qualification',
    blogId: 'UPSC-04',
    order: 4,
    shortLabel: { en: 'Qualification', hi: 'योग्यता' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'upsc educational qualification',
    seoTitle: 'UPSC CSE Educational Qualification & Degree Eligibility | SatyaRaj ONE',
    metaDescription: 'Which degrees are valid for UPSC CSE? Rules for BA, BSc, BCom, BTech, distance/open university, and final-year students.',
    h1: { en: 'UPSC CSE Educational Qualification: Accepted Degrees & Final-Year Rules', hi: 'UPSC CSE शैक्षणिक योग्यता: मान्य डिग्रियाँ एवं अंतिम वर्ष के नियम' },
    deck: { en: 'Everything graduates, distance-learning students, and final-year undergraduates need to know about UPSC degree validity.', hi: 'स्नातक, दूरस्थ शिक्षा (IGNOU/Open) और अंतिम वर्ष के छात्रों के लिए डिग्री मान्यता से जुड़े सभी नियम।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Required Degree', hi: 'आवश्यक डिग्री' }, value: { en: 'Any Bachelor’s degree', hi: 'कोई भी स्नातक डिग्री' } },
      { label: { en: 'Open / Distance', hi: 'ओपन / दूरस्थ शिक्षा' }, value: { en: 'Accepted if UGC-recognized', hi: 'UGC-मान्यता प्राप्त होने पर मान्य' } },
      { label: { en: 'Professional Degrees', hi: 'व्यावसायिक डिग्रियाँ' }, value: { en: 'BTech, MBBS, LLB, CA valid', hi: 'BTech, MBBS, LLB मान्य' } },
    ],
    sections: [
      {
        id: 'degree-rules',
        heading: { en: 'Accepted Degrees & Equivalent Qualifications', hi: 'मान्य डिग्रियाँ एवं समकक्ष योग्यताएँ' },
        paragraphs: [
          {
            en: 'Candidates must hold a degree of any of the Universities incorporated by an Act of the Central or State Legislature in India or declared to be deemed as a University under Section 3 of the UGC Act, 1956.',
            hi: 'अभ्यर्थी के पास केंद्रीय/राज्य अधिनियम द्वारा स्थापित अथवा UGC अधिनियम की धारा 3 के अंतर्गत समकक्ष घोषित विश्वविद्यालय की स्नातक डिग्री होनी चाहिए।',
          },
        ],
        bullets: [
          { en: 'Distance degrees from UGC-DEB recognized universities such as IGNOU are completely valid.', hi: 'IGNOU जैसे UGC-DEB मान्यता प्राप्त विश्वविद्यालयों से दूरस्थ स्नातक डिग्रियाँ पूर्णतः मान्य हैं।' },
          { en: 'MBBS candidates who have passed the final exam but not completed internship may appear provisionally; internship proof is required at Interview stage.', hi: 'MBBS के अंतिम वर्ष उत्तीर्ण अभ्यर्थी बिना इंटर्नशिप पूर्ण किए भी परीक्षा दे सकते हैं; साक्षात्कार के समय प्रमाण आवश्यक है।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Thinking Arts graduates cannot pick Science optionals or vice versa — your optional subject does NOT have to match your degree.', hi: 'यह मान लेना कि वैकल्पिक विषय डिग्री वाला ही होना चाहिए — आप कोई भी वैकल्पिक विषय चुन सकते हैं।' },
    ],
    definitions: [
      { term: { en: 'UGC-DEB', hi: 'UGC-DEB' }, meaning: { en: 'Distance Education Bureau governing recognition of open and distance degree programmes in India.', hi: 'दूरस्थ एवं मुक्त विश्वविद्यालय डिग्री कार्यक्रमों की मान्यता तय करने वाला ब्यूरो।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-qual-q1',
        prompt: { en: 'Must your UPSC Mains Optional subject match your graduation major?', hi: 'क्या UPSC मुख्य परीक्षा का वैकल्पिक विषय आपकी स्नातक डिग्री से मेल खाना अनिवार्य है?' },
        options: [
          { en: 'Yes, always mandatory', hi: 'हाँ, हमेशा अनिवार्य है' },
          { en: 'No, you can choose any listed optional subject', hi: 'नहीं, आप सूचीबद्ध कोई भी वैकल्पिक विषय चुन सकते हैं' },
          { en: 'Only for Engineering graduates', hi: 'केवल इंजीनियरिंग स्नातकों के लिए' },
          { en: 'Only for Literature subjects', hi: 'केवल साहित्य विषयों के लिए' },
        ],
        correctIndex: 1,
        explanation: { en: 'Candidates may pick any optional subject from UPSC’s official list regardless of graduation stream.', hi: 'अभ्यर्थी अपनी डिग्री से स्वतंत्र होकर UPSC सूची में से कोई भी वैकल्पिक विषय चुन सकता है।' },
        distractorNote: { en: 'There is no degree-matching restriction for CSE optional papers.', hi: 'CSE के वैकल्पिक विषयों में डिग्री मिलान की कोई शर्त नहीं है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Ensure your final marksheet or provisional degree certificate is issued before the Mains DAF deadline.', hi: 'मुख्य परीक्षा DAF से पहले अपनी अंतिम मार्कशीट या प्रोविजनल डिग्री सुरक्षित रखें।' },
    ],
    faqs: [
      { question: { en: 'Is an IGNOU BA/BSc degree valid for IAS?', hi: 'क्या IGNOU से की गई डिग्री IAS के लिए मान्य है?' }, answer: { en: 'Yes, IGNOU is established by an Act of Parliament and fully recognized for UPSC CSE.', hi: 'हाँ, IGNOU संसद के अधिनियम द्वारा स्थापित विश्वविद्यालय है और UPSC के लिए पूर्णतः मान्य है।' } },
    ],
    relatedSlugs: ['eligibility', 'age-limit', 'syllabus', ''],
  },
  {
    slug: 'syllabus',
    blogId: 'UPSC-05',
    order: 5,
    shortLabel: { en: 'Syllabus', hi: 'सिलेबस' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 10,
    primaryKeyword: 'upsc syllabus prelims and mains',
    seoTitle: 'UPSC CSE Syllabus (Prelims & Mains GS I–IV, CSAT, Essay) | SatyaRaj ONE',
    metaDescription: 'Complete subject-wise UPSC CSE syllabus for Prelims GS-I, CSAT, Mains Essay, GS Papers I, II, III, IV, and qualifying language papers.',
    h1: { en: 'UPSC CSE Syllabus: Prelims, Mains GS Papers I–IV & CSAT', hi: 'UPSC CSE सिलेबस: प्रारंभिक, मुख्य GS पेपर I–IV एवं CSAT' },
    deck: { en: 'Structured breakdown of every Prelims and Mains paper so you can map NCERTs, current affairs, and revision targets cleanly.', hi: 'प्रारंभिक व मुख्य परीक्षा के प्रत्येक पेपर का विषयवार विवरण ताकि आपकी तैयारी और दोहराव दिशाबद्ध रहे।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Prelims Papers', hi: 'प्रारंभिक पेपर' }, value: { en: 'GS Paper I + CSAT (II)', hi: 'GS पेपर-I + CSAT (II)' } },
      { label: { en: 'Mains GS Papers', hi: 'मुख्य GS पेपर' }, value: { en: 'GS I, II, III, IV (250 each)', hi: 'GS I, II, III, IV (250 प्रत्येक)' } },
      { label: { en: 'Optional Papers', hi: 'वैकल्पिक पेपर' }, value: { en: 'Paper I & II (500 total)', hi: 'पेपर I व II (कुल 500)' } },
    ],
    diagramKind: 'upsc-mains-marks',
    sections: [
      {
        id: 'prelims-syllabus',
        heading: { en: 'Prelims Syllabus (GS-I & CSAT)', hi: 'प्रारंभिक परीक्षा सिलेबस (GS-I व CSAT)' },
        paragraphs: [
          {
            en: 'GS Paper I tests current events of national and international importance, History of India and Indian National Movement, Indian and World Geography, Indian Polity & Governance, Economic & Social Development, Environment/Ecology, and General Science.',
            hi: 'GS पेपर-I में राष्ट्रीय-अंतर्राष्ट्रीय करेंट अफेयर्स, भारतीय इतिहास व राष्ट्रीय आंदोलन, भारत व विश्व भूगोल, भारतीय राजव्यवस्था, आर्थिक-सामाजिक विकास, पर्यावरण/पारिस्थितिकी और सामान्य विज्ञान शामिल हैं।',
          },
          {
            en: 'CSAT (GS Paper II) covers Reading Comprehension, Interpersonal & Logical Reasoning, Analytical Ability, General Mental Ability, Basic Numeracy, and Data Interpretation (Class X level).',
            hi: 'CSAT (GS पेपर-II) में बोधगम्यता, तार्किक एवं विश्लेषणात्मक क्षमता, मानसिक योग्यता, आधारभूत संख्यात्मकता तथा डेटा इंटरप्रिटेशन (कक्षा 10 स्तर) शामिल हैं।',
          },
        ],
      },
      {
        id: 'mains-syllabus',
        heading: { en: 'Mains General Studies (Papers I–IV)', hi: 'मुख्य परीक्षा सामान्य अध्ययन (पेपर I–IV)' },
        paragraphs: [
          {
            en: 'Mains moves from factual recognition to structured argument, constitutional reasoning, policy trade-offs, and ethical case studies.',
            hi: 'मुख्य परीक्षा तथ्यों की पहचान से आगे बढ़कर संवैधानिक तर्क, नीति विश्लेषण और नैतिक केस स्टडी की परीक्षा लेती है।',
          },
        ],
        table: {
          caption: { en: 'Core subject mapping across Mains GS Papers', hi: 'मुख्य परीक्षा GS पेपरों का विषय विभाजन' },
          headers: [
            { en: 'Paper', hi: 'पेपर' },
            { en: 'Core Themes', hi: 'मुख्य विषय' },
            { en: 'Marks', hi: 'अंक' },
          ],
          rows: [
            [{ en: 'GS Paper I', hi: 'GS पेपर I' }, { en: 'Indian Heritage, History, Society & Geography', hi: 'विरासत, इतिहास, समाज व भूगोल' }, { en: '250', hi: '250' }],
            [{ en: 'GS Paper II', hi: 'GS पेपर II' }, { en: 'Polity, Constitution, Governance, Social Justice & IR', hi: 'राजव्यवस्था, संविधान, शासन व अंतर्राष्ट्रीय संबंध' }, { en: '250', hi: '250' }],
            [{ en: 'GS Paper III', hi: 'GS पेपर III' }, { en: 'Economy, Agriculture, Sci-Tech, Environment & Security', hi: 'अर्थव्यवस्था, कृषि, विज्ञान, पर्यावरण व सुरक्षा' }, { en: '250', hi: '250' }],
            [{ en: 'GS Paper IV', hi: 'GS पेपर IV' }, { en: 'Ethics, Integrity, Aptitude & Case Studies', hi: 'नीतिशास्त्र, सत्यनिष्ठा, अभिरुचि व केस स्टडी' }, { en: '250', hi: '250' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Preparing only for Prelims topics and neglecting Mains-exclusive areas like World History, Ethics, Internal Security, and Society.', hi: 'केवल प्रारंभिक के विषयों को पढ़ना और विश्व इतिहास, नीतिशास्त्र, आंतरिक सुरक्षा व समाज को छोड़ देना।' },
    ],
    definitions: [
      { term: { en: 'GS Paper IV (Ethics)', hi: 'GS पेपर IV (नीतिशास्त्र)' }, meaning: { en: 'Tests integrity, public service values, emotional intelligence, and decision-making via administrative case studies.', hi: 'प्रशासनिक केस स्टडी के माध्यम से सत्यनिष्ठा, लोक सेवा मूल्यों और निर्णय क्षमता की परीक्षा।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-syl-q1',
        prompt: { en: 'Which GS Paper covers Indian Constitution, Governance, and International Relations?', hi: 'भारतीय संविधान, शासन और अंतर्राष्ट्रीय संबंध किस GS पेपर में शामिल हैं?' },
        options: [
          { en: 'GS Paper I', hi: 'GS पेपर I' },
          { en: 'GS Paper II', hi: 'GS पेपर II' },
          { en: 'GS Paper III', hi: 'GS पेपर III' },
          { en: 'GS Paper IV', hi: 'GS पेपर IV' },
        ],
        correctIndex: 1,
        explanation: { en: 'GS Paper II focuses on Governance, Constitution, Polity, Social Justice, and International Relations.', hi: 'GS पेपर II संविधान, राजव्यवस्था, सामाजिक न्याय और अंतर्राष्ट्रीय संबंधों पर आधारित है।' },
        distractorNote: { en: 'GS-I covers History/Geography/Society, GS-III covers Economy/Sci-Tech/Security, and GS-IV covers Ethics.', hi: 'GS-I इतिहास/भूगोल, GS-III अर्थव्यवस्था/विज्ञान/सुरक्षा और GS-IV नीतिशास्त्र के लिए है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Print and keep the keyword-by-keyword Mains syllabus on your study desk.', hi: 'मुख्य परीक्षा का विषयवार सिलेबस प्रिंट कर अपनी अध्ययन मेज पर रखें।' },
      { en: 'Tag every newspaper editorial directly to GS I, II, III, or IV.', hi: 'प्रत्येक समाचार पत्र संपादकीय को GS I, II, III या IV से जोड़कर नोट करें।' },
    ],
    faqs: [
      { question: { en: 'Is the Prelims syllabus enough to clear Mains?', hi: 'क्या प्रारंभिक का सिलेबस मुख्य परीक्षा के लिए पर्याप्त है?' }, answer: { en: 'No. Prelims overlaps on Polity, Modern History, Geography, Economy, and Environment, while Mains adds Ethics, Society, World History, Internal Security, Essay, and Optional.', hi: 'नहीं। मुख्य परीक्षा में नीतिशास्त्र, समाज, विश्व इतिहास, आंतरिक सुरक्षा, निबंध और वैकल्पिक विषय अतिरिक्त होते हैं।' } },
    ],
    relatedSlugs: ['exam-pattern', 'preparation-strategy', 'pyq-analysis', ''],
  },
  {
    slug: 'exam-pattern',
    blogId: 'UPSC-06',
    order: 6,
    shortLabel: { en: 'Exam Pattern', hi: 'परीक्षा पैटर्न' },
    contentType: 'evergreen',
    publishedDate: REVIEWED,
    lastReviewedDate: REVIEWED,
    readMinutes: 7,
    primaryKeyword: 'upsc exam pattern marking scheme',
    seoTitle: 'UPSC CSE Exam Pattern, Negative Marking & Marks Distribution | SatyaRaj ONE',
    metaDescription: 'Detailed UPSC CSE marking scheme: Prelims negative marking (1/3rd), CSAT 33% rule, Mains 9-paper structure, and 275-mark Interview.',
    h1: { en: 'UPSC CSE Exam Pattern, Marking Scheme & Qualifying Rules', hi: 'UPSC CSE परीक्षा पैटर्न, नेगेटिव मार्किंग एवं अंक संरचना' },
    deck: { en: 'Understand negative marking in Prelims, word limits in Mains, and exactly how the final 2,025-mark rank list is computed.', hi: 'प्रारंभिक में एक-तिहाई नेगेटिव मार्किंग, मुख्य परीक्षा के 9 पेपर और 2,025 अंकों की अंतिम गणना को समझें।' },
    officialSources: UPSC_SRC,
    quickFacts: [
      { label: { en: 'Prelims GS-I', hi: 'प्रारंभिक GS-I' }, value: { en: '100 Q · 200 M · 2 hrs', hi: '100 प्रश्न · 200 अंक · 2 घंटे' } },
      { label: { en: 'Prelims CSAT', hi: 'प्रारंभिक CSAT' }, value: { en: '80 Q · 200 M · 33% Req.', hi: '80 प्रश्न · 200 अंक · 33% पास' } },
      { label: { en: 'Negative Marking', hi: 'नेगेटिव मार्किंग' }, value: { en: '1/3rd mark deducted', hi: '1/3 अंक कटौती' } },
      { label: { en: 'Mains Duration', hi: 'मुख्य समय' }, value: { en: '3 hrs per paper', hi: 'प्रति पेपर 3 घंटे' } },
    ],
    diagramKind: 'upsc-mains-marks',
    sections: [
      {
        id: 'negative-marking',
        heading: { en: 'Prelims Negative Marking Explained', hi: 'प्रारंभिक परीक्षा में नेगेटिव मार्किंग' },
        paragraphs: [
          {
            en: 'In GS Paper I, each correct answer awards +2 marks and each wrong answer deducts 1/3rd (≈ 0.66 marks). In CSAT (80 questions, 2.5 marks each), each wrong answer deducts ≈ 0.83 marks. Unanswered questions incur zero penalty.',
            hi: 'GS पेपर-I में सही उत्तर पर +2 अंक मिलते हैं और गलत उत्तर पर 1/3 (≈ 0.66 अंक) कटते हैं। CSAT में प्रत्येक प्रश्न 2.5 अंक का होता है और गलत उत्तर पर ≈ 0.83 अंक कटते हैं। छोड़े गए प्रश्नों पर कोई कटौती नहीं होती।',
          },
        ],
      },
      {
        id: 'mains-qualifying',
        heading: { en: 'Mains Qualifying Language Papers', hi: 'मुख्य परीक्षा के क्वालिफाइंग भाषा पेपर' },
        paragraphs: [
          {
            en: 'Paper A (any Eighth Schedule Indian language, 300 marks) and Paper B (English, 300 marks) require minimum 25% marks to qualify. Your GS, Essay, and Optional papers are evaluated only if you pass both qualifying papers.',
            hi: 'पेपर A (आठवीं अनुसूची की कोई भारतीय भाषा, 300 अंक) और पेपर B (अंग्रेज़ी, 300 अंक) में न्यूनतम 25% अंक आवश्यक हैं। इन्हें पास करने पर ही अन्य मेरिट पेपरों की जाँच होती है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Neglecting Paper A or Paper B language prep completely — failing either halts evaluation of all GS papers.', hi: 'भाषा पेपर A या B को पूरी तरह नज़रअंदाज़ करना — किसी एक में अनुत्तीर्ण होने पर शेष मेरिट पेपर नहीं जाँचे जाते।' },
    ],
    definitions: [
      { term: { en: '1/3rd Penalty Rule', hi: 'एक-तिहाई दंड नियम' }, meaning: { en: 'Three wrong answers cancel out the marks earned from one correct answer in UPSC Prelims.', hi: 'प्रारंभिक परीक्षा में तीन गलत उत्तर एक सही उत्तर के बराबर अंक समाप्त कर देते हैं।' } },
    ],
    practiceMcqs: [
      {
        id: 'upsc-pat-q1',
        prompt: { en: 'What is the minimum qualifying score required in Mains Paper A (Indian Language) and Paper B (English)?', hi: 'मुख्य परीक्षा के पेपर A और पेपर B में न्यूनतम कितने प्रतिशत अंक चाहिए?' },
        options: [
          { en: '25% in each paper', hi: 'प्रत्येक पेपर में 25%' },
          { en: '33% in each paper', hi: 'प्रत्येक पेपर में 33%' },
          { en: '40% combined', hi: 'संयुक्त 40%' },
          { en: '50% in each paper', hi: 'प्रत्येक पेपर में 50%' },
        ],
        correctIndex: 0,
        explanation: { en: 'UPSC prescribes 25% qualifying marks (75 out of 300) in both Paper A and Paper B.', hi: 'दोनों भाषा पेपरों (300 अंक प्रत्येक) में न्यूनतम 25% (75 अंक) अनिवार्य हैं।' },
        distractorNote: { en: '33% applies to Prelims CSAT, not Mains qualifying language papers.', hi: '33% की शर्त प्रारंभिक परीक्षा के CSAT पेपर पर लागू होती है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Practice full 3-hour descriptive mocks to finish 20 Mains answers on time.', hi: '3 घंटे में मुख्य परीक्षा के 20 उत्तर समय पर पूरे करने का अभ्यास करें।' },
    ],
    faqs: [
      { question: { en: 'Are calculators allowed in UPSC CSAT?', hi: 'क्या UPSC CSAT में कैलकुलेटर की अनुमति है?' }, answer: { en: 'No. Electronic devices and calculators are strictly prohibited in the Prelims hall.', hi: 'नहीं। प्रारंभिक परीक्षा में कैलकुलेटर या किसी भी इलेक्ट्रॉनिक उपकरण की अनुमति नहीं है।' } },
    ],
    relatedSlugs: ['syllabus', 'selection-process', 'pyq-analysis', ''],
  },
];
