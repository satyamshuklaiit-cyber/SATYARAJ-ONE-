import { JEE_NUMERICAL_BANK, ExamPresetId, formatScore, getExamPreset, isNumericalQuestion } from '@/data/examPresets';
import { VERIFIED_QUESTION_BANK } from '@/data/questionBank';
import { QuestionItem } from '@/types/platform';

export type MegaMockCategory = 'General' | 'OBC-NCL' | 'EWS' | 'SC' | 'ST';

export const MEGA_MOCK_CATEGORIES: Array<{
  id: MegaMockCategory;
  label: string;
  share: number; // approximate illustrative cohort share for category rank projection
}> = [
  { id: 'General', label: 'General', share: 0.41 },
  { id: 'OBC-NCL', label: 'OBC-NCL', share: 0.27 },
  { id: 'EWS', label: 'EWS', share: 0.1 },
  { id: 'SC', label: 'SC', share: 0.15 },
  { id: 'ST', label: 'ST', share: 0.07 },
];

export interface MegaMockSchedule {
  id: string;
  seriesCode: string;
  title: string;
  examLabel: string;
  presetId: ExamPresetId;
  sundayOffset: number; // 0 = next upcoming Sunday, 1 = following Sunday, etc.
  startHourIst: number;
  startMinuteIst: number;
  durationMinutesFull: number;
  demoDurationMinutes: number;
  timeSlotLabel: string;
  syllabusFocus: string;
  baseRegisteredCount: number;
  cohortSize: number;
  topperName: string;
  topperScorePct: number; // e.g., 94%
  topperAccuracyPct: number;
  topperTotalSecondsDemo: number;
  questionIds: string[];
  positiveMarks: number;
  negativeMarks: number;
  markingLabel: string;
  questionCountFull: number;
}

export interface QuestionBenchmark {
  topperSeconds: number;
  cohortAvgSeconds: number;
  cohortAccuracyPct: number;
  subjectTag: string;
}

export interface QuestionScoreDetail {
  questionNumber: number;
  questionId: string;
  prompt: string;
  subjectTag: string;
  examTag: string;
  difficulty: 'easy' | 'medium' | 'hard';
  isNumerical: boolean;
  verdict: 'correct' | 'wrong' | 'skipped';
  userAnswerDisplay: string;
  correctAnswerDisplay: string;
  yourSeconds: number;
  topperSeconds: number;
  cohortAvgSeconds: number;
  cohortAccuracyPct: number;
  timeDeltaSeconds: number; // positive = slower than topper, negative = faster
  marksAwarded: number;
}

export interface MegaMockScorecard {
  attemptId: string;
  mockId: string;
  mockTitle: string;
  examLabel: string;
  markingLabel: string;
  completedAtIso: string;
  isSample: boolean;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  score: number;
  maxScore: number;
  accuracyPct: number;
  percentile: number;
  air: number;
  cohortSize: number;
  category: MegaMockCategory;
  categoryRank: number;
  categoryCohortSize: number;
  yourTotalSeconds: number;
  topperName: string;
  topperScore: number;
  topperAccuracyPct: number;
  topperTotalSeconds: number;
  cohortAvgScore: number;
  questionDetails: QuestionScoreDetail[];
}

const QUESTION_LOOKUP = new Map<string, QuestionItem>();
for (const q of VERIFIED_QUESTION_BANK) QUESTION_LOOKUP.set(q.id, q);
for (const q of JEE_NUMERICAL_BANK) QUESTION_LOOKUP.set(q.id, q);

export function getMegaMockQuestions(mock: MegaMockSchedule): QuestionItem[] {
  return mock.questionIds
    .map((id) => QUESTION_LOOKUP.get(id))
    .filter((q): q is QuestionItem => Boolean(q));
}

export function getNextSundayDate(offsetWeeks = 0, hourIst = 9, minuteIst = 0): Date {
  const now = new Date();
  const base = new Date(now);
  const day = base.getDay(); // 0 = Sun
  const daysUntilSunday = day === 0 ? 7 : 7 - day;
  base.setDate(base.getDate() + daysUntilSunday + offsetWeeks * 7);
  // Set IST offset (+05:30) explicitly in UTC so countdown is globally accurate
  const year = base.getFullYear();
  const month = String(base.getMonth() + 1).padStart(2, '0');
  const dateStr = String(base.getDate()).padStart(2, '0');
  const hh = String(hourIst).padStart(2, '0');
  const mm = String(minuteIst).padStart(2, '0');
  return new Date(`${year}-${month}-${dateStr}T${hh}:${mm}:00+05:30`);
}

