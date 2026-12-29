import { UniversalChapter } from '@/types/universalChapter';

export const SSC_QUANT_PERCENT_CHAPTER: UniversalChapter = {
  id: 'univ_ssc_quant_percent',
  exam: 'SSC',
  stageOrClass: 'CGL & CHSL (Tier I & II)',
  subject: 'Quantitative Aptitude',
  subjectHi: 'संख्यात्मक अभिरुचि (गणित)',
  chapterTitle: {
    en: 'Percentage, Profit–Loss & Successive Discounts',
    hi: 'प्रतिशत, लाभ-हानि एवं क्रमिक छूट',
  },
  chapterNumber: 1,
  markingScheme: { positive: 2, negative: 0.5, label: '+2 / −0.50 (SSC Tier I)' },
  overview: {
    hook: [
      {
        en: 'One single percentage-to-fraction ratio table unlocks 35% of all SSC arithmetic — Profit–Loss, SI/CI, Mixtures, and DI combined.',
        hi: 'एकमात्र प्रतिशत-से-भिन्न तालिका SSC के 35% अंकगणित — लाभ-हानि, ब्याज, मिश्रण और DI को सरल बनाती है।',
      },
      {
        en: 'Replace slow decimal multiplications with column-ratio multipliers to finish Tier I arithmetic under 20 seconds per question.',
        hi: 'धीमे दशमलव गुणन को छोड़कर अनुपात गुणकों से प्रत्येक प्रश्न 20 सेकंड के भीतर हल करें।',
      },
      {
        en: 'High-frequency SSC traps include dishonest-weight profit, free-item discount, and constant-expenditure consumption shifts.',
        hi: 'बेईमान बाट लाभ, मुफ्त वस्तु छूट और स्थिर व्यय खपत परिवर्तन SSC के सर्वाधिक पूछे जाने वाले पैटर्न हैं।',
      },
    ],
    weightageSummary: {
      en: 'Directly accounts for 4–6 questions in SSC CGL/CHSL Tier I and 6–8 questions in Tier II (including DI calculations).',
      hi: 'SSC CGL/CHSL टियर-I में 4–6 प्रश्न और टियर-II में 6–8 प्रश्न सीधे इस अध्याय से आते हैं।',
    },
    weightageTrend: [
      { year: '2022', questionsOrMarks: 5 },
      { year: '2023', questionsOrMarks: 6 },
      { year: '2024', questionsOrMarks: 5 },
      { year: '2025', questionsOrMarks: 6 },
      { year: '2026', questionsOrMarks: 6 },
    ],
    prerequisites: [
      { en: 'Basic fractions & reciprocals 1/2 to 1/16', hi: 'मौलिक भिन्न मान 1/2 से 1/16' },
      { en: 'Ratio multiplication & cross cancellation', hi: 'अनुपात गुणा एवं सरलता से काटना' },
    ],
  },
  mindmap: {
    root: { en: 'Percentage & Profit–Loss', hi: 'प्रतिशत व लाभ-हानि' },
    branches: [
      {
        id: 's1',
        color: '#4F46E5',
        label: { en: 'Fraction Shortcuts', hi: 'भिन्न शॉर्टकट' },
        children: [
          { id: 's1a', label: { en: '1/6 = 16⅔%  |  1/7 = 14²/₇%', hi: '1/6 = 16⅔%  |  1/7 = 14²/₇%' } },
          { id: 's1b', label: { en: '1/8 = 12.5%  |  1/9 = 11.11%', hi: '1/8 = 12.5%  |  1/9 = 11.11%' } },
          { id: 's1c', label: { en: 'Price–Consumption Inverse', hi: 'मूल्य–खपत व्युत्क्रम' } },
        ],
      },
      {
        id: 's2',
        color: '#10B981',
        label: { en: 'Successive Change', hi: 'क्रमिक परिवर्तन' },
        children: [
          { id: 's2a', label: { en: 'a + b + ab/100', hi: 'a + b + ab/100' } },
          { id: 's2b', label: { en: 'Column Ratio Method', hi: 'स्तंभ अनुपात विधि' } },
          { id: 's2c', label: { en: '±x% = x²/100 Loss', hi: '±x% = x²/100 हानि' } },
        ],
      },
      {
        id: 's3',
        color: '#F59E0B',
        label: { en: 'Discounts & MP', hi: 'छूट एवं अंकित मूल्य' },
        children: [
          { id: 's3a', label: { en: 'CP/MP = (100−d)/(100+p)', hi: 'CP/MP = (100−d)/(100+p)' } },
          { id: 's3b', label: { en: 'Free/(Paid+Free) Rule', hi: 'मुफ्त/(खरीदी+मुफ्त)' } },
        ],
      },
      {
        id: 's4',
        color: '#0EA5E9',
        label: { en: 'False Weight Dealer', hi: 'बेईमान दुकानदार' },
        children: [
          { id: 's4a', label: { en: 'Gain = (W−w)/w × 100', hi: 'लाभ = (W−w)/w × 100' } },
          { id: 's4b', label: { en: '200g Saved on 800g = 25%', hi: '800g पर 200g बचत = 25%' } },
        ],
      },
    ],
  },
  smartNotes: {
    detailedCards: [
      {
        id: 'sc-c1',
        tag: { en: 'Speed Secret', hi: 'स्पीड ट्रिक' },
        heading: { en: 'CP : MP Golden Ratio Formula', hi: 'CP : MP स्वर्णिम अनुपात सूत्र' },
        body: {
          en: 'Whenever a question gives both discount percentage (d%) on Marked Price and desired profit percentage (p%) on Cost Price, skip assuming values and write the ratio directly.',
          hi: 'जब प्रश्न में छूट % (d%) और लाभ % (p%) दोनों दिए हों, तो CP = 100 मानने के बजाय सीधे अनुपात सूत्र लिखें।',
        },
        equation: '$$\\frac{CP}{MP} = \\frac{100 - d}{100 + p}$$',
        example: {
          en: '20% discount still earns 25% profit: CP/MP = 80/125 = 16/25.',
          hi: '20% छूट के बाद भी 25% लाभ: CP/MP = 80/125 = 16/25।',
        },
      },
      {
        id: 'sc-c2',
        tag: { en: 'High Frequency', hi: 'बार-बार आने वाला' },
        heading: { en: 'Dishonest Dealer False Weight Formula', hi: 'बेईमान दुकानदार कम वज़न सूत्र' },
        body: {
          en: 'A trader claiming to sell at Cost Price while weighing w grams instead of W grams always earns profit strictly on the w grams actually handed over — never on W.',
          hi: 'क्रय मूल्य पर बेचने का दावा कर W के बजाय w ग्राम देने वाले दुकानदार का लाभ हमेशा दिए गए वज़न w पर गिना जाता है।',
        },
        equation: '$$\\text{Profit \\%} = \\frac{W - w}{w} \\times 100$$',
        example: {
          en: 'Using 800 g instead of 1000 g yields (200/800) × 100 = 25% profit (NOT 20%).',
          hi: '1000 ग्रा की जगह 800 ग्रा देने पर (200/800)×100 = 25% लाभ (20% नहीं)।',
        },
      },
      {
        id: 'sc-c3',
        tag: { en: '10-Second Rule', hi: '10-सेकंड नियम' },
        heading: { en: 'Free-Item Scheme & Constant Spend', hi: 'मुफ्त वस्तु छूट एवं स्थिर व्यय' },
        body: {
          en: 'Discount percentage on “Buy X, Get Y Free” uses total items (X + Y) as denominator. If price rises by r%, reduce consumption by r/(100+r) × 100% to keep total spend unchanged.',
          hi: '“X खरीदें, Y मुफ्त” में छूट का हर (X+Y) होता है। मूल्य r% बढ़े तो खर्च स्थिर रखने को खपत r/(100+r)×100% घटाएँ।',
        },
        equation: '$$\\text{Free Scheme Disc \\%} = \\frac{Y}{X + Y} \\times 100$$',
        example: {
          en: '“Buy 4 Get 1 Free” → 1/5 × 100 = 20% discount.',
          hi: '“4 खरीदें 1 मुफ्त” → 1/5 × 100 = 20% छूट।',
        },
      },
    ],
    onePageSheet: {
      formulas: [
        { label: { en: 'Successive % Change', hi: 'क्रमिक % परिवर्तन' }, expr: '$a + b + \\frac{ab}{100}$' },
        { label: { en: 'Single Equivalent Discount', hi: 'एकल समतुल्य छूट' }, expr: '$d_1 + d_2 - \\frac{d_1 d_2}{100}$' },
        { label: { en: 'Equal +% & −% (same base)', hi: 'समान +% व −%' }, expr: 'Always Loss $= \\frac{x^2}{100}\\%$' },
        { label: { en: 'CP / MP Direct Ratio', hi: 'CP / MP सीधा अनुपात' }, expr: '$\\frac{100 - d}{100 + p}$' },
      ],
      exceptionsOrTraps: [
        { en: 'Never calculate Profit % on Selling Price unless the question explicitly specifies “on SP”.', hi: 'प्रश्न में स्पष्ट कहे बिना कभी विक्रय मूल्य (SP) पर लाभ % न निकालें।' },
        { en: 'For two successive discounts 20% & 30%, net discount is 44% — NEVER 50%.', hi: '20% व 30% की क्रमिक छूट 44% होती है — कभी 50% नहीं।' },
      ],
      datesOrConstants: [
        { en: '1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%', hi: '1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%' },
      ],
      comparisonHeaders: [
        { en: 'Scenario', hi: 'स्थिति' },
        { en: 'Wrong Shortcut', hi: 'गलत तरीका' },
        { en: 'Correct Formula', hi: 'सही सूत्र' },
      ],
      comparisonRows: [
        { label: { en: '800g for 1kg at CP', hi: '1kg की जगह 800g' }, colA: { en: '200/1000 = 20%', hi: '200/1000 = 20%' }, colB: { en: '200/800 = 25%', hi: '200/800 = 25%' } },
        { label: { en: 'Buy 3 Get 1 Free', hi: '3 खरीदें 1 मुफ्त' }, colA: { en: '1/3 = 33.33%', hi: '1/3 = 33.33%' }, colB: { en: '1/4 = 25%', hi: '1/4 = 25%' } },
      ],
    },
  },
  flashcards: [
    { id: 'sc-fc-1', tag: { en: 'Fraction', hi: 'भिन्न' }, front: { en: 'Exact fraction for 14²/₇%?', hi: '14²/₇% का सटीक भिन्न मान?' }, back: { en: '1 / 7', hi: '1 / 7' } },
    { id: 'sc-fc-2', tag: { en: 'Discount', hi: 'छूट' }, front: { en: 'Single equivalent discount for 20% & 10%?', hi: '20% व 10% की एकल समतुल्य छूट?' }, back: { en: '20 + 10 − (20×10)/100 = 28%', hi: '20 + 10 − 2 = 28%' } },
    { id: 'sc-fc-3', tag: { en: 'Trap', hi: 'ट्रैप' }, front: { en: '25% gain on CP equals what % gain on SP?', hi: 'CP पर 25% लाभ = SP पर कितना % लाभ?' }, back: { en: '25/125 × 100 = 20% on SP.', hi: '25/125 × 100 = 20%।' } },
    { id: 'sc-fc-4', tag: { en: 'Ratio', hi: 'अनुपात' }, front: { en: 'Price rises 25%. Cut consumption by what %?', hi: 'मूल्य 25% बढ़ा। खपत कितने % कम करें?' }, back: { en: '25/125 × 100 = 20%', hi: '25/125 × 100 = 20%' } },
  ],
  pyqs: [
    {
      id: 'sc-pyq-1',
      examTag: 'SSC CGL 2024',
      year: 2024,
      question: {
        en: 'Two successive discounts of 20% and 15% are equivalent to a single discount of:',
        hi: '20% और 15% की दो क्रमिक छूट किस एकल छूट के बराबर हैं?',
      },
      options: [{ en: '35%', hi: '35%' }, { en: '32%', hi: '32%' }, { en: '30%', hi: '30%' }, { en: '33%', hi: '33%' }],
      correctIndex: 1,
      solution: {
        en: 'Net Discount = 20 + 15 − (20 × 15)/100 = 35 − 3 = 32%.',
        hi: 'समतुल्य छूट = 20 + 15 − (20×15)/100 = 35 − 3 = 32%।',
      },
      distractorNote: {
        en: '35% simply adds the discounts ignoring the compounding overlap; 30% and 33% miscalculate ab/100.',
        hi: '35% में ab/100 घटाना छूटा है; 30% व 33% गणना त्रुटियाँ हैं।',
      },
    },
    {
      id: 'sc-pyq-2',
      examTag: 'SSC CHSL 2023',
      year: 2023,
      question: {
        en: 'A trader uses a 900 g weight for 1 kg while selling at cost price. What is his gain %?',
        hi: 'क्रय मूल्य पर बेचते समय दुकानदार 1 किग्रा के बजाय 900 ग्राम बाट प्रयोग करता है। लाभ %?',
      },
      options: [{ en: '10%', hi: '10%' }, { en: '11¹/₉%', hi: '11¹/₉%' }, { en: '9¹/₁₁%', hi: '9¹/₁₁%' }, { en: '12.5%', hi: '12.5%' }],
      correctIndex: 1,
      solution: {
        en: 'Gain % = [(1000 − 900) / 900] × 100 = 100 / 9 = 11¹/₉%.',
        hi: 'लाभ % = (100 / 900) × 100 = 11¹/₉%।',
      },
      distractorNote: {
        en: '10% divides by 1000 g wrongly; 9¹/₁₁% divides by 1100 g.',
        hi: '10% गलती से 1000 ग्रा से भाग देता है; 9¹/₁₁% में हर 1100 मान लिया गया है।',
      },
    },
  ],
  quiz: [
    { id: 'sq1', difficulty: 'Easy', topicTag: { en: 'Fraction', hi: 'भिन्न' }, question: { en: 'What is 16⅔% of 360?', hi: '360 का 16⅔% क्या है?' }, options: [{ en: '48', hi: '48' }, { en: '60', hi: '60' }, { en: '72', hi: '72' }, { en: '54', hi: '54' }], correctIndex: 1, explanation: { en: '16⅔% = 1/6, so 360/6 = 60.', hi: '16⅔% = 1/6, अतः 360/6 = 60।' } },
    { id: 'sq2', difficulty: 'Easy', topicTag: { en: 'Loss', hi: 'हानि' }, question: { en: 'Price increased 10% then decreased 10%. Net change?', hi: 'मूल्य 10% बढ़कर 10% घटा। शुद्ध परिवर्तन?' }, options: [{ en: '0%', hi: '0%' }, { en: '1% Gain', hi: '1% लाभ' }, { en: '1% Loss', hi: '1% हानि' }, { en: '2% Loss', hi: '2% हानि' }], correctIndex: 2, explanation: { en: '−x²/100 = −100/100 = −1% (1% loss).', hi: '−10²/100 = −1% हानि।' } },
    { id: 'sq3', difficulty: 'Medium', topicTag: { en: 'CP/MP', hi: 'CP/MP' }, question: { en: 'Goods marked 40% above CP with 25% discount give profit:', hi: 'CP से 40% अधिक अंकित कर 25% छूट पर लाभ:' }, options: [{ en: '5%', hi: '5%' }, { en: '10%', hi: '10%' }, { en: '15%', hi: '15%' }, { en: '2.5%', hi: '2.5%' }], correctIndex: 0, explanation: { en: '+40 − 25 − (40×25)/100 = 15 − 10 = +5%.', hi: '15 − 10 = +5% लाभ।' } },
    { id: 'sq4', difficulty: 'Easy', topicTag: { en: 'Free Offer', hi: 'मुफ्त ऑफर' }, question: { en: '“Buy 4 Get 1 Free” discount % is:', hi: '“4 खरीदें 1 मुफ्त” छूट % है:' }, options: [{ en: '25%', hi: '25%' }, { en: '20%', hi: '20%' }, { en: '16.67%', hi: '16.67%' }, { en: '30%', hi: '30%' }], correctIndex: 1, explanation: { en: '1 / (4 + 1) × 100 = 20%.', hi: '1/5 × 100 = 20%।' } },
    { id: 'sq5', difficulty: 'Medium', topicTag: { en: 'Consumption', hi: 'खपत' }, question: { en: 'If petrol rises 25%, cut usage by __ to keep budget same:', hi: 'पेट्रोल 25% बढ़ने पर बजट स्थिर रखने को खपत घटाएँ:' }, options: [{ en: '25%', hi: '25%' }, { en: '20%', hi: '20%' }, { en: '15%', hi: '15%' }, { en: '16.67%', hi: '16.67%' }], correctIndex: 1, explanation: { en: '25/(100+25)×100 = 20%.', hi: '25/125 × 100 = 20%।' } },
    { id: 'sq6', difficulty: 'Medium', topicTag: { en: 'Profit', hi: 'लाभ' }, question: { en: 'If CP of 15 pens equals SP of 12 pens, profit % is:', hi: '15 पेन का CP = 12 पेन का SP, तो लाभ %?' }, options: [{ en: '20%', hi: '20%' }, { en: '25%', hi: '25%' }, { en: '30%', hi: '30%' }, { en: '15%', hi: '15%' }], correctIndex: 1, explanation: { en: 'Profit % = (15−12)/12 × 100 = 3/12 × 100 = 25%.', hi: '3/12 × 100 = 25%।' } },
    { id: 'sq7', difficulty: 'Easy', topicTag: { en: 'Fraction', hi: 'भिन्न' }, question: { en: '12.5% of 640 equals:', hi: '640 का 12.5% क्या है?' }, options: [{ en: '64', hi: '64' }, { en: '72', hi: '72' }, { en: '80', hi: '80' }, { en: '96', hi: '96' }], correctIndex: 2, explanation: { en: '12.5% = 1/8, so 640/8 = 80.', hi: '640 / 8 = 80।' } },
    { id: 'sq8', difficulty: 'Hard', topicTag: { en: 'False Weight', hi: 'कम वज़न' }, question: { en: 'Using 750 g for 1 kg at CP gives profit %:', hi: '1 kg की जगह 750 g देने पर लाभ %?' }, options: [{ en: '25%', hi: '25%' }, { en: '33⅓%', hi: '33⅓%' }, { en: '30%', hi: '30%' }, { en: '20%', hi: '20%' }], correctIndex: 1, explanation: { en: '(250/750)×100 = 33⅓%.', hi: '250/750 × 100 = 33⅓%।' } },
    { id: 'sq9', difficulty: 'Medium', topicTag: { en: 'Discount', hi: 'छूट' }, question: { en: 'Equivalent single discount of 10%, 20% and 50%:', hi: '10%, 20% व 50% की एकल छूट:' }, options: [{ en: '80%', hi: '80%' }, { en: '64%', hi: '64%' }, { en: '60%', hi: '60%' }, { en: '68%', hi: '68%' }], correctIndex: 1, explanation: { en: 'Remaining price = 0.9 × 0.8 × 0.5 = 0.36 → Discount = 64%.', hi: 'शेष मूल्य = 36% → छूट = 64%।' } },
    { id: 'sq10', difficulty: 'Easy', topicTag: { en: 'SP/CP', hi: 'विक्रय/क्रय' }, question: { en: 'Item bought for ₹400 sold at 15% profit. SP = ?', hi: '₹400 की वस्तु 15% लाभ पर बेची। SP = ?' }, options: [{ en: '₹440', hi: '₹440' }, { en: '₹450', hi: '₹450' }, { en: '₹460', hi: '₹460' }, { en: '₹475', hi: '₹475' }], correctIndex: 2, explanation: { en: '15% of 400 = 60, so SP = ₹460.', hi: '400 + 60 = ₹460।' } },
    { id: 'sq11', difficulty: 'Medium', topicTag: { en: 'Reverse %', hi: 'उल्टा %' }, question: { en: 'A is 25% more than B. B is how much % less than A?', hi: 'A, B से 25% अधिक है। B, A से कितना % कम है?' }, options: [{ en: '25%', hi: '25%' }, { en: '20%', hi: '20%' }, { en: '16.67%', hi: '16.67%' }, { en: '30%', hi: '30%' }], correctIndex: 1, explanation: { en: 'If B=4, A=5 → (1/5)×100 = 20%.', hi: '1/5 × 100 = 20% कम।' } },
    { id: 'sq12', difficulty: 'Hard', topicTag: { en: 'MP', hi: 'अंकित मूल्य' }, question: { en: 'After 20% discount an item sells for ₹480. MP is:', hi: '20% छूट के बाद SP = ₹480। MP?' }, options: [{ en: '₹576', hi: '₹576' }, { en: '₹600', hi: '₹600' }, { en: '₹560', hi: '₹560' }, { en: '₹620', hi: '₹620' }], correctIndex: 1, explanation: { en: '80% of MP = 480 ⇒ MP = 480/0.8 = ₹600.', hi: '480 / 0.8 = ₹600।' } },
    { id: 'sq13', difficulty: 'Medium', topicTag: { en: 'Equal SP', hi: 'समान SP' }, question: { en: 'Two TVs sold at ₹12,000 each: one +20%, one −20%. Overall?', hi: 'समान SP पर एक +20% व एक −20%। कुल?' }, options: [{ en: 'No profit no loss', hi: 'न लाभ न हानि' }, { en: '4% Loss', hi: '4% हानि' }, { en: '4% Profit', hi: '4% लाभ' }, { en: '2% Loss', hi: '2% हानि' }], correctIndex: 1, explanation: { en: 'Equal SP with ±x% ALWAYS gives x²/100 = 4% net loss.', hi: '20²/100 = 4% शुद्ध हानि।' } },
    { id: 'sq14', difficulty: 'Easy', topicTag: { en: 'Ratio', hi: 'अनुपात' }, question: { en: 'Ratio 3:4 expressed as percentage is:', hi: '3:4 अनुपात का प्रतिशत मान है:' }, options: [{ en: '60%', hi: '60%' }, { en: '70%', hi: '70%' }, { en: '75%', hi: '75%' }, { en: '80%', hi: '80%' }], correctIndex: 2, explanation: { en: '(3/4)×100 = 75%.', hi: '3/4 × 100 = 75%।' } },
    { id: 'sq15', difficulty: 'Hard', topicTag: { en: 'Profit', hi: 'लाभ' }, question: { en: 'Selling at ₹720 gives 20% profit. For 30% profit, SP should be:', hi: '₹720 पर 20% लाभ। 30% लाभ के लिए SP?' }, options: [{ en: '₹760', hi: '₹760' }, { en: '₹780', hi: '₹780' }, { en: '₹800', hi: '₹800' }, { en: '₹792', hi: '₹792' }], correctIndex: 1, explanation: { en: '120% = 720 ⇒ 1% = 6 ⇒ 130% = 130 × 6 = ₹780.', hi: '1% = ₹6 ⇒ 130% = ₹780।' } },
  ],
  highYield: [
    {
      id: 'sc-hy-1',
      format: 'Shortcut Trick',
      prompt: {
        en: 'Multiply any price change column directly: +12.5% (8→9), +11.11% (9→10), −20% (5→4). Find overall % change!',
        hi: 'स्तंभ गुणन से हल करें: +12.5% (8→9), +11.11% (9→10), −20% (5→4)। कुल % परिवर्तन?',
      },
      answer: {
        en: 'Cancel 9 with 9 across columns → Initial 8×5 = 40, Final 10×4 = 40 → 0% Net Change in 3 seconds!',
        hi: '9 से 9 काटें → प्रारंभिक 8×5 = 40, अंतिम 10×4 = 40 → 0% परिवर्तन!',
      },
      keyTakeaway: {
        en: 'Cross-cancel diagonally before multiplying for lightning-fast Tier II Quant.',
        hi: 'गुणा से पहले तिर्यक काटने से समय आधा हो जाता है।',
      },
    },
  ],
  source: 'preloaded',
  updatedAtIso: '2026-12-29T00:00:00.000Z',
};

