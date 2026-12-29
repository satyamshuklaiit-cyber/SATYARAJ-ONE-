import { UniversalChapter } from '@/types/universalChapter';

export const CBSE_CLASS12_PHYSICS_CH1: UniversalChapter = {
  id: 'univ_cbse_c12_physics_ch1',
  exam: 'CBSE',
  stageOrClass: 'Class 12',
  subject: 'Physics',
  subjectHi: 'भौतिक विज्ञान',
  chapterTitle: {
    en: 'Electric Charges and Fields',
    hi: 'वैद्युत आवेश तथा क्षेत्र',
  },
  chapterNumber: 1,
  markingScheme: { positive: 1, negative: 0, label: '+1 / 0 (No Negative Marking)' },
  overview: {
    hook: [
      {
        en: 'Every spark, lightning bolt, and smartphone capacitive screen is governed by invisible electric charges exerting forces across empty space.',
        hi: 'प्रत्येक चिंगारी, आकाशीय बिजली और स्मार्टफोन की टच स्क्रीन अदृश्य वैद्युत आवेशों के बलों द्वारा नियंत्रित होती है।',
      },
      {
        en: 'This chapter builds Coulomb’s Law, Electric Field & Dipole torque, and Gauss’s Law — the foundation for all electrostatics and Class 12 board numericals.',
        hi: 'यह अध्याय कूलॉम का नियम, वैद्युत क्षेत्र व द्विध्रुव आघूर्ण और गॉस का नियम सिखाता है — जो संपूर्ण स्थिरवैद्युतिकी की नींव है।',
      },
      {
        en: 'Master three core derivations here to lock guaranteed 5-mark long answers and sharp Assertion–Reason MCQs.',
        hi: 'यहाँ के तीन प्रमुख व्युत्पन्न (derivations) सीखकर बोर्ड परीक्षा के 5-अंकीय प्रश्न और कथन-कारण MCQ सुनिश्चित करें।',
      },
    ],
    weightageSummary: {
      en: 'Electrostatics (Ch 1–2) carries ~8 marks in CBSE Class 12 Board (including 1 derivation + MCQs/A-R) and 1–2 questions in JEE Main/NEET.',
      hi: 'स्थिरवैद्युतिकी (अध्याय 1–2) CBSE कक्षा 12 बोर्ड में लगभग 8 अंक (व्युत्पन्न + MCQ) और JEE Main/NEET में 1–2 प्रश्न रखती है।',
    },
    weightageTrend: [
      { year: '2022', questionsOrMarks: 7 },
      { year: '2023', questionsOrMarks: 8 },
      { year: '2024', questionsOrMarks: 8 },
      { year: '2025', questionsOrMarks: 9 },
      { year: '2026', questionsOrMarks: 8 },
    ],
    prerequisites: [
      { en: 'Vector addition & resolution (Class 11)', hi: 'सदिश योग एवं वियोजन (कक्षा 11)' },
      { en: 'Basic trigonometry & solid symmetry', hi: 'मौलिक त्रिकोणमिति एवं सममिति' },
      { en: 'SI prefixes (μC, nC, pC) & dimensional analysis', hi: 'SI उपसर्ग (μC, nC, pC) व विमीय विश्लेषण' },
    ],
  },
  mindmap: {
    root: { en: 'Electric Charges & Fields', hi: 'वैद्युत आवेश तथा क्षेत्र' },
    branches: [
      {
        id: 'p1',
        color: '#4F46E5',
        label: { en: 'Charge Properties', hi: 'आवेश के गुण' },
        children: [
          { id: 'p1a', label: { en: 'Quantization: q = ±ne', hi: 'क्वांटीकरण: q = ±ne' } },
          { id: 'p1b', label: { en: 'Conservation Law', hi: 'आवेश संरक्षण नियम' } },
          { id: 'p1c', label: { en: 'Additivity (Scalar)', hi: 'योज्यता (अदिश)' } },
        ],
      },
      {
        id: 'p2',
        color: '#0EA5E9',
        label: { en: 'Coulomb’s Law', hi: 'कूलॉम का नियम' },
        children: [
          { id: 'p2a', label: { en: 'Inverse Square Force', hi: 'व्युत्क्रम वर्ग बल' } },
          { id: 'p2b', label: { en: 'Medium Constant k', hi: 'माध्यम परावैद्युतांक k' } },
          { id: 'p2c', label: { en: 'Superposition Principle', hi: 'अध्यारोपण सिद्धांत' } },
        ],
      },
      {
        id: 'p3',
        color: '#10B981',
        label: { en: 'Electric Dipole', hi: 'वैद्युत द्विध्रुव' },
        children: [
          { id: 'p3a', label: { en: 'Axial vs Equatorial E', hi: 'अक्षीय व निरक्षीय क्षेत्र' } },
          { id: 'p3b', label: { en: 'Torque: τ = p×E', hi: 'बल आघूर्ण: τ = p×E' } },
          { id: 'p3c', label: { en: 'Dipole Direction − to +', hi: 'दिशा − से +' } },
        ],
      },
      {
        id: 'p4',
        color: '#F59E0B',
        label: { en: 'Gauss’s Law', hi: 'गॉस का नियम' },
        children: [
          { id: 'p4a', label: { en: 'Flux: Φ = q/ε₀', hi: 'फ्लक्स: Φ = q/ε₀' } },
          { id: 'p4b', label: { en: 'Infinite Line Wire', hi: 'अनंत रैखिक तार' } },
          { id: 'p4c', label: { en: 'Charged Thin Sheet', hi: 'पतली आवेशित चादर' } },
          { id: 'p4d', label: { en: 'Hollow Spherical Shell', hi: 'खोखला गोलीय कोश' } },
        ],
      },
    ],
  },
  smartNotes: {
    detailedCards: [
      {
        id: 'phy-c1',
        tag: { en: 'Core Property', hi: 'मूल गुण' },
        heading: { en: 'Quantization & Conservation of Charge', hi: 'आवेश का क्वांटीकरण एवं संरक्षण' },
        body: {
          en: 'Electric charge occurs strictly in integer multiples of the elementary charge e. In an isolated system, total net charge stays constant during rubbing, conduction, or nuclear reactions.',
          hi: 'वैद्युत आवेश हमेशा मूल आवेश e के पूर्णांक गुणज में पाया जाता है। विलगित निकाय में कुल शुद्ध आवेश घर्षण, चालन या किसी भी प्रक्रिया में सदैव नियत रहता है।',
        },
        equation: '$$q = \\pm ne, \\quad e = 1.6 \\times 10^{-19}\\text{ C}$$',
        example: {
          en: 'A body with +3.2 nC charge has lost n = 3.2×10⁻⁹ / 1.6×10⁻¹⁹ = 2×10¹⁰ electrons.',
          hi: '+3.2 nC आवेश वाली वस्तु से n = 2×10¹⁰ इलेक्ट्रॉन निकल चुके हैं।',
        },
      },
      {
        id: 'phy-c2',
        tag: { en: 'Board Essential', hi: 'बोर्ड हेतु प्रमुख' },
        heading: { en: 'Coulomb’s Law & Effect of Dielectric Medium', hi: 'कूलॉम का नियम एवं माध्यम का प्रभाव' },
        body: {
          en: 'The electrostatic force between two stationary point charges varies directly with the product of their magnitudes and inversely with the square of separation. Placing them inside a dielectric of constant K weakens force by a factor of K.',
          hi: 'दो स्थिर बिंदु आवेशों के बीच बल उनके परिमाणों के गुणनफल के अनुक्रमानुपाती और बीच की दूरी के वर्ग के व्युत्क्रमानुपाती होता है। K परावैद्युतांक के माध्यम में बल K गुना घट जाता है।',
        },
        equation: '$$F = \\frac{1}{4\\pi\\epsilon_0 K}\\cdot\\frac{|q_1 q_2|}{r^2}$$',
        example: {
          en: 'Force in air is 80 N; immersing charges in water (K = 80) reduces the force to 80/80 = 1 N.',
          hi: 'वायु में बल 80 N हो तो जल (K = 80) में रखने पर बल 80/80 = 1 N रह जाता है।',
        },
      },
      {
        id: 'phy-c3',
        tag: { en: '5-Mark Derivation', hi: '5-अंक व्युत्पन्न' },
        heading: { en: 'Electric Dipole Field & Torque in Uniform Field', hi: 'वैद्युत द्विध्रुव क्षेत्र एवं बल आघूर्ण' },
        body: {
          en: 'A dipole consists of equal and opposite charges separated by distance 2a. Dipole moment points from negative to positive charge. For a short dipole (r ≫ a), the axial field is exactly twice the equatorial field and points along p, whereas equatorial points opposite to p.',
          hi: 'समान व विपरीत आवेशों के 2a दूरी पर स्थित युग्म को द्विध्रुव कहते हैं। इसकी दिशा −q से +q होती है। लघु द्विध्रुव के लिए अक्षीय क्षेत्र, निरक्षीय क्षेत्र का ठीक दोगुना होता है।',
        },
        equation: '$$E_{axial} = \\frac{2kp}{r^3}, \\quad E_{eq} = \\frac{kp}{r^3}, \\quad \\tau = pE\\sin\\theta$$',
        example: {
          en: 'Torque is maximum at θ = 90° and zero at θ = 0° (stable equilibrium) or 180° (unstable equilibrium).',
          hi: 'बल आघूर्ण θ = 90° पर अधिकतम और θ = 0° (स्थायी संतुलन) व 180° (अस्थायी) पर शून्य होता है।',
        },
      },
      {
        id: 'phy-c4',
        tag: { en: 'High Yield', hi: 'अत्यधिक महत्वपूर्ण' },
        heading: { en: 'Gauss’s Law & Symmetry Applications', hi: 'गॉस का नियम एवं सममित अनुप्रयोग' },
        body: {
          en: 'Total electric flux leaving any closed Gaussian surface depends solely on the net charge enclosed inside it divided by ε₀ — never on surface shape, size, or charges lying outside.',
          hi: 'किसी भी बंद गॉसीय पृष्ठ से निकलने वाला कुल फ्लक्स केवल अंदर परिबद्ध आवेश q_in तथा ε₀ के अनुपात पर निर्भर करता है — आकार, आकृति या बाहरी आवेशों पर नहीं।',
        },
        equation: '$$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{in}}{\\epsilon_0}$$',
        example: {
          en: 'Inside a uniformly charged hollow metallic shell, E = 0 everywhere; for an infinite charged sheet, E = σ/(2ε₀) independent of distance!',
          hi: 'खोखले आवेशित गोले के भीतर E = 0 होता है; अनंत पतली चादर के लिए E = σ/(2ε₀) दूरी से स्वतंत्र है!',
        },
      },
    ],
    onePageSheet: {
      formulas: [
        { label: { en: 'Coulomb Constant k', hi: 'कूलॉम नियतांक k' }, expr: '$k = 9 \\times 10^9\\text{ N·m}^2/\\text{C}^2$' },
        { label: { en: 'Permittivity ε₀', hi: 'निर्वात् की विद्युतशीलता ε₀' }, expr: '$\\epsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2/\\text{N·m}^2$' },
        { label: { en: 'Infinite Line Charge', hi: 'अनंत रैखिक आवेश' }, expr: '$E = \\frac{\\lambda}{2\\pi\\epsilon_0 r}$' },
        { label: { en: 'Infinite Thin Sheet', hi: 'अनंत पतली चादर' }, expr: '$E = \\frac{\\sigma}{2\\epsilon_0}$' },
        { label: { en: 'Charged Shell (r ≥ R)', hi: 'आवेशित खोल (r ≥ R)' }, expr: '$E = \\frac{q}{4\\pi\\epsilon_0 r^2}$' },
        { label: { en: 'Net Force on Dipole (Uniform E)', hi: 'समान E में द्विध्रुव पर बल' }, expr: '$F_{net} = 0$' },
      ],
      exceptionsOrTraps: [
        {
          en: 'Two electric field lines NEVER intersect — otherwise a point would have two directions of net E.',
          hi: 'दो वैद्युत क्षेत्र रेखाएँ कभी नहीं काटतीं — अन्यथा एक बिंदु पर क्षेत्र की दो दिशाएँ होंगी।',
        },
        {
          en: 'In a uniform field, net FORCE on a dipole is 0, but TORQUE is non-zero (unless θ = 0° or 180°).',
          hi: 'समान वैद्युत क्षेत्र में द्विध्रुव पर शुद्ध बल 0 होता है, परंतु बल आघूर्ण शून्य होना आवश्यक नहीं।',
        },
        {
          en: 'A single positive charge placed near an uncharged metal sphere still gets ATTRACTED due to induction.',
          hi: 'अनावेशित चालक गोले के पास आवेशित वस्तु लाने पर प्रेरण के कारण आकर्षण होता है।',
        },
      ],
      datesOrConstants: [
        { en: 'SI Unit of Electric Flux: N·m²/C or V·m (Scalar quantity)', hi: 'वैद्युत फ्लक्स का SI मात्रक: N·m²/C या V·m (अदिश राशि)' },
        { en: 'SI Unit of Dipole Moment (p): C·m (Vector, from −q to +q)', hi: 'द्विध्रुव आघूर्ण (p) का SI मात्रक: C·m (सदिश, −q से +q)' },
        { en: 'Dimensions of ε₀: [M⁻¹ L⁻³ T⁴ A²]', hi: 'ε₀ की विमा: [M⁻¹ L⁻³ T⁴ A²]' },
      ],
      comparisonHeaders: [
        { en: 'Property', hi: 'गुण' },
        { en: 'Axial Position', hi: 'अक्षीय स्थिति' },
        { en: 'Equatorial Position', hi: 'निरक्षीय स्थिति' },
      ],
      comparisonRows: [
        {
          label: { en: 'Formula (r ≫ a)', hi: 'सूत्र (r ≫ a)' },
          colA: { en: '2kp / r³', hi: '2kp / r³' },
          colB: { en: 'kp / r³', hi: 'kp / r³' },
        },
        {
          label: { en: 'Direction w.r.t. p', hi: 'p के सापेक्ष दिशा' },
          colA: { en: 'Parallel to p', hi: 'p के समांतर' },
          colB: { en: 'Antiparallel to p', hi: 'p के विपरीत' },
        },
        {
          label: { en: 'Ratio E_ax / E_eq', hi: 'अनुपात E_ax / E_eq' },
          colA: { en: '2', hi: '2' },
          colB: { en: '1', hi: '1' },
        },
      ],
    },
  },
  flashcards: [
    {
      id: 'phy-fc-1',
      tag: { en: 'Constant', hi: 'नियतांक' },
      front: { en: 'What is the SI unit & value of elementary charge e?', hi: 'मूल आवेश e का मान और SI मात्रक क्या है?' },
      back: { en: '1.6 × 10⁻¹⁹ Coulomb (C)', hi: '1.6 × 10⁻¹⁹ कूलॉम (C)' },
    },
    {
      id: 'phy-fc-2',
      tag: { en: 'Direction', hi: 'दिशा' },
      front: { en: 'Direction of electric dipole moment vector p?', hi: 'वैद्युत द्विध्रुव आघूर्ण p की दिशा?' },
      back: { en: 'From negative charge (−q) to positive charge (+q).', hi: 'ऋणात्मक आवेश (−q) से धनात्मक आवेश (+q) की ओर।' },
    },
    {
      id: 'phy-fc-3',
      tag: { en: 'Gauss Law', hi: 'गॉस नियम' },
      front: { en: 'Electric field inside a uniformly charged hollow sphere?', hi: 'एकसमान आवेशित खोखले गोले के भीतर वैद्युत क्षेत्र?' },
      back: { en: 'Zero (E = 0), because enclosed charge q_in = 0.', hi: 'शून्य (E = 0), क्योंकि परिबद्ध आवेश q_in = 0 है।' },
    },
    {
      id: 'phy-fc-4',
      tag: { en: 'Ratio', hi: 'अनुपात' },
      front: { en: 'Ratio of E_axial to E_equatorial for a short dipole at equal r?', hi: 'समान दूरी पर लघु द्विध्रुव के लिए E_अक्षीय : E_निरक्षीय?' },
      back: { en: '2 : 1 (Axial is twice equatorial and opposite in sign).', hi: '2 : 1 (अक्षीय, निरक्षीय का दोगुना तथा दिशा विपरीत होती है)।' },
    },
    {
      id: 'phy-fc-5',
      tag: { en: 'Equilibrium', hi: 'संतुलन' },
      front: { en: 'At what angle θ is a dipole in stable equilibrium in field E?', hi: 'किस कोण θ पर द्विध्रुव स्थायी संतुलन में होता है?' },
      back: { en: 'θ = 0° (p parallel to E). θ = 180° is unstable equilibrium.', hi: 'θ = 0° (p, E के समांतर)। θ = 180° अस्थायी संतुलन है।' },
    },
    {
      id: 'phy-fc-6',
      tag: { en: 'Flux', hi: 'फ्लक्स' },
      front: { en: 'Charge q sits at the center of a cube. Flux through ONE face?', hi: 'घन के केंद्र पर आवेश q रखा है। एक फलक से फ्लक्स?' },
      back: { en: 'q / (6ε₀) by cube symmetry (6 identical faces).', hi: 'q / (6ε₀) सममिति के कारण (6 समान फलक)।' },
    },
  ],
  pyqs: [
    {
      id: 'phy-pyq-1',
      examTag: 'CBSE 2024',
      year: 2024,
      question: {
        en: 'Two point charges +q and −q are kept at the center of a closed cube of side L. What is the total electric flux emerging out of the cube?',
        hi: 'L भुजा वाले बंद घन के केंद्र पर +q और −q आवेश रखे हैं। घन से निकलने वाला कुल फ्लक्स कितना है?',
      },
      options: [
        { en: '2q / ε₀', hi: '2q / ε₀' },
        { en: 'q / ε₀', hi: 'q / ε₀' },
        { en: 'Zero', hi: 'शून्य' },
        { en: 'q / (6ε₀)', hi: 'q / (6ε₀)' },
      ],
      correctIndex: 2,
      solution: {
        en: 'By Gauss’s Law, Φ = q_net / ε₀. Here q_net = (+q) + (−q) = 0, so Φ = 0.',
        hi: 'गॉस नियम से Φ = q_net / ε₀। यहाँ कुल आवेश (+q) + (−q) = 0 है, अतः फ्लक्स शून्य है।',
      },
      distractorNote: {
        en: '2q/ε₀ mistakenly adds magnitudes; q/ε₀ ignores the negative charge; q/(6ε₀) is single-face flux for a lone +q.',
        hi: '2q/ε₀ परिमाण जोड़ देता है, q/ε₀ ऋणावेश छोड़ता है, और q/(6ε₀) एकल आवेश के एक फलक का फ्लक्स है।',
      },
    },
    {
      id: 'phy-pyq-2',
      examTag: 'JEE Main 2023',
      year: 2023,
      question: {
        en: 'If the distance between two point charges is doubled and both charges are also doubled, the electrostatic force between them:',
        hi: 'यदि दो बिंदु आवेशों के बीच दूरी दोगुनी और दोनों आवेश भी दोगुने कर दिए जाएँ, तो उनके बीच बल:',
      },
      options: [
        { en: 'Becomes four times', hi: 'चार गुना हो जाएगा' },
        { en: 'Becomes half', hi: 'आधा हो जाएगा' },
        { en: 'Remains unchanged', hi: 'अपरिवर्तित रहेगा' },
        { en: 'Doubles', hi: 'दोगुना हो जाएगा' },
      ],
      correctIndex: 2,
      solution: {
        en: 'F′ = k(2q₁)(2q₂)/(2r)² = 4kq₁q₂ / (4r²) = F. The factors of 4 cancel completely.',
        hi: 'F′ = k(2q₁)(2q₂)/(2r)² = 4kq₁q₂ / (4r²) = F। अंश और हर के 4 कट जाते हैं।',
      },
      distractorNote: {
        en: '4× ignores squaring the distance; 2× forgets one doubled factor; half ignores the product of both charges.',
        hi: '4× दूरी का वर्ग भूलता है; 2× एक गुणक छोड़ता है; आधा दोनों आवेशों का गुणा अनदेखा करता है।',
      },
    },
    {
      id: 'phy-pyq-3',
      examTag: 'CBSE 2023',
      year: 2023,
      question: {
        en: 'For a uniformly charged infinite plane sheet with surface density σ, the electric field at distance r is proportional to:',
        hi: 'पृष्ठ घनत्व σ वाली अनंत पतली आवेशित चादर से r दूरी पर वैद्युत क्षेत्र समानुपाती है:',
      },
      options: [
        { en: 'r⁻¹', hi: 'r⁻¹' },
        { en: 'r⁻²', hi: 'r⁻²' },
        { en: 'r⁰ (independent of r)', hi: 'r⁰ (r से स्वतंत्र)' },
        { en: 'r', hi: 'r' },
      ],
      correctIndex: 2,
      solution: {
        en: 'E = σ / (2ε₀), which does not contain r at all (proportional to r⁰).',
        hi: 'E = σ / (2ε₀), इसमें दूरी r नहीं आती, अतः यह r⁰ के समानुपाती है।',
      },
      distractorNote: {
        en: 'r⁻¹ applies to an infinite line wire, r⁻² to a point charge, and r to the inside of a solid non-conducting sphere.',
        hi: 'r⁻¹ अनंत तार, r⁻² बिंदु आवेश और r अचालक ठोस गोले के भीतर लागू होता है।',
      },
    },
  ],
  quiz: [
    { id: 'pq1', difficulty: 'Easy', topicTag: { en: 'SI Units', hi: 'SI मात्रक' }, question: { en: 'SI unit of electric field intensity E is:', hi: 'वैद्युत क्षेत्र की तीव्रता का SI मात्रक है:' }, options: [{ en: 'N/C', hi: 'N/C' }, { en: 'C/N', hi: 'C/N' }, { en: 'J·C', hi: 'J·C' }, { en: 'N·m', hi: 'N·m' }], correctIndex: 0, explanation: { en: 'E = F / q gives Newton per Coulomb (N/C), equivalent to V/m.', hi: 'E = F/q से मात्रक न्यूटन/कूलॉम (N/C) या V/m प्राप्त होता है।' } },
    { id: 'pq2', difficulty: 'Easy', topicTag: { en: 'Charge', hi: 'आवेश' }, question: { en: 'Which charge magnitude is NOT possible in nature?', hi: 'निम्न में कौन-सा आवेश मान संभव नहीं है?' }, options: [{ en: '1.6×10⁻¹⁹ C', hi: '1.6×10⁻¹⁹ C' }, { en: '3.2×10⁻¹⁹ C', hi: '3.2×10⁻¹⁹ C' }, { en: '2.4×10⁻¹⁹ C', hi: '2.4×10⁻¹⁹ C' }, { en: '4.8×10⁻¹⁹ C', hi: '4.8×10⁻¹⁹ C' }], correctIndex: 2, explanation: { en: 'n = 2.4/1.6 = 1.5, which is not an integer, violating quantization.', hi: 'n = 2.4/1.6 = 1.5 पूर्णांक नहीं है।' } },
    { id: 'pq3', difficulty: 'Easy', topicTag: { en: 'Dipole', hi: 'द्विध्रुव' }, question: { en: 'Electric dipole moment is a:', hi: 'वैद्युत द्विध्रुव आघूर्ण कैसी राशि है?' }, options: [{ en: 'Scalar quantity', hi: 'अदिश राशि' }, { en: 'Vector from −q to +q', hi: '−q से +q की ओर सदिश' }, { en: 'Vector from +q to −q', hi: '+q से −q की ओर सदिश' }, { en: 'Dimensionless ratio', hi: 'विमाहीन राशि' }], correctIndex: 1, explanation: { en: 'By physics convention, dipole vector p points from negative to positive charge.', hi: 'परंपरा अनुसार p की दिशा −q से +q की ओर होती है।' } },
    { id: 'pq4', difficulty: 'Medium', topicTag: { en: 'Coulomb', hi: 'कूलॉम नियम' }, question: { en: 'A soap bubble is given a negative charge. Its radius will:', hi: 'साबुन के बुलबुले को ऋणावेश देने पर उसकी त्रिज्या:' }, options: [{ en: 'Decrease', hi: 'घटेगी' }, { en: 'Increase', hi: 'बढ़ेगी' }, { en: 'Stay same', hi: 'समान रहेगी' }, { en: 'Collapse to zero', hi: 'शून्य होगी' }], correctIndex: 1, explanation: { en: 'Like charges on the surface repel each other outward, expanding the bubble.', hi: 'समान आवेशों के प्रतिकर्षण के कारण बुलबुला फैलता है।' } },
    { id: 'pq5', difficulty: 'Medium', topicTag: { en: 'Gauss Law', hi: 'गॉस नियम' }, question: { en: 'Flux through a sphere encloses +q. If radius doubles, flux:', hi: 'गोले के अंदर +q है। त्रिज्या दोगुनी करने पर फ्लक्स:' }, options: [{ en: 'Doubles', hi: 'दोगुना' }, { en: 'Becomes 4×', hi: '4 गुना' }, { en: 'Becomes half', hi: 'आधा' }, { en: 'Remains unchanged', hi: 'समान रहेगा' }], correctIndex: 3, explanation: { en: 'Gauss flux q/ε₀ is independent of Gaussian surface radius.', hi: 'गॉस फ्लक्स q/ε₀ त्रिज्या पर निर्भर नहीं करता।' } },
    { id: 'pq6', difficulty: 'Easy', topicTag: { en: 'Flux', hi: 'फ्लक्स' }, question: { en: 'Electric flux Φ is a:', hi: 'वैद्युत फ्लक्स Φ एक:' }, options: [{ en: 'Scalar quantity', hi: 'अदिश राशि है' }, { en: 'Vector quantity', hi: 'सदिश राशि है' }, { en: 'Tensor only', hi: 'केवल टेंसर है' }, { en: 'Unitless number', hi: 'मात्रकहीन संख्या है' }], correctIndex: 0, explanation: { en: 'Dot product E·A always yields a scalar value.', hi: 'अदिश गुणनफल E·A हमेशा अदिश होता है।' } },
    { id: 'pq7', difficulty: 'Medium', topicTag: { en: 'Dipole', hi: 'द्विध्रुव' }, question: { en: 'Torque on dipole in uniform field E is maximum when θ =', hi: 'समान क्षेत्र E में द्विध्रुव पर बल आघूर्ण अधिकतम कब होगा?' }, options: [{ en: '0°', hi: '0°' }, { en: '45°', hi: '45°' }, { en: '90°', hi: '90°' }, { en: '180°', hi: '180°' }], correctIndex: 2, explanation: { en: 'τ = pE sinθ achieves its maximum value pE at sin 90° = 1.', hi: 'sin 90° = 1 पर τ = pE अधिकतम होता है।' } },
    { id: 'pq8', difficulty: 'Medium', topicTag: { en: 'Field', hi: 'क्षेत्र' }, question: { en: 'At the midpoint between two equal positive charges +q and +q, E is:', hi: 'दो समान आवेशों +q व +q के मध्य बिंदु पर E है:' }, options: [{ en: 'Zero', hi: 'शून्य' }, { en: '2kq/r²', hi: '2kq/r²' }, { en: 'kq/r²', hi: 'kq/r²' }, { en: 'Infinite', hi: 'अनंत' }], correctIndex: 0, explanation: { en: 'Equal and opposite electric fields cancel out identically at the midpoint.', hi: 'समान व विपरीत क्षेत्र मध्य बिंदु पर एक-दूसरे को निरस्त कर देते हैं।' } },
    { id: 'pq9', difficulty: 'Hard', topicTag: { en: 'Dipole', hi: 'द्विध्रुव' }, question: { en: 'At large distance r, electric field of a short dipole varies as:', hi: 'अधिक दूरी r पर लघु द्विध्रुव का वैद्युत क्षेत्र बदलता है:' }, options: [{ en: '1/r', hi: '1/r' }, { en: '1/r²', hi: '1/r²' }, { en: '1/r³', hi: '1/r³' }, { en: '1/r⁴', hi: '1/r⁴' }], correctIndex: 2, explanation: { en: 'Both axial (2kp/r³) and equatorial (kp/r³) fall off as inverse cube of distance.', hi: 'अक्षीय व निरक्षीय दोनों क्षेत्र 1/r³ के अनुसार घटते हैं।' } },
    { id: 'pq10', difficulty: 'Easy', topicTag: { en: 'Dielectric', hi: 'परावैद्युत' }, question: { en: 'Relative permittivity (K) of a pure metal conductor is:', hi: 'शुद्ध धातु चालक का परावैद्युतांक K होता है:' }, options: [{ en: '0', hi: '0' }, { en: '1', hi: '1' }, { en: '80', hi: '80' }, { en: 'Infinity', hi: 'अनंत' }], correctIndex: 3, explanation: { en: 'Free electrons cancel internal electric fields completely, so K = ∞.', hi: 'धातु के भीतर क्षेत्र शून्य होने से K = ∞ होता है।' } },
    { id: 'pq11', difficulty: 'Medium', topicTag: { en: 'Line Charge', hi: 'रैखिक आवेश' }, question: { en: 'Field near an infinite line charge (linear density λ) at distance r is:', hi: 'अनंत रैखिक आवेश से r दूरी पर क्षेत्र होता है:' }, options: [{ en: 'λ / (2πε₀r)', hi: 'λ / (2πε₀r)' }, { en: 'λ / (4πε₀r²)', hi: 'λ / (4πε₀r²)' }, { en: 'λ / (2ε₀)', hi: 'λ / (2ε₀)' }, { en: 'λr / (2ε₀)', hi: 'λr / (2ε₀)' }], correctIndex: 0, explanation: { en: 'Cylindrical Gaussian surface area 2πrl yields E = λ/(2πε₀r).', hi: 'बेलनाकार गॉसीय पृष्ठ क्षेत्रफल 2πrl से E = λ/(2πε₀r) मिलता है।' } },
    { id: 'pq12', difficulty: 'Hard', topicTag: { en: 'Flux', hi: 'फ्लक्स' }, question: { en: 'A dipole of moment p sits inside a closed sphere. Total outward flux is:', hi: 'बंद गोले के अंदर एक द्विध्रुव रखा है। कुल फ्लक्स?' }, options: [{ en: 'p / ε₀', hi: 'p / ε₀' }, { en: '2p / ε₀', hi: '2p / ε₀' }, { en: 'Zero', hi: 'शून्य' }, { en: '−p / ε₀', hi: '−p / ε₀' }], correctIndex: 2, explanation: { en: 'A dipole has +q and −q so net enclosed charge is always 0.', hi: 'द्विध्रुव पर कुल आवेश (+q − q = 0) होता है।' } },
    { id: 'pq13', difficulty: 'Medium', topicTag: { en: 'Medium', hi: 'माध्यम' }, question: { en: 'Two charges in air experience force 60 N. In oil (K=3), force is:', hi: 'वायु में बल 60 N है। K=3 तेल में बल होगा:' }, options: [{ en: '180 N', hi: '180 N' }, { en: '60 N', hi: '60 N' }, { en: '20 N', hi: '20 N' }, { en: '30 N', hi: '30 N' }], correctIndex: 2, explanation: { en: 'F_medium = F_air / K = 60 / 3 = 20 N.', hi: 'F_माध्यम = F_वायु / K = 60 / 3 = 20 N।' } },
    { id: 'pq14', difficulty: 'Hard', topicTag: { en: 'Equilibrium', hi: 'संतुलन' }, question: { en: 'Field between two parallel plates with +σ and −σ is:', hi: '+σ और −σ वाली समांतर प्लेटों के मध्य क्षेत्र है:' }, options: [{ en: 'σ / (2ε₀)', hi: 'σ / (2ε₀)' }, { en: 'σ / ε₀', hi: 'σ / ε₀' }, { en: 'Zero', hi: 'शून्य' }, { en: '2σ / ε₀', hi: '2σ / ε₀' }], correctIndex: 1, explanation: { en: 'Both sheets contribute σ/(2ε₀) in the same direction between plates: sum = σ/ε₀.', hi: 'प्लेटों के बीच दोनों क्षेत्र जुड़कर σ/ε₀ देते हैं।' } },
    { id: 'pq15', difficulty: 'Easy', topicTag: { en: 'Field Lines', hi: 'क्षेत्र रेखाएँ' }, question: { en: 'Electrostatic field lines inside a charged conductor in equilibrium are:', hi: 'संतुलन में आवेशित चालक के भीतर क्षेत्र रेखाएँ होती हैं:' }, options: [{ en: 'Concentric circles', hi: 'संकेंद्री वृत्त' }, { en: 'Absent (E = 0)', hi: 'अनुपस्थित (E = 0)' }, { en: 'Uniform parallel', hi: 'समांतर व समान' }, { en: 'Radial outward', hi: 'त्रिज्यीय बाहर' }], correctIndex: 1, explanation: { en: 'Electrostatic shielding ensures no field exists inside a static conductor.', hi: 'स्थिरवैद्युत परिरक्षण से चालक के अंदर E = 0 होता है।' } },
  ],
  highYield: [
    {
      id: 'phy-hy-1',
      format: 'Assertion-Reason',
      prompt: {
        en: 'Assertion (A): A point charge Q placed at the corner of a cube produces flux Q/(24ε₀) through each adjacent face? Wait — check flux through the 3 faces meeting the corner vs 3 opposite faces.',
        hi: 'कथन (A): घन के एक कोने पर रखे आवेश Q से कोने को स्पर्श करने वाले 3 फलकों से गुजरने वाला फ्लक्स शून्य होता है।',
      },
      secondaryPrompt: {
        en: 'Reason (R): For faces touching the corner, electric field vector E lies parallel to the surface (90° to area normal dA).',
        hi: 'कारण (R): कोने को छूने वाले फलकों पर वैद्युत क्षेत्र E पृष्ठ के समांतर (क्षेत्रफल सदिश से 90°) होता है।',
      },
      answer: {
        en: 'Total flux escaping the cube = Q/(8ε₀). Three faces touching the corner get 0 flux (E ⊥ dA). The remaining 3 opposite faces equally share Q/(8ε₀) → Q/(24ε₀) each!',
        hi: 'घन से कुल फ्लक्स Q/(8ε₀) है। कोने से जुड़े 3 फलकों पर फ्लक्स = 0। शेष 3 विपरीत फलकों में प्रत्येक से Q/(24ε₀) गुजरता है!',
      },
      keyTakeaway: {
        en: 'Both A & R true; R explains A. Top 1-mark & JEE Main favourite.',
        hi: 'A व R दोनों सत्य हैं; R सही व्याख्या करता है।',
      },
    },
    {
      id: 'phy-hy-2',
      format: 'Integer-Type',
      prompt: {
        en: 'Calculate the number of electrons removed from a sphere to give it a net positive charge of 8.0 × 10⁻¹⁸ C.',
        hi: 'एक गोले को +8.0 × 10⁻¹⁸ C आवेश देने के लिए कितने इलेक्ट्रॉन हटाने होंगे?',
      },
      answer: {
        en: 'n = q / e = (8.0 × 10⁻¹⁸) / (1.6 × 10⁻¹⁹) = 50 electrons.',
        hi: 'n = q / e = (8.0 × 10⁻¹⁸) / (1.6 × 10⁻¹⁹) = 50 इलेक्ट्रॉन।',
      },
      keyTakeaway: {
        en: 'Always divide by 1.6×10⁻¹⁹ carefully watching the exponent difference.',
        hi: 'घातांक के अंतर का विशेष ध्यान रखकर 1.6×10⁻¹⁹ से भाग दें।',
      },
    },
  ],
  source: 'preloaded',
  updatedAtIso: '2026-12-29T00:00:00.000Z',
};

