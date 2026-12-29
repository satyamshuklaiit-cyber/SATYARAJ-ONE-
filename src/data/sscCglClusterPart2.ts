import { SscCglClusterArticle } from '@/types/editorial';

const REVIEWED = '2026-12-29';
const PUBLISHED = '2026-12-29';
const SSC_SRC = [{ label: 'Staff Selection Commission (ssc.gov.in)', url: 'https://ssc.gov.in' }];

export const SSC_CGL_CLUSTER_PART_2: SscCglClusterArticle[] = [
  /* ------------------------------------------------------------------------
     07. SSC CGL Application Process & Fees
     ------------------------------------------------------------------------ */
  {
    slug: 'application-process',
    blogId: 'SR1-007',
    order: 7,
    shortLabel: { en: 'Application', hi: 'आवेदन प्रक्रिया' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'ssc cgl application form process',
    seoTitle: 'SSC CGL Application Process, Fees & Document Checklist (Step-by-Step) | SatyaRaj ONE',
    metaDescription:
      'Step-by-step SSC CGL online form guide in English & Hindi covering One-Time Registration (OTR), live photo capture rule, application fees, exemptions, and common rejection causes.',
    h1: {
      en: 'SSC CGL Application Process, Fees & Document Checklist (Step-by-Step)',
      hi: 'SSC CGL आवेदन प्रक्रिया, शुल्क और दस्तावेज़ चेकलिस्ट (चरण-दर-चरण)',
    },
    deck: {
      en: 'Follow the exact One-Time Registration (OTR) and online submission checklist on ssc.gov.in so your form is never rejected over photo or signature errors.',
      hi: 'ssc.gov.in पर वन-टाइम रजिस्ट्रेशन (OTR) और आवेदन भरने की सटीक प्रक्रिया, ताकि फ़ोटो या हस्ताक्षर की गलती से आपका फ़ॉर्म कभी निरस्त न हो।',
    },
    officialSources: SSC_SRC,
    quickFacts: [
      { label: { en: 'Application Portal', hi: 'आवेदन पोर्टल' }, value: { en: 'ssc.gov.in (New SSC Portal)', hi: 'ssc.gov.in (नया SSC पोर्टल)' } },
      { label: { en: 'General / OBC / EWS Fee', hi: 'सामान्य / OBC / EWS शुल्क' }, value: { en: '₹100 (verify in latest official notice)', hi: '₹100 (नवीनतम सूचना में पुष्टि करें)' } },
      { label: { en: 'Women / SC / ST / PwBD / ESM', hi: 'महिला / SC / ST / PwBD / ESM' }, value: { en: 'Exempted from fee (₹0)', hi: 'शुल्क से छूट (₹0)' } },
      { label: { en: 'Photograph Mode', hi: 'फ़ोटो नियम' }, value: { en: 'Live webcam / app capture (no old uploaded selfies)', hi: 'लाइव वेबकैम/ऐप कैप्चर (स्पष्ट पृष्ठभूमि)' } },
      { label: { en: 'Correction Window', hi: 'सुधार विंडो' }, value: { en: 'Limited paid correction window after deadline', hi: 'अंतिम तिथि के बाद सीमित सुधार विंडो' } },
    ],
    sections: [
      {
        id: 'step-by-step-form',
        heading: { en: '1. Seven-Step SSC CGL Application Walkthrough', hi: '1. SSC CGL आवेदन के सात चरण' },
        paragraphs: [
          {
            en: 'SSC migrated registrations to the revamped ssc.gov.in portal with mandatory fresh One-Time Registration (OTR). Complete registration early — server traffic spikes sharply during the last 5 days.',
            hi: 'SSC ने नए ssc.gov.in पोर्टल पर अनिवार्य वन-टाइम रजिस्ट्रेशन (OTR) लागू किया है। अंतिम 5 दिनों में सर्वर व्यस्त रहता है, इसलिए समय रहते आवेदन पूरा करें।',
          },
        ],
        bullets: [
          { en: 'Step 1 — Create OTR: Register with mobile OTP, email OTP, Aadhaar/ID proof, Class 10 board/roll number, and passing year.', hi: 'चरण 1 — OTR बनाएं: मोबाइल/ईमेल OTP, पहचान पत्र, 10वीं बोर्ड, रोल नंबर और उत्तीर्ण वर्ष दर्ज करें।' },
          { en: 'Step 2 — Verify Profile & Password: Set a strong password and log in to the candidate dashboard.', hi: 'चरण 2 — प्रोफ़ाइल सत्यापित करें: नया पासवर्ड बनाकर डैशबोर्ड में लॉग इन करें।' },
          { en: 'Step 3 — Open CGL Application: Choose the active Combined Graduate Level Examination notification card.', hi: 'चरण 3 — CGL फ़ॉर्म खोलें: सक्रिय Combined Graduate Level Examination लिंक चुनें।' },
          { en: 'Step 4 — Select Exam Centres & Medium: Pick 3 preferred exam cities and confirm JSO/Statistics eligibility if applicable.', hi: 'चरण 4 — परीक्षा केंद्र चुनें: 3 पसंदीदा परीक्षा शहर चुनें और JSO पात्रता की पुष्टि करें।' },
          { en: 'Step 5 — Capture Live Photograph & Upload Signature: Sit against a plain light wall, remove caps/spectacles, and upload a crisp, properly oriented signature image.', hi: 'चरण 5 — लाइव फ़ोटो व हस्ताक्षर: सादे हल्के बैकग्राउंड के सामने बिना चश्मे/टोपी के लाइव फ़ोटो लें और स्पष्ट हस्ताक्षर अपलोड करें।' },
          { en: 'Step 6 — Pay Fee (if applicable): Complete ₹100 online payment via UPI, Net Banking, or card and confirm “Payment Status: Success”.', hi: 'चरण 6 — शुल्क भुगतान: लागू होने पर ₹100 का ऑनलाइन भुगतान करें और “Success” स्थिति की जाँच करें।' },
          { en: 'Step 7 — Save Application PDF: Download and store the submitted confirmation sheet securely.', hi: 'चरण 7 — PDF सहेजें: अंतिम आवेदन पत्र की प्रति डाउनलोड कर सुरक्षित रखें।' },
        ],
      },
      {
        id: 'doc-checklist',
        heading: { en: '2. Document Checklist Before You Begin', hi: '2. आवेदन से पहले दस्तावेज़ चेकलिस्ट' },
        paragraphs: [
          {
            en: 'Keep these documents beside you to finish the entire form cleanly in 15 minutes:',
            hi: 'आवेदन को बिना गलती 15 मिनट में पूरा करने के लिए ये दस्तावेज़ साथ रखें:',
          },
        ],
        bullets: [
          { en: 'Class 10 (Matriculation) certificate for exact name, parents’ names, and date of birth.', hi: 'सही नाम, माता-पिता के नाम और जन्मतिथि के लिए कक्षा 10 प्रमाणपत्र।' },
          { en: 'Valid photo ID (Aadhaar, PAN, Voter ID, Passport, or Driving Licence).', hi: 'मान्य फोटो पहचान पत्र (आधार, पैन, वोटर आईडी, पासपोर्ट आदि)।' },
          { en: 'Scanned horizontal signature matching SSC pixel/KB limits stated in the notification.', hi: 'अधिसूचना के आकार के अनुसार स्पष्ट हस्ताक्षर स्कैन।' },
          { en: 'Active personal mobile number and email address for OTP and exam alerts.', hi: 'OTP व परीक्षा सूचनाओं हेतु सक्रिय मोबाइल नंबर और ईमेल।' },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Waiting until the final 48 hours and hitting payment gateway timeouts.', hi: 'अंतिम 48 घंटों का इंतज़ार करना और भुगतान अटक जाना।' },
      { en: 'Wearing sunglasses or caps during live photo capture — the leading reason for form rejection.', hi: 'लाइव फ़ोटो में चश्मा या टोपी पहनना — फ़ॉर्म निरस्त होने का प्रमुख कारण।' },
      { en: 'Entering spelling differences between Aadhaar/ID and Class 10 certificate.', hi: 'पहचान पत्र और 10वीं प्रमाणपत्र में नाम की वर्तनी अलग दर्ज करना।' },
    ],
    definitions: [
      { term: { en: 'Fee Exemption', hi: 'शुल्क छूट' }, meaning: { en: 'Waiver of the application fee for female candidates, SC, ST, PwBD, and eligible Ex-Servicemen.', hi: 'महिला, SC, ST, PwBD और पात्र भूतपूर्व सैनिकों को आवेदन शुल्क से छूट।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-ap-1',
        prompt: { en: 'Which portal hosts the official One-Time Registration (OTR) for SSC CGL?', hi: 'SSC CGL के आधिकारिक वन-टाइम रजिस्ट्रेशन (OTR) के लिए कौन-सा पोर्टल है?' },
        options: [
          { en: 'ssc.gov.in', hi: 'ssc.gov.in' },
          { en: 'upsc.gov.in', hi: 'upsc.gov.in' },
          { en: 'nta.ac.in', hi: 'nta.ac.in' },
          { en: 'ibps.in', hi: 'ibps.in' },
        ],
        correctIndex: 0,
        explanation: { en: 'All new SSC OTR registrations and applications happen exclusively on ssc.gov.in.', hi: 'सभी नए SSC OTR रजिस्ट्रेशन व आवेदन केवल ssc.gov.in पर ही होते हैं।' },
        distractorNote: { en: 'upsc.gov.in, nta.ac.in, and ibps.in belong to UPSC, NTA, and IBPS respectively.', hi: 'अन्य तीनों पोर्टल क्रमशः UPSC, NTA और IBPS के हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Downloaded submitted application PDF with confirmed payment/exemption status.', hi: 'पुष्ट भुगतान/छूट स्थिति के साथ आवेदन PDF डाउनलोड कर लिया है।' },
      { en: 'Double-checked name, DOB, category, and exam centre order.', hi: 'नाम, जन्मतिथि, श्रेणी और परीक्षा केंद्र क्रम दोबारा जाँच लिया है।' },
    ],
    faqs: [
      {
        question: { en: 'Can I edit my SSC CGL form after submission?', hi: 'क्या सबमिट करने के बाद SSC CGL फ़ॉर्म सुधारा जा सकता है?' },
        answer: { en: 'Only during the short official “Window for Application Form Correction” announced after the closing date, usually requiring a small correction fee.', hi: 'हाँ, केवल अंतिम तिथि के बाद SSC द्वारा खोली गई सीमित सुधार विंडो के दौरान निर्धारित शुल्क देकर।' },
      },
    ],
    relatedSlugs: ['eligibility', 'qualification', 'official-updates', 'selection-process'],
  },

  /* ------------------------------------------------------------------------
     08. SSC CGL Selection Process
     ------------------------------------------------------------------------ */
  {
    slug: 'selection-process',
    blogId: 'SR1-008',
    order: 8,
    shortLabel: { en: 'Selection Process', hi: 'चयन प्रक्रिया' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 5,
    primaryKeyword: 'ssc cgl selection process',
    seoTitle: 'SSC CGL Selection Process: Tier-I, Tier-II, Post Preference & DV | SatyaRaj ONE',
    metaDescription:
      'Complete breakdown of the SSC CGL selection process from Tier-I shortlisting and Tier-II merit to Option-cum-Preference submission, Document Verification (DV), and joining.',
    h1: {
      en: 'SSC CGL Selection Process: From Tier-I Merit to Document Verification',
      hi: 'SSC CGL चयन प्रक्रिया: टियर-I से लेकर दस्तावेज़ सत्यापन और नियुक्ति तक',
    },
    deck: {
      en: 'Understand what happens after you write the exam — including the crucial Option-cum-Preference window where careless ordering can cost your dream ministry.',
      hi: 'परीक्षा देने के बाद क्या होता है — विशेषकर वह महत्वपूर्ण पोस्ट वरीयता चरण जहाँ एक छोटी गलती आपका पसंदीदा विभाग बदल सकती है।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'selection-pipeline',
    diagramCaption: {
      en: 'Fig. 4 — Full SSC CGL selection flow highlighting where SSC hands over final dossiers for departmental DV.',
      hi: 'चित्र 4 — SSC CGL चयन प्रक्रिया का संपूर्ण प्रवाह और विभाग द्वारा अंतिम DV चरण।',
    },
    quickFacts: [
      { label: { en: 'Interview?', hi: 'साक्षात्कार?' }, value: { en: 'No interview for any SSC CGL post', hi: 'किसी भी पद हेतु इंटरव्यू नहीं' } },
      { label: { en: 'Final Merit Basis', hi: 'अंतिम मेरिट आधार' }, value: { en: 'Tier-II Paper-I (Sec I + II = 390 marks)', hi: 'टियर-II पेपर-I (सेक्शन I + II = 390 अंक)' } },
      { label: { en: 'Post Preference', hi: 'पोस्ट वरीयता' }, value: { en: 'Submitted online after Tier-II before final result', hi: 'टियर-II के बाद अंतिम परिणाम से पहले ऑनलाइन' } },
      { label: { en: 'Document Verification', hi: 'दस्तावेज़ सत्यापन (DV)' }, value: { en: 'Conducted directly by the allotted Ministry/Department', hi: 'आवंटित मंत्रालय/विभाग द्वारा सीधे' } },
    ],
    sections: [
      {
        id: 'after-tier2',
        heading: { en: '1. Five Milestones After Tier-I', hi: '1. टियर-I के बाद पाँच मुख्य चरण' },
        paragraphs: [
          {
            en: 'Clearing Tier-I puts you on the shortlist for Tier-II. After Tier-II, SSC publishes tentative answer keys with a short challenge window, followed by the crucial Option-cum-Preference portal where you rank eligible posts in order of priority.',
            hi: 'टियर-I पास करने के बाद आप टियर-II में बैठते हैं। टियर-II के बाद संभावित उत्तर कुंजी, आपत्ति विंडो, और फिर अत्यंत महत्वपूर्ण ऑनलाइन पोस्ट वरीयता (Option-cum-Preference) चरण आता है।',
          },
          {
            en: 'Note that candidates who FAIL to submit post preferences during the notified window are NOT considered for final selection — regardless of how high their Tier-II score is.',
            hi: 'ध्यान रखें: जो अभ्यर्थी निर्धारित समय पर पोस्ट वरीयता नहीं भरते, उन्हें उच्च अंक होने के बावजूद अंतिम मेरिट में शामिल नहीं किया जाता।',
          },
        ],
      },
      {
        id: 'tie-breaker',
        heading: { en: '2. Tie-Breaking Rules (When Two Candidates Score Equally)', hi: '2. टाई-ब्रेकिंग नियम (समान अंक आने पर)' },
        paragraphs: [
          {
            en: 'When two candidates tie on total Tier-II merit marks, SSC resolves order sequentially using Paper-II/III marks (where applicable), Section-I marks of Paper-I, date of birth (older candidate ranked higher), and finally alphabetical order of names.',
            hi: 'समान अंक आने पर SSC क्रमशः पेपर-II/III (जहाँ लागू हो), पेपर-I के सेक्शन-I अंक, जन्मतिथि (वरिष्ठ अभ्यर्थी ऊपर), और अंत में अंग्रेज़ी वर्णमाला क्रम से रैंक तय करता है।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Missing the short Option-cum-Preference submission window after Tier-II.', hi: 'टियर-II के बाद मिलने वाली छोटी पोस्ट वरीयता विंडो चूक जाना।' },
      { en: 'Ranking enforcement posts above desk jobs without checking medical/physical eligibility or home-state allocation norms.', hi: 'शारीरिक मानक या पोस्टिंग प्रणाली देखे बिना केवल वेतन देखकर पद वरीयता भरना।' },
    ],
    definitions: [
      { term: { en: 'Reserve List / Final Allocation', hi: 'अंतिम आवंटन' }, meaning: { en: 'SSC publishes a single final result allocating each selected candidate to one specific ministry/department; there is generally no waiting list.', hi: 'SSC एक अंतिम परिणाम जारी कर प्रत्येक चयनित अभ्यर्थी को विभाग आवंटित करता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-sp-1',
        prompt: { en: 'Who conducts the final Document Verification (DV) for SSC CGL selected candidates?', hi: 'SSC CGL के चयनित अभ्यर्थियों का अंतिम दस्तावेज़ सत्यापन (DV) कौन करता है?' },
        options: [
          { en: 'UPSC', hi: 'UPSC' },
          { en: 'The allotted Ministry / User Department', hi: 'आवंटित मंत्रालय / संबंधित विभाग' },
          { en: 'District Magistrate office only', hi: 'केवल ज़िला मजिस्ट्रेट कार्यालय' },
          { en: 'NTA', hi: 'NTA' },
        ],
        correctIndex: 1,
        explanation: { en: 'Under the streamlined CGL system, final DV is completed by the user ministry or department allotted to the candidate.', hi: 'संशोधित प्रणाली के तहत अंतिम दस्तावेज़ सत्यापन आवंटित मंत्रालय/विभाग द्वारा ही किया जाता है।' },
        distractorNote: { en: 'SSC recommends candidates based on merit & preferences; UPSC and NTA are separate bodies.', hi: 'SSC केवल मेरिट व वरीयता से आवंटन करता है; UPSC और NTA अलग संस्थाएँ हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Reviewed post profiles (desk vs field, posting regions) before choosing preference order.', hi: 'वरीयता चुनने से पहले डेस्क बनाम फील्ड जॉब और पोस्टिंग क्षेत्रों की समझ बनाई है।' },
      { en: 'Kept all original degree, Class 10/12, and category documents organized in one file.', hi: 'सभी मूल शैक्षणिक व श्रेणी प्रमाणपत्र एक फ़ाइल में व्यवस्थित रखे हैं।' },
    ],
    faqs: [
      {
        question: { en: 'What happens if I skip the Tier-II post preference form?', hi: 'यदि मैं टियर-II के बाद पोस्ट वरीयता फ़ॉर्म नहीं भरूँ तो क्या होगा?' },
        answer: { en: 'Your candidature is excluded from the final merit list for that recruitment cycle.', hi: 'उस भर्ती चक्र की अंतिम मेरिट सूची से आपकी उम्मीदवारी बाहर कर दी जाती है।' },
      },
    ],
    relatedSlugs: ['exam-pattern', 'salary-career', 'official-updates'],
  },

  /* ------------------------------------------------------------------------
     09. SSC CGL Salary & Career Growth
     ------------------------------------------------------------------------ */
  {
    slug: 'salary-career',
    blogId: 'SR1-009',
    order: 9,
    shortLabel: { en: 'Salary & Posts', hi: 'वेतन व पद' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'ssc cgl salary and posts',
    seoTitle: 'SSC CGL Salary Structure (7th CPC Pay Levels 4–8), Job Profile & Promotions | SatyaRaj ONE',
    metaDescription:
      'Honest breakdown of SSC CGL salary under 7th CPC (Levels 4 to 8), how DA/HRA/TA affect in-hand pay across X/Y/Z cities, job profiles, and promotion ladders.',
    h1: {
      en: 'SSC CGL Salary, Pay Levels, Job Profile & Career Growth (7th CPC)',
      hi: 'SSC CGL वेतन, पे लेवल, जॉब प्रोफ़ाइल और करियर ग्रोथ (7th CPC)',
    },
    deck: {
      en: 'Understand exact 7th CPC basic pay bands from Level 4 to Level 8 — plus why actual in-hand salary differs by city class (X, Y, Z) and prevailing Dearness Allowance (DA).',
      hi: '7वें वेतन आयोग (7th CPC) के लेवल 4 से लेवल 8 तक का मूल वेतन और यह जानें कि X/Y/Z शहर व महंगाई भत्ते (DA) से वास्तविक इन-हैंड वेतन कैसे बदलता है।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'pay-level-ladder',
    diagramCaption: {
      en: 'Fig. 5 — Official 7th CPC basic pay scale range across SSC CGL post levels (prior to DA, HRA, and Transport Allowance).',
      hi: 'चित्र 5 — SSC CGL के विभिन्न स्तरों पर 7th CPC मूल वेतन सीमा (DA, HRA व TA जोड़ने से पहले)।',
    },
    quickFacts: [
      { label: { en: 'Pay Commission Basis', hi: 'वेतन आयोग आधार' }, value: { en: '7th CPC (Pay Levels 4 to 8)', hi: '7th CPC (पे लेवल 4 से 8)' } },
      { label: { en: 'Starting Basic Pay', hi: 'प्रारंभिक मूल वेतन' }, value: { en: '₹25,500 (Level 4) to ₹47,600 (Level 8)', hi: '₹25,500 (लेवल 4) से ₹47,600 (लेवल 8)' } },
      { label: { en: 'Major Allowances', hi: 'प्रमुख भत्ते' }, value: { en: 'DA (revised twice yearly), HRA (X/Y/Z city), TA', hi: 'DA (वर्ष में 2 बार संशोधित), HRA (X/Y/Z शहर), TA' } },
      { label: { en: 'Deductions', hi: 'कटौतियाँ' }, value: { en: 'NPS (10% of Basic+DA), CGHS, Income Tax', hi: 'NPS (10% बेसिक+DA), CGHS, आयकर' } },
    ],
    sections: [
      {
        id: 'pay-level-matrix',
        heading: { en: '1. Post-Wise Pay Levels & Nature of Work', hi: '1. पदवार पे लेवल और कार्य की प्रकृति' },
        paragraphs: [
          {
            en: 'Because Dearness Allowance (DA) changes every six months and HRA varies across X (metro), Y (tier-2), and Z (smaller town) cities, official basic pay is the most accurate way to compare posts.',
            hi: 'महंगाई भत्ता (DA) हर 6 महीने में संशोधित होता है और HRA शहर की श्रेणी (X, Y, Z) के अनुसार बदलता है — इसलिए पदों की तुलना के लिए आधिकारिक मूल वेतन (Basic Pay) सबसे सटीक आधार है।',
          },
        ],
        table: {
          caption: { en: '7th CPC Pay Structure & Work Profile Comparison', hi: '7th CPC वेतन संरचना व कार्य प्रकृति तुलना' },
          headers: [
            { en: 'Pay Level', hi: 'पे लेवल' },
            { en: 'Basic Pay Band', hi: 'मूल वेतन बैंड' },
            { en: 'Popular Posts', hi: 'प्रमुख पद' },
            { en: 'Typical Work Style', hi: 'कार्य प्रकृति' },
          ],
          rows: [
            [{ en: 'Level 8', hi: 'लेवल 8' }, { en: '₹47,600 – ₹1,51,100', hi: '₹47,600 – ₹1,51,100' }, { en: 'AAO (when notified)', hi: 'सहायक लेखा परीक्षा अधिकारी' }, { en: 'Gazetted audit & field tours', hi: 'राजपत्रित ऑडिट व दौरे' }],
            [{ en: 'Level 7', hi: 'लेवल 7' }, { en: '₹44,900 – ₹1,42,400', hi: '₹44,900 – ₹1,42,400' }, { en: 'ASO (CSS/MEA), IT & GST Inspector', hi: 'ASO, आयकर व GST निरीक्षक' }, { en: 'Policy desk (ASO) / Assessment & field (Inspector)', hi: 'नीति डेस्क (ASO) / फ़ील्ड व जांच (निरीक्षक)' }],
            [{ en: 'Level 6', hi: 'लेवल 6' }, { en: '₹35,400 – ₹1,12,400', hi: '₹35,400 – ₹1,12,400' }, { en: 'JSO, Statistical Investigator', hi: 'JSO, सांख्यिकी अन्वेषक' }, { en: 'Survey & data compilation', hi: 'सर्वेक्षण व डेटा विश्लेषण' }],
            [{ en: 'Level 5', hi: 'लेवल 5' }, { en: '₹29,200 – ₹92,300', hi: '₹29,200 – ₹92,300' }, { en: 'Auditor, Accountant', hi: 'ऑडिटर, अकाउंटेंट' }, { en: 'Accounts & compliance review', hi: 'लेखा व अनुपालन समीक्षा' }],
            [{ en: 'Level 4', hi: 'लेवल 4' }, { en: '₹25,500 – ₹81,100', hi: '₹25,500 – ₹81,100' }, { en: 'Tax Assistant, PA/SA, UDC', hi: 'टैक्स असिस्टेंट, PA/SA, UDC' }, { en: 'Clerical & data processing', hi: 'लिपिकीय व डेटा कार्य' }],
          ],
        },
      },
      {
        id: 'promotions',
        heading: { en: '2. Career Growth & Departmental Promotions', hi: '2. करियर ग्रोथ और विभागीय पदोन्नति' },
        paragraphs: [
          {
            en: 'Promotions depend on cadre vacancies, seniority, and departmental exams. For example, an ASO in CSS progresses toward Section Officer → Under Secretary → Deputy Secretary; an Income Tax Inspector progresses to Income Tax Officer (ITO) → Assistant Commissioner; and a Tax Assistant can qualify to become Senior TA and Inspector.',
            hi: 'पदोन्नति विभागीय रिक्तियों, वरिष्ठता और विभागीय परीक्षाओं पर निर्भर करती है। जैसे: ASO (CSS) आगे चलकर सेक्शन ऑफिसर → अंडर सेक्रेटरी बनते हैं; आयकर निरीक्षक → ITO (आयकर अधिकारी); और टैक्स असिस्टेंट → सीनियर TA → निरीक्षक।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Trusting exaggerated social-media salary numbers that mix metro HRA + outdated allowances.', hi: 'सोशल मीडिया पर बढ़ा-चढ़ाकर बताए गए वेतन आँकड़ों पर बिना शहर व भत्ते समझे भरोसा करना।' },
      { en: 'Choosing a post solely for slightly higher pay while ignoring posting stability or study time (e.g., if preparing for UPSC later).', hi: 'केवल थोड़े अधिक वेतन के लिए पोस्टिंग या आगे की पढ़ाई (जैसे UPSC) के समय को अनदेखा करना।' },
    ],
    definitions: [
      { term: { en: 'Gross vs. In-Hand Salary', hi: 'सकल (Gross) बनाम इन-हैंड वेतन' }, meaning: { en: 'Gross salary = Basic + DA + HRA + TA. In-hand salary = Gross minus NPS, CGHS, professional tax, and income tax deductions.', hi: 'सकल वेतन = मूल + DA + HRA + TA। इन-हैंड वेतन = सकल वेतन में से NPS, CGHS व कर कटौती के बाद प्राप्त राशि।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-sal-1',
        prompt: { en: 'Which 7th CPC Pay Level covers ASO (CSS/MEA), Income Tax Inspector, and GST Inspector?', hi: 'ASO (CSS/MEA), आयकर निरीक्षक और GST निरीक्षक किस 7th CPC पे लेवल में आते हैं?' },
        options: [
          { en: 'Level 4', hi: 'लेवल 4' },
          { en: 'Level 5', hi: 'लेवल 5' },
          { en: 'Level 7', hi: 'लेवल 7' },
          { en: 'Level 10', hi: 'लेवल 10' },
        ],
        correctIndex: 2,
        explanation: { en: 'ASO (CSS/MEA), Income Tax Inspector, and GST Inspector are Pay Level 7 posts (₹44,900–₹1,42,400 basic pay).', hi: 'ये सभी प्रमुख पद पे लेवल 7 (₹44,900–₹1,42,400 मूल वेतन) के अंतर्गत आते हैं।' },
        distractorNote: { en: 'Level 4 covers Tax Assistant/PA; Level 5 covers Auditor/Accountant; Level 10 is Group A entry (e.g., UPSC CSE).', hi: 'लेवल 4 टैक्स असिस्टेंट, लेवल 5 ऑडिटर और लेवल 10 ग्रुप A (UPSC) प्रवेश स्तर है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Understand difference between basic pay, gross pay, and net in-hand pay.', hi: 'बेसिक पे, ग्रॉस पे और इन-हैंड वेतन के अंतर को समझ लिया है।' },
      { en: 'Compared desk-job ASO stability against field-heavy Inspector roles.', hi: 'डेस्क जॉब (ASO) और फ़ील्ड जॉब (निरीक्षक) की कार्य प्रकृति की तुलना कर ली है।' },
    ],
    faqs: [
      {
        question: { en: 'Which SSC CGL post gives good time if I want to prepare for UPSC later?', hi: 'आगे UPSC की तैयारी के लिए कौन-सा SSC CGL पद बेहतर रहता है?' },
        answer: { en: 'Desk-based posts such as ASO (CSS) in Delhi or Auditor/Accountant with predictable weekday timings are generally preferred by aspirants planning further exams.', hi: 'दिल्ली स्थित ASO (CSS) या निश्चित कार्य-समय वाले ऑडिटर/अकाउंटेंट जैसे डेस्क पद आगे की परीक्षा की तैयारी हेतु अधिक उपयुक्त माने जाते हैं।' },
      },
    ],
    relatedSlugs: ['age-limit', 'selection-process', 'eligibility', ''],
  },

  /* ------------------------------------------------------------------------
     10. SSC CGL Preparation Strategy & Timetable
     ------------------------------------------------------------------------ */
  {
    slug: 'preparation-strategy',
    blogId: 'SR1-010',
    order: 10,
    shortLabel: { en: 'Preparation', hi: 'तैयारी रणनीति' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 7,
    primaryKeyword: 'how to prepare for ssc cgl',
    seoTitle: 'SSC CGL Preparation Strategy: 6-Month Beginner Roadmap & Daily Timetable | SatyaRaj ONE',
    metaDescription:
      'Practical bilingual SSC CGL preparation strategy for beginners and working aspirants — 6-month roadmap, daily study timetable, balanced booklist, and revision cycles.',
    h1: {
      en: 'SSC CGL Preparation Strategy, 6-Month Roadmap & Daily Study Timetable',
      hi: 'SSC CGL तैयारी की रणनीति: 6 महीने का रोडमैप और दैनिक अध्ययन समय-सारणी',
    },
    deck: {
      en: 'A realistic, distraction-free plan built around the Tier-II 390-mark scoring balance — designed for both full-time students and working graduates.',
      hi: 'टियर-II के 390 अंकों के भार के अनुसार तैयार व्यावहारिक रोडमैप — पूर्णकालिक छात्रों और नौकरीपेशा अभ्यर्थियों दोनों के लिए।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'weekly-timetable',
    diagramCaption: {
      en: 'Fig. 6 — Recommended weekly time allocation across the 6-month foundation-to-mock cycle.',
      hi: 'चित्र 6 — 6 महीने की तैयारी के दौरान अनुशंसित साप्ताहिक समय विभाजन।',
    },
    quickFacts: [
      { label: { en: 'Ideal Runway', hi: 'आदर्श समय अवधि' }, value: { en: '6–9 months of focused daily study', hi: '6–9 महीने की नियमित तैयारी' } },
      { label: { en: 'Daily Hours (Full-Time)', hi: 'दैनिक समय (पूर्णकालिक)' }, value: { en: '5–6 disciplined hours + mock analysis', hi: '5–6 अनुशासित घंटे + मॉक विश्लेषण' } },
      { label: { en: 'Daily Hours (Working)', hi: 'दैनिक समय (नौकरीपेशा)' }, value: { en: '3–4 focused hours + weekend full mocks', hi: '3–4 घंटे + सप्ताहांत पर पूर्ण मॉक' } },
      { label: { en: 'Revision Rule', hi: 'दोहराव नियम' }, value: { en: 'Day 1 → Day 7 → Day 30 error-notebook loop', hi: 'दिन 1 → दिन 7 → दिन 30 त्रुटि नोटबुक दोहराव' } },
    ],
    sections: [
      {
        id: 'three-phase-roadmap',
        heading: { en: '1. Three-Phase 6-Month Roadmap', hi: '1. तीन चरणों वाला 6 महीने का रोडमैप' },
        paragraphs: [
          {
            en: 'Divide preparation into three clean phases so you build accuracy first and exam speed second — never both recklessly on day one.',
            hi: 'अपनी तैयारी को तीन स्पष्ट चरणों में बाँटें ताकि पहले सटीकता बने और फिर परीक्षा गति — एक साथ दोनों का दबाव न लें।',
          },
        ],
        table: {
          caption: { en: 'Phase-Wise Preparation Roadmap', hi: 'चरणवार तैयारी रोडमैप' },
          headers: [
            { en: 'Phase & Window', hi: 'चरण व अवधि' },
            { en: 'Primary Goal', hi: 'मुख्य लक्ष्य' },
            { en: 'Key Output', hi: 'अपेक्षित परिणाम' },
          ],
          rows: [
            [{ en: 'Months 1–3: Foundation', hi: 'महीना 1–3: नींव' }, { en: 'Finish Arithmetic + Advance Maths concepts, core English grammar, daily reading, NCERT-based GA.', hi: 'अंकगणित व एडवांस गणित कॉन्सेप्ट, अंग्रेज़ी ग्रामर, दैनिक रीडिंग, NCERT आधारित GA।' }, { en: '100% syllabus coverage with short formula sheets.', hi: 'शॉर्ट फ़ॉर्मूला शीट के साथ 100% सिलेबस।' }],
            [{ en: 'Months 4–5: PYQ Mastery', hi: 'महीना 4–5: PYQ अभ्यास' }, { en: 'Solve last 5–6 years’ SSC CGL/CHSL papers topic-wise; add Computer Knowledge 3 days/week.', hi: 'पिछले 5–6 वर्षों के SSC पेपर टॉपिक-वाइज़ हल करें; सप्ताह में 3 दिन कंप्यूटर ज्ञान जोड़ें।' }, { en: 'Active Mistake Bank + improved question selection.', hi: 'मज़बूत मिस्टेक बैंक व बेहतर प्रश्न चयन।' }],
            [{ en: 'Month 6: Exam Simulation', hi: 'महीना 6: मॉक व दोहराव' }, { en: 'Full timed Tier-I / Tier-II mocks, sectional speed drills, daily typing practice, rapid revision.', hi: 'समयबद्ध पूर्ण मॉक, सेक्शनल स्पीड ड्रिल, दैनिक टाइपिंग और तेज़ दोहराव।' }, { en: 'Calm exam temperament & high accuracy.', hi: 'शांत परीक्षा संतुलन व उच्च सटीकता।' }],
          ],
        },
      },
      {
        id: 'daily-timetable',
        heading: { en: '2. Sample 5-Hour Daily Study Timetable', hi: '2. आदर्श 5-घंटे की दैनिक समय-सारणी' },
        paragraphs: [
          { en: 'Adjust the clock hours to match your morning/night rhythm while preserving the proportions:', hi: 'अपनी सुविधा के अनुसार समय बदलें, लेकिन विषयों का अनुपात यही रखें:' },
        ],
        bullets: [
          { en: 'Slot 1 (90 min) — Quantitative Aptitude: 30 min concept/formula + 60 min solving 25–30 PYQs with timer.', hi: 'स्लॉट 1 (90 मिनट) — गणित: 30 मिनट कॉन्सेप्ट/सूत्र + 60 मिनट 25–30 PYQ समयबद्ध अभ्यास।' },
          { en: 'Slot 2 (75 min) — English: 25 min newspaper/editorial reading + 25 min grammar rule/error drills + 25 min vocab/idioms.', hi: 'स्लॉट 2 (75 मिनट) — अंग्रेज़ी: 25 मिनट रीडिंग + 25 मिनट ग्रामर अभ्यास + 25 मिनट शब्दावली/मुहावरे।' },
          { en: 'Slot 3 (45 min) — Reasoning: One timed 25-question mixed set focusing on series, coding, and syllogism.', hi: 'स्लॉट 3 (45 मिनट) — रीजनिंग: 25 प्रश्नों का समयबद्ध मिश्रित सेट।' },
          { en: 'Slot 4 (50 min) — General Awareness: 35 min static NCERT subject + 15 min daily verified current affairs.', hi: 'स्लॉट 4 (50 मिनट) — सामान्य जागरूकता: 35 मिनट स्टैटिक NCERT + 15 मिनट करेंट अफेयर्स।' },
          { en: 'Slot 5 (40 min) — Revision & Mistake Bank: Re-attempt yesterday’s wrong questions + 10 min typing/Computer on alternate days.', hi: 'स्लॉट 5 (40 मिनट) — दोहराव व मिस्टेक बैंक: पिछले दिन की गलतियाँ दोहराएं + एक दिन छोड़कर कंप्यूटर/टाइपिंग।' },
        ],
      },
      {
        id: 'booklist',
        heading: { en: '3. Crisp Minimal Resource List (Avoid Book Hoarding)', hi: '3. सीमित व भरोसेमंद पुस्तक सूची' },
        paragraphs: [
          {
            en: 'Stick to ONE primary source per subject and revise it three times rather than collecting five half-read books.',
            hi: 'पाँच आधी-अधूरी किताबें जमा करने की बजाय हर विषय की एक ही मुख्य पुस्तक को तीन बार दोहराएं।',
          },
        ],
        table: {
          caption: { en: 'Minimal High-Return Resource List', hi: 'संतुलित पुस्तक व स्रोत सूची' },
          headers: [{ en: 'Subject', hi: 'विषय' }, { en: 'Recommended Foundation', hi: 'अनुशंसित स्रोत' }],
          rows: [
            [{ en: 'Quantitative Aptitude', hi: 'गणित' }, { en: 'NCERT Class 8–10 basics + one SSC Chapterwise PYQ compilation', hi: 'NCERT कक्षा 8–10 मूल आधार + एक SSC अध्यायवार PYQ संग्रह' }],
            [{ en: 'English Language', hi: 'अंग्रेज़ी' }, { en: 'One standard grammar workbook (e.g., Plinth to Paramount / Wren & Martin basics) + daily editorial reading + PYQ vocab', hi: 'एक मानक ग्रामर पुस्तक + दैनिक रीडिंग + PYQ शब्दावली' }],
            [{ en: 'Reasoning', hi: 'रीजनिंग' }, { en: 'Timed SSC CGL/CHSL previous-year reasoning sets', hi: 'समयबद्ध SSC CGL/CHSL पिछले वर्षों के सेट' }],
            [{ en: 'General Awareness', hi: 'सामान्य जागरूकता' }, { en: 'NCERT Classes 6–10 (Polity, History, Geography, Science) + compact static GK notes + last 6–12 months current affairs', hi: 'NCERT कक्षा 6–10 + संक्षिप्त स्टैटिक नोट्स + करेंट अफेयर्स' }],
          ],
        },
      },
    ],
    commonMistakes: [
      { en: 'Buying 3–4 coaching courses simultaneously and finishing none.', hi: 'एक साथ 3–4 कोर्स खरीद लेना और एक भी पूरा न करना।' },
      { en: 'Taking 2 full mocks every day without spending 45–60 minutes analyzing errors.', hi: '45–60 मिनट विश्लेषण किए बिना रोज़ 2 पूर्ण मॉक देना।' },
    ],
    definitions: [
      { term: { en: 'Error Notebook (Mistake Bank)', hi: 'त्रुटि नोटबुक (मिस्टेक बैंक)' }, meaning: { en: 'A structured log of every question answered incorrectly or skipped — reviewed weekly to stop repeating identical mistakes.', hi: 'गलत व छोड़े गए प्रश्नों का व्यवस्थित रिकॉर्ड जिसे साप्ताहिक दोहराया जाता है।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-pr-1',
        prompt: { en: 'What is the most effective habit right after submitting a timed SSC CGL mock test?', hi: 'समयबद्ध SSC CGL मॉक टेस्ट जमा करने के तुरंत बाद सबसे प्रभावी आदत क्या है?' },
        options: [
          { en: 'Immediately start another full mock', hi: 'तुरंत दूसरा पूर्ण मॉक शुरू कर देना' },
          { en: 'Close the tab and never check solutions', hi: 'बिना हल देखे टैब बंद कर देना' },
          { en: 'Analyze every wrong, guessed & slow question and log it in a Mistake Bank', hi: 'हर गलत, अनुमानित व धीमे प्रश्न का विश्लेषण कर मिस्टेक बैंक में जोड़ना' },
          { en: 'Compare only percentile with friends', hi: 'केवल दोस्तों से स्कोर की तुलना करना' },
        ],
        correctIndex: 2,
        explanation: { en: 'Scores jump during analysis, not merely while taking tests. Fixing weak concepts and silly errors boosts accuracy directly.', hi: 'अंक केवल मॉक देने से नहीं, बल्कि उसके सटीक विश्लेषण और गलतियों के सुधार से बढ़ते हैं।' },
        distractorNote: { en: 'Chasing volume of mocks without analysis simply repeats the same errors faster.', hi: 'बिना विश्लेषण के अधिक मॉक देने से वही गलतियाँ बार-बार दोहराई जाती हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Fixed a realistic daily study slot (even 3–4 hrs consistently beats sporadic 10-hr bursts).', hi: 'एक व्यावहारिक दैनिक समय तय कर लिया है।' },
      { en: 'Using SatyaRaj ONE Mistake Bank to revisit wrong mock questions.', hi: 'गलत मॉक प्रश्नों हेतु SatyaRaj ONE मिस्टेक बैंक का उपयोग कर रहा/रही हूँ।' },
    ],
    faqs: [
      {
        question: { en: 'Can I crack SSC CGL through self-study without expensive coaching?', hi: 'क्या बिना महँगी कोचिंग के सेल्फ-स्टडी से SSC CGL निकल सकता है?' },
        answer: { en: 'Yes. With NCERT fundamentals, a single reliable PYQ bank per subject, disciplined mock analysis, and free structured notes like SatyaRaj ONE, thousands of aspirants clear CGL through self-study.', hi: 'हाँ। NCERT बुनियादी समझ, सीमित PYQ संग्रह, नियमित मॉक विश्लेषण और SatyaRaj ONE जैसे व्यवस्थित नोट्स से स्वयं अध्ययन द्वारा सफलता पूरी तरह संभव है।' },
      },
    ],
    relatedSlugs: ['syllabus', 'pyq-analysis', 'exam-pattern'],
  },

  /* ------------------------------------------------------------------------
     11. SSC CGL PYQ Analysis & Common Mistakes
     ------------------------------------------------------------------------ */
  {
    slug: 'pyq-analysis',
    blogId: 'SR1-011',
    order: 11,
    shortLabel: { en: 'PYQ Analysis', hi: 'PYQ विश्लेषण' },
    contentType: 'evergreen',
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 6,
    primaryKeyword: 'ssc cgl previous year paper analysis',
    seoTitle: 'SSC CGL Previous-Year Paper Analysis, High-Yield Chapters & Mistakes | SatyaRaj ONE',
    metaDescription:
      'Data-grounded bilingual analysis of SSC CGL previous-year papers: repeating high-yield chapters across Quant, Reasoning, English & GA, plus common exam-hall mistakes to avoid.',
    h1: {
      en: 'SSC CGL Previous-Year Paper Analysis, Subject Weightage & Common Mistakes',
      hi: 'SSC CGL पिछले वर्षों के पेपर का विश्लेषण, वेटेज और सामान्य गलतियाँ',
    },
    deck: {
      en: 'Previous-year questions (PYQs) are the closest mirror to SSC’s actual exam design. Learn which chapters consistently repeat and how to turn silly errors into guaranteed marks.',
      hi: 'पिछले वर्षों के प्रश्न (PYQ) SSC की परीक्षा शैली का सबसे सटीक आईना होते हैं। जानें कि कौन-से अध्याय बार-बार आते हैं और सामान्य गलतियों से कैसे बचें।',
    },
    officialSources: SSC_SRC,
    quickFacts: [
      { label: { en: 'Recommended PYQ Horizon', hi: 'अनुशंसित PYQ अवधि' }, value: { en: 'Last 5–6 exam cycles (CGL + CHSL)', hi: 'पिछले 5–6 परीक्षा चक्र (CGL + CHSL)' } },
      { label: { en: 'Top Quant Return', hi: 'गणित के उच्च-लाभ अध्याय' }, value: { en: 'Percentage, Ratio, Profit–Loss, Geometry, Trigonometry', hi: 'प्रतिशत, अनुपात, लाभ-हानि, ज्यामिति, त्रिकोणमिति' } },
      { label: { en: 'Top English Return', hi: 'अंग्रेज़ी के उच्च-लाभ खंड' }, value: { en: 'RC/Cloze, Voice, Narration, PQRS, PYQ Vocab', hi: 'RC/क्लोज़, वॉइस, नरेशन, PQRS, PYQ शब्दावली' } },
      { label: { en: 'Biggest Score Killer', hi: 'अंक घटाने वाला सबसे बड़ा कारण' }, value: { en: 'Ego-solving tough Quant Qs & blind GA guessing', hi: 'कठिन गणित प्रश्न पर समय बर्बाद करना व GA में तुक्का' } },
    ],
    sections: [
      {
        id: 'high-yield-trends',
        heading: { en: '1. Consistently Repeating Patterns Across Recent Cycles', hi: '1. हाल के परीक्षा चक्रों के लगातार दोहराए जाने वाले पैटर्न' },
        paragraphs: [
          {
            en: 'Reviewing recent SSC CGL cycles highlights one clear truth: SSC tests standard concepts wrapped in slightly lengthier calculations rather than bizarre Olympiad-level tricks. Mastery of tables up to 25, squares/cubes, fraction–percentage conversions, and calm reading pays immediate dividends.',
            hi: 'हालिया चक्रों का विश्लेषण दिखाता है कि SSC कठिन पहेलियों की बजाय मानक कॉन्सेप्ट को थोड़ी गणना के साथ पूछता है। पहाड़े (25 तक), वर्ग/घन, प्रतिशत-भिन्न रूपांतरण और शांत रीडिंग से सीधा लाभ मिलता है।',
          },
        ],
        table: {
          caption: { en: 'High-Return Focus Areas by Section', hi: 'प्रत्येक सेक्शन के उच्च-लाभ विषय' },
          headers: [{ en: 'Section', hi: 'खंड' }, { en: 'High-Frequency Areas', hi: 'सर्वाधिक पूछे जाने वाले विषय' }, { en: 'Best Drill Method', hi: 'सर्वश्रेष्ठ अभ्यास विधि' }],
          rows: [
            [{ en: 'Quant', hi: 'गणित' }, { en: 'Percentage/Profit–Loss, SI/CI, Geometry theorems, Trig identities, Mensuration 3D', hi: 'प्रतिशत/लाभ-हानि, SI/CI, ज्यामिति प्रमेय, त्रिकोणमिति, 3D क्षेत्रमिति' }, { en: 'Calculation drills + 2-pass solving', hi: 'गणना अभ्यास + 2-पास रणनीति' }],
            [{ en: 'English', hi: 'अंग्रेज़ी' }, { en: 'Reading Comprehension, Cloze Test, Active/Passive, Narration, Idioms', hi: 'कॉम्प्रिहेंशन, क्लोज़ टेस्ट, वॉइस, नरेशन, मुहावरे' }, { en: 'Elimination + daily reading habit', hi: 'विकल्प उन्मूलन + दैनिक पठन' }],
            [{ en: 'Reasoning', hi: 'रीजनिंग' }, { en: 'Number Series, Mathematical Operations, Syllogism, Mirror/Embedded Figures', hi: 'संख्या श्रृंखला, गणितीय संक्रियाएँ, न्याय निगमन, आकृतियाँ' }, { en: 'Strict 15-min speed sets', hi: '15 मिनट के स्पीड सेट' }],
            [{ en: 'GA', hi: 'सामान्य जागरूकता' }, { en: 'Fundamental Rights/DPSP/Amendments, Modern History, Geography rivers/passes, Basic Science, Awards & Schemes', hi: 'मौलिक अधिकार/संशोधन, आधुनिक इतिहास, भूगोल, विज्ञान, योजनाएँ' }, { en: 'Static NCERT + revision flashcards', hi: 'NCERT स्टैटिक + फ्लैशकार्ड' }],
          ],
        },
      },
      {
        id: 'two-pass-rule',
        heading: { en: '2. The Two-Pass Exam Hall Strategy', hi: '2. परीक्षा हॉल की “टू-पास” रणनीति' },
        paragraphs: [
          {
            en: 'Pass 1: Sweep through the entire paper solving every straightforward question in under 45 seconds; immediately mark lengthy arithmetic or confusing puzzles for review and move on. Pass 2: Return cleanly to marked questions with remaining time. Never let one stubborn 3-minute question steal 4 easy marks at the end of the paper.',
            hi: 'पहला राउंड (Pass 1): पूरे पेपर के आसान प्रश्न तेज़ी से हल करें; लंबे या उलझाऊ प्रश्नों को “Mark for Review” कर आगे बढ़ें। दूसरा राउंड (Pass 2): बचे हुए समय में चिन्हित प्रश्न हल करें। एक कठिन प्रश्न पर 3 मिनट लगाकर आसान 4 प्रश्न कभी न छोड़ें।',
          },
        ],
      },
    ],
    commonMistakes: [
      { en: 'Memorising only the final answer of PYQs instead of understanding why the 3 distractor options are incorrect.', hi: 'PYQ में केवल सही उत्तर रटना, बाकी 3 गलत विकल्पों का कारण न समझना।' },
      { en: 'Skipping easy CHSL/CPO PYQs even though they share the exact same SSC question vendor and style.', hi: 'CHSL/CPO के PYQ छोड़ देना जबकि वे भी समान पैटर्न व स्तर पर बनते हैं।' },
    ],
    definitions: [
      { term: { en: 'Two-Pass Strategy', hi: 'टू-पास रणनीति' }, meaning: { en: 'A time-management method of solving all sure-shot easy questions first and tackling moderate/lengthy questions in the second sweep.', hi: 'पहले आसान व पक्के प्रश्न हल करने और फिर दूसरे राउंड में मध्यम/लंबे प्रश्न हल करने की तकनीक।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-py-1',
        prompt: { en: 'What is the main advantage of including recent SSC CHSL PYQs during SSC CGL preparation?', hi: 'SSC CGL की तैयारी में हालिया SSC CHSL PYQ जोड़ने का मुख्य लाभ क्या है?' },
        options: [
          { en: 'CHSL uses completely different subjects', hi: 'CHSL के विषय बिल्कुल अलग होते हैं' },
          { en: 'They reflect similar SSC question phrasing, idioms, and calculation trends', hi: 'वे SSC की समान प्रश्न-शैली, मुहावरों और गणना प्रवृत्ति को दर्शाते हैं' },
          { en: 'They replace the need for Tier-II mocks', hi: 'उनसे टियर-II मॉक की आवश्यकता समाप्त हो जाती है' },
          { en: 'They guarantee exact repeated papers', hi: 'वे ठीक वही प्रश्नपत्र दोहराने की गारंटी देते हैं' },
        ],
        correctIndex: 1,
        explanation: { en: 'CHSL and CGL share overlapping core subjects and SSC exam design — adding recent CHSL sets broadens speed and vocab exposure.', hi: 'CHSL और CGL दोनों का मुख्य पाठ्यक्रम व प्रश्न शैली आपस में मिलती है, जिससे गति व शब्दावली का अच्छा अभ्यास होता है।' },
        distractorNote: { en: 'No PYQ set replaces full Tier-II mocks or guarantees exact repeats.', hi: 'कोई भी PYQ सेट पूर्ण मॉक टेस्ट का विकल्प नहीं है और न ही सटीक दोहराव की गारंटी देता है।' },
      },
    ],
    revisionChecklist: [
      { en: 'Practiced the Two-Pass strategy in at least 3 full mock tests.', hi: 'कम-से-कम 3 पूर्ण मॉक टेस्ट में टू-पास रणनीति का अभ्यास किया है।' },
      { en: 'Logged calculation slips separately from concept gaps.', hi: 'गणना की गलतियों और कॉन्सेप्ट की कमियों को अलग-अलग दर्ज किया है।' },
    ],
    faqs: [
      {
        question: { en: 'How many years of SSC CGL PYQs should I solve?', hi: 'SSC CGL के कितने वर्षों के PYQ हल करने चाहिए?' },
        answer: { en: 'Start with the most recent 5–6 exam cycles (especially the revised Tier-II format), as they best reflect current phrasing and difficulty.', hi: 'नवीनतम 5–6 परीक्षा चक्रों (विशेषकर नए टियर-II पैटर्न) से शुरुआत करें क्योंकि वे वर्तमान स्तर का सबसे सही प्रतिनिधित्व करते हैं।' },
      },
    ],
    relatedSlugs: ['exam-pattern', 'preparation-strategy', 'syllabus'],
  },

  /* ------------------------------------------------------------------------
     12. SSC CGL Official Updates & FAQs (NEWS-CLASSIFICATION PAGE)
     ------------------------------------------------------------------------ */
  {
    slug: 'official-updates',
    blogId: 'SR1-012',
    order: 12,
    shortLabel: { en: 'Updates & FAQs', hi: 'अपडेट्स व प्रश्न' },
    contentType: 'news',
    isTentativeNotice: true,
    publishedDate: PUBLISHED,
    lastReviewedDate: REVIEWED,
    readMinutes: 4,
    primaryKeyword: 'ssc cgl important dates and updates',
    seoTitle: 'SSC CGL Official Updates, Notification Verification & FAQs | SatyaRaj ONE',
    metaDescription:
      'Verified guide to checking SSC CGL official notifications, annual exam calendar, admit cards, answer keys, and results directly on ssc.gov.in — avoiding rumours and fake notices.',
    h1: {
      en: 'SSC CGL Official Updates, Exam Dates Guide & Frequently Asked Questions',
      hi: 'SSC CGL आधिकारिक अपडेट्स, परीक्षा तिथि सत्यापन और प्रमुख प्रश्न',
    },
    deck: {
      en: 'Time-sensitive recruitment notice tracker clearly separated from Evergreen guides. We never invent tentative dates or unverified vacancy rumours — check exact live announcements directly at ssc.gov.in.',
      hi: 'यह समय-संवेदनशील सूचना पृष्ठ एवरग्रीन गाइड से स्पष्ट रूप से अलग है। हम कोई काल्पनिक तिथि या अफवाह नहीं छापते — प्रत्येक लाइव सूचना सीधे ssc.gov.in पर सत्यापित करें।',
    },
    officialSources: SSC_SRC,
    diagramKind: 'student-journey',
    diagramCaption: {
      en: 'Fig. 7 — Complete student study journey across SatyaRaj ONE resources.',
      hi: 'चित्र 7 — SatyaRaj ONE पर आपकी संपूर्ण तैयारी यात्रा।',
    },
    quickFacts: [
      { label: { en: 'Content Classification', hi: 'सामग्री प्रकार' }, value: { en: 'Current Educational Update / Tracker', hi: 'वर्तमान शैक्षणिक अपडेट / ट्रैकर' } },
      { label: { en: 'Publication Date', hi: 'प्रकाशन तिथि' }, value: { en: '29 December 2026', hi: '29 दिसंबर 2026' } },
      { label: { en: 'Last Verified', hi: 'अंतिम सत्यापन' }, value: { en: '29 December 2026', hi: '29 दिसंबर 2026' } },
      { label: { en: 'Official Notice Board', hi: 'आधिकारिक सूचना पट्ट' }, value: { en: 'ssc.gov.in → Notice Board', hi: 'ssc.gov.in → Notice Board' } },
    ],
    sections: [
      {
        id: 'verify-official-notices',
        heading: { en: '1. How to Verify SSC CGL Notices & Avoid Fake PDFs', hi: '1. SSC CGL सूचनाएँ सत्यापित कैसे करें और फर्जी PDF से बचें' },
        paragraphs: [
          {
            en: 'Recruitment schedules, vacancy revisions, exam city slips, and final results circulate widely on social media — sometimes as edited or outdated PDFs. Before changing your study plan or travel booking, verify every announcement through this 3-step check:',
            hi: 'भर्ती तिथियाँ, रिक्तियाँ और परिणाम सोशल मीडिया पर अक्सर संपादित या पुराने PDF के रूप में घूमते हैं। किसी भी सूचना पर विश्वास करने से पहले यह 3-चरण जाँच अवश्य करें:',
          },
        ],
        bullets: [
          { en: '1. Open ssc.gov.in directly in your browser (never click shortened WhatsApp/Telegram links blindly).', hi: '1. ब्राउज़र में सीधे ssc.gov.in खोलें (अनजान शॉर्ट लिंक पर क्लिक न करें)।' },
          { en: '2. Match the Notice Date, Advertisement/Cycle Year, and “File Number” inside the PDF header.', hi: '2. PDF हेडर में सूचना तिथि, भर्ती वर्ष और फ़ाइल नंबर अवश्य मिलाएँ।' },
          { en: '3. Check the regional SSC website linked from ssc.gov.in for Admit Card / Application Status updates.', hi: '3. एडमिट कार्ड व आवेदन स्थिति के लिए ssc.gov.in से जुड़े क्षेत्रीय SSC पोर्टल को देखें।' },
        ],
        callout: {
          title: { en: 'Tentative & Schedule Notice', hi: 'संभावित तिथि संबंधी स्पष्ट सूचना' },
          body: {
            en: 'SatyaRaj ONE intentionally avoids publishing guessed application dates, vacancy totals, or cut-off predictions as confirmed facts. Live verified headlines appear in the header Exam Alerts ticker and on our Exam Tracker page.',
            hi: 'SatyaRaj ONE अनुमानित आवेदन तिथियों या अपुष्ट रिक्तियों को पक्की खबर बताकर नहीं छापता। लाइव सत्यापित समाचार हेडर के Exam Alerts टिकर और Exam Tracker पृष्ठ पर उपलब्ध हैं।',
          },
        },
      },
    ],
    commonMistakes: [
      { en: 'Booking exam travel before downloading the official city intimation slip from the SSC portal.', hi: 'आधिकारिक सिटी स्लिप आने से पहले केवल यूट्यूब अनुमानों पर टिकट बुक कर लेना।' },
      { en: 'Missing the brief 2–3 day tentative answer-key objection window.', hi: '2–3 दिन की संभावित उत्तर कुंजी आपत्ति विंडो चूक जाना।' },
    ],
    definitions: [
      { term: { en: 'Corrigendum', hi: 'शुद्धिपत्र (Corrigendum)' }, meaning: { en: 'An official amendment issued by SSC modifying dates, vacancies, or eligibility wording in the original notification.', hi: 'SSC द्वारा मूल अधिसूचना में तिथियों, रिक्तियों या नियमों के संशोधन हेतु जारी आधिकारिक सूचना।' } },
    ],
    practiceMcqs: [
      {
        id: 'ssc-up-1',
        prompt: { en: 'What is the safest way to verify a viral SSC CGL exam postponement PDF?', hi: 'वायरल हो रहे किसी SSC CGL परीक्षा स्थगन PDF की पुष्टि करने का सबसे सुरक्षित तरीका क्या है?' },
        options: [
          { en: 'Check WhatsApp forwards count', hi: 'व्हाट्सऐप फॉरवर्ड की संख्या देखना' },
          { en: 'Visit ssc.gov.in → Notice Board directly', hi: 'सीधे ssc.gov.in → Notice Board पर जाँच करना' },
          { en: 'Trust any YouTube thumbnail with “Confirmed”', hi: '“Confirmed” थंबनेल वाले वीडियो पर भरोसा करना' },
          { en: 'Wait for friends to call', hi: 'दोस्तों के फोन का इंतज़ार करना' },
        ],
        correctIndex: 1,
        explanation: { en: 'Only notices officially published on ssc.gov.in are authentic.', hi: 'केवल ssc.gov.in पर आधिकारिक रूप से प्रकाशित सूचनाएँ ही प्रमाणिक होती हैं।' },
        distractorNote: { en: 'Forward counts, sensational thumbnails, and rumours are common sources of misinformation.', hi: 'फॉरवर्ड संख्या या थंबनेल भरोसेमंद स्रोत नहीं हैं।' },
      },
    ],
    revisionChecklist: [
      { en: 'Checked ssc.gov.in Notice Board directly this week.', hi: 'इस सप्ताह सीधे ssc.gov.in नोटिस बोर्ड की जाँच की है।' },
      { en: 'Bookmark ready for official Answer Key & Result announcements.', hi: 'आधिकारिक उत्तर कुंजी व परिणाम के लिए बुकमार्क तैयार है।' },
    ],
    faqs: [
      {
        question: { en: 'Where can I report a factual update needed on SatyaRaj ONE?', hi: 'यदि SatyaRaj ONE पर किसी अपडेट या सुधार की आवश्यकता हो तो कहाँ बताएं?' },
        answer: { en: 'Use the Contact & Help Centre (/contact → Report an Error) or email support@satyarajone.in with the official SSC PDF reference. Our editorial team verifies and logs updates transparently.', hi: 'Contact & Help Centre (/contact → Report an Error) या support@satyarajone.in पर आधिकारिक SSC संदर्भ सहित लिखें। हमारी संपादकीय टीम सत्यापन कर पारदर्शी रूप से सुधार करेगी।' },
      },
    ],
    relatedSlugs: ['application-process', 'selection-process', 'eligibility'],
  },
];