export const NEET_BIO_HUMAN_REPRO_CHAPTER: UniversalChapter = {
  id: 'univ_neet_bio_human_repro',
  exam: 'NEET',
  stageOrClass: 'Class 12 Biology',
  subject: 'Biology',
  subjectHi: 'जीव विज्ञान',
  chapterTitle: {
    en: 'Human Reproduction',
    hi: 'मानव जनन',
  },
  chapterNumber: 2,
  markingScheme: { positive: 4, negative: 1, label: '+4 / −1 (NEET UG)' },
  overview: {
    hook: [
      {
        en: 'Human Reproduction consistently yields 3–5 direct, high-scoring NCERT line-based questions in NEET UG every single year.',
        hi: 'मानव जनन से हर वर्ष NEET UG में 3–5 सीधे NCERT पंक्ति-आधारित और उच्च अंक दिलाने वाले प्रश्न आते हैं।',
      },
      {
        en: 'Master hormonal surges (LH peak → Ovulation), ploidy levels (2n vs n), sperm parts, and placental hormones to avoid negative marks.',
        hi: 'हार्मोन उछाल (LH पीक → अंडोत्सर्ग), गुणितता (2n बनाम n), शुक्राणु भाग और अपरा हार्मोन याद कर ऋणात्मक अंकों से बचें।',
      },
      {
        en: 'Exact timing (Day 14 LH surge, Day 7 implantation, 280-day gestation) forms the backbone of Assertion–Reason traps.',
        hi: 'सटीक समय (14वाँ दिन LH उछाल, 7वाँ दिन अंतर्रोपण) कथन-कारण प्रश्नों का मुख्य आधार है।',
      },
    ],
    weightageSummary: {
      en: 'Average 3–4 MCQs (12–16 marks) in NEET UG Biology every year + key Class 12 CBSE Board diagrams.',
      hi: 'NEET UG में प्रति वर्ष औसतन 3–4 MCQ (12–16 अंक) + CBSE बोर्ड के प्रमुख आरेख।',
    },
    weightageTrend: [
      { year: '2022', questionsOrMarks: 4 },
      { year: '2023', questionsOrMarks: 3 },
      { year: '2024', questionsOrMarks: 4 },
      { year: '2025', questionsOrMarks: 3 },
      { year: '2026', questionsOrMarks: 4 },
    ],
    prerequisites: [
      { en: 'Meiosis vs Mitosis ploidy (2n → n)', hi: 'अर्धसूत्री बनाम समसूत्री विभाजन (2n → n)' },
      { en: 'Pituitary–Gonadal endocrine axis', hi: 'पीयूष–जनन ग्रंथि हार्मोन अक्ष' },
    ],
  },
  mindmap: {
    root: { en: 'Human Reproduction', hi: 'मानव जनन' },
    branches: [
      {
        id: 'n1',
        color: '#4F46E5',
        label: { en: 'Male System & Sperms', hi: 'नर तंत्र व शुक्राणु' },
        children: [
          { id: 'n1a', label: { en: 'Sertoli Cells (Nutrition)', hi: 'सरटोली कोशिका (पोषण)' } },
          { id: 'n1b', label: { en: 'Leydig Cells (Androgens)', hi: 'लीडिग कोशिका (एंड्रोजन)' } },
          { id: 'n1c', label: { en: 'Acrosome: Enzymes', hi: 'एक्रोसोम: एंजाइम' } },
        ],
      },
      {
        id: 'n2',
        color: '#10B981',
        label: { en: 'Female & Oogenesis', hi: 'मादा तंत्र व अंडजनन' },
        children: [
          { id: 'n2a', label: { en: 'Ovary → Fallopian Ampulla', hi: 'अंडाशय → एम्पुला निषेचन' } },
          { id: 'n2b', label: { en: 'Secondary Oocyte (M-II)', hi: 'द्वितीयक अंडक (M-II)' } },
          { id: 'n2c', label: { en: 'Zona Pellucida (Polyspermy)', hi: 'ज़ोना पेलुसिडा सुरक्षा' } },
        ],
      },
      {
        id: 'n3',
        color: '#F59E0B',
        label: { en: 'Menstrual Hormones', hi: 'आर्तव चक्र हार्मोन' },
        children: [
          { id: 'n3a', label: { en: 'Day 14 LH Surge', hi: '14वाँ दिन LH उछाल' } },
          { id: 'n3b', label: { en: 'Corpus Luteum → Progesterone', hi: 'कॉर्पस ल्यूटियम → प्रोजेस्टेरोन' } },
          { id: 'n3c', label: { en: 'Endometrium Maintenance', hi: 'एंडोमेट्रियम संरक्षण' } },
        ],
      },
      {
        id: 'n4',
        color: '#0EA5E9',
        label: { en: 'Placenta & Embryo', hi: 'अपरा एवं भ्रूण' },
        children: [
          { id: 'n4a', label: { en: 'hCG, hPL, Relaxin', hi: 'hCG, hPL, रिलैक्सिन' } },
          { id: 'n4b', label: { en: 'Blastocyst Implantation', hi: 'ब्लास्टोसिस्ट अंतर्रोपण' } },
          { id: 'n4c', label: { en: 'Oxytocin → Parturition', hi: 'ऑक्सीटोसिन → प्रसव' } },
        ],
      },
    ],
  },
  smartNotes: {
    detailedCards: [
      {
        id: 'nb-c1',
        tag: { en: 'NCERT Exact', hi: 'NCERT सटीक' },
        heading: { en: 'Sertoli vs Leydig Cells & Gametogenesis Ploidy', hi: 'सरटोली बनाम लीडिग कोशिकाएँ एवं गुणितता' },
        body: {
          en: 'Inside seminiferous tubules, Sertoli (nurse) cells nourish developing germ cells. Outside in the interstitial space, Leydig cells secrete androgens (testosterone) stimulated by LH. Spermatogonia & Primary spermatocytes are diploid (2n); Secondary spermatocytes, Spermatids & Spermatozoa are haploid (n).',
          hi: 'शुक्रजनक नलिका के भीतर सरटोली कोशिकाएँ पोषण देती हैं। बाहर अंतराली स्थान में लीडिग कोशिकाएँ LH की प्रेरणा से एंड्रोजन स्रावित करती हैं। द्वितीयक शुक्रकोशिका व शुक्राणु अगुणित (n) होते हैं।',
        },
        example: {
          en: '1 Primary Spermatocyte (2n) → 4 Sperms (n); 1 Primary Oocyte (2n) → ONLY 1 Ovum (n) + polar bodies.',
          hi: '1 प्राथमिक शुक्रकोशिका → 4 शुक्राणु; 1 प्राथमिक अंडक → केवल 1 अंडाणु।',
        },
      },
      {
        id: 'nb-c2',
        tag: { en: 'High Yield', hi: 'सर्वाधिक महत्वपूर्ण' },
        heading: { en: 'LH Surge, Ovulation & Pregnancy Hormones', hi: 'LH उछाल, अंडोत्सर्ग एवं गर्भावस्था हार्मोन' },
        body: {
          en: 'Mid-cycle (around Day 14 of a 28-day cycle), LH peaks sharply (“LH Surge”), rupturing the Graafian follicle to release the secondary oocyte (arrested at Metaphase-II). Empty follicle turns into Corpus Luteum secreting Progesterone to maintain endometrium. Placenta exclusively produces hCG, hPL (and ovary produces Relaxin) during pregnancy.',
          hi: '28-दिवसीय चक्र के 14वें दिन LH उछाल ग्राफियन पुटिका को तोड़कर द्वितीयक अंडक मुक्त करता है। शेष पुटिका कॉर्पस ल्यूटियम बनकर प्रोजेस्टेरोन स्रावित करती है। गर्भावस्था में अपरा hCG व hPL स्रावित करता है।',
        },
        example: {
          en: 'Fetal ejection reflex triggers maternal posterior pituitary to release Oxytocin for uterine contractions during parturition.',
          hi: 'प्रसव के समय गर्भ उत्क्षेपण प्रतिवर्त से पीयूष ग्रंथि ऑक्सीटोसिन स्रावित करती है।',
        },
      },
    ],
    onePageSheet: {
      formulas: [
        { label: { en: 'Primary → Sperms', hi: 'प्राथमिक → शुक्राणु' }, expr: '1 Primary Spermatocyte (2n) → 4 Sperms (n)' },
        { label: { en: 'Primary → Ovum', hi: 'प्राथमिक → अंडाणु' }, expr: '1 Primary Oocyte (2n) → 1 Ovum (n)' },
        { label: { en: 'Scrotum Temp Drop', hi: 'वृषणकोष ताप कमी' }, expr: '2–2.5 °C below body temperature' },
      ],
      exceptionsOrTraps: [
        { en: 'Fertilization happens at the AMPULLARY region of the Fallopian tube — NOT the uterus.', hi: 'निषेचन डिंबवाहिनी नली के एम्पुला भाग में होता है — गर्भाशय में नहीं।' },
        { en: 'Relaxin is secreted by the OVARY in late pregnancy; hCG & hPL are ONLY produced by the placenta during pregnancy.', hi: 'रिलैक्सिन अंडाशय से तथा hCG/hPL केवल गर्भावस्था में अपरा से स्रावित होते हैं।' },
      ],
      datesOrConstants: [
        { en: 'Month 1: Heart formed  |  Month 2: Limbs & digits  |  Week 12: Major organs  |  Month 5: First movement & hair on head', hi: 'माह 1: हृदय | माह 2: अंग व अंगुलियाँ | 12 सप्ताह: प्रमुख अंग | माह 5: पहली गति व सिर के बाल' },
        { en: 'Sperm viability count rule (coitus): 60% normal shape/size; ≥40% of those vigorous motility.', hi: 'सामान्य प्रजनन हेतु: ≥60% सामान्य आकार, जिनमें ≥40% तीव्र गतिशील।' },
      ],
      comparisonHeaders: [
        { en: 'Feature', hi: 'विशेषता' },
        { en: 'Spermatogenesis', hi: 'शुक्राणुजनन' },
        { en: 'Oogenesis', hi: 'अंडजनन' },
      ],
      comparisonRows: [
        { label: { en: 'Onset', hi: 'प्रारंभ' }, colA: { en: 'At puberty', hi: 'यौवनारंभ पर' }, colB: { en: 'Embryonic life', hi: 'भ्रूणीय अवस्था में' } },
        { label: { en: 'Gametes per 2n cell', hi: 'प्रति 2n कोशिका युग्मक' }, colA: { en: '4 Spermatozoa', hi: '4 शुक्राणु' }, colB: { en: '1 Ovum', hi: '1 अंडाणु' } },
      ],
    },
  },
  flashcards: [
    { id: 'nb-fc-1', tag: { en: 'Cells', hi: 'कोशिका' }, front: { en: 'Which cells secrete Testosterone (Androgens)?', hi: 'टेस्टोस्टेरोन (एंड्रोजन) कौन-सी कोशिकाएँ बनाती हैं?' }, back: { en: 'Leydig (Interstitial) cells outside seminiferous tubules.', hi: 'लीडिग (अंतराली) कोशिकाएँ।' } },
    { id: 'nb-fc-2', tag: { en: 'Hormone', hi: 'हार्मोन' }, front: { en: 'Hormone peaking on Day 14 causing ovulation?', hi: '14वें दिन अंडोत्सर्ग कराने वाला हार्मोन?' }, back: { en: 'Luteinizing Hormone (LH Surge).', hi: 'ल्यूटिनाइजिंग हार्मोन (LH उछाल)।' } },
    { id: 'nb-fc-3', tag: { en: 'Embryology', hi: 'भ्रूणविज्ञान' }, front: { en: 'Which embryonic stage implants into the endometrium?', hi: 'गर्भाशय में अंतर्रोपित होने वाली भ्रूणीय अवस्था?' }, back: { en: 'Blastocyst (trophoblast attaches to endometrium).', hi: 'ब्लास्टोसिस्ट (ट्रोफोब्लास्ट जुड़ता है)।' } },
    { id: 'nb-fc-4', tag: { en: 'Structure', hi: 'संरचना' }, front: { en: 'Which organelle powers sperm tail movement?', hi: 'शुक्राणु पूँछ की गति के लिए ऊर्जा कौन देता है?' }, back: { en: 'Mitochondria coiled in the middle piece.', hi: 'मध्य खंड में स्थित माइटोकॉन्ड्रिया।' } },
  ],
  pyqs: [
    {
      id: 'nb-pyq-1',
      examTag: 'NEET 2024',
      year: 2024,
      question: {
        en: 'Which of the following hormones is NOT produced by the human placenta during pregnancy?',
        hi: 'निम्न में से कौन-सा हार्मोन गर्भावस्था के दौरान मानव अपरा द्वारा स्रावित नहीं होता?',
      },
      options: [{ en: 'hCG', hi: 'hCG' }, { en: 'hPL', hi: 'hPL' }, { en: 'Estrogen', hi: 'एस्ट्रोजन' }, { en: 'Relaxin', hi: 'रिलैक्सिन' }],
      correctIndex: 3,
      solution: {
        en: 'Per NCERT, Relaxin is secreted by the OVARY in the later phase of pregnancy, not by the placenta.',
        hi: 'NCERT के अनुसार रिलैक्सिन गर्भावस्था के अंतिम चरण में अंडाशय द्वारा स्रावित होता है।',
      },
      distractorNote: {
        en: 'hCG, hPL, estrogens, and progestogens are all actively secreted by the human placenta.',
        hi: 'hCG, hPL और एस्ट्रोजन सभी अपरा द्वारा स्रावित होते हैं।',
      },
    },
    {
      id: 'nb-pyq-2',
      examTag: 'NEET 2023',
      year: 2023,
      question: {
        en: 'Which cell is arrested at Metaphase-II just prior to fertilization?',
        hi: 'निषेचन से पूर्व कौन-सी कोशिका मेटाफेज़-II में रुकी होती है?',
      },
      options: [{ en: 'Primary oocyte', hi: 'प्राथमिक अंडक' }, { en: 'Secondary oocyte', hi: 'द्वितीयक अंडक' }, { en: 'Oogonium', hi: 'अंडजननी' }, { en: 'Morula', hi: 'मोरुला' }],
      correctIndex: 1,
      solution: {
        en: 'The secondary oocyte is released at ovulation arrested in Metaphase-II; sperm entry triggers completion of Meiosis-II.',
        hi: 'द्वितीयक अंडक मेटाफेज़-II में रुका रहता है और शुक्राणु प्रवेश पर अर्धसूत्री-II पूर्ण करता है।',
      },
      distractorNote: {
        en: 'Primary oocyte arrests in Prophase-I (not Metaphase-II); Oogonium is diploid stem cell; Morula is 8–16 cell embryo.',
        hi: 'प्राथमिक अंडक प्रोफेज़-I में रुकता है; मोरुला 8–16 कोशिकीय भ्रूण है।',
      },
    },
  ],
  quiz: [
    { id: 'nq1', difficulty: 'Easy', topicTag: { en: 'Male', hi: 'नर तंत्र' }, question: { en: 'Scrotum keeps testes cooler by:', hi: 'वृषणकोष ताप को शरीर से कितना कम रखता है?' }, options: [{ en: '0.5–1°C', hi: '0.5–1°C' }, { en: '2–2.5°C', hi: '2–2.5°C' }, { en: '4–5°C', hi: '4–5°C' }, { en: '6–7°C', hi: '6–7°C' }], correctIndex: 1, explanation: { en: '2–2.5°C below internal body temp is optimal for spermatogenesis.', hi: 'शुक्राणुजनन हेतु 2–2.5°C कम ताप आवश्यक है।' } },
    { id: 'nq2', difficulty: 'Easy', topicTag: { en: 'Sperm', hi: 'शुक्राणु' }, question: { en: 'Acrosome is filled with:', hi: 'एक्रोसोम किससे भरा होता है?' }, options: [{ en: 'ATP', hi: 'ATP' }, { en: 'Hydrolytic enzymes', hi: 'एंजाइम' }, { en: 'DNA', hi: 'DNA' }, { en: 'Glycogen', hi: 'ग्लाइकोजन' }], correctIndex: 1, explanation: { en: 'Enzymes help sperm dissolve ovum coverings during fertilization.', hi: 'एंजाइम अंडाणु के आवरण को भेदने में मदद करते हैं।' } },
    { id: 'nq3', difficulty: 'Medium', topicTag: { en: 'Ploidy', hi: 'गुणितता' }, question: { en: 'Which of these is diploid (2n)?', hi: 'निम्न में कौन द्विगुणित (2n) है?' }, options: [{ en: 'Secondary spermatocyte', hi: 'द्वितीयक शुक्रकोशिका' }, { en: 'Spermatid', hi: 'स्पर्मेटिड' }, { en: 'Primary spermatocyte', hi: 'प्राथमिक शुक्रकोशिका' }, { en: 'Spermatozoa', hi: 'शुक्राणु' }], correctIndex: 2, explanation: { en: 'Primary spermatocytes have not yet undergone Meiosis-I, so they remain 2n.', hi: 'प्राथमिक शुक्रकोशिका 2n होती है।' } },
    { id: 'nq4', difficulty: 'Easy', topicTag: { en: 'Ovulation', hi: 'अंडोत्सर्ग' }, question: { en: 'LH surge triggers:', hi: 'LH उछाल प्रेरित करता है:' }, options: [{ en: 'Implantation', hi: 'अंतर्रोपण' }, { en: 'Ovulation', hi: 'अंडोत्सर्ग' }, { en: 'Menstruation', hi: 'आर्तव' }, { en: 'Parturition', hi: 'प्रसव' }], correctIndex: 1, explanation: { en: 'Mid-cycle LH peak ruptures Graafian follicle on Day 14.', hi: '14वें दिन ग्राफियन पुटिका फटकर अंडक मुक्त करती है।' } },
    { id: 'nq5', difficulty: 'Medium', topicTag: { en: 'Implantation', hi: 'अंतर्रोपण' }, question: { en: 'Stage embedding into uterine endometrium:', hi: 'गर्भाशय में रोपित होने वाली अवस्था:' }, options: [{ en: 'Zygote', hi: 'युग्मनज' }, { en: 'Morula', hi: 'मोरुला' }, { en: 'Blastocyst', hi: 'ब्लास्टोसिस्ट' }, { en: 'Gastrula', hi: 'गैस्टुला' }], correctIndex: 2, explanation: { en: 'Trophoblast of blastocyst embeds in endometrium.', hi: 'ब्लास्टोसिस्ट का ट्रोफोब्लास्ट जुड़ता है।' } },
    { id: 'nq6', difficulty: 'Easy', topicTag: { en: 'Cells', hi: 'कोशिका' }, question: { en: 'Sertoli cells provide:', hi: 'सरटोली कोशिकाएँ देती हैं:' }, options: [{ en: 'Androgens', hi: 'एंड्रोजन' }, { en: 'Nutrition to germ cells', hi: 'जनन कोशिकाओं को पोषण' }, { en: 'Progesterone', hi: 'प्रोजेस्टेरोन' }, { en: 'Milk', hi: 'दुग्ध' }], correctIndex: 1, explanation: { en: 'Sertoli cells act as nurse cells inside seminiferous tubules.', hi: 'सरटोली पोषक कोशिकाएँ हैं।' } },
    { id: 'nq7', difficulty: 'Medium', topicTag: { en: 'Cycle', hi: 'आर्तव चक्र' }, question: { en: 'Corpus luteum primarily secretes:', hi: 'कॉर्पस ल्यूटियम मुख्यतः स्रावित करता है:' }, options: [{ en: 'Progesterone', hi: 'प्रोजेस्टेरोन' }, { en: 'Testosterone', hi: 'टेस्टोस्टेरोन' }, { en: 'Oxytocin', hi: 'ऑक्सीटोसिन' }, { en: 'FSH', hi: 'FSH' }], correctIndex: 0, explanation: { en: 'Progesterone maintains the thickened endometrium.', hi: 'प्रोजेस्टेरोन गर्भाशय स्तर बनाए रखता है।' } },
    { id: 'nq8', difficulty: 'Hard', topicTag: { en: 'Placenta', hi: 'अपरा' }, question: { en: 'First heart sound of fetus appears by:', hi: 'भ्रूण का हृदय किस माह में बनता है?' }, options: [{ en: '1st month', hi: '1ला माह' }, { en: '3rd month', hi: '3रा माह' }, { en: '5th month', hi: '5वाँ माह' }, { en: '7th month', hi: '7वाँ माह' }], correctIndex: 0, explanation: { en: 'NCERT: After one month of pregnancy, embryo’s heart is formed.', hi: 'गर्भावस्था के 1 माह बाद हृदय बन जाता है।' } },
    { id: 'nq9', difficulty: 'Medium', topicTag: { en: 'Milk', hi: 'दुग्ध' }, question: { en: 'Antibody abundant in colostrum:', hi: 'कोलोस्ट्रम में प्रचुर प्रतिरक्षी:' }, options: [{ en: 'IgG', hi: 'IgG' }, { en: 'IgA', hi: 'IgA' }, { en: 'IgE', hi: 'IgE' }, { en: 'IgM', hi: 'IgM' }], correctIndex: 1, explanation: { en: 'Colostrum contains rich IgA antibodies for passive immunity.', hi: 'कोलोस्ट्रम में IgA प्रचुर मात्रा में होता है।' } },
    { id: 'nq10', difficulty: 'Easy', topicTag: { en: 'Parturition', hi: 'प्रसव' }, question: { en: 'Hormone inducing strong uterine contractions at birth:', hi: 'प्रसव के समय गर्भाशय संकुचन कराने वाला हार्मोन:' }, options: [{ en: 'Prolactin', hi: 'प्रोलैक्टिन' }, { en: 'Oxytocin', hi: 'ऑक्सीटोसिन' }, { en: 'Relaxin', hi: 'रिलैक्सिन' }, { en: 'LH', hi: 'LH' }], correctIndex: 1, explanation: { en: 'Oxytocin from posterior pituitary drives parturition contractions.', hi: 'ऑक्सीटोसिन प्रसव संकुचन कराता है।' } },
    { id: 'nq11', difficulty: 'Medium', topicTag: { en: 'Semen', hi: 'वीर्य' }, question: { en: 'Seminal plasma is rich in:', hi: 'सेमिनल प्लाज़्मा प्रचुर होता है:' }, options: [{ en: 'Glucose & Iron', hi: 'ग्लूकोज़ व आयरन' }, { en: 'Fructose, Ca²⁺ & enzymes', hi: 'फ्रक्टोज़, Ca²⁺ व एंजाइम' }, { en: 'Lactose only', hi: 'केवल लैक्टोज़' }, { en: 'Starch', hi: 'स्टार्च' }], correctIndex: 1, explanation: { en: 'Fructose fuels sperm motility inside the female tract.', hi: 'फ्रक्टोज़, कैल्शियम और कुछ एंजाइम होते हैं।' } },
    { id: 'nq12', difficulty: 'Hard', topicTag: { en: 'Cleavage', hi: 'विदलन' }, question: { en: 'Solid ball of 8–16 blastomeres is called:', hi: '8–16 कोरकखंड वाली अवस्था कहलाती है:' }, options: [{ en: 'Morula', hi: 'मोरुला' }, { en: 'Gastrula', hi: 'गैस्टुला' }, { en: 'Zygote', hi: 'युग्मनज' }, { en: 'Blastocyst', hi: 'ब्लास्टोसिस्ट' }], correctIndex: 0, explanation: { en: 'Morula (8–16 cells) divides further into Blastocyst.', hi: '8–16 कोशिकीय अवस्था मोरुला है।' } },
    { id: 'nq13', difficulty: 'Easy', topicTag: { en: 'Anatomy', hi: 'शरीर रचना' }, question: { en: 'Finger-like projections capturing ovum:', hi: 'अंडाणु पकड़ने वाले अंगुलीनुमा प्रवर्ध:' }, options: [{ en: 'Isthmus', hi: 'इस्थमस' }, { en: 'Fimbriae', hi: 'झालर (Fimbriae)' }, { en: 'Cervix', hi: 'ग्रीवा' }, { en: 'Ampulla', hi: 'एम्पुला' }], correctIndex: 1, explanation: { en: 'Fimbriae on the infundibulum collect the released ovum.', hi: 'फिम्ब्री अंडाणु एकत्रित करती हैं।' } },
    { id: 'nq14', difficulty: 'Medium', topicTag: { en: 'Glands', hi: 'ग्रंथियाँ' }, question: { en: 'Which accessory gland is UNPAIRED in males?', hi: 'नर में कौन-सी सहायक ग्रंथि अयुग्मित (एकल) है?' }, options: [{ en: 'Seminal vesicle', hi: 'शुक्राशय' }, { en: 'Prostate gland', hi: 'पुरःस्थ (Prostate) ग्रंथि' }, { en: 'Bulbourethral gland', hi: 'बल्बोयूरेथ्रल ग्रंथि' }, { en: 'Epididymis', hi: 'अधिवृषण' }], correctIndex: 1, explanation: { en: 'Prostate is singular; seminal vesicles and bulbourethral glands are paired.', hi: 'पुरःस्थ ग्रंथि एकल होती है।' } },
    { id: 'nq15', difficulty: 'Medium', topicTag: { en: 'Fertilization', hi: 'निषेचन' }, question: { en: 'Polyspermy is blocked by changes in:', hi: 'बहुशुक्राणुता (Polyspermy) को कौन रोकता है?' }, options: [{ en: 'Corona radiata', hi: 'कोरोना रेडिएटा' }, { en: 'Zona pellucida', hi: 'ज़ोना पेलुसिडा' }, { en: 'Acrosome', hi: 'एक्रोसोम' }, { en: 'Endometrium', hi: 'एंडोमेट्रियम' }], correctIndex: 1, explanation: { en: 'Sperm contact alters Zona pellucida to block extra sperms.', hi: 'ज़ोना पेलुसिडा में बदलाव अतिरिक्त शुक्राणुओं को रोकता है।' } },
  ],
  highYield: [
    {
      id: 'nb-hy-1',
      format: 'Assertion-Reason',
      prompt: {
        en: 'Assertion (A): Absence of menstruation is not always a definitive indicator of pregnancy.',
        hi: 'कथन (A): आर्तव चक्र का न होना हमेशा गर्भावस्था का निश्चित संकेत नहीं होता।',
      },
      secondaryPrompt: {
        en: 'Reason (R): Stress and poor health can also temporarily pause the menstrual cycle.',
        hi: 'कारण (R): मानसिक तनाव एवं खराब स्वास्थ्य भी अस्थायी रूप से आर्तव रोक सकते हैं।',
      },
      answer: {
        en: 'Both A and R are true, and R is the exact explanation of A (direct NCERT line!).',
        hi: 'A और R दोनों सत्य हैं और R, A की सही व्याख्या करता है।',
      },
      keyTakeaway: {
        en: 'NCERT exact lines with qualifying words (“may”, “only”, “all”) are prime NEET traps.',
        hi: 'NCERT के सटीक वाक्य NEET में सीधे पूछे जाते हैं।',
      },
    },
  ],
  source: 'preloaded',
  updatedAtIso: '2026-12-29T00:00:00.000Z',
};
