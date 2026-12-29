import { QuestionItem } from '@/types/platform';

export type ExamPresetId =
  | 'jee_main'
  | 'jee_adv'
  | 'neet'
  | 'cuet'
  | 'upsc_gs'
  | 'upsc_csat'
  | 'ssc_cgl'
  | 'ssc_chsl'
  | 'clat'
  | 'cbse_board';

export interface ExamPresetConfig {
  id: ExamPresetId;
  shortLabel: string;
  label: string;
  codePrefix: string;
  conductingBody: string;
  positiveMarks: number;
  negativeMarks: number; // stored as positive penalty subtracted on wrong answer
  penaltyDisplay: string;
  supportsNumerical: boolean;
  isQualifying?: boolean;
  qualifyingPercent?: number;
  defaultDurationMinutes: number;
  description: string;
  examModeHint: string;
}

export const EXAM_PRESETS: ExamPresetConfig[] = [
  {
    id: 'cbse_board',
    shortLabel: 'CBSE Board',
    label: 'CBSE Class 1–12 Practice',
    codePrefix: 'cbse',
    conductingBody: 'CBSE / NCERT',
    positiveMarks: 1,
    negativeMarks: 0,
    penaltyDisplay: '+1 / No Negative',
    supportsNumerical: false,
    defaultDurationMinutes: 20,
    description: 'Zero-negative-marking school practice tailored to your selected Class (1–12) and subject.',
    examModeHint: 'CBSE NCERT',
  },
  {
    id: 'jee_main',
    shortLabel: 'JEE Main',
    label: 'JEE Main (Paper 1 · CBT)',
    codePrefix: 'jeemain',
    conductingBody: 'NTA',
    positiveMarks: 4,
    negativeMarks: 1,
    penaltyDisplay: '+4 / −1',
    supportsNumerical: true,
    defaultDurationMinutes: 30,
    description: 'Includes Section A (MCQs) & Section B (Numerical Value input with on-screen keypad).',
    examModeHint: 'NTA CBT',
  },
  {
    id: 'jee_adv',
    shortLabel: 'JEE Advanced',
    label: 'JEE Advanced (IIT Pattern)',
    codePrefix: 'jeeadv',
    conductingBody: 'IIT (JAB)',
    positiveMarks: 4,
    negativeMarks: 2,
    penaltyDisplay: '+4 / −2 (Hard)',
    supportsNumerical: true,
    defaultDurationMinutes: 40,
    description: 'Analytical multi-concept PCM questions styled on Paper 1 & Paper 2 IIT difficulty.',
    examModeHint: 'IIT Analytical',
  },
  {
    id: 'neet',
    shortLabel: 'NEET UG',
    label: 'NEET UG (Medical · PCB)',
    codePrefix: 'neet',
    conductingBody: 'NTA',
    positiveMarks: 4,
    negativeMarks: 1,
    penaltyDisplay: '+4 / −1',
    supportsNumerical: false,
    defaultDurationMinutes: 30,
    description: 'Standard NTA single-choice MCQ format with +4 correct and −1 negative marking.',
    examModeHint: 'OMR Pattern',
  },
  {
    id: 'cuet',
    shortLabel: 'CUET UG',
    label: 'CUET UG (Central Univ.)',
    codePrefix: 'cuet',
    conductingBody: 'NTA',
    positiveMarks: 5,
    negativeMarks: 1,
    penaltyDisplay: '+5 / −1',
    supportsNumerical: false,
    defaultDurationMinutes: 25,
    description: 'Official NTA CUET marking: +5 for each correct answer and −1 for each incorrect answer.',
    examModeHint: 'NCERT Domains',
  },
  {
    id: 'upsc_gs',
    shortLabel: 'UPSC GS I',
    label: 'UPSC Prelims (GS Paper I)',
    codePrefix: 'upscgs',
    conductingBody: 'UPSC',
    positiveMarks: 2,
    negativeMarks: 0.66,
    penaltyDisplay: '+2 / −0.66',
    supportsNumerical: false,
    defaultDurationMinutes: 30,
    description: 'Statement-based Civil Services Prelims Paper I scheme with one-third (−0.66) penalty.',
    examModeHint: 'UPSC Bilingual',
  },
  {
    id: 'upsc_csat',
    shortLabel: 'UPSC CSAT',
    label: 'UPSC Prelims (CSAT Paper II)',
    codePrefix: 'upsccsat',
    conductingBody: 'UPSC',
    positiveMarks: 2.5,
    negativeMarks: 0.83,
    penaltyDisplay: '+2.5 / −0.83 · 33%',
    supportsNumerical: false,
    isQualifying: true,
    qualifyingPercent: 33,
    defaultDurationMinutes: 30,
    description: 'Aptitude & reasoning paper with mandatory 33% qualifying threshold check on Report Card.',
    examModeHint: '33% Qualifying',
  },
  {
    id: 'ssc_cgl',
    shortLabel: 'SSC CGL',
    label: 'SSC CGL (Graduate Level)',
    codePrefix: 'ssccgl',
    conductingBody: 'SSC',
    positiveMarks: 2,
    negativeMarks: 0.5,
    penaltyDisplay: '+2 / −0.50',
    supportsNumerical: false,
    defaultDurationMinutes: 20,
    description: 'Graduation-level Quant, Reasoning, English, GA & Computer Knowledge (Tier I pattern).',
    examModeHint: 'TCS iON Style',
  },
  {
    id: 'ssc_chsl',
    shortLabel: 'SSC CHSL',
    label: 'SSC CHSL (10+2 Level)',
    codePrefix: 'sscchsl',
    conductingBody: 'SSC',
    positiveMarks: 2,
    negativeMarks: 0.5,
    penaltyDisplay: '+2 / −0.50',
    supportsNumerical: false,
    defaultDurationMinutes: 20,
    description: '10+2 arithmetic, reasoning, English & GA practice tailored for LDC/JSA/DEO aspirants.',
    examModeHint: 'TCS iON Style',
  },
  {
    id: 'clat',
    shortLabel: 'CLAT UG',
    label: 'CLAT UG (Law Entrance)',
    codePrefix: 'clat',
    conductingBody: 'NLU Consortium',
    positiveMarks: 1,
    negativeMarks: 0.25,
    penaltyDisplay: '+1 / −0.25',
    supportsNumerical: false,
    defaultDurationMinutes: 25,
    description: 'Legal Reasoning, Logical Reasoning & Constitutional literacy (+1 / −0.25 scheme).',
    examModeHint: 'Passage Focus',
  },
];