export function formatSundayDateLabel(d: Date): string {
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const MEGA_MOCK_SCHEDULES: MegaMockSchedule[] = [
  {
    id: 'sunday-jee-main-01',
    seriesCode: 'AIM-JEE-01',
    title: 'JEE Main All-India Sunday Mega Mock #1',
    examLabel: 'JEE Main',
    presetId: 'jee_main',
    sundayOffset: 0,
    startHourIst: 9,
    startMinuteIst: 0,
    durationMinutesFull: 180,
    demoDurationMinutes: 15,
    timeSlotLabel: '9:00 AM – 12:00 PM IST',
    syllabusFocus: 'Electrostatics, Gauss Law, Solutions, Matrices & Numericals (Section B)',
    baseRegisteredCount: 18450,
    cohortSize: 18450,
    topperName: 'Rohan Deshmukh (Pune)',
    topperScorePct: 91.67,
    topperAccuracyPct: 91.7,
    topperTotalSecondsDemo: 565,
    positiveMarks: 4,
    negativeMarks: 1,
    markingLabel: '+4 / −1',
    questionCountFull: 75,
    questionIds: [
      'q-phy-01',
      'q-phy-02',
      'q-phy-03',
      'q-phy-06',
      'q-phy-10',
      'q-phy-12',
      'q-chem-01',
      'q-chem-03',
      'q-math-01',
      'q-math-03',
      'q-num-phy-01',
      'q-num-phy-04',
    ],
  },
  {
    id: 'sunday-neet-ug-01',
    seriesCode: 'AIM-NEET-01',
    title: 'NEET UG All-India Sunday Mega Mock #1',
    examLabel: 'NEET UG',
    presetId: 'neet',
    sundayOffset: 0,
    startHourIst: 14,
    startMinuteIst: 0,
    durationMinutesFull: 200,
    demoDurationMinutes: 15,
    timeSlotLabel: '2:00 PM – 5:20 PM IST',
    syllabusFocus: 'Electric Dipole & Flux, Colligative Properties, PCR Biotechnology',
    baseRegisteredCount: 24680,
    cohortSize: 24680,
    topperName: 'Ananya Nair (Kochi)',
    topperScorePct: 95.0,
    topperAccuracyPct: 95.0,
    topperTotalSecondsDemo: 510,
    positiveMarks: 4,
    negativeMarks: 1,
    markingLabel: '+4 / −1',
    questionCountFull: 180,
    questionIds: [
      'q-phy-04',
      'q-phy-05',
      'q-phy-06',
      'q-phy-07',
      'q-phy-08',
      'q-phy-09',
      'q-phy-11',
      'q-chem-01',
      'q-chem-02',
      'q-chem-03',
      'q-bio-01',
      'q-phy-02',
    ],
  },
  {
    id: 'sunday-cuet-ug-01',
    seriesCode: 'AIM-CUET-01',
    title: 'CUET UG General & Domain Mega Mock #1',
    examLabel: 'CUET UG',
    presetId: 'cuet',
    sundayOffset: 1,
    startHourIst: 10,
    startMinuteIst: 0,
    durationMinutesFull: 120,
    demoDurationMinutes: 15,
    timeSlotLabel: '10:00 AM – 12:00 PM IST',
    syllabusFocus: 'Applied Math, Accountancy, Economics, Political Science & Legal Studies',
    baseRegisteredCount: 13290,
    cohortSize: 13290,
    topperName: 'Meera Iyer (New Delhi)',
    topperScorePct: 93.3,
    topperAccuracyPct: 93.3,
    topperTotalSecondsDemo: 495,
    positiveMarks: 5,
    negativeMarks: 1,
    markingLabel: '+5 / −1',
    questionCountFull: 50,
    questionIds: [
      'q-am-01',
      'q-am-02',
      'q-am-05',
      'q-am-08',
      'q-acc-01',
      'q-acc-02',
      'q-eco-01',
      'q-eco-02',
      'q-pol-01',
      'q-pol-02',
      'q-bst-01',
      'q-leg-01',
    ],
  },
  {
    id: 'sunday-upsc-gs-01',
    seriesCode: 'AIM-UPSC-01',
    title: 'UPSC Prelims GS-I Sunday Mega Mock #1',
    examLabel: 'UPSC Prelims',
    presetId: 'upsc_gs',
    sundayOffset: 1,
    startHourIst: 9,
    startMinuteIst: 30,
    durationMinutesFull: 120,
    demoDurationMinutes: 15,
    timeSlotLabel: '9:30 AM – 11:30 AM IST',
    syllabusFocus: 'Indian Polity, Macro Economy, Cold War IR, Judiciary & Core Science',
    baseRegisteredCount: 9840,
    cohortSize: 9840,
    topperName: 'Siddharth Verma (Prayagraj)',
    topperScorePct: 81.67,
    topperAccuracyPct: 83.3,
    topperTotalSecondsDemo: 590,
    positiveMarks: 2,
    negativeMarks: 0.66,
    markingLabel: '+2 / −0.66',
    questionCountFull: 100,
    questionIds: [
      'q-pol-01',
      'q-pol-02',
      'q-pol-03',
      'q-leg-01',
      'q-leg-02',
      'q-eco-01',
      'q-eco-02',
      'q-psy-01',
      'q-cs-02',
      'q-bio-01',
      'q-c10-sci-01',
      'q-chem-01',
    ],
  },
  {
    id: 'sunday-ssc-cgl-01',
    seriesCode: 'AIM-SSC-01',
    title: 'SSC CGL Tier-I All-India Mega Mock #1',
    examLabel: 'SSC CGL',
    presetId: 'ssc_cgl',
    sundayOffset: 2,
    startHourIst: 17,
    startMinuteIst: 0,
    durationMinutesFull: 60,
    demoDurationMinutes: 12,
    timeSlotLabel: '5:00 PM – 6:00 PM IST',
    syllabusFocus: 'Quant Speed Maths, Mixtures, Boats, Polity, Economy & General Science',
    baseRegisteredCount: 16120,
    cohortSize: 16120,
    topperName: 'Vikram Yadav (Jaipur)',
    topperScorePct: 90.0,
    topperAccuracyPct: 91.7,
    topperTotalSecondsDemo: 385,
    positiveMarks: 2,
    negativeMarks: 0.5,
    markingLabel: '+2 / −0.50',
    questionCountFull: 100,
    questionIds: [
      'q-am-01',
      'q-am-03',
      'q-am-04',
      'q-am-06',
      'q-am-07',
      'q-am-08',
      'q-am-12',
      'q-leg-01',
      'q-eco-02',
      'q-pol-03',
      'q-c10-math-01',
      'q-c10-sci-02',
    ],
  },
  {
    id: 'sunday-cbse-12-01',
    seriesCode: 'AIM-CBSE12-01',
    title: 'CBSE Class 12 Board Pre-Mock #1',
    examLabel: 'CBSE Class 12',
    presetId: 'jee_main',
    sundayOffset: 2,
    startHourIst: 11,
    startMinuteIst: 0,
    durationMinutesFull: 90,
    demoDurationMinutes: 15,
    timeSlotLabel: '11:00 AM – 12:30 PM IST',
    syllabusFocus: 'Electrostatics, Applied Math, CS (SQL & Stack), IP Pandas & PE Fixtures',
    baseRegisteredCount: 11540,
    cohortSize: 11540,
    topperName: 'Priya Kulkarni (Bengaluru)',
    topperScorePct: 95.8,
    topperAccuracyPct: 95.8,
    topperTotalSecondsDemo: 470,
    positiveMarks: 4,
    negativeMarks: 0,
    markingLabel: '+4 / 0',
    questionCountFull: 40,
    questionIds: [
      'q-phy-01',
      'q-phy-05',
      'q-phy-08',
      'q-am-09',
      'q-am-10',
      'q-am-11',
      'q-pe-01',
      'q-pe-02',
      'q-pe-05',
      'q-cs-01',
      'q-cs-02',
      'q-ip-01',
    ],
  },
];

// Deterministic realistic topper time, cohort avg time, and cohort accuracy per question
export function getQuestionBenchmark(q: QuestionItem): QuestionBenchmark {
  let hash = 0;
  for (let i = 0; i < q.id.length; i += 1) {
    hash = (hash * 31 + q.id.charCodeAt(i)) % 997;
  }
  const baseTopper =
    q.difficulty === 'easy' ? 24 : q.difficulty === 'medium' ? 42 : 68;
  const numericBonus = isNumericalQuestion(q) ? 26 : 0;
  const topperSeconds = baseTopper + numericBonus + (hash % 14);
  const cohortAvgSeconds = Math.round(topperSeconds * (1.42 + (hash % 18) / 100));
  const baseAcc =
    q.difficulty === 'easy' ? 76 : q.difficulty === 'medium' ? 54 : 31;
  const cohortAccuracyPct = Math.max(19, Math.min(91, baseAcc + ((hash % 17) - 8)));

  const subjectMap: Record<string, string> = {
    'c12-phy': 'Physics',
    'c12-chem': 'Chemistry',
    'c12-math': 'Mathematics',
    'c12-app-math': 'Applied Math',
    'c12-bio': 'Biology',
    'c12-acc': 'Accountancy',
    'c12-eco': 'Economics',
    'c12-bst': 'Business Studies',
    'c12-polsci': 'Political Science',
    'c12-legal': 'Legal Studies',
    'c12-psych': 'Psychology',
    'c12-cs': 'Computer Science',
    'c12-ip': 'Informatics Practices',
    'c12-pe': 'Physical Education',
    'c10-math': 'Class 10 Math',
    'c10-sci': 'Class 10 Science',
  };

  return {
    topperSeconds,
    cohortAvgSeconds,
    cohortAccuracyPct,
    subjectTag: subjectMap[q.subjectId] || q.examTag,
  };
}

function estimatePercentileFromRatio(scorePct: number): number {
  const clamped = Math.max(-15, Math.min(100, scorePct));
  const anchors: Array<[number, number]> = [
    [-15, 3.0],
    [0, 14.5],
    [15, 29.0],
    [30, 48.0],
    [45, 66.5],
    [60, 81.2],
    [72, 90.4],
    [82, 95.8],
    [90, 98.6],
    [96, 99.65],
    [100, 99.96],
  ];
  for (let i = 0; i < anchors.length - 1; i += 1) {
    const [x0, y0] = anchors[i];
    const [x1, y1] = anchors[i + 1];
    if (clamped >= x0 && clamped <= x1) {
      const t = (clamped - x0) / (x1 - x0);
      return Math.round((y0 + t * (y1 - y0)) * 100) / 100;
    }
  }
  return 99.96;
}

export function computeCategoryRank(
  air: number,
  cohortSize: number,
  category: MegaMockCategory,
): { categoryRank: number; categoryCohortSize: number } {
  const spec =
    MEGA_MOCK_CATEGORIES.find((c) => c.id === category) || MEGA_MOCK_CATEGORIES[0];
  const categoryCohortSize = Math.max(120, Math.round(cohortSize * spec.share));
  // Realistic rank density curve per category
  const densityFactor =
    category === 'General'
      ? 0.44
      : category === 'OBC-NCL'
        ? 0.28
        : category === 'EWS'
          ? 0.09
          : category === 'SC'
            ? 0.12
            : 0.06;
  const categoryRank = Math.max(
    1,
    Math.min(categoryCohortSize, Math.round(air * densityFactor)),
  );
  return { categoryRank, categoryCohortSize };
}

export function buildMegaMockScorecard(params: {
  mock: MegaMockSchedule;
  answersMap: Record<string, number>;
  numericDrafts: Record<string, string>;
  timeSpentByQ: Record<string, number>;
  category: MegaMockCategory;
  isSample?: boolean;
}): MegaMockScorecard {
  const { mock, answersMap, numericDrafts, timeSpentByQ, category, isSample = false } = params;
  const questions = getMegaMockQuestions(mock);

  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  let yourTotalSeconds = 0;
  let topperTotalSeconds = 0;

  const questionDetails: QuestionScoreDetail[] = questions.map((q, idx) => {
    const bench = getQuestionBenchmark(q);
    const numQ = isNumericalQuestion(q);
    const rawNum = (numericDrafts[q.id] || '').trim();
    const chosenIdx = answersMap[q.id];

    let verdict: 'correct' | 'wrong' | 'skipped' = 'skipped';
    let userAnswerDisplay = 'Skipped';
    let correctAnswerDisplay = numQ
      ? String(q.numericAnswer)
      : `(${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`;

    if (numQ) {
      if (rawNum !== '' && !Number.isNaN(Number(rawNum))) {
        userAnswerDisplay = rawNum;
        if (Math.abs(Number(rawNum) - q.numericAnswer) <= q.numericTolerance) {
          verdict = 'correct';
        } else {
          verdict = 'wrong';
        }
      }
    } else if (chosenIdx !== undefined) {
      userAnswerDisplay = `(${String.fromCharCode(65 + chosenIdx)}) ${q.options[chosenIdx]}`;
      verdict = chosenIdx === q.correctIndex ? 'correct' : 'wrong';
    }

    const marksAwarded =
      verdict === 'correct'
        ? mock.positiveMarks
        : verdict === 'wrong'
          ? -mock.negativeMarks
          : 0;

    if (verdict === 'correct') correctCount += 1;
    else if (verdict === 'wrong') wrongCount += 1;
    else skippedCount += 1;

    const yourSeconds = Math.max(2, Math.round(timeSpentByQ[q.id] || 0));
    yourTotalSeconds += yourSeconds;
    topperTotalSeconds += bench.topperSeconds;

    return {
      questionNumber: idx + 1,
      questionId: q.id,
      prompt: q.prompt,
      subjectTag: bench.subjectTag,
      examTag: q.examTag,
      difficulty: q.difficulty,
      isNumerical: numQ,
      verdict,
      userAnswerDisplay,
      correctAnswerDisplay,
      yourSeconds,
      topperSeconds: bench.topperSeconds,
      cohortAvgSeconds: bench.cohortAvgSeconds,
      cohortAccuracyPct: bench.cohortAccuracyPct,
      timeDeltaSeconds: yourSeconds - bench.topperSeconds,
      marksAwarded,
    };
  });

  const maxScore = Math.round(questions.length * mock.positiveMarks * 100) / 100;
  const score =
    Math.round((correctCount * mock.positiveMarks - wrongCount * mock.negativeMarks) * 100) /
    100;
  const answeredCount = correctCount + wrongCount;
  const accuracyPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 1000) / 10 : 0;

  const scorePct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  const percentile = estimatePercentileFromRatio(scorePct);
  const air = Math.max(
    1,
    Math.min(mock.cohortSize, Math.round(((100 - percentile) / 100) * mock.cohortSize) + 1),
  );
  const { categoryRank, categoryCohortSize } = computeCategoryRank(
    air,
    mock.cohortSize,
    category,
  );

  const topperScore =
    Math.round(((mock.topperScorePct / 100) * maxScore) * 100) / 100;
  const cohortAvgScore = Math.round(maxScore * 0.41 * 100) / 100;

  return {
    attemptId: `${mock.id}-${Date.now()}`,
    mockId: mock.id,
    mockTitle: mock.title,
    examLabel: mock.examLabel,
    markingLabel: mock.markingLabel,
    completedAtIso: new Date().toISOString(),
    isSample,
    totalQuestions: questions.length,
    answeredCount,
    correctCount,
    wrongCount,
    skippedCount,
    score,
    maxScore,
    accuracyPct,
    percentile,
    air,
    cohortSize: mock.cohortSize,
    category,
    categoryRank,
    categoryCohortSize,
    yourTotalSeconds,
    topperName: mock.topperName,
    topperScore,
    topperAccuracyPct: mock.topperAccuracyPct,
    topperTotalSeconds,
    cohortAvgScore,
    questionDetails,
  };
}

