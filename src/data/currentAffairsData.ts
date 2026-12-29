export type CurrentAffairsCategory =
  | 'Polity & Governance'
  | 'Indian Economy'
  | 'Science & Tech'
  | 'Environment'
  | 'International Relations';

export interface CurrentAffairsMcq {
  id: string;
  examTag: 'UPSC Prelims' | 'SSC CGL' | 'CUET / State PSC';
  promptEn: string;
  promptHi: string;
  optionsEn: [string, string, string, string];
  optionsHi: [string, string, string, string];
  correctIndex: number;
  explanationEn: string;
  explanationHi: string;
}

export interface CurrentAffairsItem {
  id: string;
  dateLabel: string;
  category: CurrentAffairsCategory;
  sourceLabel: string;
  headlineEn: string;
  headlineHi: string;
  summaryEn: string[];
  summaryHi: string[];
  syllabusLink: {
    upscGs: string;
    upscTopic: string;
    sscTopic: string;
    ncertLink: string;
    keyRefs: string[];
  };
  mcqs: [CurrentAffairsMcq, CurrentAffairsMcq, CurrentAffairsMcq];
  isGenerated?: boolean;
}

export const CURRENT_AFFAIRS_CATEGORIES: CurrentAffairsCategory[] = [
  'Polity & Governance',
  'Indian Economy',
  'Science & Tech',
  'Environment',
  'International Relations',
];