export function getExamPreset(id: ExamPresetId): ExamPresetConfig {
  return EXAM_PRESETS.find((p) => p.id === id) || EXAM_PRESETS[0];
}

export function detectPresetFromTestId(testId: string): ExamPresetConfig {
  const lower = (testId || '').toLowerCase();
  if (lower.startsWith('cbse_')) return getExamPreset('cbse_board');
  if (lower.startsWith('jeeadv_')) return getExamPreset('jee_adv');
  if (lower.startsWith('jeemain_')) return getExamPreset('jee_main');
  if (lower.startsWith('neet_')) return getExamPreset('neet');
  if (lower.startsWith('cuet_')) return getExamPreset('cuet');
  if (lower.startsWith('upsccsat_')) return getExamPreset('upsc_csat');
  if (lower.startsWith('upscgs_')) return getExamPreset('upsc_gs');
  if (lower.startsWith('sscchsl_')) return getExamPreset('ssc_chsl');
  if (lower.startsWith('ssccgl_') || lower.startsWith('ssc_')) return getExamPreset('ssc_cgl');
  if (lower.startsWith('clat_')) return getExamPreset('clat');
  return getExamPreset('jee_main');
}

export function formatScore(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export interface NumericalQuestionSpec extends QuestionItem {
  questionKind: 'numerical';
  numericAnswer: number;
  numericTolerance: number;
  unitLabel?: string;
  promptHi: string;
  explanationHi: string;
}

export function isNumericalQuestion(q: QuestionItem): q is NumericalQuestionSpec {
  return (q as NumericalQuestionSpec).questionKind === 'numerical';
}

export const JEE_NUMERICAL_BANK: NumericalQuestionSpec[] = [
  {
    id: 'q-num-phy-01',
    classLevel: 12,
    subjectId: 'c12-phy',
    chapterId: 'c12-phy-ch1',
    topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium',
    examTag: 'JEE Main Numerical',
    language: 'en',
    status: 'verified',
    questionKind: 'numerical',
    numericAnswer: 18,
    numericTolerance: 0.1,
    unitLabel: 'N',
    prompt:
      'Two point charges +2 μC and +4 μC are kept 2 m apart in vacuum. Taking 1/(4πε₀) = 9 × 10⁹ N·m²/C², find the magnitude of electrostatic force between them in millinewtons (mN).',
    promptHi:
      'निर्वात में दो बिंदु आवेश +2 μC और +4 μC एक-दूसरे से 2 m की दूरी पर स्थित हैं। 1/(4πε₀) = 9 × 10⁹ N·m²/C² मानते हुए, उनके बीच स्थिरवैद्युत बल का परिमाण मिलीन्यूटन (mN) में ज्ञात कीजिए।',
    options: ['18', '9', '36', '12'],
    correctIndex: 0,
    explanation:
      'F = k|q₁q₂|/r² = (9 × 10⁹ × 2 × 10⁻⁶ × 4 × 10⁻⁶) / 2² = (72 × 10⁻³) / 4 = 18 × 10⁻³ N = 18 mN.',
    explanationHi:
      'F = k|q₁q₂|/r² = (9 × 10⁹ × 2 × 10⁻⁶ × 4 × 10⁻⁶) / 2² = 18 × 10⁻³ N = 18 mN।',
  },
  {
    id: 'q-num-phy-02',
    classLevel: 12,
    subjectId: 'c12-phy',
    chapterId: 'c12-phy-ch1',
    topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'hard',
    examTag: 'JEE Main Numerical',
    language: 'en',
    status: 'verified',
    questionKind: 'numerical',
    numericAnswer: 12,
    numericTolerance: 0.1,
    unitLabel: 'V',
    prompt:
      'A 6 μF capacitor is charged until it stores 432 μJ of electrostatic energy. Calculate the potential difference across its plates in volts (V).',
    promptHi:
      'एक 6 μF संधारित्र को तब तक आवेशित किया जाता है जब तक उसमें 432 μJ स्थिरवैद्युत ऊर्जा संचित न हो जाए। इसकी प्लेटों के बीच विभवांतर वोल्ट (V) में ज्ञात कीजिए।',
    options: ['12', '6', '18', '24'],
    correctIndex: 0,
    explanation:
      'U = ½CV² ⇒ 432 × 10⁻⁶ = ½ × 6 × 10⁻⁶ × V² ⇒ V² = 144 ⇒ V = 12 V.',
    explanationHi:
      'U = ½CV² ⇒ 432 = 3V² ⇒ V² = 144 ⇒ V = 12 V।',
  },
  {
    id: 'q-num-phy-03',
    classLevel: 12,
    subjectId: 'c12-phy',
    chapterId: 'c12-phy-ch1',
    topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium',
    examTag: 'JEE Main Numerical',
    language: 'en',
    status: 'verified',
    questionKind: 'numerical',
    numericAnswer: 5,
    numericTolerance: 0.05,
    unitLabel: '× 10¹³',
    prompt:
      'A conductor acquires a net negative charge of −8 μC. If n × 10¹³ excess electrons were transferred to it (take e = 1.6 × 10⁻¹⁹ C), find the numerical value of n.',
    promptHi:
      'एक चालक पर −8 μC का कुल ऋणात्मक आवेश आ जाता है। यदि इस पर n × 10¹³ अतिरिक्त इलेक्ट्रॉन स्थानांतरित हुए हों (e = 1.6 × 10⁻¹⁹ C लें), तो n का संख्यात्मक मान ज्ञात कीजिए।',
    options: ['5', '4', '8', '2.5'],
    correctIndex: 0,
    explanation:
      'N = |q|/e = (8 × 10⁻⁶) / (1.6 × 10⁻¹⁹) = 5 × 10¹³ electrons, so n = 5.',
    explanationHi:
      'N = |q|/e = (8 × 10⁻⁶) / (1.6 × 10⁻¹⁹) = 5 × 10¹³ इलेक्ट्रॉन, अतः n = 5।',
  },
  {
    id: 'q-num-am-01',
    classLevel: 12,
    subjectId: 'c12-app-math',
    chapterId: 'c12-am-ch1',
    topicId: 'c12-am-modular',
    difficulty: 'medium',
    examTag: 'JEE Main Numerical',
    language: 'en',
    status: 'verified',
    questionKind: 'numerical',
    numericAnswer: 3,
    numericTolerance: 0,
    prompt:
      'Find the least non-negative remainder when 3²⁴⁵ is divided by 10.',
    promptHi:
      'जब 3²⁴⁵ को 10 से विभाजित किया जाता है, तो न्यूनतम अऋणात्मक शेषफल ज्ञात कीजिए।',
    options: ['3', '1', '7', '9'],
    correctIndex: 0,
    explanation:
      'Unit digits of powers of 3 cycle every 4 terms: (3, 9, 7, 1). Since 245 = 4(61) + 1, 3²⁴⁵ ≡ 3¹ ≡ 3 (mod 10).',
    explanationHi:
      '3 की घातों के इकाई अंक प्रत्येक 4 चरणों में दोहराते हैं: (3, 9, 7, 1)। 245 ≡ 1 (mod 4), अतः शेषफल 3 है।',
  },
  {
    id: 'q-num-am-02',
    classLevel: 12,
    subjectId: 'c12-app-math',
    chapterId: 'c12-am-ch1',
    topicId: 'c12-am-modular',
    difficulty: 'hard',
    examTag: 'JEE Main Numerical',
    language: 'en',
    status: 'verified',
    questionKind: 'numerical',
    numericAnswer: 29.16,
    numericTolerance: 0.05,
    unitLabel: 'L',
    prompt:
      'A container holds 40 L of pure milk. 4 L is withdrawn and replaced with water, and this operation is repeated two more times (3 total). Find the litres of pure milk left (to 2 decimal places).',
    promptHi:
      'एक बर्तन में 40 L शुद्ध दूध है। 4 L निकालकर उतना ही पानी मिलाया जाता है, और यह प्रक्रिया दो बार और दोहराई जाती है (कुल 3 बार)। शेष शुद्ध दूध की मात्रा (लीटर में, 2 दशमलव स्थानों तक) ज्ञात कीजिए।',
    options: ['29.16', '28', '30.24', '26.8'],
    correctIndex: 0,
    explanation:
      'Pure milk remaining = 40 × (1 − 4/40)³ = 40 × (0.9)³ = 40 × 0.729 = 29.16 L.',
    explanationHi:
      'शेष शुद्ध दूध = 40 × (1 − 4/40)³ = 40 × 0.729 = 29.16 L।',
  },
  {
    id: 'q-num-phy-04',
    classLevel: 12,
    subjectId: 'c12-phy',
    chapterId: 'c12-phy-ch1',
    topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium',
    examTag: 'JEE Main Numerical',
    language: 'en',
    status: 'verified',
    questionKind: 'numerical',
    numericAnswer: 4,
    numericTolerance: 0.05,
    unitLabel: 'N·m²/C',
    prompt:
      'A closed Gaussian cube encloses a dipole of charge ±2 × 10⁻¹¹ C along with an isolated charge +3.54 × 10⁻¹¹ C. Taking ε₀ = 8.85 × 10⁻¹² C²/(N·m²), calculate the net outward electric flux in N·m²/C.',
    promptHi:
      'एक बंद गाउसीय घन के भीतर ±2 × 10⁻¹¹ C आवेश का एक द्विध्रुव तथा +3.54 × 10⁻¹¹ C का एक विलगित आवेश स्थित है। ε₀ = 8.85 × 10⁻¹² C²/(N·m²) लेते हुए कुल बाह्य विद्युत फ्लक्स (N·m²/C में) ज्ञात कीजिए।',
    options: ['4', '0', '2', '8'],
    correctIndex: 0,
    explanation:
      'Net charge of the dipole is zero. Φ = q_enc / ε₀ = (3.54 × 10⁻¹¹) / (8.85 × 10⁻¹²) = 4 N·m²/C.',
    explanationHi:
      'द्विध्रुव का कुल आवेश शून्य होता है। Φ = (3.54 × 10⁻¹¹) / (8.85 × 10⁻¹²) = 4 N·m²/C।',
  },
];

export interface QuestionHindiText {
  promptHi: string;
  optionsHi: [string, string, string, string];
  explanationHi: string;
}

// Hindi (Devanagari) mid-test translation dictionary for verified MCQ bank items
export const QUESTION_HINDI_MAP: Record<string, QuestionHindiText> = {
  'q-phy-01': {
    promptHi:
      'दो समान छोटे चालक गोलों पर क्रमशः +6 μC और −2 μC आवेश हैं। उन्हें परस्पर स्पर्श कराकर पुनः मूल दूरी r पर रख दिया जाता है। नए बल और मूल बल के परिमाणों का अनुपात क्या होगा?',
    optionsHi: ['1 : 3', '3 : 1', '1 : 2', '2 : 3'],
    explanationHi:
      'प्रारंभ में |q₁q₂| = 12 μC²। स्पर्श कराने पर कुल +4 μC समान रूप से +2 μC, +2 μC में बँट जाता है। अतः अनुपात = 4/12 = 1 : 3।',
  },
  'q-phy-02': {
    promptHi:
      'भुजा a वाले एक घन के किसी एक कोने पर एक बिंदु आवेश +q रखा गया है। केवल उस एक घन से गुजरने वाला विद्युत फ्लक्स कितना होगा?',
    optionsHi: ['q / ε₀', 'q / (6ε₀)', 'q / (8ε₀)', 'q / (4ε₀)'],
    explanationHi:
      'कोने के आवेश को सममित रूप से घेरने हेतु 8 समान घन चाहिए। गाउस नियम से प्रति घन फ्लक्स q / (8ε₀) होगा।',
  },
  'q-phy-03': {
    promptHi:
      'एक छोटे विद्युत द्विध्रुव से समान बड़ी दूरी r (r ≫ a) पर अक्षीय रेखा और निरक्षीय रेखा पर विद्युत क्षेत्र तीव्रता का अनुपात है:',
    optionsHi: ['1 : 2', '2 : 1', '1 : 1', '4 : 1'],
    explanationHi:
      'अक्षीय क्षेत्र E_axial = 2kp/r³ तथा निरक्षीय क्षेत्र E_equatorial = kp/r³, अतः अनुपात ठीक 2 : 1 है।',
  },
  'q-phy-04': {
    promptHi: 'विद्युत फ्लक्स का SI मात्रक क्या है?',
    optionsHi: ['N·C⁻¹·m⁻²', 'N·m²·C⁻¹', 'C·m', 'V·m⁻¹'],
    explanationHi:
      'फ्लक्स Φ = E·A का मात्रक (N/C) × m² = N·m²·C⁻¹ (या V·m) होता है।',
  },
  'q-phy-05': {
    promptHi:
      'एक विद्युत द्विध्रुव को एकसमान विद्युत क्षेत्र में इस प्रकार रखा गया है कि उसका द्विध्रुव आघूर्ण p, क्षेत्र E के समांतर (θ = 0°) है। कौन-सा कथन सत्य है?',
    optionsHi: [
      'कुल बल ≠ 0 और बलाघूर्ण = 0',
      'कुल बल = 0 और बलाघूर्ण अधिकतम',
      'कुल बल = 0 और बलाघूर्ण = 0 (स्थायी संतुलन)',
      'कुल बल = 0 और स्थितिज ऊर्जा अधिकतम',
    ],
    explanationHi:
      'एकसमान क्षेत्र में कुल बल सदैव शून्य होता है। θ = 0° पर τ = 0 तथा स्थितिज ऊर्जा U = −pE न्यूनतम (स्थायी संतुलन) होती है।',
  },
  'q-phy-06': {
    promptHi:
      'भुजा 0.1 m वाला एक समतल वर्गाकार पृष्ठ 200 N/C के एकसमान विद्युत क्षेत्र में इस प्रकार रखा है कि वर्ग का तल क्षेत्र से 30° कोण बनाता है। इससे गुजरने वाला फ्लक्स ज्ञात करें:',
    optionsHi: ['1.73 N·m²/C', '1.00 N·m²/C', '2.00 N·m²/C', '0.50 N·m²/C'],
    explanationHi:
      'क्षेत्र और अभिलंब के बीच कोण θ = 90° − 30° = 60°। Φ = E·A·cos 60° = 200 × 0.01 × 0.5 = 1.00 N·m²/C।',
  },
  'q-phy-07': {
    promptHi:
      'कौन-सा भौतिक नियम सिद्ध करता है कि दो विद्युत क्षेत्र रेखाएँ कभी एक-दूसरे को नहीं काट सकतीं?',
    optionsHi: [
      'किसी बिंदु पर कुल स्थिरवैद्युत बल की दिशा की अद्वितीयता',
      'आवेश का क्वांटीकरण',
      'द्रव्यमान संरक्षण नियम',
      'व्युत्क्रम घन निर्भरता',
    ],
    explanationHi:
      'प्रतिच्छेदन बिंदु पर दो स्पर्श रेखाएँ मिलेंगी, अर्थात् एक ही परीक्षण आवेश पर दो असंभव दिशाएँ होंगी।',
  },
  'q-phy-08': {
    promptHi:
      'एकसमान रूप से आवेशित अनंत पतली अचालक चादर के कारण दूरी r के साथ विद्युत क्षेत्र किस प्रकार परिवर्तित होता है?',
    optionsHi: ['1/r² के समानुपाती', '1/r के समानुपाती', 'r से स्वतंत्र', 'r के समानुपाती'],
    explanationHi:
      'गाउस नियम से E = σ / (2ε₀), जो दूरी r से पूर्णतः स्वतंत्र है।',
  },
  'q-phy-09': {
    promptHi: '−1.6 μC कुल आवेश कितने अतिरिक्त इलेक्ट्रॉनों के संगत होता है?',
    optionsHi: ['10¹²', '10¹³', '10¹⁴', '10¹⁶'],
    explanationHi: 'n = q / e = (1.6 × 10⁻⁶) / (1.6 × 10⁻¹⁹) = 10¹³ इलेक्ट्रॉन।',
  },
  'q-phy-10': {
    promptHi:
      'यदि एक विलगित बिंदु आवेश को घेरने वाले गाउसीय गोले की त्रिज्या दोगुनी कर दी जाए, तो गोले से गुजरने वाला कुल विद्युत फ्लक्स:',
    optionsHi: ['एक-चौथाई हो जाता है', 'दोगुना हो जाता है', 'आधा हो जाता है', 'अपरिवर्तित रहता है'],
    explanationHi:
      'गाउस नियम से Φ = q_enc / ε₀ केवल परिबद्ध आवेश पर निर्भर करता है, त्रिज्या या आकृति पर नहीं।',
  },
  'q-phy-11': {
    promptHi:
      'त्रिज्या R वाले एकसमान आवेशित खोखले गोलीय चालक कोश के भीतर स्थिरवैद्युत क्षेत्र तीव्रता E का मान है:',
    optionsHi: ['σ / ε₀', 'Q / (4πε₀R²)', 'भीतर सर्वत्र शून्य', 'r के व्युत्क्रमानुपाती'],
    explanationHi:
      'कोश के भीतर खींचा गया संकेंद्रित गाउसीय गोला शून्य आवेश घेरता है, अतः भीतर E = 0 है।',
  },
  'q-phy-12': {
    promptHi:
      'दो बिंदु आवेश +q और +4q दूरी d पर स्थित हैं। उनके बीच किस बिंदु पर परिणामी विद्युत क्षेत्र शून्य होगा?',
    optionsHi: ['+q से d/3 पर', '+q से d/2 पर', '+q से 2d/3 पर', '+q से d/4 पर'],
    explanationHi:
      'kq/x² = k(4q)/(d−x)² हल करने पर x = d/3 (+q से) प्राप्त होता है।',
  },
  'q-am-01': {
    promptHi: '(19 × 23) मॉड्यूलो 5 का न्यूनतम अऋणात्मक शेषफल ज्ञात कीजिए।',
    optionsHi: ['1', '2', '3', '4'],
    explanationHi: '19 ≡ 4 (mod 5) और 23 ≡ 3 (mod 5)। गुणनफल ≡ 12 ≡ 2 (mod 5)।',
  },
  'q-am-02': {
    promptHi: '7²⁰²⁶ का इकाई अंक क्या होगा?',
    optionsHi: ['1', '3', '7', '9'],
    explanationHi: '7 की घातों का चक्र (7, 9, 3, 1) है। 2026 ≡ 2 (mod 4), अतः इकाई अंक 7² का 9 है।',
  },
  'q-am-03': {
    promptHi:
      '₹36/kg मूल्य वाले चावल को ₹48/kg वाले चावल के साथ किस अनुपात में मिलाया जाए कि मिश्रण का मूल्य ₹40/kg हो?',
    optionsHi: ['1 : 2', '2 : 1', '3 : 1', '1 : 3'],
    explanationHi: 'मिश्रण नियम से: (48 − 40) : (40 − 36) = 8 : 4 = 2 : 1।',
  },
  'q-am-04': {
    promptHi:
      'एक नाव 2 घंटे में धारा के अनुकूल 20 km और धारा के प्रतिकूल 2 घंटे में 12 km जाती है। धारा की चाल क्या है?',
    optionsHi: ['2 km/h', '4 km/h', '6 km/h', '8 km/h'],
    explanationHi: 'D = 10 km/h, U = 6 km/h। धारा की चाल v = (10 − 6)/2 = 2 km/h।',
  },
  'q-am-05': {
    promptHi: 'यदि अभी प्रातः 8:00 AM बजे हैं, तो 52 घंटे बाद क्या समय होगा?',
    optionsHi: ['12:00 PM', '12:00 AM', '4:00 PM', '10:00 AM'],
    explanationHi: 'AM/PM हेतु mod 24 लेने पर: 52 = 2(24) + 4, अतः 8:00 AM + 4 घंटे = 12:00 PM।',
  },
  'q-am-06': {
    promptHi:
      'पाइप A एक टंकी को 6 घंटे में और पाइप B उसे 12 घंटे में भरता है। दोनों साथ मिलकर टंकी कितने समय में भरेंगे?',
    optionsHi: ['3 घंटे', '4 घंटे', '4.5 घंटे', '5 घंटे'],
    explanationHi: 'संयुक्त दर = 1/6 + 1/12 = 3/12 = 1/4 टंकी/घंटा, अतः समय = 4 घंटे।',
  },
  'q-c10-sci-01': {
    promptHi: 'प्रत्येक रासायनिक समीकरण को संतुलित करने के लिए कौन-सा नियम आवश्यक है?',
    optionsHi: ['स्थिर अनुपात का नियम', 'द्रव्यमान संरक्षण का नियम', 'एवोगैड्रो नियम', 'बॉयल का नियम'],
    explanationHi: 'रासायनिक अभिक्रिया में द्रव्यमान न तो उत्पन्न होता है और न नष्ट, इसलिए दोनों पक्षों में परमाणु संख्या समान होनी चाहिए।',
  },
  'q-c10-sci-02': {
    promptHi: 'अभिक्रिया CuO + H₂ → Cu + H₂O में किस पदार्थ का अपचयन (reduction) हो रहा है?',
    optionsHi: ['H₂', 'CuO', 'H₂O', 'Cu'],
    explanationHi: 'CuO से ऑक्सीजन हटकर Cu बनता है, अतः CuO का अपचयन हो रहा है।',
  },
};

export function getLocalizedQuestion(q: QuestionItem, lang: 'en' | 'hi') {
  if (lang === 'en') {
    return {
      prompt: q.prompt,
      options: q.options,
      explanation: q.explanation,
      isTranslated: true,
    };
  }
  if (isNumericalQuestion(q)) {
    return {
      prompt: q.promptHi,
      options: q.options,
      explanation: q.explanationHi,
      isTranslated: true,
    };
  }
  const hi = QUESTION_HINDI_MAP[q.id];
  if (hi) {
    return {
      prompt: hi.promptHi,
      options: hi.optionsHi,
      explanation: hi.explanationHi,
      isTranslated: true,
    };
  }
  // Honest fallback note when a specific bank question has English-only text
  return {
    prompt: q.prompt,
    options: q.options,
    explanation: q.explanation,
    isTranslated: false,
  };
}