export function buildSampleScorecard(
  mockId = MEGA_MOCK_SCHEDULES[0].id,
  category: MegaMockCategory = 'General',
): MegaMockScorecard {
  const mock =
    MEGA_MOCK_SCHEDULES.find((m) => m.id === mockId) || MEGA_MOCK_SCHEDULES[0];
  const questions = getMegaMockQuestions(mock);
  const answersMap: Record<string, number> = {};
  const numericDrafts: Record<string, string> = {};
  const timeSpentByQ: Record<string, number> = {};

  // Strong realistic student performance (~75% accuracy, slower on hard/numerical items)
  questions.forEach((q, idx) => {
    const bench = getQuestionBenchmark(q);
    if (isNumericalQuestion(q)) {
      if (idx === questions.length - 1) {
        numericDrafts[q.id] = String(q.numericAnswer + 2); // realistic wrong attempt
        timeSpentByQ[q.id] = bench.topperSeconds + 48;
      } else {
        numericDrafts[q.id] = String(q.numericAnswer);
        timeSpentByQ[q.id] = bench.topperSeconds + 19;
      }
      return;
    }
    if (idx === 5) {
      // skipped hard question
      timeSpentByQ[q.id] = 31;
    } else if (idx === 3 || idx === 7) {
      // 2 realistic wrong answers
      answersMap[q.id] = (q.correctIndex + 1) % 4;
      timeSpentByQ[q.id] = bench.topperSeconds + (idx === 3 ? 28 : 16);
    } else {
      answersMap[q.id] = q.correctIndex;
      timeSpentByQ[q.id] = Math.max(
        18,
        bench.topperSeconds + (idx % 3 === 0 ? -7 : 12 + idx),
      );
    }
  });

  return buildMegaMockScorecard({
    mock,
    answersMap,
    numericDrafts,
    timeSpentByQ,
    category,
    isSample: true,
  });
}

export function formatMmSs(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}m ${String(rem).padStart(2, '0')}s`;
}

export { formatScore, getExamPreset };
