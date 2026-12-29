import { SscSubjectStudyModule } from '@/types/curriculum';

export const SSC_CGL_STUDY_MODULES: SscSubjectStudyModule[] = [
  {
    id: 'cgl-quant',
    examId: 'ssc_cgl',
    subjectCode: 'CGL-QA',
    subjectEn: 'Quantitative Aptitude',
    subjectHi: 'संख्यात्मक अभिरुचि (गणित)',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (30 Q · 90 M)',
    tierTag: 'Core',
    weightageLabel: 'High Weightage · Speed + Advance Maths',
    chapterTitleEn: 'Arithmetic, Algebra, Geometry & Tier II Statistics',
    chapterTitleHi: 'अंकगणित, बीजगणित, ज्यामिति एवं सांख्यिकी',
    overviewEn:
      'SSC CGL tests rapid mental calculation alongside Advance Maths (Algebra, Geometry, Trigonometry, Mensuration) and Tier II Probability/Statistics. Mastering fraction-to-percentage tables and algebraic identities cuts solving time under 40 seconds per question.',
    overviewHi:
      'SSC CGL में तेज़ मानसिक गणना के साथ एडवांस गणित (बीजगणित, ज्यामिति, त्रिकोणमिति, क्षेत्रमिति) और टियर-II में प्रायिकता/सांख्यिकी पूछी जाती है। भिन्न-से-प्रतिशत मान और बीजगणितीय सर्वसमिकाएँ समय 40 सेकंड से कम करती हैं।',
    notes: [
      {
        headingEn: 'Successive Percentage, Profit–Loss & Dishonest Dealer',
        headingHi: 'क्रमिक प्रतिशत, लाभ-हानि एवं बेईमान दुकानदार',
        explanationEn:
          'When two successive percentage changes a% and b% apply on the same base (price change, population, area of rectangle), combine them into a single net percentage instead of calculating twice. For a dishonest shopkeeper who sells at cost price using false weight w instead of true weight W, profit depends strictly on the saved weight.',
        explanationHi:
          'जब एक ही आधार पर दो क्रमिक प्रतिशत परिवर्तन a% और b% लागू हों, तो दो बार गणना करने के बजाय उन्हें सीधे एकल परिणामी प्रतिशत में जोड़ें। यदि दुकानदार क्रय मूल्य पर बेचते समय सही वज़न W के बजाय कम वज़न w देता है, तो लाभ केवल बचाए गए वज़न पर निर्भर करता है।',
        formulaOrRule: 'Net % = a + b + (ab/100)  |  False Weight Gain % = [(W − w) / w] × 100',
        shortcutEn:
          'Convert % to ratios first: +16⅔% = 6→7, −14²/₇% = 7→6. Multiply columns directly to get final ratio without decimals.',
        shortcutHi:
          'प्रतिशत को भिन्न अनुपात में बदलें: +16⅔% = 6→7, −14²/₇% = 7→6। दशमलव के बिना सीधे स्तंभों का गुणा करें।',
        workedExampleEn:
          'A trader marks goods 40% above CP and gives 25% discount. Net change = +40 − 25 − (40×25)/100 = 15 − 10 = +5% profit.',
        workedExampleHi:
          'एक व्यापारी वस्तु का अंकित मूल्य क्रय मूल्य से 40% अधिक रखकर 25% छूट देता है। शुद्ध लाभ = +40 − 25 − (40×25)/100 = 15 − 10 = +5% लाभ।',
      },
      {
        headingEn: 'Time–Work, Pipes & Time–Speed–Distance',
        headingHi: 'समय-कार्य, नल-टंकी एवं चाल-दूरी-समय',
        explanationEn:
          'Avoid fractions in Time & Work by setting Total Work = LCM of individual days. In TSD, when distance is constant, speed and time are inversely proportional. For two trains crossing, relative speed adds in opposite directions and subtracts in the same direction.',
        explanationHi:
          'समय-कार्य में भिन्न से बचने के लिए कुल कार्य = दिनों का LCM मानें। दूरी स्थिर होने पर चाल और समय व्युत्क्रमानुपाती होते हैं। विपरीत दिशा में ट्रेनें पार करें तो सापेक्ष चाल जुड़ती है और समान दिशा में घटती है।',
        formulaOrRule: 'Work = Rate × Time  |  Avg Speed (equal dist) = 2xy/(x+y)  |  18 km/h = 5 m/s',
        shortcutEn:
          'Late/Early Trick: Distance = [S₁ × S₂ / |S₁ − S₂|] × (Δt in hours). Add Δt for one-late/one-early; subtract for both-late or both-early.',
        shortcutHi:
          'देरी/जल्दी ट्रिक: दूरी = [S₁ × S₂ / |S₁ − S₂|] × (Δt घंटों में)। एक बार देर व एक बार जल्दी हो तो Δt जोड़ें; दोनों समान हों तो घटाएँ।',
        workedExampleEn:
          'A does work in 12 days, B in 18 days. LCM = 36 units. A = 3 u/day, B = 2 u/day. Together = 36 / (3+2) = 7.2 days.',
        workedExampleHi:
          'A एक कार्य 12 दिन में और B 18 दिन में करता है। LCM = 36 इकाई। A = 3 इकाई/दिन, B = 2 इकाई/दिन। दोनों मिलकर = 36 / 5 = 7.2 दिन।',
      },
      {
        headingEn: 'Algebra Identities & Symmetric Power Shortcuts',
        headingHi: 'बीजगणितीय सर्वसमिकाएँ एवं उच्च घात शॉर्टकट',
        explanationEn:
          'SSC CGL heavily repeats reciprocal expressions (x + 1/x = k) and cubic identities. Memorizing direct jumps from power 1 to powers 2, 3, 4, and 5 eliminates expansion errors inside the exam hall.',
        explanationHi:
          'SSC CGL में व्युत्क्रम समीकरण (x + 1/x = k) और घन सर्वसमिकाएँ बार-बार आती हैं। घात 1 से घात 2, 3, 4 और 5 पर सीधे पहुँचने के सूत्र त्रुटि समाप्त करते हैं।',
        formulaOrRule: 'If x + 1/x = k:  x² + 1/x² = k² − 2  |  x³ + 1/x³ = k³ − 3k  |  x − 1/x = √(k² − 4)',
        shortcutEn:
          'Value-Putting Rule: When equations < variables and denominator ≠ 0, plug x=0, 1, or symmetric angles (θ=45°) to test options in 10 seconds.',
        shortcutHi:
          'मान-स्थापन नियम: जब समीकरण < चर हों और हर ≠ 0 हो, तो 10 सेकंड में विकल्प जाँचने हेतु x=0, 1 या θ=45° रखें।',
        workedExampleEn:
          'If x + 1/x = 4, then x² + 1/x² = 16 − 2 = 14, and x³ + 1/x³ = 64 − 12 = 52.',
        workedExampleHi:
          'यदि x + 1/x = 4, तो x² + 1/x² = 16 − 2 = 14, और x³ + 1/x³ = 64 − 12 = 52।',
      },
      {
        headingEn: 'Geometry, Mensuration & Tier II Statistics',
        headingHi: 'ज्यामिति, क्षेत्रमिति एवं टियर-II सांख्यिकी',
        explanationEn:
          'Focus on circle chord-tangent theorems, triangle similarity ratios, cyclic quadrilaterals, and 3D frustum/cylinder/cone volume ratios. Tier II also tests Mean, Median, Mode, Variance, and Standard Deviation.',
        explanationHi:
          'वृत्त की जीवा-स्पर्श रेखा प्रमेय, त्रिभुज समरूपता अनुपात, चक्रीय चतुर्भुज और शंकु/बेलन/छिन्नक के आयतन अनुपात प्रमुख हैं। टियर-II में माध्य, माध्यिका, बहुलक, प्रसरण और मानक विचलन भी पूछे जाते हैं।',
        formulaOrRule: 'Mode = 3·Median − 2·Mean  |  SD = √Variance  |  Area ratio = (Side ratio)²',
        shortcutEn:
          'In any right triangle, inradius r = (P + B − H)/2 and circumradius R = H/2. In circles, angle at centre = 2 × angle at circumference.',
        shortcutHi:
          'समकोण त्रिभुज में अंतःत्रिज्या r = (P + B − H)/2 और परित्रिज्या R = H/2। केंद्र का कोण = परिधि कोण का दोगुना।',
        workedExampleEn:
          'If Mean = 20 and Median = 22, then Mode = 3(22) − 2(20) = 66 − 40 = 26.',
        workedExampleHi:
          'यदि माध्य = 20 और माध्यिका = 22, तो बहुलक = 3(22) − 2(20) = 66 − 40 = 26।',
      },
    ],
    fastTricks: [
      { en: '11.11% = 1/9, 9.09% = 1/11, 14.28% = 1/7, 16.66% = 1/6, 12.5% = 1/8.', hi: '11.11% = 1/9, 9.09% = 1/11, 14.28% = 1/7, 16.66% = 1/6, 12.5% = 1/8।' },
      { en: 'CI − SI for 2 years = P × (R/100)²; for 3 years = P(R/100)²(3 + R/100).', hi: '2 वर्ष का CI − SI = P × (R/100)²; 3 वर्ष के लिए = P(R/100)²(3 + R/100)।' },
      { en: 'Divisibility by 11: |(sum of odd-place digits) − (sum of even-place digits)| = 0 or multiple of 11.', hi: '11 से विभाज्यता: |विषम स्थान योग − सम स्थान योग| = 0 या 11 का गुणज।' },
      { en: 'Tangent-Secant rule: PT² = PA × PB; Intersecting chords: PA × PB = PC × PD.', hi: 'स्पर्श-छेदक नियम: PT² = PA × PB; प्रतिच्छेदी जीवाएँ: PA × PB = PC × PD।' },
    ],
    oneLiners: [
      { factEn: 'Pythagorean triplets to recall: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (11,60,61).', factHi: 'प्रमुख पाइथागोरियन त्रिक: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (11,60,61)।' },
      { factEn: 'Unit digit cycle repeats every 4 powers for digits 2, 3, 7, 8.', factHi: 'अंक 2, 3, 7, 8 का इकाई अंक चक्र हर 4 घातों में दोहराता है।' },
      { factEn: 'Minimum value of a·sin²θ + b·cosec²θ = 2√(ab) when a ≥ b; else a + b.', factHi: 'a·sin²θ + b·cosec²θ का न्यूनतम मान = 2√(ab) जब a ≥ b; अन्यथा a + b।' },
      { factEn: 'Coefficient of Variation (CV) = (Standard Deviation / Mean) × 100%.', factHi: 'विचरण गुणांक (CV) = (मानक विचलन / माध्य) × 100%।' },
    ],
    examTraps: [
      {
        trapEn: 'Averaging two speeds directly as (x + y)/2 when distance is equal.',
        trapHi: 'समान दूरी होने पर औसत चाल सीधे (x + y)/2 निकाल देना।',
        fixEn: 'Use harmonic mean 2xy/(x + y) for equal distance; use (x+y)/2 only for equal time.',
        fixHi: 'समान दूरी पर 2xy/(x + y) का प्रयोग करें; (x+y)/2 केवल समान समय के लिए होता है।',
      },
      {
        trapEn: 'Applying successive formula with the same sign for discounts.',
        trapHi: 'दो क्रमिक छूट में धनात्मक चिह्न लगा देना।',
        fixEn: 'Discounts are negative changes: −d₁ − d₂ + (d₁d₂/100).',
        fixHi: 'छूट ऋणात्मक परिवर्तन है: प्रभावी छूट = d₁ + d₂ − (d₁d₂/100)।',
      },
      {
        trapEn: 'Plugging θ = 90° when secθ or tanθ appears in the expression.',
        trapHi: 'व्यंजक में secθ या tanθ होने पर θ = 90° रख देना।',
        fixEn: 'Avoid undefined forms (∞ or 0/0); pick θ = 45° or 30° safely.',
        fixHi: 'अपरिभाषित रूप (∞ या 0/0) से बचें; सुरक्षित रूप से θ = 45° या 30° चुनें।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CGL Quant Mastery',
      rootHi: 'CGL गणित मास्टरमैप',
      branches: [
        {
          id: 'cgl-q-b1',
          labelEn: 'Arithmetic Speed Tools',
          labelHi: 'अंकगणित स्पीड टूल्स',
          color: '#1B4D89',
          subBranches: [
            { id: 'cgl-q-b1-1', labelEn: 'Ratio Fraction Conversions', labelHi: 'अनुपात भिन्न रूपांतरण' },
            { id: 'cgl-q-b1-2', labelEn: 'LCM Work Method', labelHi: 'LCM कार्य विधि' },
            { id: 'cgl-q-b1-3', labelEn: 'Alligation Mixture Rule', labelHi: 'मिश्रण अनुपात नियम' },
            { id: 'cgl-q-b1-4', labelEn: 'CI SI Difference', labelHi: 'चक्रवृद्धि साधारण अंतर' },
          ],
        },
        {
          id: 'cgl-q-b2',
          labelEn: 'Algebra & Number System',
          labelHi: 'बीजगणित व संख्या पद्धति',
          color: '#D96B1C',
          subBranches: [
            { id: 'cgl-q-b2-1', labelEn: 'Reciprocal Power Jumps', labelHi: 'व्युत्क्रम घात सूत्र' },
            { id: 'cgl-q-b2-2', labelEn: 'Value Putting Checks', labelHi: 'मान स्थापन जाँच' },
            { id: 'cgl-q-b2-3', labelEn: 'Divisibility 7 11 13', labelHi: 'विभाज्यता 7 11 13' },
            { id: 'cgl-q-b2-4', labelEn: 'Unit Digit Cyclicity', labelHi: 'इकाई अंक चक्रीयता' },
          ],
        },
        {
          id: 'cgl-q-b3',
          labelEn: 'Geometry & Mensuration',
          labelHi: 'ज्यामिति व क्षेत्रमिति',
          color: '#0E6B63',
          subBranches: [
            { id: 'cgl-q-b3-1', labelEn: 'Chord Tangent Theorems', labelHi: 'जीवा स्पर्श प्रमेय' },
            { id: 'cgl-q-b3-2', labelEn: 'Triangle Similarity Ratios', labelHi: 'त्रिभुज समरूपता अनुपात' },
            { id: 'cgl-q-b3-3', labelEn: '3D Volume Shifts', labelHi: '3D आयतन परिवर्तन' },
          ],
        },
        {
          id: 'cgl-q-b4',
          labelEn: 'Trigonometry & Heights',
          labelHi: 'त्रिकोणमिति व ऊँचाई',
          color: '#6D28D9',
          subBranches: [
            { id: 'cgl-q-b4-1', labelEn: 'Standard Triplet Angles', labelHi: 'मानक त्रिक कोण' },
            { id: 'cgl-q-b4-2', labelEn: 'Maxima Minima Values', labelHi: 'अधिकतम न्यूनतम मान' },
            { id: 'cgl-q-b4-3', labelEn: 'Elevation Ratio Triangles', labelHi: 'उन्नयन अनुपात त्रिभुज' },
          ],
        },
        {
          id: 'cgl-q-b5',
          labelEn: 'Tier II Statistics',
          labelHi: 'टियर-II सांख्यिकी',
          color: '#B88A24',
          subBranches: [
            { id: 'cgl-q-b5-1', labelEn: 'Mean Median Mode', labelHi: 'माध्य माध्यिका बहुलक' },
            { id: 'cgl-q-b5-2', labelEn: 'Variance & SD', labelHi: 'प्रसरण व मानक विचलन' },
            { id: 'cgl-q-b5-3', labelEn: 'Basic Probability Rules', labelHi: 'मौलिक प्रायिकता नियम' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'cgl-q-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier I Pattern',
        difficulty: 'Medium',
        questionEn: 'A shopkeeper claims to sell rice at cost price, but uses a 800 g weight instead of 1 kg. What is his actual profit percentage?',
        questionHi: 'एक दुकानदार क्रय मूल्य पर चावल बेचने का दावा करता है, परंतु 1 किग्रा के बजाय 800 ग्राम बाट का उपयोग करता है। उसका वास्तविक लाभ प्रतिशत क्या है?',
        optionsEn: ['20%', '22.5%', '25%', '30%'],
        optionsHi: ['20%', '22.5%', '25%', '30%'],
        correctIndex: 2,
        solutionStepsEn: 'Step 1: True weight W = 1000 g, false weight w = 800 g. Step 2: Saved weight = 1000 − 800 = 200 g. Step 3: Profit % = (200 / 800) × 100 = 25%.',
        solutionStepsHi: 'चरण 1: सही वज़न W = 1000 ग्रा, गलत वज़न w = 800 ग्रा। चरण 2: बचाया गया वज़न = 200 ग्रा। चरण 3: लाभ % = (200 / 800) × 100 = 25%।',
        distractorExplanationEn: '20% wrongly divides by 1000 g instead of 800 g, while 22.5% and 30% result from arithmetic miscalculation of the gain ratio.',
        distractorExplanationHi: '20% गलत रूप से 800 ग्रा के बजाय 1000 ग्रा से भाग देने पर आता है, जबकि 22.5% और 30% अनुपात गणना की त्रुटियाँ हैं।',
      },
      {
        id: 'cgl-q-mcq-2',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier II Pattern',
        difficulty: 'Medium',
        questionEn: 'If x + 1/x = 5, what is the value of x³ + 1/x³?',
        questionHi: 'यदि x + 1/x = 5 है, तो x³ + 1/x³ का मान क्या होगा?',
        optionsEn: ['125', '115', '110', '140'],
        optionsHi: ['125', '115', '110', '140'],
        correctIndex: 2,
        solutionStepsEn: 'Step 1: Apply identity x³ + 1/x³ = k³ − 3k with k = 5. Step 2: 5³ − 3(5) = 125 − 15 = 110.',
        solutionStepsHi: 'चरण 1: सूत्र x³ + 1/x³ = k³ − 3k में k = 5 रखें। चरण 2: 5³ − 3(5) = 125 − 15 = 110।',
        distractorExplanationEn: '125 forgets to subtract 3k, 140 adds 3k (valid only for x − 1/x), and 115 incorrectly subtracts 2k instead of 3k.',
        distractorExplanationHi: '125 में 3k घटाना छूटा है, 140 में गलती से 3k जोड़ा गया है, और 115 में 3k के बजाय 2k घटाया गया है।',
      },
      {
        id: 'cgl-q-mcq-3',
        tag: 'MCQ',
        yearOrPattern: 'SSC CGL Tier II Statistics',
        difficulty: 'Easy',
        questionEn: 'For a moderately skewed distribution, if the Mean is 32 and Median is 35, find the Mode.',
        questionHi: 'एक सामान्य विषम बंटन में, यदि माध्य 32 और माध्यिका 35 है, तो बहुलक ज्ञात कीजिए।',
        optionsEn: ['41', '38', '33.5', '29'],
        optionsHi: ['41', '38', '33.5', '29'],
        correctIndex: 0,
        solutionStepsEn: 'Step 1: Empirical formula: Mode = 3·Median − 2·Mean. Step 2: Mode = 3(35) − 2(32) = 105 − 64 = 41.',
        solutionStepsHi: 'चरण 1: सूत्र: बहुलक = 3×माध्यिका − 2×माध्य। चरण 2: बहुलक = 3(35) − 2(32) = 105 − 64 = 41।',
        distractorExplanationEn: '38 computes 2·Median − Mean, 33.5 takes their simple average, and 29 reverses the coefficients as 3·Mean − 2·Median.',
        distractorExplanationHi: '38 में 2·माध्यिका − माध्य किया गया है, 33.5 सरल औसत है, और 29 में गुणांक उलट दिए गए हैं।',
      },
    ],
  },
  {
    id: 'cgl-reasoning',
    examId: 'ssc_cgl',
    subjectCode: 'CGL-GI',
    subjectEn: 'General Intelligence & Reasoning',
    subjectHi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (30 Q · 90 M)',
    tierTag: 'Core',
    weightageLabel: 'High Scoring · Target 48+/50',
    chapterTitleEn: 'Series, Coding, Syllogism, Blood Relations & Non-Verbal',
    chapterTitleHi: 'श्रृंखला, कोडिंग, न्याय निगमन, रक्त संबंध एवं अशाब्दिक तर्क',
    overviewEn:
      'Reasoning is the highest-accuracy section in SSC CGL. Master alphabetical positions (EJOTY + opposite pairs), Venn-diagram Syllogism, difference-of-difference number series, and open-dice opposite face rules to solve all 25 Tier I questions in 12 minutes.',
    overviewHi:
      'SSC CGL में तर्कशक्ति सबसे अधिक अंक दिलाने वाला विषय है। वर्णमाला स्थान (EJOTY व विपरीत जोड़े), वेन आरेख न्याय निगमन, संख्या श्रृंखला और पासा के नियम सीखकर 12 मिनट में 25 प्रश्न हल किए जा सकते हैं।',
    notes: [
      {
        headingEn: 'Coding–Decoding & Alphabetical Position Tricks',
        headingHi: 'कोडिंग-डिकोडिंग एवं वर्णमाला स्थान ट्रिक्स',
        explanationEn:
          'Every letter-based series or coding question becomes instant when you memorize exact positions (1–26) and opposite letter pairs summing to 27 (A↔Z, B↔Y, C↔X, D↔W, M↔N).',
        explanationHi:
          'जब आपको सभी अक्षरों के स्थान (1–26) और योग 27 वाले विपरीत जोड़े (A↔Z, B↔Y, C↔X, M↔N) याद हों, तो कोडिंग प्रश्न सेकंडों में हल हो जाते हैं।',
        formulaOrRule: 'Opposite Letter Position = 27 − Position  |  Anchor: E(5), J(10), O(15), T(20), Y(25)',
        shortcutEn:
          'Always check: (1) constant shift (+3/−2), (2) opposite pair swap, (3) vowel/consonant rule, (4) sum of positions.',
        shortcutHi:
          'हमेशा इस क्रम में जाँचें: (1) नियत अंतर (+3/−2), (2) विपरीत जोड़ा, (3) स्वर/व्यंजन नियम, (4) अक्षर स्थानों का योग।',
        workedExampleEn:
          'If CAT = 24 (3+1+20), then DOG = 4+15+7 = 26. If reversed (27−pos): A→26, Z→1.',
        workedExampleHi:
          'यदि CAT = 24 (3+1+20), तो DOG = 4+15+7 = 26। विपरीत क्रम (27−स्थान): A→26, Z→1।',
      },
      {
        headingEn: 'Syllogism, Blood Relations & Seating Arrangement',
        headingHi: 'न्याय निगमन, रक्त संबंध एवं बैठक व्यवस्था',
        explanationEn:
          'In Syllogism, draw the minimal overlapping Venn diagram first, then verify "Either–Or" complementary pairs (Some + No, or Some + Some Not with identical subject-predicate where both are individually false). Use + for male, − for female, = for married couple, and vertical arrows for generations.',
        explanationHi:
          'न्याय निगमन में न्यूनतम अतिव्यापन वाला वेन आरेख बनाएँ। जब दोनों निष्कर्ष व्यक्तिगत रूप से असत्य हों और (कुछ + कोई नहीं) या (कुछ + कुछ नहीं) जोड़ा बने, तो "या तो–या" जाँचें।',
        formulaOrRule: 'Complementary Pair: Some A are B + No A is B (both individually uncertain)',
        shortcutEn:
          'Two positive statements NEVER give a definite negative conclusion (unless "Only a few" is specified).',
        shortcutHi:
          'दो सकारात्मक कथन कभी भी निश्चित नकारात्मक निष्कर्ष नहीं देते।',
        workedExampleEn:
          'Statement: All pens are books. Some books are red. Conclusion: "Some pens are red" is FALSE (no definite overlap guaranteed).',
        workedExampleHi:
          'कथन: सभी पेन किताबें हैं। कुछ किताबें लाल हैं। निष्कर्ष: "कुछ पेन लाल हैं" असत्य है (निश्चित संबंध नहीं है)।',
      },
      {
        headingEn: 'Number Series, Dice & Non-Verbal Reasoning',
        headingHi: 'संख्या श्रृंखला, पासा एवं अशाब्दिक तर्क',
        explanationEn:
          'If series jumps steeply, test multiplication (×2±1, ×n+n²). If gentle, compute 1st and 2nd differences. For open dice, alternate faces in a straight row/column are always opposite.',
        explanationHi:
          'यदि श्रृंखला तेज़ी से बढ़े तो गुणा/वर्ग/घन जाँचें; धीरे बढ़े तो प्रथम व द्वितीय अंतर निकालें। खुले पासे में सीधी पंक्ति के एकान्तर फलक हमेशा विपरीत होते हैं।',
        formulaOrRule: 'Mirror Image: Left ↔ Right flip  |  Water Image: Top ↔ Bottom flip  |  Clock Angle = |30H − 5.5M|',
        shortcutEn:
          'Single common face in two dice positions: rotate clockwise from the common number to pair all opposite faces instantaneously.',
        shortcutHi:
          'दो पासों में एक समान अंक हो, तो उस अंक से घड़ी की दिशा में घुमाकर विपरीत फलकों के जोड़े तुरंत लिखें।',
        workedExampleEn:
          'Angle at 3:30: |30(3) − 5.5(30)| = |90 − 165| = 75°.',
        workedExampleHi:
          '3:30 बजे सुइयों के बीच कोण: |30(3) − 5.5(30)| = |90 − 165| = 75°।',
      },
    ],
    fastTricks: [
      { en: 'Opposite pairs mnemonic: AZad, BoY, CruX, DeW, EVen, FUll, GT road, High School, Indian Rail, Jungle Queen, Kanpur, LOve, MaN.', hi: 'विपरीत जोड़े ट्रिक: A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N।' },
      { en: 'Day counting in leap year: 366 days = 52 weeks + 2 odd days; Ordinary year = 1 odd day.', hi: 'लीप वर्ष में 2 विषम दिन होते हैं; सामान्य वर्ष में 1 विषम दिन।' },
      { en: 'Triangle count in an n-part triangle from top vertex = n(n+1)/2.', hi: 'शीर्ष से n भागों में बँटे त्रिभुज में कुल त्रिभुज = n(n+1)/2।' },
    ],
    oneLiners: [
      { factEn: 'Century odd days repeat in 400-year cycle: 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.', factHi: 'शताब्दी विषम दिन: 100 वर्ष = 5, 200 = 3, 300 = 1, 400 = 0।' },
      { factEn: 'In a square matrix of n×n smaller squares, total squares = 1² + 2² + … + n².', factHi: 'n×n वर्ग ग्रिड में कुल वर्गों की संख्या = 1² + 2² + … + n²।' },
      { factEn: 'Two positions with 2 common faces: the remaining 2 faces are opposite each other.', factHi: 'दो पासों में 2 अंक समान हों, तो बचे हुए दोनों अंक आपस में विपरीत होते हैं।' },
    ],
    examTraps: [
      {
        trapEn: 'Assuming a person’s gender from their name in Blood Relations.',
        trapHi: 'रक्त संबंध में नाम देखकर व्यक्ति का लिंग मान लेना।',
        fixEn: 'Assign +/− gender ONLY if explicitly stated by words like son, sister, wife, father.',
        fixHi: 'लिंग (+/−) तभी लिखें जब प्रश्न में भाई, बहन, पति, पत्नी आदि स्पष्ट हो।',
      },
      {
        trapEn: 'Treating "A is facing South" with standard left/right turns.',
        trapHi: 'दक्षिण दिशा की ओर मुख होने पर सामान्य बाएँ/दाएँ मुड़ जाना।',
        fixEn: 'Facing South flips Left→East and Right→West.',
        fixHi: 'दक्षिण की ओर मुख करने पर बायाँ = पूर्व और दायाँ = पश्चिम होता है।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CGL Reasoning Map',
      rootHi: 'CGL तर्कशक्ति मैप',
      branches: [
        {
          id: 'cgl-r-b1',
          labelEn: 'Verbal Coding & Series',
          labelHi: 'कोडिंग व श्रृंखला',
          color: '#1B4D89',
          subBranches: [
            { id: 'cgl-r-b1-1', labelEn: 'EJOTY Letter Positions', labelHi: 'EJOTY अक्षर स्थान' },
            { id: 'cgl-r-b1-2', labelEn: 'Opposite Pair Sum 27', labelHi: 'विपरीत जोड़ा योग 27' },
            { id: 'cgl-r-b1-3', labelEn: 'Double Difference Series', labelHi: 'द्वितीय अंतर श्रृंखला' },
          ],
        },
        {
          id: 'cgl-r-b2',
          labelEn: 'Logical Deduction',
          labelHi: 'तार्किक निगमन',
          color: '#D96B1C',
          subBranches: [
            { id: 'cgl-r-b2-1', labelEn: 'Minimal Venn Diagrams', labelHi: 'न्यूनतम वेन आरेख' },
            { id: 'cgl-r-b2-2', labelEn: 'Either Or Rule', labelHi: 'या तो-या नियम' },
            { id: 'cgl-r-b2-3', labelEn: 'Statement Assumption Checks', labelHi: 'कथन व पूर्वधारणा' },
          ],
        },
        {
          id: 'cgl-r-b3',
          labelEn: 'Relations & Arrangement',
          labelHi: 'संबंध व बैठक व्यवस्था',
          color: '#0E6B63',
          subBranches: [
            { id: 'cgl-r-b3-1', labelEn: 'Generation Tree Coding', labelHi: 'पीढ़ी वृक्ष संकेत' },
            { id: 'cgl-r-b3-2', labelEn: 'Direction Pythagoras Rule', labelHi: 'दिशा पाइथागोरस नियम' },
            { id: 'cgl-r-b3-3', labelEn: 'Circular Facing Rules', labelHi: 'वृत्ताकार बैठक नियम' },
          ],
        },
        {
          id: 'cgl-r-b4',
          labelEn: 'Non-Verbal & Clock',
          labelHi: 'अशाब्दिक व घड़ी',
          color: '#6D28D9',
          subBranches: [
            { id: 'cgl-r-b4-1', labelEn: 'Open Dice Alternates', labelHi: 'खुला पासा एकान्तर' },
            { id: 'cgl-r-b4-2', labelEn: 'Mirror Water Flips', labelHi: 'दर्पण जल प्रतिबिंब' },
            { id: 'cgl-r-b4-3', labelEn: 'Clock Angle Formula', labelHi: 'घड़ी कोण सूत्र' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'cgl-r-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier I Pattern',
        difficulty: 'Easy',
        questionEn: 'Find the missing term in the series: 7, 14, 28, 56, ?',
        questionHi: 'श्रृंखला में लुप्त पद ज्ञात कीजिए: 7, 14, 28, 56, ?',
        optionsEn: ['98', '108', '112', '124'],
        optionsHi: ['98', '108', '112', '124'],
        correctIndex: 2,
        solutionStepsEn: 'Each term is multiplied by 2: 7×2=14, 14×2=28, 28×2=56, so 56×2 = 112.',
        solutionStepsHi: 'प्रत्येक पद पिछले पद का दोगुना है: 56 × 2 = 112।',
        distractorExplanationEn: '98 adds 42 instead of doubling, while 108 and 124 break the constant ×2 geometric ratio.',
        distractorExplanationHi: '98 में दोगुने के बजाय 42 जोड़ा गया है, और 108 व 124 गुणोत्तर अनुपात ×2 का पालन नहीं करते।',
      },
      {
        id: 'cgl-r-mcq-2',
        tag: 'MCQ',
        yearOrPattern: 'SSC CGL Tier II Logic',
        difficulty: 'Medium',
        questionEn: 'What is the smaller angle between the hour and minute hands of a clock at 4:20?',
        questionHi: '4:20 बजे घड़ी की घंटे और मिनट की सुइयों के बीच का छोटा कोण क्या है?',
        optionsEn: ['0°', '10°', '20°', '30°'],
        optionsHi: ['0°', '10°', '20°', '30°'],
        correctIndex: 1,
        solutionStepsEn: 'Angle = |30H − 5.5M| = |30(4) − 5.5(20)| = |120 − 110| = 10°.',
        solutionStepsHi: 'कोण = |30H − 5.5M| = |30(4) − 5.5(20)| = |120 − 110| = 10°।',
        distractorExplanationEn: '0° ignores the hour hand advancing by 10° in 20 minutes; 20° and 30° misapply the 0.5°/min drift.',
        distractorExplanationHi: '0° घंटे की सुई के 20 मिनट में 10° खिसकने को छोड़ देता है; 20° व 30° गलत गति गणना से आते हैं।',
      },
    ],
  },
  {
    id: 'cgl-english',
    examId: 'ssc_cgl',
    subjectCode: 'CGL-EN',
    subjectEn: 'English Language & Comprehension',
    subjectHi: 'अंग्रेज़ी भाषा एवं बोध',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (45 Q · 135 M)',
    tierTag: 'Core',
    weightageLabel: 'Highest Single-Subject Weightage in Tier II',
    chapterTitleEn: 'Grammar Rules, Voice–Narration, Vocabulary & Cloze Test',
    chapterTitleHi: 'व्याकरण नियम, वाच्य-कथन, शब्दावली एवं क्लोज़ टेस्ट',
    overviewEn:
      'English alone carries 135 out of 390 merit marks in SSC CGL Tier II! Strong control of Active–Passive voice, Direct–Indirect narration, Subject–Verb Agreement, Fixed Prepositions, Root-word vocabulary, and Para-jumbles gives a decisive rank jump.',
    overviewHi:
      'SSC CGL टियर-II में अकेले अंग्रेज़ी 390 में से 135 अंक रखती है! एक्टिव-पैसिव, डायरेक्ट-इनडायरेक्ट, कर्ता-क्रिया सहमति, निश्चित पूर्वसर्ग, मूल-शब्द शब्दावली और पैरा-जंबल्स पर पकड़ रैंक में बड़ा अंतर लाती है।',
    notes: [
      {
        headingEn: 'Subject–Verb Agreement & High-Frequency Grammar Rules',
        headingHi: 'कर्ता-क्रिया सहमति एवं प्रमुख व्याकरण नियम',
        explanationEn:
          'Ignore prepositional phrases between subject and verb ("The quality of mangoes is good"). With "either…or / neither…nor", match the verb with the NEAREST subject. With "along with / as well as / together with", match the FIRST subject.',
        explanationHi:
          'कर्ता और क्रिया के बीच आने वाले पूर्वसर्ग वाक्यांशों को अनदेखा करें। "either…or / neither…nor" में क्रिया निकटतम कर्ता के अनुसार और "as well as / along with" में प्रथम कर्ता के अनुसार होती है।',
        formulaOrRule: 'Hardly/Scarcely … when  |  No sooner … than  |  One of + Plural Noun + Singular Verb',
        shortcutEn:
          'Conditional triplet: (1) If + V₁ → will + V₁, (2) If + V₂/were → would + V₁, (3) If + had + V₃ → would have + V₃.',
        shortcutHi:
          'शर्तवाचक त्रिक: (1) If + V₁ → will + V₁, (2) If + V₂/were → would + V₁, (3) If + had + V₃ → would have + V₃।',
        workedExampleEn:
          'Correct: "No sooner had the train arrived than passengers rushed out." (Never use "when" with "No sooner".)',
        workedExampleHi:
          'सही: "No sooner had the train arrived than passengers rushed out." ("No sooner" के साथ हमेशा "than" लगता है।)',
      },
      {
        headingEn: 'Active–Passive Voice & Direct–Indirect Narration',
        headingHi: 'वाच्य (Voice) एवं कथन (Narration) शॉर्टकट',
        explanationEn:
          'In Voice, TENSE NEVER changes — only add a form of "be" + V₃ (continuous adds "being", perfect adds "been"). In Narration, tense shifts back one step when reporting verb is in past tense, except for universal truths.',
        explanationHi:
          'वाच्य में काल (Tense) कभी नहीं बदलता — केवल be का रूप + V₃ जुड़ता है। कथन में यदि मुख्य क्रिया भूतकाल में हो तो काल एक कदम पीछे जाता है (सार्वभौमिक सत्य को छोड़कर)।',
        formulaOrRule: 'Voice: V₂ → was/were + V₃  |  Narration: Simple Past → Past Perfect (had + V₃)',
        shortcutEn:
          'Eliminate 2–3 options instantly in Tier II just by checking the helping verb (is/was/has been/being) before reading the full sentence.',
        shortcutHi:
          'टियर-II में पूरा वाक्य पढ़ने से पहले केवल सहायक क्रिया (is/was/has been/being) देखकर 2–3 गलत विकल्प तुरंत काटें।',
        workedExampleEn:
          'Active: "She is writing a letter." → Passive: "A letter is being written by her."',
        workedExampleHi:
          'Active: "She is writing a letter." → Passive: "A letter is being written by her."',
      },
      {
        headingEn: 'Vocabulary Roots, Cloze Test & Para-Jumbles (PQRS)',
        headingHi: 'शब्दावली रूट वर्ड्स, क्लोज़ टेस्ट एवं पैरा-जंबल',
        explanationEn:
          'Decode unfamiliar words using Latin/Greek roots (mal = bad, bene = good, omni = all, loqu = speak, chron = time). In PQRS, spot the independent opening sentence (no starting pronouns like He/They/This) and link mandatory pairs (noun → pronoun, cause → effect).',
        explanationHi:
          'लैटिन/ग्रीक मूल शब्दों (mal=बुरा, bene=अच्छा, omni=सभी, loqu=बोलना) से नए शब्दों का अर्थ निकालें। PQRS में स्वतंत्र आरंभिक वाक्य ढूँढ़ें और संज्ञा → सर्वनाम के जोड़े मिलाएँ।',
        formulaOrRule: 'Cloze Clue: Look at the word BEFORE & AFTER the blank (collocation + grammar part of speech)',
        shortcutEn:
          'Read the entire Cloze passage once in 20 seconds to lock its tone (positive / critical / factual) before choosing any blank.',
        shortcutHi:
          'किसी रिक्त स्थान को भरने से पहले 20 सेकंड में पूरा क्लोज़ गद्यांश पढ़कर उसका भाव (सकारात्मक/आलोचनात्मक/तथ्यात्मक) पहचानें।',
        workedExampleEn:
          '"Benevolent" (bene + vol = wishing good) ↔ "Malevolent" (mal + vol = wishing evil).',
        workedExampleHi:
          '"Benevolent" (परोपकारी) ↔ "Malevolent" (दुर्भावनापूर्ण)।',
      },
    ],
    fastTricks: [
      { en: 'Fixed Prepositions: Prefer TO, Senior TO, Junior TO, Good AT, Congratulate ON, Refrain FROM, Cope WITH.', hi: 'निश्चित पूर्वसर्ग: Prefer TO, Senior TO, Junior TO, Good AT, Congratulate ON, Refrain FROM, Cope WITH।' },
      { en: '"Each/Every/Either/Neither" takes a singular verb even if followed by "of the + plural noun".', hi: '"Each/Every/Either/Neither" के साथ हमेशा एकवचन क्रिया लगती है।' },
      { en: 'In "Not only…but also", match parallelism: same part of speech after both halves.', hi: '"Not only…but also" के दोनों भागों के बाद समान व्याकरणिक रूप रखें।' },
    ],
    oneLiners: [
      { factEn: 'Caco- (bad), Eu- (good), Philo- (love), Mis- (hate), -cide (killing), -phobia (fear), -cracy (rule).', factHi: 'रूट शब्द: Caco-(बुरा), Eu-(अच्छा), Philo-(प्रेम), Mis-(घृणा), -cide(हत्या), -phobia(डर), -cracy(शासन)।' },
      { factEn: 'Never say "cope up with" — the correct idiom is "cope with".', factHi: '"cope up with" गलत है — सही प्रयोग "cope with" होता है।' },
      { factEn: 'Uncountable nouns never take "a/an" or plural -s: furniture, luggage, scenery, advice, information.', factHi: 'अगणनीय संज्ञाएँ बहुवचन नहीं बनतीं: furniture, luggage, scenery, advice, information।' },
    ],
    examTraps: [
      {
        trapEn: 'Writing "One of my friend is…" or "One of my friends are…".',
        trapHi: '"One of my friend is…" या "One of my friends are…" लिखना।',
        fixEn: 'Always write: "One of my friends IS…" (plural noun + singular verb).',
        fixHi: 'सही रूप हमेशा: "One of my friends IS…" (बहुवचन संज्ञा + एकवचन क्रिया)।',
      },
      {
        trapEn: 'Changing universal truth tense in Narration ("The teacher said the earth moved round the sun").',
        trapHi: 'सार्वभौमिक सत्य का काल Narration में बदल देना।',
        fixEn: 'Keep universal truths in Simple Present: "…the earth moves round the sun."',
        fixHi: 'सार्वभौमिक सत्य को हमेशा Simple Present में रखें।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CGL English Map',
      rootHi: 'CGL अंग्रेज़ी मैप',
      branches: [
        {
          id: 'cgl-e-b1',
          labelEn: 'Grammar Core Rules',
          labelHi: 'व्याकरण मुख्य नियम',
          color: '#1B4D89',
          subBranches: [
            { id: 'cgl-e-b1-1', labelEn: 'Subject Verb Agreement', labelHi: 'कर्ता क्रिया सहमति' },
            { id: 'cgl-e-b1-2', labelEn: 'Conditional Verb Pairs', labelHi: 'शर्तवाचक क्रिया जोड़े' },
            { id: 'cgl-e-b1-3', labelEn: 'Fixed Preposition List', labelHi: 'निश्चित पूर्वसर्ग सूची' },
          ],
        },
        {
          id: 'cgl-e-b2',
          labelEn: 'Voice & Narration',
          labelHi: 'वाच्य एवं कथन',
          color: '#D96B1C',
          subBranches: [
            { id: 'cgl-e-b2-1', labelEn: 'Voice Keeps Tense', labelHi: 'वाच्य काल समान' },
            { id: 'cgl-e-b2-2', labelEn: 'Narration Tense Backshift', labelHi: 'कथन काल परिवर्तन' },
            { id: 'cgl-e-b2-3', labelEn: 'Helping Verb Elimination', labelHi: 'सहायक क्रिया उन्मूलन' },
          ],
        },
        {
          id: 'cgl-e-b3',
          labelEn: 'Vocabulary Builder',
          labelHi: 'शब्दावली निर्माण',
          color: '#0E6B63',
          subBranches: [
            { id: 'cgl-e-b3-1', labelEn: 'Latin Greek Roots', labelHi: 'लैटिन ग्रीक रूट्स' },
            { id: 'cgl-e-b3-2', labelEn: 'Idioms & Phrases', labelHi: 'मुहावरे व वाक्यांश' },
            { id: 'cgl-e-b3-3', labelEn: 'One Word Substitution', labelHi: 'अनेक शब्दों एक शब्द' },
          ],
        },
        {
          id: 'cgl-e-b4',
          labelEn: 'Comprehension & PQRS',
          labelHi: 'बोध एवं PQRS',
          color: '#6D28D9',
          subBranches: [
            { id: 'cgl-e-b4-1', labelEn: 'Tone Based Cloze', labelHi: 'भाव आधारित क्लोज़' },
            { id: 'cgl-e-b4-2', labelEn: 'Mandatory Noun Pairs', labelHi: 'संज्ञा सर्वनाम जोड़े' },
            { id: 'cgl-e-b4-3', labelEn: 'Opening Sentence Clue', labelHi: 'प्रारंभिक वाक्य पहचान' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'cgl-e-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier II Error Spotting',
        difficulty: 'Medium',
        questionEn: 'Identify the error segment: "Neither the captain / nor the players / was present / at the briefing."',
        questionHi: 'त्रुटि वाला भाग पहचानें: "Neither the captain / nor the players / was present / at the briefing."',
        optionsEn: ['Neither the captain', 'nor the players', 'was present', 'at the briefing'],
        optionsHi: ['Neither the captain', 'nor the players', 'was present', 'at the briefing'],
        correctIndex: 2,
        solutionStepsEn: 'Rule of Proximity: with "Neither…nor", the verb agrees with the nearest subject ("the players" — plural). Therefore, replace "was present" with "were present".',
        solutionStepsHi: 'निकटता नियम: "Neither…nor" में क्रिया निकटतम कर्ता ("the players" — बहुवचन) के अनुसार लगती है, अतः "was present" को "were present" से बदलें।',
        distractorExplanationEn: 'The correlative conjunctions "Neither…nor" and the prepositional phrase "at the briefing" are grammatically accurate.',
        distractorExplanationHi: '"Neither…nor" संयोजक और "at the briefing" पूर्वसर्ग वाक्यांश व्याकरण की दृष्टि से पूर्णतः सही हैं।',
      },
      {
        id: 'cgl-e-mcq-2',
        tag: 'MCQ',
        yearOrPattern: 'SSC CGL Tier II Vocabulary',
        difficulty: 'Easy',
        questionEn: 'One-word substitution for "A person who hates mankind":',
        questionHi: '"मानवजाति से घृणा करने वाला व्यक्ति" के लिए एक शब्द:',
        optionsEn: ['Philanthropist', 'Misanthrope', 'Misogynist', 'Altruist'],
        optionsHi: ['Philanthropist', 'Misanthrope', 'Misogynist', 'Altruist'],
        correctIndex: 1,
        solutionStepsEn: 'Root breakdown: "mis-" = hate + "anthrop" = mankind → Misanthrope.',
        solutionStepsHi: 'मूल शब्द: "mis-" = घृणा + "anthrop" = मानव → Misanthrope।',
        distractorExplanationEn: 'Philanthropist loves/helps mankind, Misogynist hates women specifically, and Altruist is selflessly generous.',
        distractorExplanationHi: 'Philanthropist मानवप्रेमी है, Misogynist स्त्रियों से घृणा करता है, और Altruist निःस्वार्थ परोपकारी है।',
      },
    ],
  },
  {
    id: 'cgl-ga',
    examId: 'ssc_cgl',
    subjectCode: 'CGL-GA',
    subjectEn: 'General Awareness',
    subjectHi: 'सामान्य जागरूकता (GS)',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (25 Q · 75 M)',
    tierTag: 'Core',
    weightageLabel: 'High-Return Static + Current Affairs',
    chapterTitleEn: 'Polity, Modern History, Geography, Economy & General Science',
    chapterTitleHi: 'राजव्यवस्था, आधुनिक इतिहास, भूगोल, अर्थव्यवस्था व विज्ञान',
    overviewEn:
      'SSC CGL General Awareness rewards high-frequency factual recall across Articles of the Constitution, Modern History movements, Indian rivers/passes, RBI monetary policy tools, Vitamins/SI units, and classical arts/festivals.',
    overviewHi:
      'SSC CGL सामान्य जागरूकता में संविधान के अनुच्छेद, आधुनिक इतिहास के आंदोलन, भारत की नदियाँ/दर्रे, RBI मौद्रिक नीति, विटामिन/SI मात्रक और शास्त्रीय नृत्य-त्योहार से बार-बार प्रश्न आते हैं।',
    notes: [
      {
        headingEn: 'Indian Polity: Key Articles & Constitutional Bodies',
        headingHi: 'भारतीय राजव्यवस्था: प्रमुख अनुच्छेद व संवैधानिक निकाय',
        explanationEn:
          'Revise Fundamental Rights (Art. 12–35), DPSP (Art. 36–51), Fundamental Duties (Art. 51A via 42nd Amendment 1976), Emergency powers (Art. 352, 356, 360), and Constitutional Amendments (42nd, 44th, 61st, 73rd, 74th, 86th, 101st GST).',
        explanationHi:
          'मौलिक अधिकार (अनु. 12–35), DPSP (अनु. 36–51), मौलिक कर्तव्य (अनु. 51A, 42वाँ संशोधन 1976), आपातकाल (352, 356, 360) और प्रमुख संशोधन (42, 44, 61, 73, 74, 86, 101 GST) प्रमुख हैं।',
        formulaOrRule: 'Writs (Art. 32 SC / Art. 226 HC): Habeas Corpus · Mandamus · Prohibition · Certiorari · Quo Warranto',
        shortcutEn:
          'Link bodies to Articles: Election Commission (324), Finance Commission (280), UPSC (315), CAG (148), Attorney General (76).',
        shortcutHi:
          'निकाय-अनुच्छेद जोड़े: निर्वाचन आयोग (324), वित्त आयोग (280), UPSC (315), CAG (148), महान्यायवादी (76)।',
        workedExampleEn:
          'Right to Education (6–14 yrs) was added under Article 21A by the 86th Constitutional Amendment Act, 2002.',
        workedExampleHi:
          'शिक्षा का अधिकार (6–14 वर्ष) 86वें संविधान संशोधन अधिनियम, 2002 द्वारा अनुच्छेद 21A में जोड़ा गया।',
      },
      {
        headingEn: 'Modern History, Rivers, Economy & Everyday Science',
        headingHi: 'आधुनिक इतिहास, नदियाँ, अर्थव्यवस्था एवं सामान्य विज्ञान',
        explanationEn:
          'Track chronological milestones from 1885 (INC) to 1947; distinguish East-flowing (delta-forming: Ganga, Godavari, Krishna, Kaveri) vs West-flowing rivers (estuary: Narmada, Tapi); know RBI quantitative tools (CRR, SLR, Repo, Reverse Repo); and remember SI units and vitamin deficiency diseases.',
        explanationHi:
          '1885 (कांग्रेस स्थापना) से 1947 तक कालक्रम याद रखें; पूर्ववाहिनी (डेल्टा: गंगा, गोदावरी, कृष्णा, कावेरी) बनाम पश्चिमवाहिनी (एश्चुअरी: नर्मदा, तापी) नदियाँ; RBI के उपकरण (CRR, SLR, रेपो); और विटामिन कमी रोग याद रखें।',
        formulaOrRule: 'Repo ↑ → Money Supply ↓ → Inflation ↓  |  PH < 7 Acidic · PH = 7 Neutral · PH > 7 Basic',
        shortcutEn:
          'Fat-soluble vitamins: A, D, E, K (remember "KEDA"); Water-soluble: B-complex and C.',
        shortcutHi:
          'वसा में घुलनशील विटामिन: K, E, D, A ("कीड़ा"); जल में घुलनशील: B और C।',
        workedExampleEn:
          'Vitamin D deficiency causes Rickets (children) & Osteomalacia (adults); chemical name: Calciferol.',
        workedExampleHi:
          'विटामिन D की कमी से रिकेट्स (बच्चों में) होता है; रासायनिक नाम: कैल्सीफेरॉल।',
      },
    ],
    fastTricks: [
      { en: '8 Classical Dances of India: Bharatanatyam (TN), Kathak (UP/North), Kathakali & Mohiniyattam (Kerala), Kuchipudi (AP), Odissi (Odisha), Manipuri (Manipur), Sattriya (Assam).', hi: '8 शास्त्रीय नृत्य: भरतनाट्यम (तमिलनाडु), कथक (उत्तर भारत), कथकली व मोहिनीअट्टम (केरल), कुचिपुड़ी (आंध्र), ओडिसी, मणिपुरी, सत्रिया (असम)।' },
      { en: 'Order of Five Mughal Emperors: B-H-A-J-S-A (Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb).', hi: 'मुगल क्रम ट्रिक: B-H-A-J-S-A (बाबर, हुमायूँ, अकबर, जहाँगीर, शाहजहाँ, औरंगज़ेब)।' },
      { en: 'SI Units: Force=Newton, Pressure=Pascal, Work/Energy=Joule, Power=Watt, Resistance=Ohm, Frequency=Hertz.', hi: 'SI मात्रक: बल=न्यूटन, दाब=पास्कल, ऊर्जा=जूल, शक्ति=वॉट, प्रतिरोध=ओम, आवृत्ति=हर्ट्ज़।' },
    ],
    oneLiners: [
      { factEn: 'Art. 17 abolishes Untouchability; Art. 18 abolishes Titles; Art. 110 defines Money Bill.', factHi: 'अनु. 17 अस्पृश्यता अंत; अनु. 18 उपाधियों का अंत; अनु. 110 धन विधेयक।' },
      { factEn: 'Longest river entirely in India: Ganga (2525 km); Dakshin Ganga: Godavari.', factHi: 'भारत की सबसे लंबी नदी: गंगा (2525 किमी); दक्षिण गंगा: गोदावरी।' },
      { factEn: '42nd Amendment (1976) is called the "Mini Constitution"; added Socialist, Secular, Integrity.', factHi: '42वाँ संशोधन (1976) "मिनी संविधान" कहलाता है; समाजवादी, पंथनिरपेक्ष, अखंडता शब्द जोड़े गए।' },
      { factEn: 'Second Five-Year Plan (1956–61) followed the Mahalanobis model focusing on heavy industry.', factHi: 'दूसरी पंचवर्षीय योजना (1956–61) महालनोबिस मॉडल पर आधारित थी।' },
    ],
    examTraps: [
      {
        trapEn: 'Confusing Finance Commission (Art. 280) with NITI Aayog (non-constitutional body).',
        trapHi: 'वित्त आयोग (अनु. 280) को नीति आयोग (गैर-संवैधानिक) जैसा मान लेना।',
        fixEn: 'Finance Commission is constitutional; NITI Aayog was created by cabinet resolution (1 Jan 2015).',
        fixHi: 'वित्त आयोग संवैधानिक है; नीति आयोग कार्यकारी प्रस्ताव (1 जनवरी 2015) से बना।',
      },
      {
        trapEn: 'Marking Narmada as a Bay of Bengal delta river.',
        trapHi: 'नर्मदा को बंगाल की खाड़ी में डेल्टा बनाने वाली नदी मान लेना।',
        fixEn: 'Narmada & Tapi flow west into the Arabian Sea through rift valleys forming estuaries.',
        fixHi: 'नर्मदा और तापी पश्चिम की ओर अरब सागर में गिरती हैं और एश्चुअरी बनाती हैं।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CGL General Awareness',
      rootHi: 'CGL सामान्य जागरूकता',
      branches: [
        {
          id: 'cgl-ga-b1',
          labelEn: 'Polity & Constitution',
          labelHi: 'राजव्यवस्था व संविधान',
          color: '#1B4D89',
          subBranches: [
            { id: 'cgl-ga-b1-1', labelEn: 'Fundamental Rights 12-35', labelHi: 'मौलिक अधिकार 12-35' },
            { id: 'cgl-ga-b1-2', labelEn: 'Key Amendments 42 44 86', labelHi: 'संशोधन 42 44 86' },
            { id: 'cgl-ga-b1-3', labelEn: 'Constitutional Bodies Articles', labelHi: 'संवैधानिक निकाय अनुच्छेद' },
          ],
        },
        {
          id: 'cgl-ga-b2',
          labelEn: 'History & Culture',
          labelHi: 'इतिहास एवं संस्कृति',
          color: '#D96B1C',
          subBranches: [
            { id: 'cgl-ga-b2-1', labelEn: 'Modern Movements 1885-1947', labelHi: 'आधुनिक आंदोलन 1885-1947' },
            { id: 'cgl-ga-b2-2', labelEn: 'Classical Dances States', labelHi: 'शास्त्रीय नृत्य राज्य' },
            { id: 'cgl-ga-b2-3', labelEn: 'Indus To Mughals', labelHi: 'सिंधु से मुगल' },
          ],
        },
        {
          id: 'cgl-ga-b3',
          labelEn: 'Geography & Economy',
          labelHi: 'भूगोल व अर्थव्यवस्था',
          color: '#0E6B63',
          subBranches: [
            { id: 'cgl-ga-b3-1', labelEn: 'Rivers Passes Parks', labelHi: 'नदियाँ दर्रे उद्यान' },
            { id: 'cgl-ga-b3-2', labelEn: 'RBI Policy Tools', labelHi: 'RBI मौद्रिक उपकरण' },
            { id: 'cgl-ga-b3-3', labelEn: 'Five Year Plans', labelHi: 'पंचवर्षीय योजनाएँ' },
          ],
        },
        {
          id: 'cgl-ga-b4',
          labelEn: 'General Science',
          labelHi: 'सामान्य विज्ञान',
          color: '#6D28D9',
          subBranches: [
            { id: 'cgl-ga-b4-1', labelEn: 'Vitamins Deficiency Diseases', labelHi: 'विटामिन कमी रोग' },
            { id: 'cgl-ga-b4-2', labelEn: 'Physics SI Units', labelHi: 'भौतिकी SI मात्रक' },
            { id: 'cgl-ga-b4-3', labelEn: 'Periodic Table Acids', labelHi: 'आवर्त सारणी अम्ल' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'cgl-ga-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier I Polity',
        difficulty: 'Easy',
        questionEn: 'Which Article of the Indian Constitution provides for the Comptroller and Auditor General (CAG) of India?',
        questionHi: 'भारतीय संविधान का कौन-सा अनुच्छेद भारत के नियंत्रक एवं महालेखा परीक्षक (CAG) से संबंधित है?',
        optionsEn: ['Article 76', 'Article 148', 'Article 280', 'Article 324'],
        optionsHi: ['अनुच्छेद 76', 'अनुच्छेद 148', 'अनुच्छेद 280', 'अनुच्छेद 324'],
        correctIndex: 1,
        solutionStepsEn: 'Article 148 establishes the independent office of the CAG of India, appointed by the President.',
        solutionStepsHi: 'अनुच्छेद 148 भारत के नियंत्रक एवं महालेखा परीक्षक (CAG) के स्वतंत्र पद की स्थापना करता है।',
        distractorExplanationEn: 'Art. 76 is Attorney General, Art. 280 is Finance Commission, and Art. 324 is Election Commission.',
        distractorExplanationHi: 'अनु. 76 महान्यायवादी, अनु. 280 वित्त आयोग और अनु. 324 निर्वाचन आयोग से संबंधित हैं।',
      },
      {
        id: 'cgl-ga-mcq-2',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier II Science',
        difficulty: 'Easy',
        questionEn: 'Which pair of vitamins is water-soluble?',
        questionHi: 'निम्नलिखित में से कौन-सा विटामिन युग्म जल में घुलनशील है?',
        optionsEn: ['Vitamin A & D', 'Vitamin B & C', 'Vitamin E & K', 'Vitamin A & K'],
        optionsHi: ['विटामिन A और D', 'विटामिन B और C', 'विटामिन E और K', 'विटामिन A और K'],
        correctIndex: 1,
        solutionStepsEn: 'Vitamin B-complex and Vitamin C dissolve in water and are not stored in body fat.',
        solutionStepsHi: 'विटामिन B-कॉम्प्लेक्स और विटामिन C जल में घुलनशील होते हैं।',
        distractorExplanationEn: 'Vitamins A, D, E, and K are all fat-soluble ("KEDA"), so any pair containing them is wrong.',
        distractorExplanationHi: 'विटामिन A, D, E और K वसा में घुलनशील होते हैं ("कीड़ा")।',
      },
    ],
  },
  {
    id: 'cgl-computer',
    examId: 'ssc_cgl',
    subjectCode: 'CGL-CK',
    subjectEn: 'Computer Knowledge (Tier II)',
    subjectHi: 'कंप्यूटर ज्ञान (टियर-II)',
    tierLabel: 'Tier II Section III · 20 Q · 60 M (Qualifying)',
    tierTag: 'Tier II',
    weightageLabel: 'Mandatory Qualifying + Higher Cutoff for CPT Posts',
    chapterTitleEn: 'CPU Memory, MS Office, Networking & Cyber Security',
    chapterTitleHi: 'CPU मेमोरी, MS ऑफिस, नेटवर्किंग एवं साइबर सुरक्षा',
    overviewEn:
      'Even with high Maths/English marks, failing Computer Knowledge disqualifies a candidate in SSC CGL Tier II. Focus on memory hierarchy, OSI model layers, Excel formulas, keyboard shortcuts, and malware types.',
    overviewHi:
      'गणित और अंग्रेज़ी में अच्छे अंक होने पर भी कंप्यूटर ज्ञान में अनुत्तीर्ण होने पर SSC CGL टियर-II में चयन नहीं होता। मेमोरी पदानुक्रम, OSI मॉडल, Excel सूत्र, शॉर्टकट और मैलवेयर पर ध्यान दें।',
    notes: [
      {
        headingEn: 'Memory Hierarchy, Cache & Storage Units',
        headingHi: 'मेमोरी पदानुक्रम, कैश एवं संग्रहण इकाइयाँ',
        explanationEn:
          'Fastest to slowest: CPU Registers → L1/L2/L3 Cache (SRAM) → Main RAM (DRAM) → SSD/HDD → Optical/Magnetic Tape. Volatile memory (RAM, Cache) loses data when power turns off; Non-volatile (ROM, SSD, HDD) retains data.',
        explanationHi:
          'गति का क्रम: रजिस्टर → कैश (SRAM) → RAM (DRAM) → SSD/HDD → मैग्नेटिक टेप। अस्थायी (Volatile: RAM, Cache) बिजली जाने पर डेटा खो देती है; स्थायी (Non-volatile: ROM, SSD) सुरक्षित रखती है।',
        formulaOrRule: '1 Byte = 8 Bits  |  1 KB = 1024 B  |  1 MB = 1024 KB  |  1 GB = 1024 MB',
        shortcutEn:
          '4 bits = 1 Nibble. SRAM needs no refreshing (used in Cache); DRAM needs continuous refreshing (used in Main RAM).',
        shortcutHi:
          '4 बिट्स = 1 निबल। SRAM को रिफ्रेश नहीं चाहिए (कैश में); DRAM को निरंतर रिफ्रेश चाहिए (RAM में)।',
        workedExampleEn:
          'BIOS firmware is stored in ROM (EPROM/Flash), NOT in volatile RAM.',
        workedExampleHi:
          'BIOS फर्मवेयर स्थायी ROM में संग्रहीत होता है, RAM में नहीं।',
      },
      {
        headingEn: 'Networking Protocols, Shortcuts & Cyber Threats',
        headingHi: 'नेटवर्किंग प्रोटोकॉल, शॉर्टकट एवं साइबर खतरे',
        explanationEn:
          'Know key port numbers: HTTP(80), HTTPS(443), FTP(21), SMTP(25), DNS(53), POP3(110). Distinguish Virus (attaches to host file), Worm (self-replicates across networks), Trojan (disguised as legitimate), and Ransomware (encrypts data for payment).',
        explanationHi:
          'पोर्ट नंबर: HTTP(80), HTTPS(443), FTP(21), SMTP(25), DNS(53)। वायरस (होस्ट फ़ाइल से जुड़ता है), वर्म (स्वयं फैलता है), ट्रोजन (वैध बनकर आता है) और रैंसमवेयर (फ़ाइलें लॉक करता है)।',
        formulaOrRule: 'OSI 7 Layers (Bottom→Top): Physical · Data Link · Network · Transport · Session · Presentation · Application',
        shortcutEn:
          'Mnemonic: "Please Do Not Throw Sausage Pizza Away" (Physical → Application). MS Excel formula ALWAYS begins with "=" sign.',
        shortcutHi:
          'OSI ट्रिक: "Please Do Not Throw Sausage Pizza Away"। MS Excel का हर सूत्र "=" चिह्न से शुरू होता है।',
        workedExampleEn:
          'In MS Excel, "=SUM(A1:A5)" adds cells A1 through A5; shortcut Ctrl + Shift + L toggles Filters.',
        workedExampleHi:
          'MS Excel में "=SUM(A1:A5)" A1 से A5 तक जोड़ता है; फ़िल्टर के लिए Ctrl + Shift + L दबाते हैं।',
      },
    ],
    fastTricks: [
      { en: 'Shortcuts: Ctrl+K (Hyperlink), Ctrl+H (Replace), Ctrl+Shift+N (New Folder / Incognito), F2 (Rename / Edit cell), F7 (Spell Check).', hi: 'शॉर्टकट: Ctrl+K (हाइपरलिंक), Ctrl+H (रिप्लेस), F2 (नाम बदलना), F7 (स्पेलिंग जाँच)।' },
      { en: 'IPv4 = 32 bits (4 decimal octets); IPv6 = 128 bits (hexadecimal); MAC Address = 48 bits.', hi: 'IPv4 = 32 बिट; IPv6 = 128 बिट; MAC पता = 48 बिट।' },
    ],
    oneLiners: [
      { factEn: 'Router operates at OSI Layer 3 (Network); Switch at Layer 2 (Data Link); Hub at Layer 1 (Physical).', factHi: 'राउटर = लेयर 3 (नेटवर्क); स्विच = लेयर 2 (डेटा लिंक); हब = लेयर 1 (फिजिकल)।' },
      { factEn: 'SMTP sends email; IMAP/POP3 receives email; DNS translates domain names to IP addresses.', factHi: 'SMTP ईमेल भेजता है; IMAP/POP3 प्राप्त करता है; DNS डोमेन को IP में बदलता है।' },
    ],
    examTraps: [
      {
        trapEn: 'Marking MS Word shortcut Ctrl+Y as Undo.',
        trapHi: 'Ctrl+Y को Undo मान लेना।',
        fixEn: 'Ctrl+Z is Undo; Ctrl+Y is Redo.',
        fixHi: 'Ctrl+Z = Undo; Ctrl+Y = Redo।',
      },
    ],
    mindmap: {
      rootEn: 'CGL Computer Knowledge',
      rootHi: 'CGL कंप्यूटर ज्ञान',
      branches: [
        {
          id: 'cgl-ck-b1',
          labelEn: 'Hardware & Memory',
          labelHi: 'हार्डवेयर एवं मेमोरी',
          color: '#1B4D89',
          subBranches: [
            { id: 'cgl-ck-b1-1', labelEn: 'Registers Cache RAM SSD', labelHi: 'रजिस्टर कैश RAM SSD' },
            { id: 'cgl-ck-b1-2', labelEn: 'SRAM vs DRAM', labelHi: 'SRAM बनाम DRAM' },
            { id: 'cgl-ck-b1-3', labelEn: 'Volatile Non Volatile', labelHi: 'अस्थायी व स्थायी' },
          ],
        },
        {
          id: 'cgl-ck-b2',
          labelEn: 'MS Office & Excel',
          labelHi: 'MS ऑफिस व Excel',
          color: '#D96B1C',
          subBranches: [
            { id: 'cgl-ck-b2-1', labelEn: 'Excel Cell Formulas', labelHi: 'Excel सूत्र नियम' },
            { id: 'cgl-ck-b2-2', labelEn: 'Key Keyboard Shortcuts', labelHi: 'प्रमुख कीबोर्ड शॉर्टकट' },
            { id: 'cgl-ck-b2-3', labelEn: 'PowerPoint Slide Modes', labelHi: 'स्लाइड शो मोड' },
          ],
        },
        {
          id: 'cgl-ck-b3',
          labelEn: 'Networking & Ports',
          labelHi: 'नेटवर्किंग एवं पोर्ट',
          color: '#0E6B63',
          subBranches: [
            { id: 'cgl-ck-b3-1', labelEn: 'OSI Seven Layers', labelHi: 'OSI सात परतें' },
            { id: 'cgl-ck-b3-2', labelEn: 'HTTP 80 HTTPS 443', labelHi: 'HTTP 80 HTTPS 443' },
            { id: 'cgl-ck-b3-3', labelEn: 'IPv4 32 IPv6 128', labelHi: 'IPv4 32 IPv6 128' },
          ],
        },
        {
          id: 'cgl-ck-b4',
          labelEn: 'Cyber Security',
          labelHi: 'साइबर सुरक्षा',
          color: '#6D28D9',
          subBranches: [
            { id: 'cgl-ck-b4-1', labelEn: 'Virus Worm Trojan', labelHi: 'वायरस वर्म ट्रोजन' },
            { id: 'cgl-ck-b4-2', labelEn: 'Phishing & Spoofing', labelHi: 'फ़िशिंग एवं स्पूफ़िंग' },
            { id: 'cgl-ck-b4-3', labelEn: 'Firewall & Encryption', labelHi: 'फ़ायरवॉल व एन्क्रिप्शन' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'cgl-ck-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier II Computer',
        difficulty: 'Easy',
        questionEn: 'Which type of malware disguises itself as legitimate software to trick users into installing it?',
        questionHi: 'कौन-सा मैलवेयर उपयोगकर्ता को धोखा देने के लिए वैध सॉफ़्टवेयर का रूप धारण करता है?',
        optionsEn: ['Worm', 'Trojan Horse', 'Spyware', 'Adware'],
        optionsHi: ['वर्म', 'ट्रोजन हॉर्स', 'स्पाइवेयर', 'एडवेयर'],
        correctIndex: 1,
        solutionStepsEn: 'A Trojan Horse pretends to be useful or harmless software, unlike a worm which spreads automatically across networks.',
        solutionStepsHi: 'ट्रोजन हॉर्स उपयोगी सॉफ़्टवेयर होने का दिखावा करता है ताकि उपयोगकर्ता स्वयं उसे इंस्टॉल करे।',
        distractorExplanationEn: 'Worms self-replicate without deception, Spyware silently monitors activity, and Adware displays unwanted advertisements.',
        distractorExplanationHi: 'वर्म स्वयं फैलता है, स्पाइवेयर जासूसी करता है, और एडवेयर अवांछित विज्ञापन दिखाता है।',
      },
    ],
  },
  {
    id: 'cgl-optional',
    examId: 'ssc_cgl',
    subjectCode: 'CGL-OPT',
    subjectEn: 'Statistics (JSO) & Finance–Economics (AAO)',
    subjectHi: 'सांख्यिकी (JSO) एवं वित्त-अर्थशास्त्र (AAO)',
    tierLabel: 'Tier II Optional Paper II & Paper III · 100 Q · 200 M',
    tierTag: 'Optional',
    weightageLabel: 'Only for JSO / AAO Specialized Posts',
    chapterTitleEn: 'Correlation, Regression, Index Numbers & Double-Entry Accounting',
    chapterTitleHi: 'सहसंबंध, प्रतिगमन, सूचकांक एवं दोहरा लेखा प्रणाली',
    overviewEn:
      'Paper II (Statistics for JSO) covers Dispersion, Correlation, Regression, Probability Distributions, and Sampling. Paper III (Finance & Economics for AAO) covers Fundamental Accounting Concepts, Trial Balance, Micro/Macro Economics, and FRBM/Fiscal Policy.',
    overviewHi:
      'पेपर-II (JSO हेतु सांख्यिकी) में परिक्षेपण, सहसंबंध, प्रतिगमन और प्रायिकता बंटन आते हैं। पेपर-III (AAO हेतु वित्त-अर्थशास्त्र) में लेखांकन, तलपट, व्यष्टि-समष्टि अर्थशास्त्र और राजकोषीय नीति शामिल हैं।',
    notes: [
      {
        headingEn: 'Paper II (JSO): Correlation, Regression & Distributions',
        headingHi: 'पेपर-II (JSO): सहसंबंध, प्रतिगमन एवं बंटन',
        explanationEn:
          'Karl Pearson correlation coefficient r lies between −1 and +1, independent of origin and scale. Regression coefficients bxy and byx satisfy r = ±√(bxy × byx) and share the same sign as r.',
        explanationHi:
          'कार्ल पियर्सन सहसंबंध गुणांक r हमेशा −1 और +1 के बीच होता है तथा मूल बिंदु व पैमाने से स्वतंत्र है। r = ±√(bxy × byx) और दोनों प्रतिगमन गुणांकों का चिह्न समान होता है।',
        formulaOrRule: 'r ∈ [−1, +1]  |  Binomial Mean = np, Var = npq  |  Poisson Mean = Variance = λ',
        shortcutEn:
          'If bxy > 1, then byx must be < 1 because their product r² cannot exceed 1.',
        shortcutHi:
          'यदि bxy > 1 हो, तो byx अनिवार्यतः < 1 होगा क्योंकि उनका गुणनफल r² ≤ 1 रहता है।',
        workedExampleEn:
          'Given byx = 0.8 and bxy = 0.45 → r = +√(0.8 × 0.45) = √0.36 = +0.6.',
        workedExampleHi:
          'यदि byx = 0.8 और bxy = 0.45 → r = +√(0.8 × 0.45) = √0.36 = +0.6।',
      },
      {
        headingEn: 'Paper III (AAO): Accounting Golden Rules & Economics',
        headingHi: 'पेपर-III (AAO): लेखांकन नियम एवं अर्थशास्त्र',
        explanationEn:
          'Apply the three golden rules of double-entry bookkeeping (Personal, Real, Nominal). In Economics, distinguish Price Elasticity (Ed = %ΔQ / %ΔP), GDP at Factor Cost vs Market Price, and Fiscal Deficit = Total Expenditure − Total Non-Debt Receipts.',
        explanationHi:
          'दोहरा लेखा प्रणाली के तीन स्वर्णिम नियम (व्यक्तिगत, वास्तविक, नाममात्र) लागू करें। अर्थशास्त्र में मांग की लोच और राजकोषीय घाटा (कुल व्यय − गैर-ऋण प्राप्तियाँ) मुख्य सूत्र हैं।',
        formulaOrRule: 'Assets = Liabilities + Capital  |  GDP(MP) = GDP(FC) + Net Indirect Taxes',
        shortcutEn:
          'Nominal Account rule: Debit all expenses & losses; Credit all incomes & gains. Depreciation is a non-cash expense.',
        shortcutHi:
          'नाममात्र खाता: सभी व्यय/हानि डेबिट; सभी आय/लाभ क्रेडिट। मूल्यह्रास एक गैर-नकद व्यय है।',
        workedExampleEn:
          'If Total Expenditure = ₹100 Cr and Total Receipts excluding borrowings = ₹82 Cr, Fiscal Deficit = ₹18 Cr.',
        workedExampleHi:
          'यदि कुल व्यय = ₹100 करोड़ और उधार रहित कुल प्राप्तियाँ = ₹82 करोड़, तो राजकोषीय घाटा = ₹18 करोड़।',
      },
    ],
    fastTricks: [
      { en: 'Normal distribution: Mean = Median = Mode; Skewness = 0; 68–95–99.7 empirical rule.', hi: 'सामान्य बंटन: माध्य = माध्यिका = बहुलक; विषमता = 0; 68–95–99.7 नियम।' },
      { en: 'Laspeyres index uses base-year weights (q₀); Paasche uses current-year weights (q₁).', hi: 'लैस्पेयरेस सूचकांक आधार वर्ष भार (q₀) और पाशे चालू वर्ष भार (q₁) उपयोग करता है।' },
    ],
    oneLiners: [
      { factEn: 'Fisher’s Ideal Index = √(Laspeyres × Paasche); satisfies both Time & Factor Reversal tests.', factHi: 'फ़िशर का आदर्श सूचकांक = √(लैस्पेयरेस × पाशे); समय व कारक उत्क्रमण जाँच पूरी करता है।' },
      { factEn: 'Error of Omission & Principle do NOT affect Trial Balance agreement.', factHi: 'चूक और सैद्धांतिक अशुद्धियाँ तलपट के मिलान को प्रभावित नहीं करतीं।' },
    ],
    examTraps: [
      {
        trapEn: 'Giving opposite signs to bxy and byx.',
        trapHi: 'bxy और byx के विपरीत चिह्न चुन लेना।',
        fixEn: 'bxy, byx, and r ALWAYS carry the exact same sign (+ or −).',
        fixHi: 'bxy, byx और r का चिह्न हमेशा समान (+ या −) होता है।',
      },
    ],
    mindmap: {
      rootEn: 'CGL JSO & AAO Optional',
      rootHi: 'CGL वैकल्पिक पेपर II-III',
      branches: [
        {
          id: 'cgl-opt-b1',
          labelEn: 'Correlation & Regression',
          labelHi: 'सहसंबंध व प्रतिगमन',
          color: '#1B4D89',
          subBranches: [
            { id: 'cgl-opt-b1-1', labelEn: 'Pearson r Bounds', labelHi: 'पियर्सन r सीमा' },
            { id: 'cgl-opt-b1-2', labelEn: 'Geometric Mean Regression', labelHi: 'प्रतिगमन गुणोत्तर माध्य' },
            { id: 'cgl-opt-b1-3', labelEn: 'Same Sign Rule', labelHi: 'समान चिह्न नियम' },
          ],
        },
        {
          id: 'cgl-opt-b2',
          labelEn: 'Probability Distributions',
          labelHi: 'प्रायिकता बंटन',
          color: '#D96B1C',
          subBranches: [
            { id: 'cgl-opt-b2-1', labelEn: 'Binomial np npq', labelHi: 'द्विपद np npq' },
            { id: 'cgl-opt-b2-2', labelEn: 'Poisson Mean Var', labelHi: 'पॉइसन माध्य प्रसरण' },
            { id: 'cgl-opt-b2-3', labelEn: 'Normal 68 95 99', labelHi: 'सामान्य 68 95 99' },
          ],
        },
        {
          id: 'cgl-opt-b3',
          labelEn: 'Accounting Fundamentals',
          labelHi: 'लेखांकन आधारभूत नियम',
          color: '#0E6B63',
          subBranches: [
            { id: 'cgl-opt-b3-1', labelEn: 'Three Golden Rules', labelHi: 'तीन स्वर्णिम नियम' },
            { id: 'cgl-opt-b3-2', labelEn: 'Trial Balance Errors', labelHi: 'तलपट अशुद्धियाँ' },
            { id: 'cgl-opt-b3-3', labelEn: 'Depreciation Non Cash', labelHi: 'मूल्यह्रास गैर-नकद' },
          ],
        },
        {
          id: 'cgl-opt-b4',
          labelEn: 'Economics & Budget',
          labelHi: 'अर्थशास्त्र व बजट',
          color: '#B88A24',
          subBranches: [
            { id: 'cgl-opt-b4-1', labelEn: 'Demand Elasticity Ed', labelHi: 'मांग लोच Ed' },
            { id: 'cgl-opt-b4-2', labelEn: 'GDP MP vs FC', labelHi: 'GDP MP बनाम FC' },
            { id: 'cgl-opt-b4-3', labelEn: 'Fiscal Deficit Formula', labelHi: 'राजकोषीय घाटा सूत्र' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'cgl-opt-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CGL Tier II Paper II (JSO)',
        difficulty: 'Medium',
        questionEn: 'For a Poisson distribution, if the Mean is 9, what is its Standard Deviation?',
        questionHi: 'एक पॉइसन बंटन का माध्य 9 हो, तो उसका मानक विचलन क्या होगा?',
        optionsEn: ['9', '3', '4.5', '81'],
        optionsHi: ['9', '3', '4.5', '81'],
        correctIndex: 1,
        solutionStepsEn: 'In a Poisson distribution, Mean = Variance = λ = 9. Therefore SD = √Variance = √9 = 3.',
        solutionStepsHi: 'पॉइसन बंटन में माध्य = प्रसरण = λ = 9, अतः मानक विचलन = √9 = 3।',
        distractorExplanationEn: '9 is the variance (not SD), 81 squares the mean, and 4.5 halves it incorrectly.',
        distractorExplanationHi: '9 प्रसरण है, 81 माध्य का वर्ग है, और 4.5 गलत आधा मान है।',
      },
    ],
  },
];
