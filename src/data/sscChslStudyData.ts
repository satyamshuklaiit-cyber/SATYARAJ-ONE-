import { SscSubjectStudyModule } from '@/types/curriculum';

export const SSC_CHSL_STUDY_MODULES: SscSubjectStudyModule[] = [
  {
    id: 'chsl-quant',
    examId: 'ssc_chsl',
    subjectCode: 'CHSL-QA',
    subjectEn: 'Quantitative Aptitude',
    subjectHi: 'संख्यात्मक अभिरुचि (गणित)',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (30 Q · 90 M)',
    tierTag: 'Core',
    weightageLabel: '10+2 Level · Focus on Arithmetic & DI',
    chapterTitleEn: 'Percentages, Ratio, SI–CI, Elementary Geometry & Data Interpretation',
    chapterTitleHi: 'प्रतिशत, अनुपात, साधारण-चक्रवृद्धि ब्याज, ज्यामिति व DI',
    overviewEn:
      'SSC CHSL focuses more strongly on crisp 10+2 arithmetic (Percentage, Ratio, Average, Profit–Loss, Discount, SI–CI), elementary geometry/trigonometry, and quick table/bar/pie Data Interpretation rather than heavy calculus or JSO statistics.',
    overviewHi:
      'SSC CHSL में 10+2 स्तर का सटीक अंकगणित (प्रतिशत, अनुपात, औसत, लाभ-हानि, छूट, SI–CI), प्रारंभिक ज्यामिति/त्रिकोणमिति और तालिका/बार/पाई डेटा व्याख्या (DI) पर अधिक ज़ोर दिया जाता है।',
    notes: [
      {
        headingEn: 'Percentage, Ratio & Average Foundations',
        headingHi: 'प्रतिशत, अनुपात एवं औसत की नींव',
        explanationEn:
          'When expenditure stays constant, Price and Consumption are inversely proportional (e.g., Price +25% → Consumption −20%). For consecutive numbers or any Arithmetic Progression (AP), Average is strictly the middle term = (First + Last)/2.',
        explanationHi:
          'जब व्यय स्थिर रहे, तो मूल्य और खपत व्युत्क्रमानुपाती होते हैं (जैसे मूल्य +25% → खपत −20%)। किसी भी समांतर श्रेणी (AP) या क्रमागत संख्याओं का औसत = (प्रथम + अंतिम)/2 होता है।',
        formulaOrRule: 'Price ↑ by r% → Consumption ↓ by [r/(100+r)]×100%  |  AP Avg = (a + l)/2',
        shortcutEn:
          'Replacement Average Trick: New value = Old value ± (n × change in average). Add if average rises; subtract if it drops.',
        shortcutHi:
          'प्रतिस्थापन औसत ट्रिक: नया मान = पुराना मान ± (संख्या × औसत में परिवर्तन)। औसत बढ़े तो जोड़ें, घटे तो घटाएँ।',
        workedExampleEn:
          'Price of sugar rises by 20%. Reduction in consumption to keep spend unchanged = (20/120)×100 = 16⅔%.',
        workedExampleHi:
          'चीनी का मूल्य 20% बढ़ा। खर्च स्थिर रखने हेतु खपत में कमी = (20/120)×100 = 16⅔%।',
      },
      {
        headingEn: 'Profit–Loss, Marked Price & Discount Ratios',
        headingHi: 'लाभ-हानि, अंकित मूल्य एवं छूट अनुपात',
        explanationEn:
          'Relate Cost Price (CP) and Marked Price (MP) directly using the Golden Ratio formula whenever both Profit % (p) and Discount % (d) are given. This avoids assuming CP = 100 and skips two unnecessary steps.',
        explanationHi:
          'जब लाभ % (p) और छूट % (d) दोनों दिए हों, तो CP = 100 मानने के बजाय सीधे स्वर्णिम अनुपात सूत्र से CP और MP की तुलना करें।',
        formulaOrRule: 'CP / MP = (100 − Discount%) / (100 + Profit%)',
        shortcutEn:
          'Effective single discount of d₁% and d₂% = d₁ + d₂ − (d₁×d₂)/100. Free-item discount % = [Free / (Paid + Free)] × 100.',
        shortcutHi:
          'दो छूट d₁% व d₂% की एकल छूट = d₁ + d₂ − (d₁×d₂)/100। मुफ्त वस्तु छूट % = [मुफ्त / (खरीदी + मुफ्त)] × 100।',
        workedExampleEn:
          '“Buy 3 Get 1 Free” → Total items received = 4, Free = 1 → Discount % = (1/4) × 100 = 25%.',
        workedExampleHi:
          '“3 खरीदें 1 मुफ्त पाएँ” → कुल वस्तुएँ = 4, मुफ्त = 1 → छूट % = (1/4) × 100 = 25%।',
      },
      {
        headingEn: 'Simple & Compound Interest Fast Doubling Rules',
        headingHi: 'साधारण एवं चक्रवृद्धि ब्याज के त्वरित नियम',
        explanationEn:
          'Under SI, interest earned every year is identical. Under CI, amount grows geometrically by factor (1 + R/100) per period. When interest is compounded half-yearly, double the time (2T) and halve the rate (R/2).',
        explanationHi:
          'साधारण ब्याज (SI) में प्रत्येक वर्ष ब्याज समान रहता है। चक्रवृद्धि ब्याज (CI) में मिश्रधन प्रति अवधि (1 + R/100) गुना बढ़ता है। अर्धवार्षिक संयोजन में समय दोगुना (2T) और दर आधी (R/2) करें।',
        formulaOrRule: 'SI = (P×R×T)/100  |  CI (2 yr eq. rate) = 2R + R²/100 %',
        shortcutEn:
          'CI Doubling Trick: If sum becomes k times in T years, it becomes kⁿ times in n×T years.',
        shortcutHi:
          'CI गुना ट्रिक: यदि धन T वर्ष में k गुना हो जाए, तो n×T वर्ष में kⁿ गुना हो जाता है।',
        workedExampleEn:
          'Effective CI rate at 10% p.a. for 2 years = 2(10) + 100/100 = 21%. On ₹5,000 → CI = ₹1,050.',
        workedExampleHi:
          '10% वार्षिक पर 2 वर्ष की प्रभावी CI दर = 2(10) + 100/100 = 21%। ₹5,000 पर CI = ₹1,050।',
      },
      {
        headingEn: 'Elementary Geometry, Trig & Data Interpretation (DI)',
        headingHi: 'प्रारंभिक ज्यामिति, त्रिकोणमिति एवं डेटा व्याख्या',
        explanationEn:
          'CHSL asks direct formula-based circle/triangle angles, 2D perimeter/area (rectangle, trapezium, rhombus), standard trig values (0°–90°), and quick percentage/ratio reading from Bar/Pie charts.',
        explanationHi:
          'CHSL में वृत्त/त्रिभुज कोण, 2D क्षेत्रफल (आयत, समलंब, समचतुर्भुज), मानक त्रिकोणमितीय मान (0°–90°) और बार/पाई चार्ट के प्रतिशत-अनुपात प्रश्न पूछे जाते हैं।',
        formulaOrRule: 'Pie Chart: 360° = 100%  ⇒  3.6° = 1%  |  Area of Rhombus = ½ × d₁ × d₂',
        shortcutEn:
          'In any DI question comparing ratios, cancel common zeros and approximate percentages (e.g., 49/198 ≈ 50/200 = 25%) before exact division.',
        shortcutHi:
          'DI के अनुपात प्रश्नों में समान शून्य काटें और निकटतम प्रतिशत अनुमान (जैसे 49/198 ≈ 25%) से समय बचाएँ।',
        workedExampleEn:
          'A sector of 72° in a pie chart represents 72 / 3.6 = 20% of total budget.',
        workedExampleHi:
          'पाई चार्ट में 72° का त्रिज्यखंड कुल बजट का 72 / 3.6 = 20% दर्शाता है।',
      },
    ],
    fastTricks: [
      { en: 'Pie Chart conversion: 18° = 5%, 36° = 10%, 54° = 15%, 72° = 20%, 90° = 25%.', hi: 'पाई चार्ट मान: 18° = 5%, 36° = 10%, 54° = 15%, 72° = 20%, 90° = 25%।' },
      { en: 'If x% increase is followed by x% decrease, ALWAYS net loss of x²/100 %.', hi: 'x% वृद्धि के बाद x% कमी होने पर हमेशा x²/100 % की शुद्ध हानि होती है।' },
      { en: 'Sum of interior angles of an n-sided polygon = (n − 2) × 180°.', hi: 'n-भुजा वाले बहुभुज के अंतःकोणों का योग = (n − 2) × 180°।' },
    ],
    oneLiners: [
      { factEn: 'Sum of first n natural numbers = n(n+1)/2; sum of first n odd numbers = n².', factHi: 'प्रथम n प्राकृत संख्याओं का योग = n(n+1)/2; प्रथम n विषम संख्याओं का योग = n²।' },
      { factEn: 'Exterior angle of a triangle equals the sum of the two opposite interior angles.', factHi: 'त्रिभुज का बाह्य कोण दो विपरीत अंतःकोणों के योग के बराबर होता है।' },
      { factEn: 'Diagonal of a cube = a√3; Lateral Surface Area = 4a²; Total Surface Area = 6a².', factHi: 'घन का विकर्ण = a√3; पार्श्व पृष्ठीय क्षेत्रफल = 4a²; कुल पृष्ठीय क्षेत्रफल = 6a²।' },
    ],
    examTraps: [
      {
        trapEn: 'Assuming “Buy 3 Get 1 Free” gives 33.33% discount.',
        trapHi: '“3 खरीदें 1 मुफ्त” पर 33.33% छूट मान लेना।',
        fixEn: 'Always divide Free items by TOTAL received items (1 / 4 = 25%), not paid items.',
        fixHi: 'छूट के लिए मुफ्त वस्तुओं को कुल प्राप्त वस्तुओं से भाग दें (1 / 4 = 25%)।',
      },
      {
        trapEn: 'Using degree values directly as percentages in Pie Charts.',
        trapHi: 'पाई चार्ट में डिग्री को सीधे प्रतिशत मान लेना।',
        fixEn: 'Always divide degrees by 3.6 to get percentage (360° = 100%).',
        fixHi: 'प्रतिशत निकालने के लिए डिग्री को हमेशा 3.6 से भाग दें।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CHSL Quant Map',
      rootHi: 'CHSL गणित मैप',
      branches: [
        {
          id: 'chsl-q-b1',
          labelEn: 'Percent & Ratio',
          labelHi: 'प्रतिशत व अनुपात',
          color: '#1B4D89',
          subBranches: [
            { id: 'chsl-q-b1-1', labelEn: 'Price Consumption Inverse', labelHi: 'मूल्य खपत व्युत्क्रम' },
            { id: 'chsl-q-b1-2', labelEn: 'AP Average Formula', labelHi: 'AP औसत सूत्र' },
            { id: 'chsl-q-b1-3', labelEn: 'CP MP Golden Ratio', labelHi: 'CP MP अनुपात' },
          ],
        },
        {
          id: 'chsl-q-b2',
          labelEn: 'Interest & Discount',
          labelHi: 'ब्याज एवं छूट',
          color: '#D96B1C',
          subBranches: [
            { id: 'chsl-q-b2-1', labelEn: 'Free Item Discount', labelHi: 'मुफ्त वस्तु छूट' },
            { id: 'chsl-q-b2-2', labelEn: 'Two Year CI Rate', labelHi: '2 वर्ष CI दर' },
            { id: 'chsl-q-b2-3', labelEn: 'CI Doubling Trick', labelHi: 'CI गुना ट्रिक' },
          ],
        },
        {
          id: 'chsl-q-b3',
          labelEn: 'Geometry & Mensuration',
          labelHi: 'ज्यामिति व क्षेत्रमिति',
          color: '#0E6B63',
          subBranches: [
            { id: 'chsl-q-b3-1', labelEn: 'Polygon Angle Sum', labelHi: 'बहुभुज कोण योग' },
            { id: 'chsl-q-b3-2', labelEn: 'Rhombus Diagonal Area', labelHi: 'समचतुर्भुज क्षेत्रफल' },
            { id: 'chsl-q-b3-3', labelEn: 'Cube LSA TSA Diagonal', labelHi: 'घन क्षेत्रफल विकर्ण' },
          ],
        },
        {
          id: 'chsl-q-b4',
          labelEn: 'Data Interpretation',
          labelHi: 'डेटा व्याख्या (DI)',
          color: '#B88A24',
          subBranches: [
            { id: 'chsl-q-b4-1', labelEn: 'Pie 3.6 Degree Rule', labelHi: 'पाई 3.6 डिग्री नियम' },
            { id: 'chsl-q-b4-2', labelEn: 'Bar Ratio Estimation', labelHi: 'बार अनुपात अनुमान' },
            { id: 'chsl-q-b4-3', labelEn: 'Table Growth Percent', labelHi: 'तालिका वृद्धि प्रतिशत' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'chsl-q-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CHSL Tier I Arithmetic',
        difficulty: 'Easy',
        questionEn: 'A retail store offers “Buy 4 Get 1 Free”. What is the equivalent discount percentage?',
        questionHi: 'एक दुकान “4 खरीदें 1 मुफ्त पाएँ” का ऑफर देती है। समतुल्य छूट प्रतिशत क्या है?',
        optionsEn: ['25%', '20%', '16.67%', '22%'],
        optionsHi: ['25%', '20%', '16.67%', '22%'],
        correctIndex: 1,
        solutionStepsEn: 'Free items = 1. Total items received = 4 + 1 = 5. Equivalent discount = (1 / 5) × 100 = 20%.',
        solutionStepsHi: 'मुफ्त वस्तु = 1। कुल प्राप्त वस्तुएँ = 4 + 1 = 5। छूट % = (1 / 5) × 100 = 20%।',
        distractorExplanationEn: '25% mistakenly divides by 4 paid items, 16.67% divides by 6 items, and 22% is an arbitrary distractor.',
        distractorExplanationHi: '25% गलती से 4 खरीदी वस्तुओं से भाग देता है और 16.67% कुल 6 वस्तुएँ मान लेता है।',
      },
      {
        id: 'chsl-q-mcq-2',
        tag: 'MCQ',
        yearOrPattern: 'SSC CHSL Data Interpretation',
        difficulty: 'Easy',
        questionEn: 'In a pie chart representing a family’s monthly expenditure, Education occupies a central angle of 54°. What percentage of expenditure goes to Education?',
        questionHi: 'एक परिवार के मासिक व्यय के पाई चार्ट में शिक्षा का केंद्रीय कोण 54° है। शिक्षा पर कितना प्रतिशत व्यय होता है?',
        optionsEn: ['12%', '15%', '18%', '20%'],
        optionsHi: ['12%', '15%', '18%', '20%'],
        correctIndex: 1,
        solutionStepsEn: 'Percentage = (54° / 360°) × 100 = 54 / 3.6 = 15%.',
        solutionStepsHi: 'प्रतिशत = (54° / 360°) × 100 = 54 / 3.6 = 15%।',
        distractorExplanationEn: '18% corresponds to 64.8°, 20% to 72°, and 12% to 43.2° in a 360° circle.',
        distractorExplanationHi: '18% = 64.8°, 20% = 72° और 12% = 43.2° के संगत होते हैं, 54° के नहीं।',
      },
    ],
  },
  {
    id: 'chsl-reasoning',
    examId: 'ssc_chsl',
    subjectCode: 'CHSL-GI',
    subjectEn: 'General Intelligence',
    subjectHi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (30 Q · 90 M)',
    tierTag: 'Core',
    weightageLabel: 'Fast Scoring · Figure Counting & Analogy',
    chapterTitleEn: 'Analogy, Order–Ranking, Calendar, Venn & Embedded Figures',
    chapterTitleHi: 'सादृश्यता, क्रम-रैंकिंग, कैलेंडर, वेन एवं छिपी आकृतियाँ',
    overviewEn:
      'SSC CHSL reasoning emphasizes quick visual pattern detection — Analogy, Odd-One-Out, Order & Ranking, Number/Letter Series, Calendar odd-days, Paper Cutting/Folding, and Embedded Figures.',
    overviewHi:
      'SSC CHSL तर्कशक्ति में त्वरित दृश्य पैटर्न पहचान — सादृश्यता, विषम चुनें, क्रम-रैंकिंग, संख्या/अक्षर श्रृंखला, कैलेंडर विषम दिन, कागज़ मोड़ना और छिपी आकृतियों पर विशेष ज़ोर रहता है।',
    notes: [
      {
        headingEn: 'Order–Ranking & Sitting Position Formulas',
        headingHi: 'क्रम-रैंकिंग एवं स्थिति निर्धारण सूत्र',
        explanationEn:
          'When one person’s rank from both Left (L) and Right (R) ends is known, subtract 1 so that person isn’t counted twice. For overlapping two-person positions, apply the overlap subtraction trick.',
        explanationHi:
          'जब एक ही व्यक्ति की स्थिति बाएँ (L) और दाएँ (R) दोनों ओर से ज्ञात हो, तो दोहरी गिनती हटाने के लिए 1 घटाएँ।',
        formulaOrRule: 'Total = Left + Right − 1  |  Non-overlapping Between = Total − (L + R)',
        shortcutEn:
          'Overlapping condition triggers ONLY when (L + R) > Total; then Between = (L + R) − Total − 2.',
        shortcutHi:
          'अतिव्यापन तभी होता है जब (L + R) > कुल; तब बीच में व्यक्ति = (L + R) − कुल − 2।',
        workedExampleEn:
          'Ravi is 14th from left and 19th from right in a row → Total = 14 + 19 − 1 = 32 students.',
        workedExampleHi:
          'रवि बाएँ से 14वें और दाएँ से 19वें स्थान पर है → कुल छात्र = 14 + 19 − 1 = 32।',
      },
      {
        headingEn: 'Odd-One-Out, Analogy & Figure Counting',
        headingHi: 'विषम पहचान, सादृश्यता एवं आकृति गणना',
        explanationEn:
          'For number analogies, check priority in order: Prime numbers → Cubes/Squares → Multiplication + Add → Digit Sum → Even/Odd. In figure counting, decompose symmetric rectangles/triangles into smaller grids.',
        explanationHi:
          'संख्या सादृश्यता में प्राथमिकता क्रम: अभाज्य संख्या → वर्ग/घन → गुणा+जोड़ → अंकों का योग → सम/विषम। आकृति गिनती में बड़े चित्र को सममित भागों में बाँटें।',
        formulaOrRule: 'Diagonals inside square (×) → Triangles = 2 × (smallest parts)',
        shortcutEn:
          'A square split by both diagonals has 4 small triangles → 4 × 2 = 8 total triangles immediately.',
        shortcutHi:
          'दोनों विकर्णों से विभाजित वर्ग में 4 छोटे त्रिभुज होते हैं → कुल त्रिभुज = 4 × 2 = 8।',
        workedExampleEn:
          'In 2 joined diagonal-split squares side by side: 8 + 8 + 2 hidden junction triangles = 18 triangles.',
        workedExampleHi:
          'साथ जुड़े दो विकर्ण-विभाजित वर्गों में: 8 + 8 + 2 संधि त्रिभुज = 18 त्रिभुज।',
      },
    ],
    fastTricks: [
      { en: 'A leap year occurs every 4 years, EXCEPT century years not divisible by 400 (1900 is NOT leap; 2000 IS).', hi: 'शताब्दी वर्ष केवल 400 से विभाज्य होने पर लीप वर्ष होता है (1900 सामान्य, 2000 लीप वर्ष)।' },
      { en: 'Calendar repeats: Leap year after +28 yrs; Leap+1 after +6 yrs; Leap+2/+3 after +11 yrs.', hi: 'कैलेंडर पुनरावृत्ति: लीप वर्ष +28; लीप+1 में +6; लीप+2/+3 में +11 वर्ष।' },
    ],
    oneLiners: [
      { factEn: 'First and last day of an ordinary year are ALWAYS the exact same weekday.', factHi: 'सामान्य वर्ष का प्रथम और अंतिम दिन हमेशा एक ही वार होता है।' },
      { factEn: 'In a rectangle grid of m×n cells, total rectangles = [m(m+1)/2] × [n(n+1)/2].', factHi: 'm×n ग्रिड में कुल आयत = [m(m+1)/2] × [n(n+1)/2]।' },
    ],
    examTraps: [
      {
        trapEn: 'Forgetting to subtract 1 in Total = Left + Right − 1.',
        trapHi: 'Total = Left + Right − 1 में 1 घटाना भूल जाना।',
        fixEn: 'Always verify with a tiny 3-person row: middle is 2nd from left & 2nd from right → 2+2−1 = 3.',
        fixHi: '3 लोगों की पंक्ति से जाँचें: बीच वाला दोनों ओर से 2रा → 2+2−1 = 3।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CHSL Reasoning Map',
      rootHi: 'CHSL तर्कशक्ति मैप',
      branches: [
        {
          id: 'chsl-r-b1',
          labelEn: 'Order & Ranking',
          labelHi: 'क्रम एवं रैंकिंग',
          color: '#1B4D89',
          subBranches: [
            { id: 'chsl-r-b1-1', labelEn: 'Total = L+R−1 Formula', labelHi: 'कुल = L+R−1 सूत्र' },
            { id: 'chsl-r-b1-2', labelEn: 'Overlap Subtraction Rule', labelHi: 'अतिव्यापन घटाव नियम' },
            { id: 'chsl-r-b1-3', labelEn: 'Position Swap Questions', labelHi: 'स्थान परिवर्तन प्रश्न' },
          ],
        },
        {
          id: 'chsl-r-b2',
          labelEn: 'Analogy & Classification',
          labelHi: 'सादृश्यता व वर्गीकरण',
          color: '#D96B1C',
          subBranches: [
            { id: 'chsl-r-b2-1', labelEn: 'Prime Priority Check', labelHi: 'अभाज्य प्राथमिकता जाँच' },
            { id: 'chsl-r-b2-2', labelEn: 'Square Cube Shifts', labelHi: 'वर्ग घन अंतर' },
            { id: 'chsl-r-b2-3', labelEn: 'Digit Sum Logic', labelHi: 'अंक योग तर्क' },
          ],
        },
        {
          id: 'chsl-r-b3',
          labelEn: 'Calendar & Odd Days',
          labelHi: 'कैलेंडर व विषम दिन',
          color: '#0E6B63',
          subBranches: [
            { id: 'chsl-r-b3-1', labelEn: 'Century 400 Leap Rule', labelHi: 'शताब्दी 400 लीप नियम' },
            { id: 'chsl-r-b3-2', labelEn: 'Year Repeat Cycle', labelHi: 'वर्ष पुनरावृत्ति चक्र' },
            { id: 'chsl-r-b3-3', labelEn: 'First Last Day Match', labelHi: 'प्रथम अंतिम दिन समान' },
          ],
        },
        {
          id: 'chsl-r-b4',
          labelEn: 'Visual Non-Verbal',
          labelHi: 'दृश्य अशाब्दिक तर्क',
          color: '#6D28D9',
          subBranches: [
            { id: 'chsl-r-b4-1', labelEn: 'Triangle Counting Formula', labelHi: 'त्रिभुज गणना सूत्र' },
            { id: 'chsl-r-b4-2', labelEn: 'Paper Fold Mirror', labelHi: 'कागज़ मोड़ दर्पण' },
            { id: 'chsl-r-b4-3', labelEn: 'Embedded Figure Rotation', labelHi: 'छिपी आकृति पहचान' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'chsl-r-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CHSL Tier I Ranking',
        difficulty: 'Easy',
        questionEn: 'In a class row, Ananya ranks 11th from the top and 27th from the bottom. How many students are in the row?',
        questionHi: 'एक पंक्ति में अनन्या ऊपर से 11वें और नीचे से 27वें स्थान पर है। पंक्ति में कुल कितने छात्र हैं?',
        optionsEn: ['38', '37', '36', '39'],
        optionsHi: ['38', '37', '36', '39'],
        correctIndex: 1,
        solutionStepsEn: 'Total = Top + Bottom − 1 = 11 + 27 − 1 = 37 students.',
        solutionStepsHi: 'कुल = ऊपर + नीचे − 1 = 11 + 27 − 1 = 37 छात्र।',
        distractorExplanationEn: '38 double-counts Ananya, 36 subtracts 2 erroneously, and 39 adds 1 instead of subtracting.',
        distractorExplanationHi: '38 में अनन्या दो बार गिनी गई है, 36 में 2 घटा दिया गया और 39 में 1 जोड़ दिया गया है।',
      },
    ],
  },
  {
    id: 'chsl-english',
    examId: 'ssc_chsl',
    subjectCode: 'CHSL-EN',
    subjectEn: 'English Language',
    subjectHi: 'अंग्रेज़ी भाषा',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (40 Q · 120 M)',
    tierTag: 'Core',
    weightageLabel: 'High Merit Share · Spelling + Grammar + Cloze',
    chapterTitleEn: 'Tenses, Articles, Prepositions, Spelling & Sentence Improvement',
    chapterTitleHi: 'काल, आर्टिकल, पूर्वसर्ग, वर्तनी एवं वाक्य सुधार',
    overviewEn:
      'SSC CHSL English rewards strong accuracy in Commonly Misspelled Words, Articles (A/An/The), Prepositions, Tenses, Synonyms–Antonyms, Idioms, and crisp 5-blank Cloze Passages.',
    overviewHi:
      'SSC CHSL अंग्रेज़ी में वर्तनी शुद्धता (Spelling), आर्टिकल (A/An/The), पूर्वसर्ग, काल, समानार्थी-विलोम, मुहावरे और 5 रिक्त स्थान वाले क्लोज़ टेस्ट से उच्च अंक मिलते हैं।',
    notes: [
      {
        headingEn: 'Articles (A / An / The) & Sound-Based Rule',
        headingHi: 'आर्टिकल (A / An / The) एवं ध्वनि नियम',
        explanationEn:
          'Choose "A" vs "An" strictly by the opening SOUND, never the first letter! Words like "university" (yu sound) take "A", while "hour", "honest", and "MLA" (vowel sounds) take "An". Use "The" for unique bodies, superlatives, rivers, ranges, and previously introduced nouns.',
        explanationHi:
          '"A" और "An" का चयन प्रथम अक्षर से नहीं बल्कि प्रथम ध्वनि से करें: "university" (य् ध्वनि) के साथ "A" और "hour / honest / MLA" (स्वर ध्वनि) के साथ "An"।',
        formulaOrRule: 'Vowel Sound → AN (an hour, an FIR)  |  Consonant Sound → A (a European, a one-rupee note)',
        shortcutEn:
          'Do NOT use "The" before names of languages, meals (regular), games, or proper nouns of countries (except plural/republic names like the USA, the UK).',
        shortcutHi:
          'भाषा, नियमित भोजन, खेल और सामान्य देश के नाम से पहले "The" न लगाएँ (अपवाद: the USA, the UK)।',
        workedExampleEn:
          'Correct: "He is an honest officer carrying a useful document."',
        workedExampleHi:
          'सही: "He is an honest officer carrying a useful document."',
      },
      {
        headingEn: 'Spelling Mastery & Confusable Homonyms',
        headingHi: 'वर्तनी शुद्धता एवं भ्रामक शब्द जोड़े',
        explanationEn:
          'CHSL reliably includes 2–3 spelling error questions every shift. Learn double-letter anchors (accommodate, committee, embarrass, occurrence, maintenance, separate) and distinguish Affect (verb) vs Effect (noun), Principal (head) vs Principle (rule).',
        explanationHi:
          'CHSL की हर पाली में 2–3 वर्तनी प्रश्न आते हैं। दोहरे अक्षर वाले शब्द (accommodate, committee, embarrass, separate) और Affect/Effect, Principal/Principle का अंतर याद रखें।',
        formulaOrRule: 'A-C-C-O-M-M-O-D-A-T-E (double c, double m)  |  C-O-M-M-I-T-T-E-E (mm, tt, ee)',
        shortcutEn:
          'Remember: “There is A RAT in sepARATe” and “Never lie in beLIEve” (i before e except after c: receive).',
        shortcutHi:
          'ट्रिक: sep-A-RAT-e (A-R-A-T) और receive में c के बाद हमेशा ei आता है।',
        workedExampleEn:
          '"The heavy rain will affect (verb) the match, creating a lasting effect (noun) on the pitch."',
        workedExampleHi:
          '"भारी बारिश मैच को affect (प्रभावित करना) करेगी और इसका गहरा effect (प्रभाव) पड़ेगा।"',
      },
    ],
    fastTricks: [
      { en: 'Since = exact point of time (since 2019, since Monday); For = duration (for 3 years, for two hours).', hi: 'Since = निश्चित बिंदु समय (since 2019); For = अवधि (for 3 years)।' },
      { en: 'Between = 2 items/people; Among = 3 or more items/people.', hi: 'Between = 2 के बीच; Among = 3 या अधिक के बीच।' },
    ],
    oneLiners: [
      { factEn: '“Accommodate”, “Maintenance”, “Millennium”, “Privilege”, and “Supersede” are top SSC CHSL spelling traps.', factHi: '“Accommodate”, “Maintenance”, “Millennium”, “Privilege” और “Supersede” प्रमुख वर्तनी प्रश्न हैं।' },
      { factEn: '“Comprise” does NOT take “of” in active voice (use “consists of” or simply “comprises”).', factHi: 'Active voice में “Comprise” के बाद “of” नहीं लगता (“consists of” सही है)।' },
    ],
    examTraps: [
      {
        trapEn: 'Writing “an university” or “a honest man”.',
        trapHi: '“an university” या “a honest man” लिख देना।',
        fixEn: 'Judge strictly by spoken sound: “a university” (yoo), “an honest man” (silent h).',
        fixHi: 'उच्चारण ध्वनि देखें: “a university” और “an honest man”।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CHSL English Map',
      rootHi: 'CHSL अंग्रेज़ी मैप',
      branches: [
        {
          id: 'chsl-e-b1',
          labelEn: 'Articles & Prepositions',
          labelHi: 'आर्टिकल व पूर्वसर्ग',
          color: '#1B4D89',
          subBranches: [
            { id: 'chsl-e-b1-1', labelEn: 'Sound Based A An', labelHi: 'ध्वनि आधारित A An' },
            { id: 'chsl-e-b1-2', labelEn: 'Since Point For Duration', labelHi: 'Since बिंदु For अवधि' },
            { id: 'chsl-e-b1-3', labelEn: 'Between Two Among Many', labelHi: 'Between दो Among अनेक' },
          ],
        },
        {
          id: 'chsl-e-b2',
          labelEn: 'Spelling & Homonyms',
          labelHi: 'वर्तनी एवं युग्म शब्द',
          color: '#D96B1C',
          subBranches: [
            { id: 'chsl-e-b2-1', labelEn: 'Double Letter Anchors', labelHi: 'दोहरे अक्षर ट्रिक' },
            { id: 'chsl-e-b2-2', labelEn: 'Affect Verb Effect Noun', labelHi: 'Affect क्रिया Effect संज्ञा' },
            { id: 'chsl-e-b2-3', labelEn: 'Receive I After E', labelHi: 'Receive ei नियम' },
          ],
        },
        {
          id: 'chsl-e-b3',
          labelEn: 'Grammar Correction',
          labelHi: 'व्याकरण वाक्य सुधार',
          color: '#0E6B63',
          subBranches: [
            { id: 'chsl-e-b3-1', labelEn: 'Tense Sequence Checks', labelHi: 'काल क्रम जाँच' },
            { id: 'chsl-e-b3-2', labelEn: 'Comprise Without Of', labelHi: 'Comprise बिना Of' },
            { id: 'chsl-e-b3-3', labelEn: 'Pronoun Case Clarity', labelHi: 'सर्वनाम कारक स्पष्टता' },
          ],
        },
        {
          id: 'chsl-e-b4',
          labelEn: 'Vocab & Cloze Test',
          labelHi: 'शब्दावली व क्लोज़ टेस्ट',
          color: '#6D28D9',
          subBranches: [
            { id: 'chsl-e-b4-1', labelEn: 'Synonym Antonym Elimination', labelHi: 'विलोम समानार्थी उन्मूलन' },
            { id: 'chsl-e-b4-2', labelEn: 'Idiom Context Meaning', labelHi: 'मुहावरा संदर्भ अर्थ' },
            { id: 'chsl-e-b4-3', labelEn: 'Five Blank Tone Read', labelHi: 'क्लोज़ भाव पठन' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'chsl-e-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CHSL Tier I Spelling',
        difficulty: 'Easy',
        questionEn: 'Select the correctly spelled word:',
        questionHi: 'सही वर्तनी वाला शब्द चुनिए:',
        optionsEn: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'],
        optionsHi: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'],
        correctIndex: 2,
        solutionStepsEn: '“Accommodate” contains TWO c’s and TWO m’s: A-C-C-O-M-M-O-D-A-T-E.',
        solutionStepsHi: '“Accommodate” में दो C और दो M होते हैं: A-C-C-O-M-M-O-D-A-T-E।',
        distractorExplanationEn: 'All other spellings drop at least one required double letter (“cc” or “mm”).',
        distractorExplanationHi: 'अन्य सभी विकल्पों में दोहरे अक्षर (“cc” या “mm”) की कमी है।',
      },
    ],
  },
  {
    id: 'chsl-ga',
    examId: 'ssc_chsl',
    subjectCode: 'CHSL-GA',
    subjectEn: 'General Awareness',
    subjectHi: 'सामान्य जागरूकता (GS)',
    tierLabel: 'Tier I (25 Q · 50 M) & Tier II (20 Q · 60 M)',
    tierTag: 'Core',
    weightageLabel: 'Static GK, Polity Basics, Sports & Festivals',
    chapterTitleEn: 'Indian Static GK, Polity Snapshots, History, Rivers & Everyday Science',
    chapterTitleHi: 'स्टैटिक GK, राजव्यवस्था सार, इतिहास, नदियाँ एवं विज्ञान',
    overviewEn:
      'SSC CHSL General Awareness leans strongly toward crisp Static GK — National Parks, Classical/Folk Dances, Sports Trophies, Important Days, Books & Authors, Basic Constitutional Articles, and Current Affairs (last 6–8 months).',
    overviewHi:
      'SSC CHSL सामान्य जागरूकता में स्टैटिक GK — राष्ट्रीय उद्यान, लोक/शास्त्रीय नृत्य, खेल ट्रॉफियाँ, प्रमुख दिवस, पुस्तक-लेखक, मूल अनुच्छेद और पिछले 6–8 माह के करंट अफेयर्स प्रमुख हैं।',
    notes: [
      {
        headingEn: 'National Parks, Folk Dances & Sports Trophies',
        headingHi: 'राष्ट्रीय उद्यान, लोक नृत्य एवं खेल ट्रॉफियाँ',
        explanationEn:
          'Link each state with its flagship National Park and folk dance: Assam (Kaziranga / Bihu), Gujarat (Gir / Garba), Rajasthan (Ranthambore / Ghoomar), Kerala (Periyar / Kathakali), Madhya Pradesh (Kanha & Kuno). Track major cups: Santosh/Durand (Football), Ranji/Deodhar (Cricket), Thomas/Uber (Badminton).',
        explanationHi:
          'प्रत्येक राज्य के प्रमुख उद्यान व नृत्य जोड़ें: असम (काजीरंगा/बिहू), गुजरात (गिर/गरबा), राजस्थान (रणथंभौर/घूमर), केरल (पेरियार/कथकली)। प्रमुख कप: संतोष/डूरंड (फुटबॉल), रणजी (क्रिकेट), थॉमस/उबेर (बैडमिंटन)।',
        formulaOrRule: 'Thomas Cup = Men’s Badminton  |  Uber Cup = Women’s Badminton  |  Davis Cup = Tennis',
        shortcutEn:
          'Remember “1973” for Project Tiger (started at Jim Corbett NP, Uttarakhand — India’s first National Park, formerly Hailey NP).',
        shortcutHi:
          'प्रोजेक्ट टाइगर = 1973 (जिम कॉर्बेट उद्यान, उत्तराखंड — भारत का पहला राष्ट्रीय उद्यान)।',
        workedExampleEn:
          'Keibul Lamjao (Manipur) is the world’s only floating National Park, home to the Sangai deer.',
        workedExampleHi:
          'केइबुल लामजाओ (मणिपुर) विश्व का एकमात्र तैरता राष्ट्रीय उद्यान है (संगाई हिरण का निवास)।',
      },
      {
        headingEn: 'Polity Basics, Dates & Everyday Science One-Liners',
        headingHi: 'राजव्यवस्था मूल तथ्य, दिवस एवं सामान्य विज्ञान',
        explanationEn:
          'Memorize minimum ages (President/Governor 35, Rajya Sabha 30, Lok Sabha/Assembly 25, Panchayat 21, Voting 18 via 61st Amendment), SI units, chemical names of common compounds, and key Indian science achievements (ISRO missions).',
        explanationHi:
          'न्यूनतम आयु याद रखें (राष्ट्रपति/राज्यपाल 35, राज्यसभा 30, लोकसभा 25, पंचायत 21, मतदान 18 — 61वाँ संशोधन), सामान्य रासायनिक नाम और प्रमुख ISRO मिशन।',
        formulaOrRule: 'Baking Soda = NaHCO₃  |  Washing Soda = Na₂CO₃·10H₂O  |  Bleaching Powder = CaOCl₂',
        shortcutEn:
          'Age Ladder: Vote (18) → Panchayat (21) → Lok Sabha (25) → Rajya Sabha (30) → President (35).',
        shortcutHi:
          'आयु सीढ़ी: मतदान (18) → पंचायत (21) → लोकसभा (25) → राज्यसभा (30) → राष्ट्रपति (35)।',
        workedExampleEn:
          'Voting age was lowered from 21 to 18 years by the 61st Constitutional Amendment Act, 1988.',
        workedExampleHi:
          'मतदान आयु 21 से 18 वर्ष 61वें संविधान संशोधन अधिनियम, 1988 द्वारा की गई।',
      },
    ],
    fastTricks: [
      { en: 'Key Days: 12 Jan (Youth), 25 Jan (Voters), 28 Feb (Science), 22 Apr (Earth), 5 Jun (Environment), 16 Sep (Ozone).', hi: 'दिवस: 12 जन (युवा), 25 जन (मतदाता), 28 फ़र (विज्ञान), 22 अप्र (पृथ्वी), 5 जून (पर्यावरण), 16 सित (ओज़ोन)।' },
      { en: 'Planets in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune (“My Very Educated Mother Just Served Us Noodles”).', hi: 'ग्रह क्रम: बुध, शुक्र, पृथ्वी, मंगल, बृहस्पति, शनि, अरुण, वरुण।' },
    ],
    oneLiners: [
      { factEn: 'First Indian Nobel Laureate: Rabindranath Tagore (1913, Literature for Gitanjali).', factHi: 'प्रथम भारतीय नोबेल विजेता: रवींद्रनाथ टैगोर (1913, गीतांजलि)।' },
      { factEn: 'Normal human blood pH is slightly basic: 7.35 to 7.45.', factHi: 'मानव रक्त का सामान्य pH मान हल्का क्षारीय: 7.35 से 7.45 होता है।' },
    ],
    examTraps: [
      {
        trapEn: 'Mixing up Baking Soda (NaHCO₃) and Washing Soda (Na₂CO₃·10H₂O).',
        trapHi: 'बेकिंग सोडा (NaHCO₃) और धावन सोडा (Na₂CO₃·10H₂O) में भ्रम होना।',
        fixEn: '“B” = Bi-carbonate (Baking = NaHCO₃); Washing has “10 water molecules” for cleaning.',
        fixHi: 'बेकिंग = बाइकार्बोनेट (NaHCO₃); धावन (वॉशिंग) में 10 जल अणु होते हैं।',
      },
    ],
    mindmap: {
      rootEn: 'SSC CHSL General Awareness',
      rootHi: 'CHSL सामान्य जागरूकता',
      branches: [
        {
          id: 'chsl-ga-b1',
          labelEn: 'Static GK & Culture',
          labelHi: 'स्टैटिक GK व संस्कृति',
          color: '#1B4D89',
          subBranches: [
            { id: 'chsl-ga-b1-1', labelEn: 'Parks Dances Festivals', labelHi: 'उद्यान नृत्य त्योहार' },
            { id: 'chsl-ga-b1-2', labelEn: 'Sports Trophies Cups', labelHi: 'खेल ट्रॉफी एवं कप' },
            { id: 'chsl-ga-b1-3', labelEn: 'Important National Days', labelHi: 'प्रमुख राष्ट्रीय दिवस' },
          ],
        },
        {
          id: 'chsl-ga-b2',
          labelEn: 'Polity Snapshots',
          labelHi: 'राजव्यवस्था सार',
          color: '#D96B1C',
          subBranches: [
            { id: 'chsl-ga-b2-1', labelEn: 'Minimum Age Ladder', labelHi: 'न्यूनतम आयु सीढ़ी' },
            { id: 'chsl-ga-b2-2', labelEn: '61st Voting Amendment', labelHi: '61वाँ मतदान संशोधन' },
            { id: 'chsl-ga-b2-3', labelEn: 'Parliament Basic Structure', labelHi: 'संसद मूल ढाँचा' },
          ],
        },
        {
          id: 'chsl-ga-b3',
          labelEn: 'Everyday Science',
          labelHi: 'दैनिक विज्ञान',
          color: '#0E6B63',
          subBranches: [
            { id: 'chsl-ga-b3-1', labelEn: 'Baking Washing Formulas', labelHi: 'बेकिंग धावन सूत्र' },
            { id: 'chsl-ga-b3-2', labelEn: 'Human Blood pH', labelHi: 'मानव रक्त pH' },
            { id: 'chsl-ga-b3-3', labelEn: 'ISRO Key Missions', labelHi: 'प्रमुख ISRO मिशन' },
          ],
        },
        {
          id: 'chsl-ga-b4',
          labelEn: 'Current Affairs',
          labelHi: 'समसामयिकी',
          color: '#B88A24',
          subBranches: [
            { id: 'chsl-ga-b4-1', labelEn: 'Awards & Summits', labelHi: 'पुरस्कार व सम्मेलन' },
            { id: 'chsl-ga-b4-2', labelEn: 'Government Welfare Schemes', labelHi: 'सरकारी कल्याण योजनाएँ' },
            { id: 'chsl-ga-b4-3', labelEn: 'Recent Sports Winners', labelHi: 'हालिया खेल विजेता' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'chsl-ga-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CHSL Tier I Chemistry',
        difficulty: 'Easy',
        questionEn: 'What is the chemical formula of Baking Soda?',
        questionHi: 'बेकिंग सोडा का रासायनिक सूत्र क्या है?',
        optionsEn: ['Na₂CO₃', 'NaHCO₃', 'CaOCl₂', 'NaOH'],
        optionsHi: ['Na₂CO₃', 'NaHCO₃', 'CaOCl₂', 'NaOH'],
        correctIndex: 1,
        solutionStepsEn: 'Baking Soda is Sodium Hydrogen Carbonate (Sodium Bicarbonate): NaHCO₃.',
        solutionStepsHi: 'बेकिंग सोडा सोडियम बाइकार्बोनेट (NaHCO₃) है।',
        distractorExplanationEn: 'Na₂CO₃ is Soda Ash / Washing Soda base, CaOCl₂ is Bleaching Powder, and NaOH is Caustic Soda.',
        distractorExplanationHi: 'Na₂CO₃ धावन सोडा, CaOCl₂ ब्लीचिंग पाउडर और NaOH कास्टिक सोडा है।',
      },
    ],
  },
  {
    id: 'chsl-computer-dest',
    examId: 'ssc_chsl',
    subjectCode: 'CHSL-CK',
    subjectEn: 'Computer Proficiency & Typing / DEST',
    subjectHi: 'कंप्यूटर प्रवीणता एवं टाइपिंग / DEST',
    tierLabel: 'Tier II (15 Q · 45 M + Qualifying Typing Test)',
    tierTag: 'Tier II',
    weightageLabel: 'Mandatory Qualifying for LDC / JSA / DEO',
    chapterTitleEn: 'Computer Basics, MS Office, Email Security & Typing Speed Rules',
    chapterTitleHi: 'कंप्यूटर मूल सिद्धांत, MS ऑफिस, ईमेल सुरक्षा एवं टाइपिंग मानक',
    overviewEn:
      'CHSL Tier II tests 15 essential Computer MCQs alongside a mandatory Skill/Typing Test. DEO candidates need 8,000 Key Depressions/hour (15,000 for select ministries), while LDC/JSA candidates need 35 WPM (English) or 30 WPM (Hindi).',
    overviewHi:
      'CHSL टियर-II में 15 कंप्यूटर प्रश्नों के साथ अनिवार्य कौशल/टाइपिंग परीक्षा होती है। DEO के लिए 8,000 की-डिप्रेशन/घंटा और LDC/JSA के लिए 35 WPM (अंग्रेज़ी) या 30 WPM (हिन्दी) अनिवार्य है।',
    notes: [
      {
        headingEn: 'Basic Architecture, Input–Output & Shortcut Keys',
        headingHi: 'कंप्यूटर संरचना, इनपुट-आउटपुट एवं शॉर्टकट कुंजियाँ',
        explanationEn:
          'CPU has three core units: ALU (Arithmetic & Logic), CU (Control Unit), and Registers. Know Input devices (Keyboard, Mouse, Scanner, MICR, OCR) vs Output devices (Monitor, Printer, Plotter, Speaker).',
        explanationHi:
          'CPU के तीन प्रमुख भाग हैं: ALU (गणित व तर्क), CU (नियंत्रण इकाई) और रजिस्टर। इनपुट उपकरण (कीबोर्ड, स्कैनर, MICR, OCR) और आउटपुट उपकरण (मॉनिटर, प्रिंटर, प्लॉटर) का अंतर समझें।',
        formulaOrRule: 'LDC/JSA Typing: 35 WPM (EN) / 30 WPM (HI)  |  DEO DEST: 8,000 KDPH (15 min)',
        shortcutEn:
          'Common Word/Browser Shortcuts: Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+P (Print), Ctrl+F (Find), Ctrl+T (New Tab), Ctrl+W (Close Tab).',
        shortcutHi:
          'प्रमुख शॉर्टकट: Ctrl+C (कॉपी), Ctrl+V (पेस्ट), Ctrl+P (प्रिंट), Ctrl+F (खोजें), Ctrl+T (नया टैब), Ctrl+W (टैब बंद करें)।',
        workedExampleEn:
          '1500 characters typed cleanly in 5 minutes = 300 chars/min ÷ 5 = 60 WPM (standard 5 keystrokes = 1 word).',
        workedExampleHi:
          '5 मिनट में 1500 अक्षर टाइप करना = 300 अक्षर/मिनट ÷ 5 = 60 WPM (मानक: 5 कीस्ट्रोक = 1 शब्द)।',
      },
      {
        headingEn: 'Email, Internet Safety & Typing Accuracy Tips',
        headingHi: 'ईमेल, इंटरनेट सुरक्षा एवं टाइपिंग सटीकता टिप्स',
        explanationEn:
          'In Email: "CC" (Carbon Copy) shares recipients visibly; "BCC" (Blind Carbon Copy) hides recipient emails from others. For typing accuracy, avoid backspace loops and keep steady rhythm over sudden bursts.',
        explanationHi:
          'ईमेल में CC सभी प्राप्तकर्ताओं को दिखता है, जबकि BCC अन्य प्राप्तकर्ताओं के पते छुपाता है। टाइपिंग में अचानक तेज़ गति से बचें और स्थिर लय व सटीकता बनाए रखें।',
        formulaOrRule: 'HTTPS = HTTP + TLS/SSL Encryption  |  URL = Uniform Resource Locator',
        shortcutEn:
          'Practice straight-copy touch typing on clean 15-minute paragraphs without looking down at keys; aim for ≥ 98% accuracy.',
        shortcutHi:
          'बिना कीबोर्ड देखे 15 मिनट के अनुच्छेदों पर टच टाइपिंग का अभ्यास करें और ≥ 98% सटीकता लक्ष्य रखें।',
        workedExampleEn:
          'Sending a mass circular without exposing everyone’s email ID requires placing addresses in the BCC field.',
        workedExampleHi:
          'सभी की ईमेल ID छुपाकर एक साथ सूचना भेजने के लिए पते BCC फ़ील्ड में डालें।',
      },
    ],
    fastTricks: [
      { en: '1 Byte = 8 Bits; 1 KB = 1024 Bytes; 1 Word standard in SSC typing = 5 key depressions.', hi: '1 बाइट = 8 बिट; 1 KB = 1024 बाइट; SSC टाइपिंग में 1 शब्द = 5 कीस्ट्रोक।' },
      { en: 'OCR reads printed characters; MICR reads magnetic ink codes on bank cheques.', hi: 'OCR मुद्रित अक्षर पढ़ता है; MICR बैंक चेक की चुंबकीय स्याही पढ़ता है।' },
    ],
    oneLiners: [
      { factEn: 'F5 refreshes browser/starts PowerPoint slideshow; Shift+F5 starts from current slide.', factHi: 'F5 ब्राउज़र रिफ्रेश/स्लाइड शो आरंभ करता है; Shift+F5 वर्तमान स्लाइड से शुरू करता है।' },
      { factEn: 'Full form of PDF: Portable Document Format; Wi-Fi: Wireless Fidelity.', factHi: 'PDF: Portable Document Format; Wi-Fi: Wireless Fidelity।' },
    ],
    examTraps: [
      {
        trapEn: 'Assuming CC hides recipient email addresses from one another.',
        trapHi: 'यह मान लेना कि CC अन्य प्राप्तकर्ताओं के ईमेल पते छुपाता है।',
        fixEn: 'CC is visible to all; ONLY BCC hides recipients from each other.',
        fixHi: 'CC सबको दिखता है; केवल BCC ईमेल पते छुपाता है।',
      },
    ],
    mindmap: {
      rootEn: 'CHSL Computer & Typing',
      rootHi: 'CHSL कंप्यूटर व टाइपिंग',
      branches: [
        {
          id: 'chsl-ck-b1',
          labelEn: 'Computer Fundamentals',
          labelHi: 'कंप्यूटर मूल सिद्धांत',
          color: '#1B4D89',
          subBranches: [
            { id: 'chsl-ck-b1-1', labelEn: 'CPU ALU CU Registers', labelHi: 'CPU ALU CU रजिस्टर' },
            { id: 'chsl-ck-b1-2', labelEn: 'OCR MICR Input Output', labelHi: 'OCR MICR इनपुट आउटपुट' },
            { id: 'chsl-ck-b1-3', labelEn: 'Bit Byte KB Units', labelHi: 'बिट बाइट KB इकाई' },
          ],
        },
        {
          id: 'chsl-ck-b2',
          labelEn: 'MS Office Shortcuts',
          labelHi: 'MS ऑफिस शॉर्टकट',
          color: '#D96B1C',
          subBranches: [
            { id: 'chsl-ck-b2-1', labelEn: 'Ctrl C V P F', labelHi: 'Ctrl C V P F' },
            { id: 'chsl-ck-b2-2', labelEn: 'F5 Slide Show Start', labelHi: 'F5 स्लाइड शो प्रारंभ' },
            { id: 'chsl-ck-b2-3', labelEn: 'Tab New Close Keys', labelHi: 'नया व बंद टैब' },
          ],
        },
        {
          id: 'chsl-ck-b3',
          labelEn: 'Email & Safety',
          labelHi: 'ईमेल एवं सुरक्षा',
          color: '#0E6B63',
          subBranches: [
            { id: 'chsl-ck-b3-1', labelEn: 'CC Visible BCC Hidden', labelHi: 'CC दृश्य BCC गुप्त' },
            { id: 'chsl-ck-b3-2', labelEn: 'HTTPS Encrypted Web', labelHi: 'HTTPS सुरक्षित वेब' },
            { id: 'chsl-ck-b3-3', labelEn: 'URL Full Form', labelHi: 'URL पूर्ण रूप' },
          ],
        },
        {
          id: 'chsl-ck-b4',
          labelEn: 'Typing & DEST Test',
          labelHi: 'टाइपिंग एवं DEST जाँच',
          color: '#B88A24',
          subBranches: [
            { id: 'chsl-ck-b4-1', labelEn: 'LDC 35 EN 30 HI', labelHi: 'LDC 35 EN 30 HI' },
            { id: 'chsl-ck-b4-2', labelEn: 'DEO 8000 KDPH Speed', labelHi: 'DEO 8000 KDPH गति' },
            { id: 'chsl-ck-b4-3', labelEn: 'Five Keystrokes One Word', labelHi: '5 कीस्ट्रोक एक शब्द' },
          ],
        },
      ],
    },
    questions: [
      {
        id: 'chsl-ck-mcq-1',
        tag: 'PYQ',
        yearOrPattern: 'SSC CHSL Tier II Computer',
        difficulty: 'Easy',
        questionEn: 'Which email field hides recipients’ email addresses from other recipients of the same message?',
        questionHi: 'कौन-सा ईमेल फ़ील्ड एक ही संदेश के अन्य प्राप्तकर्ताओं से ईमेल पते छुपाता है?',
        optionsEn: ['To', 'CC', 'BCC', 'Subject'],
        optionsHi: ['To', 'CC', 'BCC', 'Subject'],
        correctIndex: 2,
        solutionStepsEn: 'BCC stands for Blind Carbon Copy; addresses placed in BCC remain hidden from all other recipients.',
        solutionStepsHi: 'BCC (ब्लाइंड कार्बन कॉपी) में रखे गए पते अन्य सभी प्राप्तकर्ताओं को नहीं दिखते।',
        distractorExplanationEn: 'Both To and CC display all addresses publicly to recipients, while Subject holds only the email title.',
        distractorExplanationHi: 'To और CC दोनों में पते दिखते हैं, जबकि Subject केवल ईमेल का शीर्षक है।',
      },
    ],
  },
];