export const UPSC_POLITY_FR_CHAPTER: UniversalChapter = {
  id: 'univ_upsc_polity_fr',
  exam: 'UPSC',
  stageOrClass: 'Prelims & Mains (GS II)',
  subject: 'Indian Polity',
  subjectHi: 'भारतीय राजव्यवस्था',
  chapterTitle: {
    en: 'Fundamental Rights (Articles 12–35)',
    hi: 'मौलिक अधिकार (अनुच्छेद 12–35)',
  },
  chapterNumber: 3,
  markingScheme: { positive: 2, negative: 0.66, label: '+2 / −0.66 (UPSC Prelims)' },
  overview: {
    hook: [
      {
        en: 'Part III of the Indian Constitution is the Magna Carta of India — protecting citizens against arbitrary state power.',
        hi: 'भारतीय संविधान का भाग III "भारत का मैग्ना कार्टा" कहलाता है — जो नागरिकों को मनमानी राज्य शक्ति से बचाता है।',
      },
      {
        en: 'Every single year, UPSC Prelims tests subtle distinctions between Citizen-only Rights, Foreigner Rights, and the five Writs under Article 32.',
        hi: 'हर वर्ष UPSC प्रीलिम्स में केवल नागरिकों के अधिकार, विदेशियों को प्राप्त अधिकार और अनुच्छेद 32 की 5 रिटों से प्रश्न पूछे जाते हैं।',
      },
      {
        en: 'Connect landmark verdicts (Kesavananda, Maneka Gandhi, Puttaswamy) to current debates on privacy, free speech, and reservation.',
        hi: 'निजता, अभिव्यक्ति की स्वतंत्रता और आरक्षण से जुड़े समसामयिक मुद्दों को प्रमुख वादों (केशवानंद, पुट्टास्वामी) से जोड़ें।',
      },
    ],
    weightageSummary: {
      en: 'Consistently 2–4 questions in UPSC Prelims and 1–2 analytical questions in GS Paper II Mains every cycle.',
      hi: 'UPSC प्रीलिम्स में नियमित 2–4 प्रश्न और मुख्य परीक्षा GS पेपर II में 1–2 विश्लेषणात्मक प्रश्न।',
    },
    weightageTrend: [
      { year: '2022', questionsOrMarks: 3 },
      { year: '2023', questionsOrMarks: 4 },
      { year: '2024', questionsOrMarks: 2 },
      { year: '2025', questionsOrMarks: 3 },
      { year: '2026', questionsOrMarks: 3 },
    ],
    prerequisites: [
      { en: 'Preamble keywords & Basic Structure basics', hi: 'प्रस्तावना के मूल शब्द एवं मूल ढाँचा सिद्धांत' },
      { en: 'Union vs State Executive structure (Art. 12)', hi: 'संघ एवं राज्य कार्यपालिका संरचना (अनु. 12)' },
    ],
  },
  mindmap: {
    root: { en: 'Fundamental Rights 12–35', hi: 'मौलिक अधिकार 12–35' },
    branches: [
      {
        id: 'u1',
        color: '#4F46E5',
        label: { en: 'Equality (14–18)', hi: 'समानता (14–18)' },
        children: [
          { id: 'u1a', label: { en: 'Art 14: Rule of Law', hi: 'अनु 14: विधि शासन' } },
          { id: 'u1b', label: { en: 'Art 15–16: No Discrimination', hi: 'अनु 15–16: भेदभाव निषेध' } },
          { id: 'u1c', label: { en: 'Art 17: Untouchability End', hi: 'अनु 17: अस्पृश्यता अंत' } },
        ],
      },
      {
        id: 'u2',
        color: '#0EA5E9',
        label: { en: 'Freedom (19–22)', hi: 'स्वतंत्रता (19–22)' },
        children: [
          { id: 'u2a', label: { en: 'Art 19: Six Freedoms', hi: 'अनु 19: छह स्वतंत्रताएँ' } },
          { id: 'u2b', label: { en: 'Art 21: Life & Privacy', hi: 'अनु 21: जीवन व निजता' } },
          { id: 'u2c', label: { en: 'Art 21A: Education 86th', hi: 'अनु 21A: शिक्षा 86वाँ' } },
        ],
      },
      {
        id: 'u3',
        color: '#10B981',
        label: { en: 'Citizen-Only Rights', hi: 'केवल नागरिकों के लिए' },
        children: [
          { id: 'u3a', label: { en: 'Articles 15, 16, 19', hi: 'अनुच्छेद 15, 16, 19' } },
          { id: 'u3b', label: { en: 'Articles 29 & 30', hi: 'अनुच्छेद 29 एवं 30' } },
        ],
      },
      {
        id: 'u4',
        color: '#F59E0B',
        label: { en: 'Remedies (Art 32)', hi: 'संवैधानिक उपचार (32)' },
        children: [
          { id: 'u4a', label: { en: 'Habeas Corpus (Freedom)', hi: 'बंदी प्रत्यक्षीकरण' } },
          { id: 'u4b', label: { en: 'Mandamus (Public Duty)', hi: 'परमादेश (कर्तव्य)' } },
          { id: 'u4c', label: { en: 'Certiorari & Prohibition', hi: 'उत्प्रेषण व प्रतिषेध' } },
          { id: 'u4d', label: { en: 'Quo Warranto (Office)', hi: 'अधिकार पृच्छा' } },
        ],
      },
    ],
  },
  smartNotes: {
    detailedCards: [
      {
        id: 'up-c1',
        tag: { en: 'Prelims Classic', hi: 'प्रीलिम्स मुख्य' },
        heading: { en: 'Citizen-Only vs Foreigner-Available Rights', hi: 'केवल नागरिक बनाम विदेशियों को प्राप्त अधिकार' },
        body: {
          en: 'Only FIVE Fundamental Rights belong exclusively to Indian citizens: Articles 15, 16, 19, 29, and 30. All remaining Fundamental Rights (14, 20, 21, 21A, 22, 23, 24, 25–28) are available to both citizens and foreigners (except enemy aliens under Art. 22).',
          hi: 'केवल 5 मौलिक अधिकार सिर्फ़ भारतीय नागरिकों को प्राप्त हैं: अनुच्छेद 15, 16, 19, 29 और 30। शेष सभी अधिकार (शत्रु विदेशी को छोड़कर) नागरिकों व विदेशियों दोनों को उपलब्ध हैं।',
        },
        example: {
          en: 'Memory Trick: “15, 16, 19, 29, 30” — all others welcome foreigners too (e.g., Right to Life Art. 21).',
          hi: 'स्मरण ट्रिक: “15, 16, 19, 29, 30” केवल नागरिक हेतु; अनुच्छेद 21 आदि सभी को प्राप्त हैं।',
        },
      },
      {
        id: 'up-c2',
        tag: { en: 'Static → Current', hi: 'स्थिर से समसामयिक' },
        heading: { en: 'Evolution of Article 21: Due Process & Privacy', hi: 'अनुच्छेद 21 का विकास: विधिवत प्रक्रिया व निजता' },
        body: {
          en: 'In A.K. Gopalan (1950), the SC read Art. 21 narrowly as “procedure established by law”. In Maneka Gandhi (1978), the Court imported fairness/non-arbitrariness (“due process”), uniting Arts. 14, 19, and 21 as the Golden Triangle. In Puttaswamy (2017), a 9-judge bench declared Right to Privacy an intrinsic part of Art. 21.',
          hi: 'मेनका गांधी वाद (1978) ने अनुच्छेद 14, 19 और 21 को "स्वर्णिम त्रिभुज" के रूप में जोड़ा। पुट्टास्वामी वाद (2017) में 9-न्यायाधीशों की पीठ ने निजता के अधिकार को अनुच्छेद 21 का अभिन्न अंग घोषित किया।',
        },
        example: {
          en: 'Current Linkage: Digital Personal Data Protection (DPDP) Act 2023 directly operationalizes the Puttaswamy privacy judgment.',
          hi: 'समसामयिक कड़ी: DPDP अधिनियम 2023 सीधे पुट्टास्वामी निजता निर्णय को लागू करता है।',
        },
      },
      {
        id: 'up-c3',
        tag: { en: 'High Yield', hi: 'अत्यधिक महत्वपूर्ण' },
        heading: { en: 'Emergency Suspension & Writ Jurisdiction (Art 32 vs 226)', hi: 'आपातकाल निलंबन एवं रिट अधिकार क्षेत्र' },
        body: {
          en: 'Under the 44th Amendment (1978), Articles 20 and 21 can NEVER be suspended even during a National Emergency (Art. 352). Article 19 suspends automatically ONLY on war or external aggression (NOT armed rebellion). Supreme Court (Art. 32) issues writs solely for FRs; High Courts (Art. 226) issue writs for FRs AND ordinary legal rights.',
          hi: '44वें संशोधन (1978) के तहत अनुच्छेद 20 व 21 आपातकाल में भी कभी निलंबित नहीं होते। अनुच्छेद 32 केवल मौलिक अधिकारों हेतु है, जबकि अनुच्छेद 226 का क्षेत्र अधिक व्यापक है।',
        },
        example: {
          en: 'Dr. B.R. Ambedkar called Article 32 “the heart and soul of the Constitution”.',
          hi: 'डॉ. भीमराव अंबेडकर ने अनुच्छेद 32 को "संविधान की आत्मा और हृदय" कहा था।',
        },
      },
    ],
    onePageSheet: {
      formulas: [
        { label: { en: 'Citizen-Only FRs', hi: 'केवल नागरिक अधिकार' }, expr: '15, 16, 19, 29, 30' },
        { label: { en: 'Never Suspended (Art 359)', hi: 'कभी निलंबित नहीं' }, expr: 'Articles 20 & 21 (44th Amendment, 1978)' },
        { label: { en: 'Golden Triangle', hi: 'स्वर्णिम त्रिभुज' }, expr: 'Art. 14 + Art. 19 + Art. 21 (Maneka Gandhi, 1978)' },
      ],
      exceptionsOrTraps: [
        { en: 'Art. 17 (Untouchability) & Art. 23 are enforceable against PRIVATE individuals too, not just the State.', hi: 'अनु. 17 व 23 केवल राज्य ही नहीं, निजी व्यक्तियों के विरुद्ध भी लागू होते हैं।' },
        { en: 'Right to Property (Art. 31) was removed by 44th Amendment (1978) → now a legal right under Art. 300A.', hi: 'संपत्ति का अधिकार अब अनु. 300A के तहत केवल विधिक अधिकार है।' },
      ],
      datesOrConstants: [
        { en: '1973: Kesavananda Bharati — Basic Structure Doctrine (13-judge bench)', hi: '1973: केशवानंद भारती — मूल ढाँचा सिद्धांत (13-न्यायाधीश पीठ)' },
        { en: '2002: 86th Amendment — Added Art. 21A (Free Education, 6–14 yrs)', hi: '2002: 86वाँ संशोधन — अनु. 21A (निःशुल्क शिक्षा, 6–14 वर्ष)' },
        { en: '2017: K.S. Puttaswamy — Right to Privacy (9-judge bench)', hi: '2017: के.एस. पुट्टास्वामी — निजता का अधिकार (9-न्यायाधीश पीठ)' },
      ],
      comparisonHeaders: [
        { en: 'Feature', hi: 'विशेषता' },
        { en: 'Supreme Court (Art. 32)', hi: 'सर्वोच्च न्यायालय (अनु. 32)' },
        { en: 'High Court (Art. 226)', hi: 'उच्च न्यायालय (अनु. 226)' },
      ],
      comparisonRows: [
        { label: { en: 'Scope', hi: 'दायरा' }, colA: { en: 'Fundamental Rights only', hi: 'केवल मौलिक अधिकार' }, colB: { en: 'FRs + Legal Rights (Wider)', hi: 'FR + विधिक अधिकार (व्यापक)' } },
        { label: { en: 'Nature', hi: 'प्रकृति' }, colA: { en: 'Itself a Fundamental Right', hi: 'स्वयं मौलिक अधिकार' }, colB: { en: 'Discretionary power', hi: 'विवेकाधीन शक्ति' } },
      ],
    },
  },
  flashcards: [
    { id: 'up-fc-1', tag: { en: 'Elimination', hi: 'एलिमिनेशन' }, front: { en: 'Which 5 Fundamental Rights are exclusive to Indian citizens?', hi: 'कौन-से 5 मौलिक अधिकार केवल भारतीय नागरिकों को प्राप्त हैं?' }, back: { en: 'Articles 15, 16, 19, 29, and 30.', hi: 'अनुच्छेद 15, 16, 19, 29 एवं 30।' } },
    { id: 'up-fc-2', tag: { en: 'Writ', hi: 'रिट' }, front: { en: 'Meaning of “Quo Warranto”?', hi: '“अधिकार पृच्छा” (Quo Warranto) का अर्थ?' }, back: { en: '“By what authority?” — checks legality of holding a public office.', hi: '“किस अधिकार से?” — सार्वजनिक पद की वैधता की जाँच करता है।' } },
    { id: 'up-fc-3', tag: { en: 'Amendment', hi: 'संशोधन' }, front: { en: 'Which Amendment moved Right to Property to Art. 300A?', hi: 'किस संशोधन ने संपत्ति के अधिकार को अनु. 300A में भेजा?' }, back: { en: '44th Constitutional Amendment Act, 1978.', hi: '44वाँ संविधान संशोधन अधिनियम, 1978।' } },
    { id: 'up-fc-4', tag: { en: 'Emergency', hi: 'आपातकाल' }, front: { en: 'Which FRs can NEVER be suspended during Emergency?', hi: 'आपातकाल में कौन-से मौलिक अधिकार निलंबित नहीं होते?' }, back: { en: 'Articles 20 and 21 (44th Amendment).', hi: 'अनुच्छेद 20 एवं 21।' } },
  ],
  pyqs: [
    {
      id: 'up-pyq-1',
      examTag: 'UPSC 2023',
      year: 2023,
      question: {
        en: 'Which one of the following statements best reflects the chief purpose of the “Constitution” of a country?',
        hi: 'किसी देश के "संविधान" का मुख्य उद्देश्य निम्न में से कौन-सा कथन सर्वोत्तम दर्शाता है?',
      },
      options: [
        { en: 'It determines objective for making laws', hi: 'यह कानून बनाने का उद्देश्य तय करता है' },
        { en: 'It enables creation of political offices', hi: 'यह राजनीतिक पदों का निर्माण करता है' },
        { en: 'It defines and limits powers of government', hi: 'यह सरकार की शक्तियों को परिभाषित व सीमित करता है' },
        { en: 'It secures social justice alone', hi: 'यह केवल सामाजिक न्याय सुनिश्चित करता है' },
      ],
      correctIndex: 2,
      solution: {
        en: 'Constitutionalism fundamentally means limited government; Part III (Fundamental Rights) actively limits arbitrary state action.',
        hi: 'संविधानवाद का मूल अर्थ सीमित सरकार है; मौलिक अधिकार राज्य की मनमानी शक्ति पर सीमा लगाते हैं।',
      },
      distractorNote: {
        en: 'The other options describe secondary functions (legislation, offices, DPSP) rather than the defining essence of constitutionalism.',
        hi: 'अन्य विकल्प सहायक कार्य बताते हैं, जबकि शक्तियों की सीमा ही संविधानवाद का केंद्र है।',
      },
    },
    {
      id: 'up-pyq-2',
      examTag: 'UPSC 2021',
      year: 2021,
      question: {
        en: 'Right to Privacy is protected as an intrinsic part of which Article of the Constitution?',
        hi: 'निजता का अधिकार संविधान के किस अनुच्छेद के अंतर्गत संरक्षित है?',
      },
      options: [
        { en: 'Article 14', hi: 'अनुच्छेद 14' },
        { en: 'Article 19', hi: 'अनुच्छेद 19' },
        { en: 'Article 21', hi: 'अनुच्छेद 21' },
        { en: 'Article 29', hi: 'अनुच्छेद 29' },
      ],
      correctIndex: 2,
      solution: {
        en: 'In Justice K.S. Puttaswamy vs Union of India (2017), a 9-judge bench unanimously placed Right to Privacy within Article 21.',
        hi: 'पुट्टास्वामी वाद (2017) में 9-न्यायाधीशों की पीठ ने सर्वसम्मति से निजता को अनुच्छेद 21 का हिस्सा माना।',
      },
      distractorNote: {
        en: 'Art. 14 covers equality, Art. 19 covers six freedoms, and Art. 29 protects minority cultural interests.',
        hi: 'अनु. 14 समानता, अनु. 19 स्वतंत्रताएँ और अनु. 29 अल्पसंख्यक संस्कृति से जुड़े हैं।',
      },
    },
  ],
  quiz: [
    { id: 'uq1', difficulty: 'Easy', topicTag: { en: 'Art 17', hi: 'अनु 17' }, question: { en: 'Abolition of Untouchability is under:', hi: 'अस्पृश्यता का अंत किस अनुच्छेद में है?' }, options: [{ en: 'Art. 16', hi: 'अनु. 16' }, { en: 'Art. 17', hi: 'अनु. 17' }, { en: 'Art. 18', hi: 'अनु. 18' }, { en: 'Art. 19', hi: 'अनु. 19' }], correctIndex: 1, explanation: { en: 'Article 17 makes untouchability an absolute punishable offence.', hi: 'अनुच्छेद 17 अस्पृश्यता को पूर्णतः दंडनीय अपराध बनाता है।' } },
    { id: 'uq2', difficulty: 'Medium', topicTag: { en: 'Citizen FRs', hi: 'नागरिक FR' }, question: { en: 'Which Article is available to foreigners as well?', hi: 'निम्न में कौन-सा अनुच्छेद विदेशियों को भी प्राप्त है?' }, options: [{ en: 'Art. 15', hi: 'अनु. 15' }, { en: 'Art. 16', hi: 'अनु. 16' }, { en: 'Art. 21', hi: 'अनु. 21' }, { en: 'Art. 29', hi: 'अनु. 29' }], correctIndex: 2, explanation: { en: 'Only 15, 16, 19, 29, 30 are citizen-exclusive; Art. 21 protects all persons.', hi: 'केवल 15, 16, 19, 29, 30 नागरिकों तक सीमित हैं।' } },
    { id: 'uq3', difficulty: 'Easy', topicTag: { en: 'Writs', hi: 'रिट' }, question: { en: 'Which writ translates to “To have the body”?', hi: '“शरीर प्रस्तुत करो” किस रिट का अर्थ है?' }, options: [{ en: 'Mandamus', hi: 'परमादेश' }, { en: 'Habeas Corpus', hi: 'बंदी प्रत्यक्षीकरण' }, { en: 'Certiorari', hi: 'उत्प्रेषण' }, { en: 'Prohibition', hi: 'प्रतिषेध' }], correctIndex: 1, explanation: { en: 'Habeas Corpus safeguards against illegal detention.', hi: 'बंदी प्रत्यक्षीकरण अवैध हिरासत से सुरक्षा देता है।' } },
    { id: 'uq4', difficulty: 'Medium', topicTag: { en: 'Writs', hi: 'रिट' }, question: { en: 'Writ jurisdiction of High Courts (Art. 226) compared to SC (Art. 32) is:', hi: 'SC (32) की तुलना में HC (226) का रिट अधिकार क्षेत्र है:' }, options: [{ en: 'Narrower', hi: 'संकीर्ण' }, { en: 'Identical', hi: 'समान' }, { en: 'Wider', hi: 'अधिक व्यापक' }, { en: 'Advisory only', hi: 'केवल सलाहकार' }], correctIndex: 2, explanation: { en: 'Art. 226 covers both Fundamental Rights and ordinary legal rights.', hi: 'अनु. 226 में मौलिक व विधिक दोनों अधिकार शामिल हैं।' } },
    { id: 'uq5', difficulty: 'Hard', topicTag: { en: 'Emergency', hi: 'आपातकाल' }, question: { en: 'Art. 19 suspends automatically under Art. 358 ONLY on:', hi: 'अनु. 358 के तहत अनु. 19 स्वतः केवल कब निलंबित होता है?' }, options: [{ en: 'Armed rebellion', hi: 'सशस्त्र विद्रोह' }, { en: 'War / External aggression', hi: 'युद्ध / बाह्य आक्रमण' }, { en: 'Financial Emergency', hi: 'वित्तीय आपातकाल' }, { en: 'President’s Rule', hi: 'राष्ट्रपति शासन' }], correctIndex: 1, explanation: { en: '44th Amendment excluded “armed rebellion” from automatic Art. 19 suspension.', hi: '44वें संशोधन ने सशस्त्र विद्रोह को स्वतः निलंबन से बाहर कर दिया।' } },
    { id: 'uq6', difficulty: 'Easy', topicTag: { en: 'Art 21A', hi: 'अनु 21A' }, question: { en: 'Right to Education (Art. 21A) was added by:', hi: 'शिक्षा का अधिकार किस संशोधन से जोड़ा गया?' }, options: [{ en: '42nd Amendment', hi: '42वाँ संशोधन' }, { en: '44th Amendment', hi: '44वाँ संशोधन' }, { en: '86th Amendment', hi: '86वाँ संशोधन' }, { en: '101st Amendment', hi: '101वाँ संशोधन' }], correctIndex: 2, explanation: { en: '86th Amendment Act (2002) added Art. 21A for ages 6–14.', hi: '86वें संशोधन (2002) ने अनु. 21A जोड़ा।' } },
    { id: 'uq7', difficulty: 'Medium', topicTag: { en: 'Art 18', hi: 'अनु 18' }, question: { en: 'Under Art. 18, which titles are permitted?', hi: 'अनुच्छेद 18 में कौन-सी उपाधियाँ अनुमत हैं?' }, options: [{ en: 'Hereditary titles', hi: 'वंशानुगत उपाधियाँ' }, { en: 'Military & academic distinctions', hi: 'सैन्य व शैक्षणिक उपाधियाँ' }, { en: 'Foreign royal titles', hi: 'विदेशी शाही उपाधियाँ' }, { en: 'Zamindari honours', hi: 'ज़मींदारी उपाधियाँ' }], correctIndex: 1, explanation: { en: 'Military and academic honours are expressly exempted under Art. 18.', hi: 'सैन्य एवं शैक्षणिक उपाधियों को छूट दी गई है।' } },
    { id: 'uq8', difficulty: 'Easy', topicTag: { en: 'Part III', hi: 'भाग III' }, question: { en: 'Fundamental Rights are borrowed primarily from:', hi: 'मौलिक अधिकार मुख्यतः किस देश से प्रेरित हैं?' }, options: [{ en: 'UK', hi: 'ब्रिटेन' }, { en: 'USA (Bill of Rights)', hi: 'अमेरिका (बिल ऑफ राइट्स)' }, { en: 'Ireland', hi: 'आयरलैंड' }, { en: 'Canada', hi: 'कनाडा' }], correctIndex: 1, explanation: { en: 'Part III draws inspiration from the US Bill of Rights.', hi: 'भाग III अमेरिकी बिल ऑफ राइट्स से प्रेरित है।' } },
    { id: 'uq9', difficulty: 'Medium', topicTag: { en: 'Art 24', hi: 'अनु 24' }, question: { en: 'Art. 24 prohibits employment of children below age:', hi: 'अनु. 24 किस आयु से कम बच्चों के खतरनाक श्रम पर रोक लगाता है?' }, options: [{ en: '12 years', hi: '12 वर्ष' }, { en: '14 years', hi: '14 वर्ष' }, { en: '16 years', hi: '16 वर्ष' }, { en: '18 years', hi: '18 वर्ष' }], correctIndex: 1, explanation: { en: 'Employment of children below 14 in factories/mines/hazardous work is banned.', hi: '14 वर्ष से कम बच्चों का खतरनाक कार्य निषिद्ध है।' } },
    { id: 'uq10', difficulty: 'Hard', topicTag: { en: 'Art 32', hi: 'अनु 32' }, question: { en: 'Which writ is preventive and issued ONLY against judicial/quasi-judicial bodies?', hi: 'कौन-सी रिट केवल न्यायिक/अर्ध-न्यायिक निकायों के विरुद्ध निवारक रूप में जारी होती है?' }, options: [{ en: 'Mandamus', hi: 'परमादेश' }, { en: 'Prohibition', hi: 'प्रतिषेध' }, { en: 'Quo Warranto', hi: 'अधिकार पृच्छा' }, { en: 'Habeas Corpus', hi: 'बंदी प्रत्यक्षीकरण' }], correctIndex: 1, explanation: { en: 'Prohibition stops excess jurisdiction mid-proceeding; Certiorari quashes after order.', hi: 'प्रतिषेध सुनवाई के बीच अधिकार क्षेत्र रोकने हेतु है।' } },
    { id: 'uq11', difficulty: 'Easy', topicTag: { en: 'Art 13', hi: 'अनु 13' }, question: { en: 'Judicial review power of courts primarily derives from:', hi: 'न्यायिक समीक्षा की शक्ति मुख्यतः किस अनुच्छेद से मिलती है?' }, options: [{ en: 'Article 13', hi: 'अनुच्छेद 13' }, { en: 'Article 18', hi: 'अनुच्छेद 18' }, { en: 'Article 25', hi: 'अनुच्छेद 25' }, { en: 'Article 31', hi: 'अनुच्छेद 31' }], correctIndex: 0, explanation: { en: 'Art. 13 declares laws inconsistent with Fundamental Rights void.', hi: 'अनु. 13 मौलिक अधिकारों से असंगत कानूनों को शून्य घोषित करता है।' } },
    { id: 'uq12', difficulty: 'Medium', topicTag: { en: 'Art 20', hi: 'अनु 20' }, question: { en: 'Protection against double jeopardy is contained in:', hi: 'दोहरे दंड से संरक्षण किस अनुच्छेद में है?' }, options: [{ en: 'Art. 20(1)', hi: 'अनु. 20(1)' }, { en: 'Art. 20(2)', hi: 'अनु. 20(2)' }, { en: 'Art. 20(3)', hi: 'अनु. 20(3)' }, { en: 'Art. 22', hi: 'अनु. 22' }], correctIndex: 1, explanation: { en: '20(1) ex-post-facto, 20(2) double jeopardy, 20(3) self-incrimination.', hi: '20(2) दोहरे दंड से रक्षा करता है।' } },
    { id: 'uq13', difficulty: 'Hard', topicTag: { en: 'EWS', hi: 'EWS आरक्षण' }, question: { en: '10% EWS reservation was added to Arts. 15(6) and 16(6) by:', hi: '10% EWS आरक्षण किस संशोधन से जोड़ा गया?' }, options: [{ en: '101st Amendment', hi: '101वाँ' }, { en: '102nd Amendment', hi: '102वाँ' }, { en: '103rd Amendment', hi: '103वाँ' }, { en: '104th Amendment', hi: '104वाँ' }], correctIndex: 2, explanation: { en: '103rd Amendment Act (2019), upheld by SC in Janhit Abhiyan (2022).', hi: '103वाँ संशोधन अधिनियम, 2019।' } },
    { id: 'uq14', difficulty: 'Medium', topicTag: { en: 'Art 25', hi: 'अनु 25' }, question: { en: 'Freedom of religion under Art. 25 is NOT subject to:', hi: 'अनु. 25 की धार्मिक स्वतंत्रता किसके अधीन नहीं है?' }, options: [{ en: 'Public Order', hi: 'लोक व्यवस्था' }, { en: 'Morality', hi: 'नैतिकता' }, { en: 'Health', hi: 'स्वास्थ्य' }, { en: 'Economic viability', hi: 'आर्थिक व्यवहार्यता' }], correctIndex: 3, explanation: { en: 'Restrictions are strictly Public Order, Morality, Health, and other FRs.', hi: 'केवल लोक व्यवस्था, नैतिकता, स्वास्थ्य व अन्य FR लागू होते हैं।' } },
    { id: 'uq15', difficulty: 'Easy', topicTag: { en: 'Art 29-30', hi: 'अनु 29-30' }, question: { en: 'Right of minorities to establish educational institutions is:', hi: 'अल्पसंख्यकों द्वारा शिक्षण संस्थान स्थापना का अधिकार:' }, options: [{ en: 'Art. 28', hi: 'अनु. 28' }, { en: 'Art. 29', hi: 'अनु. 29' }, { en: 'Art. 30', hi: 'अनु. 30' }, { en: 'Art. 32', hi: 'अनु. 32' }], correctIndex: 2, explanation: { en: 'Art. 30 specifically protects religious and linguistic minorities.', hi: 'अनु. 30 धार्मिक व भाषाई अल्पसंख्यकों को यह अधिकार देता है।' } },
  ],
  highYield: [
    {
      id: 'up-hy-1',
      format: 'Mains Prompt',
      prompt: {
        en: '“Article 21 has transformed from a narrow shield against executive detention into a dynamic charter of dignified life.” Discuss with reference to landmark Supreme Court rulings. (150 words)',
        hi: '“अनुच्छेद 21 कार्यकारी हिरासत से संकीर्ण सुरक्षा कवच से बदलकर गरिमामय जीवन का गतिशील अधिकार पत्र बन गया है।” प्रमुख निर्णयों के संदर्भ में विवेचना करें। (150 शब्द)',
      },
      answer: {
        en: 'Framework: Intro (Art. 21 wording) → Narrow view (A.K. Gopalan 1950) → Turning point (Maneka Gandhi 1978, Golden Triangle) → Expansion (Privacy – Puttaswamy, Environment – M.C. Mehta, Education – 21A, Internet access – Anuradha Bhasin) → Balanced conclusion on proportionality test.',
        hi: 'रूपरेखा: भूमिका (अनु. 21) → गोपालन वाद (1950) → मेनका गांधी वाद (1978, स्वर्णिम त्रिभुज) → विस्तार (निजता, पर्यावरण, शिक्षा, इंटरनेट) → निष्कर्ष (आनुपातिकता सिद्धांत)।',
      },
      keyTakeaway: {
        en: 'Always cite exact case years + Proportionality test for 10/15-mark GS II answers.',
        hi: '10/15 अंक के उत्तरों में वाद वर्ष और आनुपातिकता परीक्षण अवश्य लिखें।',
      },
    },
  ],
  source: 'preloaded',
  updatedAtIso: '2026-12-29T00:00:00.000Z',
};