export const CURATED_CURRENT_AFFAIRS: CurrentAffairsItem[] = [
  // ================= POLITY & GOVERNANCE (2) =================
  {
    id: 'ca-pol-01',
    dateLabel: 'Daily Briefing · Polity',
    category: 'Polity & Governance',
    sourceLabel: 'PIB / Law Commission Reference',
    headlineEn: 'One Nation, One Election & Constitutional Amendment Architecture',
    headlineHi: 'एक राष्ट्र, एक चुनाव एवं संविधान संशोधन की संवैधानिक रूपरेखा',
    summaryEn: [
      'Simultaneous elections propose synchronizing Lok Sabha and State Legislative Assembly polls to curb recurrent Model Code of Conduct freezes and administrative expenditure.',
      'Implementing the framework requires amending constitutional provisions governing terms of Parliament (Article 83) and State Assemblies (Article 172), as well as dissolution rules (Articles 85 & 174).',
      'Federal implications necessitate careful examination of ratification requirements by at least half of the State Legislatures under Article 368(2) when local bodies or federal structures are touched.',
    ],
    summaryHi: [
      'एक साथ चुनाव (सिमल्टेनियस इलेक्शन) का प्रस्ताव लोकसभा और राज्य विधानसभाओं के चुनावों को समन्वित करने से संबंधित है ताकि बार-बार आदर्श आचार संहिता से रुकने वाले विकास कार्यों और प्रशासनिक व्यय को कम किया जा सके।',
      'इस ढाँचे को लागू करने हेतु संसद के कार्यकाल (अनुच्छेद 83), राज्य विधानसभाओं के कार्यकाल (अनुच्छेद 172) तथा विघटन प्रावधानों (अनुच्छेद 85 एवं 174) में संशोधन की आवश्यकता होगी।',
      'संघीय ढाँचे पर प्रभाव के कारण अनुच्छेद 368(2) के अंतर्गत स्थानीय निकायों या राज्य सूचियों से जुड़े संशोधनों हेतु कम-से-कम आधे राज्यों के विधानमंडलों के अनुसमर्थन पर विशेष ध्यान आवश्यक है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper II (Polity)',
      upscTopic: 'Federal Structure, Constitutional Amendments & Representation of the People Act',
      sscTopic: 'Static GK: Constitutional Articles (83, 172, 324, 368) & Election Commission',
      ncertLink: 'Class 11 Polity — Election and Representation & Federalism',
      keyRefs: ['Article 83', 'Article 172', 'Article 324', 'Article 368(2)'],
    },
    mcqs: [
      {
        id: 'ca-pol-01-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which Articles of the Indian Constitution govern the normal duration of the Lok Sabha and State Legislative Assemblies respectively?',
        promptHi: 'भारतीय संविधान के कौन-से अनुच्छेद क्रमशः लोकसभा और राज्य विधानसभाओं की सामान्य अवधि को निर्धारित करते हैं?',
        optionsEn: ['Articles 79 and 168', 'Articles 83 and 172', 'Articles 85 and 174', 'Articles 81 and 170'],
        optionsHi: ['अनुच्छेद 79 और 168', 'अनुच्छेद 83 और 172', 'अनुच्छेद 85 और 174', 'अनुच्छेद 81 और 170'],
        correctIndex: 1,
        explanationEn: 'Article 83 deals with the duration of Houses of Parliament, while Article 172 deals with the duration of State Legislatures.',
        explanationHi: 'अनुच्छेद 83 संसद के सदनों की अवधि तथा अनुच्छेद 172 राज्य विधानमंडलों की अवधि से संबंधित है।',
      },
      {
        id: 'ca-pol-01-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'Consider the following statements regarding simultaneous elections in India:\n1. India held simultaneous Lok Sabha and State Assembly elections during the first four general elections until 1967.\n2. Election Commission of India conducts elections to Panchayats and Municipalities alongside the Lok Sabha.\nHow many of the above statements are correct?',
        promptHi: 'भारत में एक साथ चुनाव के संबंध में निम्नलिखित कथनों पर विचार कीजिए:\n1. भारत में 1967 तक पहले चार आम चुनावों में लोकसभा और विधानसभा चुनाव एक साथ हुए थे।\n2. भारत का निर्वाचन आयोग लोकसभा के साथ पंचायतों एवं नगरपालिकाओं के चुनाव भी कराता है।\nउपर्युक्त में से कितने कथन सही हैं?',
        optionsEn: ['Only one', 'Both one and two', 'Neither one nor two', 'Cannot be determined'],
        optionsHi: ['केवल एक', 'दोनों एक और दो', 'न तो एक और न दो', 'निर्धारित नहीं किया जा सकता'],
        correctIndex: 0,
        explanationEn: 'Statement 1 is correct (1951–52, 1957, 1962, 1967). Statement 2 is false: Panchayat and Municipal elections are conducted by State Election Commissions under Articles 243K and 243ZA.',
        explanationHi: 'कथन 1 सही है। कथन 2 गलत है क्योंकि पंचायतों व नगरपालिकाओं के चुनाव राज्य निर्वाचन आयोग (अनुच्छेद 243K व 243ZA) द्वारा कराए जाते हैं।',
      },
      {
        id: 'ca-pol-01-q3',
        examTag: 'SSC CGL',
        promptEn: 'Under which Article of the Constitution does the Election Commission of India derive its power of superintendence, direction, and control of elections?',
        promptHi: 'भारतीय निर्वाचन आयोग को चुनावों के अधीक्षण, निदेशन और नियंत्रण की शक्ति संविधान के किस अनुच्छेद से प्राप्त होती है?',
        optionsEn: ['Article 280', 'Article 312', 'Article 324', 'Article 356'],
        optionsHi: ['अनुच्छेद 280', 'अनुच्छेद 312', 'अनुच्छेद 324', 'अनुच्छेद 356'],
        correctIndex: 2,
        explanationEn: 'Article 324 vests the superintendence, direction, and control of elections to Parliament, State Legislatures, President, and Vice-President in the Election Commission.',
        explanationHi: 'अनुच्छेद 324 संसद, राज्य विधानमंडलों, राष्ट्रपति और उपराष्ट्रपति के चुनावों के संचालन का अधिकार निर्वाचन आयोग को देता है।',
      },
    ],
  },
  {
    id: 'ca-pol-02',
    dateLabel: 'Daily Briefing · Governance',
    category: 'Polity & Governance',
    sourceLabel: 'Ministry of Finance / Finance Commission',
    headlineEn: '16th Finance Commission & Horizontal Tax Devolution Criteria',
    headlineHi: '16वाँ वित्त आयोग एवं क्षैतिज कर हस्तांतरण के मानदंड',
    summaryEn: [
      'Constituted under Article 280, the Finance Commission recommends the vertical share of states in the divisible pool of central taxes and horizontal distribution criteria among states.',
      'Historically, the 15th Finance Commission used income distance (45%), population 2011 (15%), area (15%), demographic performance (12.5%), forest & ecology (10%), and tax effort (2.5%).',
      'Balancing efficiency (tax effort and demographic transition) against equity (income distance and backwardness) remains central to Indian fiscal federalism.',
    ],
    summaryHi: [
      'अनुच्छेद 280 के अंतर्गत गठित वित्त आयोग केंद्रीय करों के विभाज्य पूल में राज्यों की ऊर्ध्वाधर हिस्सेदारी तथा राज्यों के बीच क्षैतिज वितरण के मानदंडों की सिफारिश करता है।',
      '15वें वित्त आयोग ने आय अंतर (45%), 2011 की जनसंख्या (15%), क्षेत्रफल (15%), जनसांख्यिकीय प्रदर्शन (12.5%), वन एवं पारिस्थितिकी (10%) तथा कर प्रयास (2.5%) का भार निर्धारित किया था।',
      'दक्षता (कर प्रयास एवं जनसंख्या नियंत्रण) और समता (आय अंतर व पिछड़ापन) के बीच संतुलन भारतीय राजकोषीय संघवाद की मुख्य चुनौती है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper II & III',
      upscTopic: 'Constitutional Bodies (Finance Commission) & Centre-State Financial Relations',
      sscTopic: 'Polity: Constitutional Bodies, Articles 268–281, Finance Commission Chairman',
      ncertLink: 'Class 11 Polity — Federalism & Class 12 Macroeconomics — Government Budget',
      keyRefs: ['Article 280', 'Article 275', 'Divisible Pool', 'Cess & Surcharge'],
    },
    mcqs: [
      {
        id: 'ca-pol-02-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which of the following taxes/levies collected by the Union Government are EXCLUDED from the divisible pool shared with States?',
        promptHi: 'संघ सरकार द्वारा संग्रहित निम्नलिखित में से कौन-से कर/उपकर राज्यों के साथ साझा किए जाने वाले विभाज्य पूल से बाहर रहते हैं?',
        optionsEn: ['Corporation Tax', 'Personal Income Tax', 'Cesses and Surcharges', 'Central GST (CGST)'],
        optionsHi: ['निगम कर', 'व्यक्तिगत आयकर', 'उपकर (Cess) एवं अधिभार (Surcharge)', 'केंद्रीय जीएसटी (CGST)'],
        correctIndex: 2,
        explanationEn: 'Under Articles 270 and 271, cesses and surcharges levied for specific Union purposes are excluded from the divisible pool.',
        explanationHi: 'अनुच्छेद 270 एवं 271 के अंतर्गत विशेष प्रयोजन हेतु लगाए गए उपकर और अधिभार विभाज्य पूल में शामिल नहीं किए जाते।',
      },
      {
        id: 'ca-pol-02-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'With reference to the Finance Commission of India, which statement is NOT correct?',
        promptHi: 'भारत के वित्त आयोग के संदर्भ में कौन-सा कथन सही नहीं है?',
        optionsEn: [
          'It is a quasi-judicial constitutional body under Article 280.',
          'Its recommendations are strictly binding on the Union Government.',
          'It comprises a Chairman and four other members appointed by the President.',
          'It also recommends grants-in-aid to States out of the Consolidated Fund of India.',
        ],
        optionsHi: [
          'यह अनुच्छेद 280 के तहत एक अर्ध-न्यायिक संवैधानिक निकाय है।',
          'इसकी सिफारिशें केंद्र सरकार पर पूर्णतः बाध्यकारी होती हैं।',
          'इसमें राष्ट्रपति द्वारा नियुक्त एक अध्यक्ष और चार अन्य सदस्य होते हैं।',
          'यह भारत की संचित निधि से राज्यों को सहायता अनुदान की सिफारिश भी करता है।',
        ],
        correctIndex: 1,
        explanationEn: 'Finance Commission recommendations are advisory in nature and NOT legally binding on the Union Government.',
        explanationHi: 'वित्त आयोग की सिफारिशें सलाहकारी (advisory) प्रकृति की होती हैं, सरकार पर कानूनी रूप से बाध्यकारी नहीं।',
      },
      {
        id: 'ca-pol-02-q3',
        examTag: 'SSC CGL',
        promptEn: 'In the 15th Finance Commission formula for horizontal tax devolution, which criterion carried the highest weightage?',
        promptHi: '15वें वित्त आयोग के क्षैतिज कर वितरण सूत्र में किस मानदंड को सर्वाधिक भार (weightage) दिया गया था?',
        optionsEn: ['Area', 'Income Distance', 'Forest and Ecology', 'Tax Effort'],
        optionsHi: ['क्षेत्रफल', 'आय अंतर (Income Distance)', 'वन एवं पारिस्थितिकी', 'कर प्रयास'],
        correctIndex: 1,
        explanationEn: 'Income Distance carried the largest weight of 45% to promote equitable fiscal capacity across Indian states.',
        explanationHi: 'राज्यों के बीच राजकोषीय समता बढ़ाने हेतु आय अंतर को सर्वाधिक 45% भार दिया गया था।',
      },
    ],
  },

  // ================= INDIAN ECONOMY (2) =================
  {
    id: 'ca-eco-01',
    dateLabel: 'Daily Briefing · Economy',
    category: 'Indian Economy',
    sourceLabel: 'RBI / Monetary Policy Reference',
    headlineEn: 'RBI Monetary Policy Framework: Repo Rate, Inflation Targeting & Liquidity',
    headlineHi: 'आरबीआई मौद्रिक नीति ढाँचा: रेपो दर, मुद्रास्फीति लक्ष्यीकरण एवं तरलता',
    summaryEn: [
      'India operates a flexible inflation-targeting framework anchored to headline CPI (Consumer Price Index) Combined inflation at 4% with a tolerance band of ±2% (2% to 6%).',
      'The six-member Monetary Policy Committee (MPC), chaired ex-officio by the RBI Governor, decides the policy repo rate (3 RBI members + 3 Government-appointed members).',
      'When headline inflation cools toward 4%, the MPC balances growth momentum against global commodity volatility and food-price spikes driven by erratic monsoons.',
    ],
    summaryHi: [
      'भारत एक लचीले मुद्रास्फीति लक्ष्यीकरण ढाँचे पर कार्य करता है, जो समग्र उपभोक्ता मूल्य सूचकांक (CPI संयुक्त) को 4% ±2% (2% से 6%) की सीमा में रखता है।',
      'छह-सदस्यीय मौद्रिक नीति समिति (MPC), जिसके पदेन अध्यक्ष RBI गवर्नर होते हैं, नीतिगत रेपो दर तय करती है (3 RBI सदस्य + 3 सरकार द्वारा नामित सदस्य)।',
      'जब मुद्रास्फीति 4% के निकट स्थिर होती है, तब MPC आर्थिक वृद्धि, वैश्विक कमोडिटी अस्थिरता और मानसून-जनित खाद्य कीमतों के बीच संतुलन साधती है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper III (Economy)',
      upscTopic: 'Monetary Policy, RBI Instruments, Inflation (CPI vs WPI) & Growth',
      sscTopic: 'Economics: Repo, Reverse Repo, CRR, SLR, MPC Structure',
      ncertLink: 'Class 12 Macroeconomics — Money and Banking',
      keyRefs: ['Section 45ZB RBI Act', 'CPI Combined', 'Repo vs SDF', 'Liquidity Adjustment Facility'],
    },
    mcqs: [
      {
        id: 'ca-eco-01-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which index is officially used by the RBI for headline inflation targeting in India?',
        promptHi: 'भारत में आरबीआई द्वारा मुद्रास्फीति लक्ष्यीकरण के लिए आधिकारिक रूप से किस सूचकांक का उपयोग किया जाता है?',
        optionsEn: ['Wholesale Price Index (WPI)', 'CPI (Industrial Workers)', 'CPI (Combined — Rural + Urban)', 'GDP Deflator'],
        optionsHi: ['थोक मूल्य सूचकांक (WPI)', 'CPI (औद्योगिक श्रमिक)', 'CPI (संयुक्त — ग्रामीण + शहरी)', 'GDP अपस्फीतिकारक'],
        correctIndex: 2,
        explanationEn: 'Since the Urjit Patel Committee reforms (2015–16), RBI targets CPI (Combined) published by NSO at 4% ±2%.',
        explanationHi: 'उर्जित पटेल समिति की सिफारिशों के पश्चात RBI, NSO द्वारा जारी CPI (संयुक्त) को 4% ±2% पर लक्षित करता है।',
      },
      {
        id: 'ca-eco-01-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'If the RBI wants to reduce excess liquidity and tame inflation quickly, which action is it MOST likely to take?',
        promptHi: 'यदि आरबीआई अतिरिक्त तरलता को कम करके मुद्रास्फीति नियंत्रित करना चाहता है, तो वह संभवतः कौन-सा कदम उठाएगा?',
        optionsEn: ['Cut Cash Reserve Ratio (CRR)', 'Raise the Repo Rate and conduct Open Market Sales', 'Reduce Statutory Liquidity Ratio (SLR)', 'Buy Government Securities in Open Market'],
        optionsHi: ['नकद आरक्षित अनुपात (CRR) घटाना', 'रेपो दर बढ़ाना एवं खुले बाजार में प्रतिभूतियाँ बेचना', 'वैधानिक तरलता अनुपात (SLR) घटाना', 'खुले बाजार में सरकारी प्रतिभूतियाँ खरीदना'],
        correctIndex: 1,
        explanationEn: 'Raising the repo rate makes borrowing costlier and selling G-Secs drains rupee liquidity from the banking system.',
        explanationHi: 'रेपो दर बढ़ाने से ऋण महँगा होता है और सरकारी प्रतिभूतियाँ बेचने से बैंकिंग प्रणाली से अतिरिक्त नकदी कम होती है।',
      },
      {
        id: 'ca-eco-01-q3',
        examTag: 'SSC CGL',
        promptEn: 'How many members constitute India’s Monetary Policy Committee (MPC), and who holds the casting vote in case of a tie?',
        promptHi: 'भारत की मौद्रिक नीति समिति (MPC) में कितने सदस्य होते हैं तथा मत बराबर होने पर निर्णायक मत किसका होता है?',
        optionsEn: ['5 members; Finance Minister', '6 members; RBI Governor', '7 members; Chief Economic Adviser', '6 members; Finance Secretary'],
        optionsHi: ['5 सदस्य; वित्त मंत्री', '6 सदस्य; आरबीआई गवर्नर', '7 सदस्य; मुख्य आर्थिक सलाहकार', '6 सदस्य; वित्त सचिव'],
        correctIndex: 1,
        explanationEn: 'MPC has 6 members under Section 45ZB of the RBI Act, 1934; the RBI Governor acts as ex-officio Chairperson with a casting vote in a tie.',
        explanationHi: 'आरबीआई अधिनियम 1934 की धारा 45ZB के तहत MPC में 6 सदस्य होते हैं और बराबरी की स्थिति में गवर्नर का निर्णायक मत होता है।',
      },
    ],
  },
  {
    id: 'ca-eco-02',
    dateLabel: 'Daily Briefing · External Sector',
    category: 'Indian Economy',
    sourceLabel: 'Ministry of Commerce / Economic Survey',
    headlineEn: 'UPI Cross-Border Expansion & India’s Digital Public Infrastructure (DPI)',
    headlineHi: 'यूपीआई का अंतरराष्ट्रीय विस्तार एवं भारत का डिजिटल सार्वजनिक अवसंरचना (DPI)',
    summaryEn: [
      'India’s Digital Public Infrastructure stack — Aadhaar (identity), UPI (fast payments), and DigiLocker/Account Aggregator (data layer) — is emerging as a global template for financial inclusion.',
      'Cross-border UPI linkages with partner nations enable instant, lower-cost remittances and merchant payments for Indian travellers and diaspora.',
      'Lower transaction friction improves Balance of Payments current-account remittance efficiency while promoting international acceptance of rupee-linked rails.',
    ],
    summaryHi: [
      'भारत का डिजिटल सार्वजनिक अवसंरचना (DPI) स्टैक — आधार (पहचान), यूपीआई (त्वरित भुगतान) और डिजीलॉकर/अकाउंट एग्रीगेटर (डेटा परत) — वित्तीय समावेशन का वैश्विक मॉडल बन रहा है।',
      'सहयोगी देशों के साथ यूपीआई के सीमा-पार एकीकरण से भारतीय यात्रियों और प्रवासी भारतीयों के लिए त्वरित व सस्ते धन-प्रेषण (रेमिटेंस) संभव हो रहे हैं।',
      'कम लेनदेन लागत से चालू खाते में रेमिटेंस दक्षता बढ़ती है और रुपया-आधारित भुगतान प्रणालियों की अंतरराष्ट्रीय स्वीकार्यता मजबूत होती है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper III (Economy & Science)',
      upscTopic: 'Inclusive Growth, Digital Economy, Payments Systems & Balance of Payments',
      sscTopic: 'Economy / Static GK: NPCI, UPI, Remittances, Current Account',
      ncertLink: 'Class 12 Macroeconomics — Open Economy Macroeconomics (BoP)',
      keyRefs: ['NPCI', 'DPI (India Stack)', 'Remittances in Current Account', 'Account Aggregator'],
    },
    mcqs: [
      {
        id: 'ca-eco-02-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'In India’s Balance of Payments (BoP) accounting, inward remittances sent by overseas Indians are recorded under which head?',
        promptHi: 'भारत के भुगतान संतुलन (BoP) खाते में प्रवासी भारतीयों द्वारा भेजे गए धन (रेमिटेंस) को किस मद में दर्ज किया जाता है?',
        optionsEn: ['Capital Account — Foreign Direct Investment', 'Current Account — Secondary Income (Transfers)', 'Capital Account — External Commercial Borrowings', 'Reserve Assets Account'],
        optionsHi: ['पूँजीगत खाता — प्रत्यक्ष विदेशी निवेश', 'चालू खाता — द्वितीयक आय (हस्तांतरण)', 'पूँजीगत खाता — बाह्य वाणिज्यिक उधार', 'आरक्षित परिसंपत्ति खाता'],
        correctIndex: 1,
        explanationEn: 'Personal remittances are unilateral transfer receipts and therefore belong under the Current Account (Invisibles / Secondary Income).',
        explanationHi: 'व्यक्तिगत रेमिटेंस एकतरफा हस्तांतरण प्राप्तियाँ हैं, अतः इन्हें चालू खाते (अदृश्य मदें/द्वितीयक आय) में दर्ज किया जाता है।',
      },
      {
        id: 'ca-eco-02-q2',
        examTag: 'SSC CGL',
        promptEn: 'Which umbrella organization developed and operates the Unified Payments Interface (UPI) in India?',
        promptHi: 'भारत में यूनिफाइड पेमेंट्स इंटरफेस (UPI) को किस संगठन ने विकसित किया है और संचालित करता है?',
        optionsEn: ['SEBI', 'SIDBI', 'NPCI', 'NABARD'],
        optionsHi: ['सेबी (SEBI)', 'सिडबी (SIDBI)', 'एनपीसीआई (NPCI)', 'नाबार्ड (NABARD)'],
        correctIndex: 2,
        explanationEn: 'The National Payments Corporation of India (NPCI) — an initiative of RBI and IBA — operates UPI, IMPS, RuPay, and FASTag.',
        explanationHi: 'भारतीय राष्ट्रीय भुगतान निगम (NPCI) यूपीआई, आईएमपीएस, रूपे और फास्टैग का संचालन करता है।',
      },
      {
        id: 'ca-eco-02-q3',
        examTag: 'CUET / State PSC',
        promptEn: 'India’s Account Aggregator (AA) framework is primarily designed to enable:',
        promptHi: 'भारत का अकाउंट एग्रीगेटर (AA) ढाँचा मुख्य रूप से किस उद्देश्य के लिए बनाया गया है?',
        optionsEn: [
          'Centralized storage of all citizen medical records without consent',
          'Consent-based, encrypted sharing of financial data between institutions',
          'Direct issuance of central bank digital currency to foreign banks',
          'Replacing commercial banks with NBFCs for retail deposits',
        ],
        optionsHi: [
          'बिना सहमति नागरिकों के स्वास्थ्य रिकॉर्ड का केंद्रीकृत भंडारण',
          'संस्थानों के बीच सहमति-आधारित एवं एन्क्रिप्टेड वित्तीय डेटा साझाकरण',
          'विदेशी बैंकों को सीधे डिजिटल मुद्रा जारी करना',
          'खुदरा जमाओं के लिए वाणिज्यिक बैंकों को एनबीएफसी से बदलना',
        ],
        correctIndex: 1,
        explanationEn: 'Account Aggregators act as consent managers allowing encrypted, user-approved financial data sharing without storing the underlying data permanently.',
        explanationHi: 'अकाउंट एग्रीगेटर सहमति प्रबंधक के रूप में कार्य करते हैं और उपयोगकर्ता की अनुमति से एन्क्रिप्टेड वित्तीय डेटा साझा करने में सहायता करते हैं।',
      },
    ],
  },

  // ================= SCIENCE & TECH (2) =================
  {
    id: 'ca-sci-01',
    dateLabel: 'Daily Briefing · Space & Tech',
    category: 'Science & Tech',
    sourceLabel: 'ISRO / Dept. of Space',
    headlineEn: 'ISRO Gaganyaan & SpaDeX: Orbital Docking and Human Spaceflight Milestones',
    headlineHi: 'इसरो गगनयान और स्पैडेक्स: कक्षीय डॉकिंग एवं मानव अंतरिक्ष यान उपलब्धियाँ',
    summaryEn: [
      'Orbital rendezvous and docking capabilities (demonstrated through Space Docking Experiment — SpaDeX) are critical prerequisites for sample-return missions, satellite servicing, and constructing the proposed Bharatiya Antariksh Station.',
      'India’s human spaceflight programme Gaganyaan employs the human-rated LVM3 (HLVM3) launch vehicle fitted with a Crew Escape System (CES) designed to abort safely at any ascent anomaly.',
      'Mastery of indigenous docking and Environmental Control and Life Support Systems (ECLSS) places India inside a select group of spacefaring nations.',
    ],
    summaryHi: [
      'कक्षीय मिलन और डॉकिंग क्षमता (स्पेस डॉकिंग एक्सपेरिमेंट — स्पैडेक्स द्वारा प्रदर्शित) सैंपल-रिटर्न मिशन, उपग्रह मरम्मत और प्रस्तावित भारतीय अंतरिक्ष स्टेशन के निर्माण हेतु अनिवार्य है।',
      'भारत का मानव अंतरिक्ष उड़ान कार्यक्रम गगनयान मानव-रेटेड LVM3 (HLVM3) प्रक्षेपण यान तथा क्रू एस्केप सिस्टम (CES) का उपयोग करता है, जो आपात स्थिति में सुरक्षित बचाव सुनिश्चित करता है।',
      'स्वदेशी डॉकिंग और जीवन-रक्षक प्रणाली (ECLSS) में दक्षता भारत को चुनिंदा प्रमुख अंतरिक्ष देशों की श्रेणी में खड़ा करती है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper III (Science & Tech)',
      upscTopic: 'Space Technology, ISRO Launch Vehicles & Indigenisation',
      sscTopic: 'Science & Tech: ISRO Missions, PSLV/LVM3/Cryogenic Engines',
      ncertLink: 'Class 11 Physics — Gravitation (Orbital Velocity & Satellites)',
      keyRefs: ['HLVM3', 'Crew Escape System', 'SpaDeX', 'Bharatiya Antariksh Station'],
    },
    mcqs: [
      {
        id: 'ca-sci-01-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which launch vehicle configuration has been human-rated specifically for India’s Gaganyaan crewed mission?',
        promptHi: 'भारत के गगनयान मानव मिशन के लिए किस प्रक्षेपण यान को विशेष रूप से ह्यूमन-रेट किया गया है?',
        optionsEn: ['PSLV-XL', 'SSLV-D3', 'HLVM3 (Human-rated LVM3)', 'GSLV-Mk II'],
        optionsHi: ['PSLV-XL', 'SSLV-D3', 'HLVM3 (मानव-रेटेड LVM3)', 'GSLV-Mk II'],
        correctIndex: 2,
        explanationEn: 'LVM3 (formerly GSLV-Mk III) has been upgraded to HLVM3 with enhanced structural reliability and a Crew Escape System for Gaganyaan.',
        explanationHi: 'LVM3 को उन्नत कर क्रू एस्केप सिस्टम के साथ HLVM3 के रूप में गगनयान हेतु मानव-रेटेड बनाया गया है।',
      },
      {
        id: 'ca-sci-01-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'In the context of ISRO’s cryogenic upper stage (CE-20), which propellant combination is used?',
        promptHi: 'इसरो के क्रायोजेनिक ऊपरी चरण (CE-20) में किस प्रणोदक संयोजन का उपयोग किया जाता है?',
        optionsEn: [
          'Unsymmetrical Dimethylhydrazine and Nitrogen Tetroxide',
          'Liquid Hydrogen (LH2) and Liquid Oxygen (LOX)',
          'Solid Hydroxyl-Terminated Polybutadiene (HTPB)',
          'Kerosene (RP-1) and Liquid Nitrogen',
        ],
        optionsHi: [
          'UDMH और नाइट्रोजन टेट्राऑक्साइड',
          'द्रव हाइड्रोजन (LH2) और द्रव ऑक्सीजन (LOX)',
          'ठोस HTPB ईंधन',
          'केरोसिन और द्रव नाइट्रोजन',
        ],
        correctIndex: 1,
        explanationEn: 'Cryogenic engines burn super-cooled Liquid Hydrogen (fuel) and Liquid Oxygen (oxidizer), providing superior specific impulse.',
        explanationHi: 'क्रायोजेनिक इंजन अत्यधिक ठंडे द्रव हाइड्रोजन (ईंधन) और द्रव ऑक्सीजन (ऑक्सीकारक) का उपयोग करते हैं।',
      },
      {
        id: 'ca-sci-01-q3',
        examTag: 'SSC CGL',
        promptEn: 'Why is orbital docking technology essential for building a modular space station like the Bharatiya Antariksh Station?',
        promptHi: 'भारतीय अंतरिक्ष स्टेशन जैसे मॉड्यूलर अंतरिक्ष स्टेशन के निर्माण हेतु कक्षीय डॉकिंग तकनीक क्यों आवश्यक है?',
        optionsEn: [
          'To increase atmospheric drag and lower orbit altitude',
          'To join multiple spacecraft modules launched separately in orbit',
          'To replace solar panels with nuclear fission reactors inside Earth’s atmosphere',
          'To transmit radio signals faster than the speed of light',
        ],
        optionsHi: [
          'वायुमंडलीय घर्षण बढ़ाकर कक्षा की ऊँचाई घटाने हेतु',
          'अलग-अलग प्रक्षेपित अंतरिक्ष यान मॉड्यूलों को कक्षा में जोड़ने हेतु',
          'वायुमंडल के भीतर सौर पैनलों को बदलने हेतु',
          'प्रकाश की गति से तेज रेडियो संकेत भेजने हेतु',
        ],
        correctIndex: 1,
        explanationEn: 'Space stations are too heavy for a single rocket launch; docking physically connects separate modules safely in orbit.',
        explanationHi: 'एक ही रॉकेट से पूरा स्टेशन ले जाना असंभव है, अतः डॉकिंग द्वारा अलग-अलग मॉड्यूल कक्षा में जोड़े जाते हैं।',
      },
    ],
  },
  {
    id: 'ca-sci-02',
    dateLabel: 'Daily Briefing · Emerging Tech',
    category: 'Science & Tech',
    sourceLabel: 'MeitY / IndiaAI Mission',
    headlineEn: 'National Quantum Mission & IndiaAI Compute Infrastructure Push',
    headlineHi: 'राष्ट्रीय क्वांटम मिशन एवं इंडियाएआई कंप्यूट अवसंरचना पहल',
    summaryEn: [
      'The National Quantum Mission (NQM) targets building intermediate-scale quantum computers (50–1,000 physical qubits) over eight years across four thematic hubs in computing, communication, sensing, and materials.',
      'IndiaAI strengthens sovereign GPU compute capacity, curated Indian-language datasets, and safe, accountable AI deployment across agriculture, healthcare, and education.',
      'Quantum Key Distribution (QKD) leverages quantum mechanics principles so any eavesdropping attempt alters the quantum state and immediately alerts communicating endpoints.',
    ],
    summaryHi: [
      'राष्ट्रीय क्वांटम मिशन (NQM) आठ वर्षों में क्वांटम कंप्यूटिंग, संचार, संवेदन और सामग्री के चार केंद्रों के माध्यम से 50–1,000 भौतिक क्यूबिट वाले कंप्यूटर विकसित करने का लक्ष्य रखता है।',
      'इंडियाएआई (IndiaAI) मिशन स्वदेशी GPU कंप्यूट क्षमता, भारतीय भाषा डेटासेट और कृषि, स्वास्थ्य व शिक्षा में सुरक्षित एवं उत्तरदायी AI उपयोग को बढ़ावा देता है।',
      'क्वांटम की डिस्ट्रिब्यूशन (QKD) क्वांटम यांत्रिकी के सिद्धांतों पर आधारित है, जहाँ किसी भी अवरोधन (इव्सड्रॉपिंग) से क्वांटम अवस्था बदलकर तुरंत सूचना दे देती है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper III (Science & Tech)',
      upscTopic: 'Awareness in IT, Quantum Computing, Artificial Intelligence & Cybersecurity',
      sscTopic: 'Science & Tech: National Missions, Qubit vs Bit, QKD',
      ncertLink: 'Class 12 Physics — Semiconductor Electronics & Dual Nature',
      keyRefs: ['Qubit Superposition', 'Entanglement', 'QKD', 'IndiaAI Mission'],
    },
    mcqs: [
      {
        id: 'ca-sci-02-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which physical property distinguishes a quantum bit (qubit) from a classical binary bit?',
        promptHi: 'कौन-सा भौतिक गुण क्वांटम बिट (क्यूबिट) को सामान्य बाइनरी बिट से अलग करता है?',
        optionsEn: [
          'A qubit can only represent voltage higher than 5 V',
          'Superposition allows a qubit to represent a linear combination of 0 and 1 simultaneously',
          'A qubit operates strictly without cooling or shielding',
          'A qubit never suffers from decoherence errors',
        ],
        optionsHi: [
          'क्यूबिट केवल 5 V से अधिक वोल्टेज दर्शा सकता है',
          'सुपरपोजिशन (अध्यारोपण) क्यूबिट को एक साथ 0 और 1 के संयोजन में रहने देता है',
          'क्यूबिट बिना किसी शीतलन या सुरक्षा के कार्य करता है',
          'क्यूबिट में कभी कोई डिकोहेरेंस त्रुटि नहीं होती',
        ],
        correctIndex: 1,
        explanationEn: 'Unlike classical bits restricted to 0 or 1, qubits exploit superposition and entanglement to evaluate vast state spaces in parallel.',
        explanationHi: 'सामान्य बिट केवल 0 या 1 होता है, जबकि क्यूबिट अध्यारोपण (superposition) और उलझाव (entanglement) का उपयोग करता है।',
      },
      {
        id: 'ca-sci-02-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'What makes Quantum Key Distribution (QKD) inherently resistant to undetected eavesdropping?',
        promptHi: 'क्वांटम की डिस्ट्रिब्यूशन (QKD) अनदेखे जासूसी प्रयास (ईव्सड्रॉपिंग) के प्रति स्वाभाविक रूप से सुरक्षित क्यों है?',
        optionsEn: [
          'Measuring a quantum state disturbs the state irreversibly, exposing interception',
          'It relies exclusively on copper telegraph cables',
          'It bans encryption keys longer than 8 bits',
          'It uses satellite gravity waves instead of photons',
        ],
        optionsHi: [
          'क्वांटम अवस्था को मापने से वह अपरिवर्तनीय रूप से बदल जाती है, जिससे हस्तक्षेप तुरंत पकड़ा जाता है',
          'यह केवल ताँबे के टेलीग्राफ तारों पर निर्भर है',
          'यह 8 बिट से लंबी कुंजी को प्रतिबंधित करता है',
          'यह फोटॉन की बजाय गुरुत्वाकर्षण तरंगों का उपयोग करता है',
        ],
        correctIndex: 0,
        explanationEn: 'By the no-cloning theorem and observer effect in quantum mechanics, intercepting qubits alters their properties detectably.',
        explanationHi: 'नो-क्लोनिंग प्रमेय और मापन प्रभाव के कारण किसी भी जासूसी प्रयास से फोटॉन की क्वांटम अवस्था बदलकर अलर्ट देती है।',
      },
      {
        id: 'ca-sci-02-q3',
        examTag: 'CUET / State PSC',
        promptEn: 'India’s National Quantum Mission is spearheaded by which Union Ministry?',
        promptHi: 'भारत का राष्ट्रीय क्वांटम मिशन किस केंद्रीय मंत्रालय द्वारा संचालित किया जा रहा है?',
        optionsEn: ['Ministry of Home Affairs', 'Ministry of Science and Technology (DST)', 'Ministry of Earth Sciences', 'Ministry of Coal'],
        optionsHi: ['गृह मंत्रालय', 'विज्ञान और प्रौद्योगिकी मंत्रालय (DST)', 'पृथ्वी विज्ञान मंत्रालय', 'कोयला मंत्रालय'],
        correctIndex: 1,
        explanationEn: 'The Department of Science and Technology (DST) under the Ministry of Science and Technology anchors the National Quantum Mission.',
        explanationHi: 'राष्ट्रीय क्वांटम मिशन का नेतृत्व विज्ञान एवं प्रौद्योगिकी मंत्रालय का विज्ञान और प्रौद्योगिकी विभाग (DST) करता है।',
      },
    ],
  },

  // ================= ENVIRONMENT (2) =================
  {
    id: 'ca-env-01',
    dateLabel: 'Daily Briefing · Climate & Ecology',
    category: 'Environment',
    sourceLabel: 'MoEFCC / Ramsar Convention',
    headlineEn: 'Expansion of India’s Ramsar Wetlands & Urban Wetland Conservation',
    headlineHi: 'भारत में रामसर आर्द्रभूमि स्थलों का विस्तार एवं शहरी आर्द्रभूमि संरक्षण',
    summaryEn: [
      'Wetlands act as natural "kidneys of the landscape" by filtering pollutants, recharging groundwater aquifers, buffering urban floods, and storing significant blue carbon.',
      'Under the Ramsar Convention (1971, Iran), designated Wetlands of International Importance receive heightened ecological monitoring; India leads Asia in total Ramsar site count.',
      'The Montreux Record flags Ramsar sites experiencing adverse ecological change (in India, Keoladeo National Park and Loktak Lake are listed; Chilika Lake was removed after successful restoration).',
    ],
    summaryHi: [
      'आर्द्रभूमियाँ प्रदूषकों को छानकर, भूजल स्तर बढ़ाकर, शहरी बाढ़ को नियंत्रित कर और ब्लू कार्बन संचित कर "प्राकृतिक गुर्दों" (किडनी ऑफ लैंडस्केप) का कार्य करती हैं।',
      'रामसर अभिसमय (1971, ईरान) के अंतर्गत अंतरराष्ट्रीय महत्व की आर्द्रभूमियों की विशेष पारिस्थितिक निगरानी होती है; एशिया में सर्वाधिक रामसर स्थल भारत में हैं।',
      'मॉन्ट्रियो रिकॉर्ड (Montreux Record) प्रतिकूल बदलाव वाले रामसर स्थलों को चिह्नित करता है (भारत में केवलादेव और लोकतक शामिल हैं; चिल्का को सफल पुनरुद्धार के बाद हटा दिया गया)।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper III (Environment)',
      upscTopic: 'Conservation, Ramsar Convention, Montreux Record & Blue Carbon Ecosystems',
      sscTopic: 'Static GK: Major Ramsar Sites, States, Lakes & Environmental Treaties',
      ncertLink: 'Class 12 Biology — Ecosystem & Biodiversity and Conservation',
      keyRefs: ['Ramsar Convention 1971', 'Montreux Record', 'Wetlands Rules 2017', 'Loktak & Keoladeo'],
    },
    mcqs: [
      {
        id: 'ca-env-01-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which Indian wetland was removed from the Montreux Record following successful ecological restoration?',
        promptHi: 'सफल पारिस्थितिक पुनरुद्धार के बाद किस भारतीय आर्द्रभूमि को मॉन्ट्रियो रिकॉर्ड से हटा दिया गया था?',
        optionsEn: ['Loktak Lake (Manipur)', 'Keoladeo National Park (Rajasthan)', 'Chilika Lake (Odisha)', 'Wular Lake (Jammu & Kashmir)'],
        optionsHi: ['लोकतक झील (मणिपुर)', 'केवलादेव राष्ट्रीय उद्यान (राजस्थान)', 'चिल्का झील (ओडिशा)', 'वुलर झील (जम्मू-कश्मीर)'],
        correctIndex: 2,
        explanationEn: 'Chilika Lake was placed on the Montreux Record in 1993 and removed in 2002 after hydrological restoration succeeded.',
        explanationHi: 'चिल्का झील को 1993 में मॉन्ट्रियो रिकॉर्ड में रखा गया था और सफल पुनरुद्धार के बाद 2002 में हटा दिया गया।',
      },
      {
        id: 'ca-env-01-q2',
        examTag: 'SSC CGL',
        promptEn: 'World Wetlands Day is observed globally every year on which date?',
        promptHi: 'विश्व आर्द्रभूमि दिवस प्रतिवर्ष किस तिथि को मनाया जाता है?',
        optionsEn: ['2 February', '22 March', '22 April', '5 June'],
        optionsHi: ['2 फरवरी', '22 मार्च', '22 अप्रैल', '5 जून'],
        correctIndex: 0,
        explanationEn: '2 February marks the adoption of the Ramsar Convention in Iran in 1971.',
        explanationHi: '2 फरवरी 1971 को ईरान के रामसर में आर्द्रभूमि समझौते को अपनाए जाने की स्मृति में यह दिवस मनाया जाता है।',
      },
      {
        id: 'ca-env-01-q3',
        examTag: 'UPSC Prelims',
        promptEn: 'Which term specifically describes organic carbon captured and stored by coastal ecosystems such as mangroves, salt marshes, and seagrass beds?',
        promptHi: 'मैंग्रोव, लवणीय दलदल और समुद्री घास जैसे तटीय पारिस्थितिकी तंत्रों द्वारा संचित कार्बन को क्या कहा जाता है?',
        optionsEn: ['Black Carbon', 'Brown Carbon', 'Blue Carbon', 'Grey Carbon'],
        optionsHi: ['ब्लैक कार्बन', 'ब्राउन कार्बन', 'ब्लू कार्बन', 'ग्रे कार्बन'],
        correctIndex: 2,
        explanationEn: 'Blue Carbon refers to carbon sequestered in coastal and marine vegetated habitats, storing carbon up to several times faster per hectare than terrestrial forests.',
        explanationHi: 'ब्लू कार्बन समुद्री व तटीय वनस्पति आवासों द्वारा अवशोषित और दीर्घकालिक संचित कार्बन है।',
      },
    ],
  },
  {
    id: 'ca-env-02',
    dateLabel: 'Daily Briefing · Air & Energy',
    category: 'Environment',
    sourceLabel: 'MNRE / CPCB Reference',
    headlineEn: 'National Green Hydrogen Mission & India’s 500 GW Non-Fossil Target',
    headlineHi: 'राष्ट्रीय हरित हाइड्रोजन मिशन एवं भारत का 500 GW गैर-जीवाश्म लक्ष्य',
    summaryEn: [
      'Green hydrogen is produced by splitting water (electrolysis) using renewable electricity (solar/wind), emitting near-zero greenhouse gases during production.',
      'The National Green Hydrogen Mission prioritizes hard-to-abate sectors such as fertilizers, steel refining, long-haul heavy freight, and shipping.',
      'At COP26 (Panchamrit), India committed to 500 GW of non-fossil electricity capacity by 2030, 50% cumulative electric power from renewables, and Net Zero emissions by 2070.',
    ],
    summaryHi: [
      'हरित हाइड्रोजन (ग्रीन हाइड्रोजन) का उत्पादन नवीकरणीय बिजली (सौर/पवन) द्वारा जल के विद्युत-अपघटन से होता है, जिससे उत्पादन में लगभग शून्य ग्रीनहाउस उत्सर्जन होता है।',
      'राष्ट्रीय हरित हाइड्रोजन मिशन उर्वरक, इस्पात शोधन, भारी माल ढुलाई और नौवहन जैसे कठिन (हार्ड-टू-एबेट) क्षेत्रों को प्राथमिकता देता है।',
      'COP26 (पंचामृत) में भारत ने 2030 तक 500 GW गैर-जीवाश्म ऊर्जा क्षमता, 50% नवीकरणीय बिजली हिस्सेदारी और 2070 तक नेट ज़ीरो उत्सर्जन का संकल्प लिया है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper III (Environment & Energy)',
      upscTopic: 'Climate Commitments (Panchamrit / NDCs), Clean Energy & Green Hydrogen',
      sscTopic: 'Environment: Types of Hydrogen (Green/Grey/Blue), COP Summits, Net Zero Year',
      ncertLink: 'Class 12 Chemistry — Electrochemistry & Class 10 Geography — Energy Resources',
      keyRefs: ['Electrolysis', 'Panchamrit 2070', 'Grey vs Blue vs Green H2', 'SIGHT Incentives'],
    },
    mcqs: [
      {
        id: 'ca-env-02-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'How is "Blue Hydrogen" distinguished from "Green Hydrogen"?',
        promptHi: '"ब्लू हाइड्रोजन" को "ग्रीन हाइड्रोजन" से किस प्रकार अलग किया जाता है?',
        optionsEn: [
          'Blue hydrogen uses fossil fuel reforming paired with carbon capture and storage (CCS)',
          'Blue hydrogen is obtained strictly from ocean tides without electricity',
          'Green hydrogen emits more CO₂ than grey hydrogen',
          'Blue hydrogen is extracted purely as a free gas from the stratosphere',
        ],
        optionsHi: [
          'ब्लू हाइड्रोजन जीवाश्म ईंधन से बनता है परंतु कार्बन कैप्चर और स्टोरेज (CCS) से उत्सर्जन रोका जाता है',
          'ब्लू हाइड्रोजन बिना बिजली सीधे समुद्री ज्वार से मिलता है',
          'ग्रीन हाइड्रोजन ग्रे हाइड्रोजन से अधिक CO₂ उत्सर्जित करता है',
          'ब्लू हाइड्रोजन सीधे समताप मंडल से निकाला जाता है',
        ],
        correctIndex: 0,
        explanationEn: 'Grey H2 releases CO2 from natural gas reforming; Blue H2 captures and stores that CO2; Green H2 uses renewable-powered electrolysis.',
        explanationHi: 'ग्रे H2 में CO₂ उत्सर्जित होता है, ब्लू H2 में उसे CCS से पकड़ा जाता है, जबकि ग्रीन H2 नवीकरणीय बिजली से जल-अपघटन द्वारा बनता है।',
      },
      {
        id: 'ca-env-02-q2',
        examTag: 'SSC CGL',
        promptEn: 'Under its Panchamrit climate pledges, what target year did India announce to achieve Net Zero carbon emissions?',
        promptHi: 'अपने पंचामृत जलवायु संकल्पों के अंतर्गत भारत ने किस वर्ष तक नेट ज़ीरो कार्बन उत्सर्जन का लक्ष्य रखा है?',
        optionsEn: ['2047', '2050', '2060', '2070'],
        optionsHi: ['2047', '2050', '2060', '2070'],
        correctIndex: 3,
        explanationEn: 'India pledged at COP26 (Glasgow) to achieve Net Zero emissions by 2070.',
        explanationHi: 'भारत ने COP26 (ग्लासगो) में वर्ष 2070 तक नेट ज़ीरो उत्सर्जन का लक्ष्य घोषित किया।',
      },
      {
        id: 'ca-env-02-q3',
        examTag: 'CUET / State PSC',
        promptEn: 'Which industrial sector is classified as "hard-to-abate" and targeted early by India’s Green Hydrogen Mission?',
        promptHi: 'कौन-सा औद्योगिक क्षेत्र कठिन (हार्ड-टू-एबेट) श्रेणी में आता है और ग्रीन हाइड्रोजन मिशन का प्रमुख लक्ष्य है?',
        optionsEn: ['Ballpoint pen manufacturing', 'Steel refining and ammonia fertilizers', 'Mobile app software development', 'Textile embroidery'],
        optionsHi: ['बॉलपॉइंट पेन निर्माण', 'इस्पात शोधन एवं अमोनिया उर्वरक', 'मोबाइल ऐप सॉफ्टवेयर विकास', 'कपड़ा कढ़ाई उद्योग'],
        correctIndex: 1,
        explanationEn: 'Steel (replacing coking coal) and fertilizers (green ammonia) require ultra-high heat or hydrogen feedstocks hard to electrify directly.',
        explanationHi: 'इस्पात और अमोनिया उर्वरक में प्रत्यक्ष विद्युतीकरण कठिन होने के कारण हरित हाइड्रोजन सर्वाधिक प्रभावी विकल्प है।',
      },
    ],
  },

  // ================= INTERNATIONAL RELATIONS (2) =================
  {
    id: 'ca-ir-01',
    dateLabel: 'Daily Briefing · Indo-Pacific',
    category: 'International Relations',
    sourceLabel: 'MEA Briefing',
    headlineEn: 'QUAD Maritime Domain Awareness (IPMDA) & Free, Open Indo-Pacific',
    headlineHi: 'क्वाड समुद्री क्षेत्र जागरूकता (IPMDA) एवं मुक्त हिंद-प्रशांत',
    summaryEn: [
      'The Quadrilateral Security Dialogue (QUAD — India, USA, Japan, Australia) focuses on practical public goods: maritime safety, resilient supply chains, emerging tech, and humanitarian disaster relief.',
      'The Indo-Pacific Partnership for Maritime Domain Awareness (IPMDA) pools commercial satellite data to help partner nations track dark shipping, illegal fishing, and maritime hazards across the Indian Ocean and Pacific.',
      'India balances QUAD cooperation with strategic autonomy, retaining independent engagement across BRICS, SCO, and the Global South.',
    ],
    summaryHi: [
      'क्वाड (QUAD — भारत, अमेरिका, जापान, ऑस्ट्रेलिया) समुद्री सुरक्षा, सशक्त आपूर्ति श्रृंखला, उभरती तकनीक और आपदा राहत जैसे व्यावहारिक सार्वजनिक हितों पर केंद्रित है।',
      'IPMDA पहल हिंद महासागर और प्रशांत क्षेत्र के सहयोगी देशों को उपग्रह डेटा के माध्यम से अवैध मछली पकड़ने और अज्ञात जहाज़ों (डार्क शिपिंग) की निगरानी में मदद करती है।',
      'भारत अपनी रणनीतिक स्वायत्तता बनाए रखते हुए क्वाड के साथ-साथ ब्रिक्स (BRICS), एससीओ (SCO) और ग्लोबल साउथ में भी स्वतंत्र सहभागिता रखता है।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper II (International Relations)',
      upscTopic: 'Regional Groupings (QUAD, ASEAN, BRICS), Maritime Security & Strategic Autonomy',
      sscTopic: 'Static GK: QUAD Members, Indo-Pacific Chokepoints, Malabar Exercise',
      ncertLink: 'Class 12 Political Science — Contemporary South Asia & International Organisations',
      keyRefs: ['QUAD (4 Nations)', 'UNCLOS 1982', 'Malabar Exercise', 'Strait of Malacca'],
    },
    mcqs: [
      {
        id: 'ca-ir-01-q1',
        examTag: 'SSC CGL',
        promptEn: 'Which four countries form the Quadrilateral Security Dialogue (QUAD)?',
        promptHi: 'निम्नलिखित में से कौन-से चार देश क्वाड (QUAD) समूह का निर्माण करते हैं?',
        optionsEn: [
          'India, UK, France, Australia',
          'India, USA, Japan, Australia',
          'India, USA, South Korea, Singapore',
          'India, Japan, Russia, Vietnam',
        ],
        optionsHi: [
          'भारत, ब्रिटेन, फ्रांस, ऑस्ट्रेलिया',
          'भारत, अमेरिका, जापान, ऑस्ट्रेलिया',
          'भारत, अमेरिका, दक्षिण कोरिया, सिंगापुर',
          'भारत, जापान, रूस, वियतनाम',
        ],
        correctIndex: 1,
        explanationEn: 'QUAD comprises India, the United States, Japan, and Australia.',
        explanationHi: 'क्वाड में भारत, संयुक्त राज्य अमेरिका, जापान और ऑस्ट्रेलिया शामिल हैं।',
      },
      {
        id: 'ca-ir-01-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'What is the primary objective of the Indo-Pacific Partnership for Maritime Domain Awareness (IPMDA)?',
        promptHi: 'इंडो-पैसिफिक पार्टनरशिप फॉर मैरीटाइम डोमेन अवेयरनेस (IPMDA) का मुख्य उद्देश्य क्या है?',
        optionsEn: [
          'Creating a single unified military command with mandatory treaty defense',
          'Providing near-real-time satellite tracking against illegal fishing and dark shipping',
          'Replacing the United Nations Security Council veto system',
          'Establishing a common Indo-Pacific paper currency',
        ],
        optionsHi: [
          'अनिवार्य रक्षा संधि के साथ एकीकृत सैन्य कमान बनाना',
          'अवैध मछली पकड़ने और डार्क शिपिंग के विरुद्ध रियल-टाइम उपग्रह निगरानी प्रदान करना',
          'संयुक्त राष्ट्र सुरक्षा परिषद के वीटो को समाप्त करना',
          'एक साझा हिंद-प्रशांत मुद्रा लागू करना',
        ],
        correctIndex: 1,
        explanationEn: 'IPMDA focuses on transparent maritime tracking and disaster awareness — NOT a NATO-style collective defense pact.',
        explanationHi: 'IPMDA समुद्री पारदर्शिता और अवैध गतिविधियों की रोकथाम पर केंद्रित है, यह कोई सैन्य संधि गठबंधन नहीं है।',
      },
      {
        id: 'ca-ir-01-q3',
        examTag: 'CUET / State PSC',
        promptEn: 'Which international treaty serves as the primary legal framework governing freedom of navigation and Exclusive Economic Zones (EEZ)?',
        promptHi: 'नौवहन की स्वतंत्रता और अनन्य आर्थिक क्षेत्र (EEZ) को नियंत्रित करने वाला प्रमुख अंतरराष्ट्रीय कानूनी ढाँचा कौन-सा है?',
        optionsEn: ['Kyoto Protocol', 'UNCLOS (1982)', 'Basel Convention', 'Bretton Woods Agreement'],
        optionsHi: ['क्योटो प्रोटोकॉल', 'UNCLOS (1982)', 'बेसल कन्वेंशन', 'ब्रेटन वुड्स समझौता'],
        correctIndex: 1,
        explanationEn: 'The UN Convention on the Law of the Sea (UNCLOS) defines territorial seas (12 nm) and EEZs (200 nm).',
        explanationHi: 'समुद्री कानून पर संयुक्त राष्ट्र अभिसमय (UNCLOS) क्षेत्रीय समुद्र (12 समुद्री मील) और EEZ (200 समुद्री मील) तय करता है।',
      },
    ],
  },
  {
    id: 'ca-ir-02',
    dateLabel: 'Daily Briefing · Global Connectivity',
    category: 'International Relations',
    sourceLabel: 'MEA / Economic Diplomacy',
    headlineEn: 'India–Middle East–Europe Economic Corridor (IMEC) & Global Trade Resilience',
    headlineHi: 'भारत–मध्य पूर्व–यूरोप आर्थिक गलियारा (IMEC) एवं वैश्विक व्यापार लचीलापन',
    summaryEn: [
      'Announced alongside the G20 New Delhi Summit, IMEC aims to integrate ship-to-rail transit linking India’s western ports through the UAE, Saudi Arabia, Jordan, and Israel toward European ports.',
      'Beyond container freight, the corridor envisions clean hydrogen pipelines, undersea digital fibre cables, and power grid links enhancing energy security and trade diversification.',
      'Strategic corridors such as IMEC and INSTC (International North-South Transport Corridor) reduce over-reliance on single maritime chokepoints like the Suez Canal.',
    ],
    summaryHi: [
      'G20 नई दिल्ली शिखर सम्मेलन के दौरान घोषित IMEC गलियारे का लक्ष्य भारत के पश्चिमी बंदरगाहों को यूएई, सऊदी अरब, जॉर्डन और इज़राइल के माध्यम से यूरोप से शिप-टू-रेल नेटवर्क द्वारा जोड़ना है।',
      'कंटेनर व्यापार के अतिरिक्त इसमें स्वच्छ हाइड्रोजन पाइपलाइन, समुद्र के नीचे डिजिटल फाइबर केबल और बिजली ग्रिड लिंक की भी परिकल्पना है।',
      'IMEC और INSTC (अंतरराष्ट्रीय उत्तर-दक्षिण परिवहन गलियारा) जैसे मार्ग स्वेज़ नहर जैसे एकल समुद्री अवरोधक बिंदुओं पर अत्यधिक निर्भरता कम करते हैं।',
    ],
    syllabusLink: {
      upscGs: 'GS Paper II (IR) & GS Paper III (Infrastructure)',
      upscTopic: 'Connectivity Diplomacy, G20 Outcomes, Strategic Chokepoints & West Asia',
      sscTopic: 'Geography / Current Affairs: Ports, Canals (Suez/Hormuz/Bab-el-Mandeb), IMEC',
      ncertLink: 'Class 12 Geography — Transport and Communication & International Trade',
      keyRefs: ['IMEC', 'G20 New Delhi', 'INSTC', 'Suez & Bab-el-Mandeb'],
    },
    mcqs: [
      {
        id: 'ca-ir-02-q1',
        examTag: 'UPSC Prelims',
        promptEn: 'Which transport architecture best characterizes the proposed India–Middle East–Europe Economic Corridor (IMEC)?',
        promptHi: 'प्रस्तावित भारत–मध्य पूर्व–यूरोप आर्थिक गलियारे (IMEC) की परिवहन संरचना किस प्रकार की है?',
        optionsEn: [
          'Solely an inland road highway passing through Central Asia',
          'A multi-modal ship-to-rail transit network with digital and clean-energy links',
          'A direct submarine tunnel between Mumbai and Marseille',
          'An exclusively air-cargo corridor without port terminals',
        ],
        optionsHi: [
          'केवल मध्य एशिया से गुजरने वाला स्थलीय राजमार्ग',
          'डिजिटल और स्वच्छ-ऊर्जा लिंक युक्त बहु-मॉडल शिप-टू-रेल ट्रांजिट नेटवर्क',
          'मुंबई और मार्सिले के बीच सीधी पनडुब्बी सुरंग',
          'बिना बंदरगाह टर्मिनलों का केवल हवाई कार्गो मार्ग',
        ],
        correctIndex: 1,
        explanationEn: 'IMEC combines maritime east/north legs with a middle-east rail corridor alongside fibre cables, hydrogen, and grid linkages.',
        explanationHi: 'IMEC समुद्री मार्गों को मध्य पूर्व के रेल नेटवर्क तथा फाइबर केबल, हाइड्रोजन व ऊर्जा ग्रिड लिंक के साथ जोड़ता है।',
      },
      {
        id: 'ca-ir-02-q2',
        examTag: 'UPSC Prelims',
        promptEn: 'Which narrow maritime strait connects the Red Sea to the Gulf of Aden and frequently impacts India–Europe shipping?',
        promptHi: 'कौन-सा संकीर्ण समुद्री जलडमरूमध्य लाल सागर को अदन की खाड़ी से जोड़ता है और भारत–यूरोप व्यापार को प्रभावित करता है?',
        optionsEn: ['Strait of Malacca', 'Bab-el-Mandeb', 'Bering Strait', 'Palk Strait'],
        optionsHi: ['मलक्का जलडमरूमध्य', 'बाब-अल-मंदेब', 'बेरिंग जलडमरूमध्य', 'पाक जलडमरूमध्य'],
        correctIndex: 1,
        explanationEn: 'Bab-el-Mandeb links the Red Sea and Gulf of Aden — a vital southern gateway to the Suez Canal.',
        explanationHi: 'बाब-अल-मंदेब लाल सागर और अदन की खाड़ी को जोड़ता है तथा स्वेज़ नहर का प्रमुख दक्षिणी द्वार है।',
      },
      {
        id: 'ca-ir-02-q3',
        examTag: 'SSC CGL',
        promptEn: 'During which major summit was the MoU for the India–Middle East–Europe Economic Corridor (IMEC) announced?',
        promptHi: 'भारत–मध्य पूर्व–यूरोप आर्थिक गलियारे (IMEC) का समझौता ज्ञापन किस प्रमुख शिखर सम्मेलन के दौरान घोषित हुआ था?',
        optionsEn: ['G7 Hiroshima Summit', 'G20 New Delhi Summit (2023)', 'COP28 Dubai Summit', 'BRICS Johannesburg Summit'],
        optionsHi: ['G7 हिरोशिमा शिखर सम्मेलन', 'G20 नई दिल्ली शिखर सम्मेलन (2023)', 'COP28 दुबई शिखर सम्मेलन', 'BRICS जोहान्सबर्ग शिखर सम्मेलन'],
        correctIndex: 1,
        explanationEn: 'IMEC was formally unveiled on the sidelines of the G20 New Delhi Summit in September 2023.',
        explanationHi: 'सितंबर 2023 में नई दिल्ली G20 शिखर सम्मेलन के दौरान IMEC की घोषणा की गई थी।',
      },
    ],
  },
];
