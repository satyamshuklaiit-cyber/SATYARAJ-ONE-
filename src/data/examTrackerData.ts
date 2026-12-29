import { NcertExamTag } from '@/types/platform';

export type ReservationCategory = 'General' | 'OBC' | 'EWS' | 'SC' | 'ST';
export type CalculatorExamId = 'jee' | 'neet' | 'cuet' | 'upsc' | 'ssc';

export const RESERVATION_CATEGORIES: ReservationCategory[] = [
  'General',
  'OBC',
  'EWS',
  'SC',
  'ST',
];

export interface UpcomingExamSchedule {
  id: string;
  examTag: NcertExamTag | 'SSC';
  name: string;
  conductingBody: string;
  targetDateIso: string; // Realistic tentative 2027 cycle window
  windowLabel: string;
  statusNote: string;
  officialPortal: string;
  maxMarksLabel: string;
  keyChecklist: string[];
}

// Dates calibrated relative to December 2026 for the upcoming 2027 academic cycle.
// Always clearly surfaced in the UI as tentative/expected windows.
export const UPCOMING_EXAMS: UpcomingExamSchedule[] = [
  {
    id: 'jee-main-2027-s1',
    examTag: 'JEE',
    name: 'JEE Main 2027 (Session 1)',
    conductingBody: 'NTA',
    targetDateIso: '2027-01-22T09:00:00+05:30',
    windowLabel: 'Late January 2027 (Tentative)',
    statusNote: 'Expected CBT window · Confirm admit card & shift date on jeemain.nta.nic.in',
    officialPortal: 'https://jeemain.nta.nic.in',
    maxMarksLabel: '300 Marks (B.E./B.Tech)',
    keyChecklist: [
      'Complete Class 11–12 Physics & Chemistry high-weightage revision',
      'Practice Section B Numerical Value keypad drills',
      'Target 12+ full 180-minute CBT mocks before exam week',
    ],
  },
  {
    id: 'cbse-boards-2027',
    examTag: 'CBSE',
    name: 'CBSE Class 10 & 12 Boards 2027',
    conductingBody: 'CBSE',
    targetDateIso: '2027-02-15T10:30:00+05:30',
    windowLabel: 'Mid-February 2027 (Tentative)',
    statusNote: 'Theory exams traditionally start mid-February · Verify final date sheet on cbse.gov.in',
    officialPortal: 'https://www.cbse.gov.in',
    maxMarksLabel: '100 Marks / Subject (Theory + Internal)',
    keyChecklist: [
      'Finish practical records, viva & internal assessments in January',
      'Review NCERT Exemplar & step-marking rubrics',
      'Write timed 3-hour sample papers cleanly by hand',
    ],
  },
  {
    id: 'neet-ug-2027',
    examTag: 'NEET',
    name: 'NEET UG 2027',
    conductingBody: 'NTA',
    targetDateIso: '2027-05-02T14:00:00+05:30',
    windowLabel: 'First Sunday of May 2027 (Tentative)',
    statusNote: 'Expected pen-and-paper exam · Confirm official bulletin on exams.nta.ac.in',
    officialPortal: 'https://exams.nta.ac.in',
    maxMarksLabel: '720 Marks (180 Questions)',
    keyChecklist: [
      'Master every line, diagram & table in NCERT Biology (11 & 12)',
      'Build Assertion–Reason trap awareness across chapters',
      'Practice OMR bubbling speed with 200-minute discipline',
    ],
  },
  {
    id: 'cuet-ug-2027',
    examTag: 'CUET',
    name: 'CUET UG 2027',
    conductingBody: 'NTA',
    targetDateIso: '2027-05-15T09:00:00+05:30',
    windowLabel: 'Mid-May 2027 (Tentative)',
    statusNote: 'Expected multi-shift CBT window · Verify domain mapping for DU / BHU / JNU',
    officialPortal: 'https://cuet.nta.nic.in',
    maxMarksLabel: '+5 / −1 per Domain Test',
    keyChecklist: [
      'Finalize Language + 3–4 Domain subjects matching target university eligibility',
      'Revise Class 12 NCERT line-by-line (primary CUET syllabus)',
      'Drill 45–60 minute speed accuracy to avoid −1 guesses',
    ],
  },
  {
    id: 'upsc-prelims-2027',
    examTag: 'UPSC',
    name: 'UPSC CSE Prelims 2027',
    conductingBody: 'UPSC',
    targetDateIso: '2027-05-23T09:30:00+05:30',
    windowLabel: 'Late May 2027 (Tentative)',
    statusNote: 'GS Paper I + CSAT Paper II (33% qualifying) · Verify UPSC annual calendar at upsc.gov.in',
    officialPortal: 'https://www.upsc.gov.in',
    maxMarksLabel: '200 Marks GS + 200 CSAT',
    keyChecklist: [
      'Consolidate Polity, Economy, Modern History & Environment static notes',
      'Drill “How many statements are correct?” pattern daily',
      'Keep CSAT mock scores safely above 45% (minimum 33% required)',
    ],
  },
  {
    id: 'ssc-cgl-2027',
    examTag: 'SSC',
    name: 'SSC CGL Tier-I 2027',
    conductingBody: 'SSC',
    targetDateIso: '2027-07-15T09:00:00+05:30',
    windowLabel: 'July–September 2027 (Expected)',
    statusNote: 'Check official notification & revised vacancy calendar at ssc.gov.in',
    officialPortal: 'https://ssc.gov.in',
    maxMarksLabel: '200 Marks (100 Qs · 60 Min)',
    keyChecklist: [
      'Master Quantitative Aptitude shortcuts, Reasoning & English grammar',
      'Daily static GK + India Current Affairs revision',
      'Practice 60-minute TCS iON-style mock pacing (+2 / −0.50)',
    ],
  },
];

export interface CalculatorBenchmark {
  id: CalculatorExamId;
  name: string;
  shortName: string;
  maxScore: number;
  unitLabel: string;
  step: number;
  categoryCutoffs: Record<
    ReservationCategory,
    {
      qualifying: number;
      good: number;
      elite: number;
    }
  >;
  percentileAnchors: Array<{ score: number; percentile: number }>;
  note: string;
}

export const CALCULATOR_EXAMS: Record<CalculatorExamId, CalculatorBenchmark> = {
  jee: {
    id: 'jee',
    name: 'JEE Main (B.E./B.Tech)',
    shortName: 'JEE Main',
    maxScore: 300,
    unitLabel: 'out of 300',
    step: 1,
    categoryCutoffs: {
      General: { qualifying: 95, good: 165, elite: 225 },
      EWS: { qualifying: 78, good: 145, elite: 205 },
      OBC: { qualifying: 75, good: 140, elite: 200 },
      SC: { qualifying: 52, good: 105, elite: 160 },
      ST: { qualifying: 40, good: 88, elite: 140 },
    },
    percentileAnchors: [
      { score: 0, percentile: 5 },
      { score: 40, percentile: 52 },
      { score: 75, percentile: 79 },
      { score: 100, percentile: 89.5 },
      { score: 130, percentile: 94.5 },
      { score: 160, percentile: 97.2 },
      { score: 190, percentile: 98.7 },
      { score: 220, percentile: 99.4 },
      { score: 250, percentile: 99.82 },
      { score: 280, percentile: 99.96 },
      { score: 300, percentile: 100 },
    ],
    note: 'Historical shift-normalized estimates. Qualifying unlocks JEE Advanced (pathway to IITs); NIT/IIIT seats depend on JoSAA branch & home-state quota.',
  },
  neet: {
    id: 'neet',
    name: 'NEET UG (MBBS / BDS)',
    shortName: 'NEET UG',
    maxScore: 720,
    unitLabel: 'out of 720',
    step: 1,
    categoryCutoffs: {
      General: { qualifying: 162, good: 615, elite: 675 },
      EWS: { qualifying: 162, good: 605, elite: 665 },
      OBC: { qualifying: 127, good: 600, elite: 660 },
      SC: { qualifying: 127, good: 505, elite: 590 },
      ST: { qualifying: 127, good: 475, elite: 565 },
    },
    percentileAnchors: [
      { score: 0, percentile: 2 },
      { score: 127, percentile: 40 },
      { score: 162, percentile: 50 },
      { score: 300, percentile: 72 },
      { score: 450, percentile: 88 },
      { score: 540, percentile: 94.8 },
      { score: 600, percentile: 97.8 },
      { score: 640, percentile: 99.1 },
      { score: 675, percentile: 99.75 },
      { score: 700, percentile: 99.95 },
      { score: 720, percentile: 100 },
    ],
    note: 'AIIMS & top government medical colleges require high scores due to intense All-India Quota (15%) & State Quota (85%) competition.',
  },
  cuet: {
    id: 'cuet',
    name: 'CUET UG (4-Subject Best Total)',
    shortName: 'CUET UG',
    maxScore: 800,
    unitLabel: 'out of 800',
    step: 1,
    categoryCutoffs: {
      General: { qualifying: 420, good: 690, elite: 755 },
      EWS: { qualifying: 390, good: 660, elite: 730 },
      OBC: { qualifying: 380, good: 650, elite: 720 },
      SC: { qualifying: 320, good: 575, elite: 665 },
      ST: { qualifying: 290, good: 530, elite: 625 },
    },
    percentileAnchors: [
      { score: 0, percentile: 2 },
      { score: 250, percentile: 30 },
      { score: 400, percentile: 58 },
      { score: 520, percentile: 78 },
      { score: 620, percentile: 89 },
      { score: 680, percentile: 94.5 },
      { score: 730, percentile: 98.1 },
      { score: 765, percentile: 99.4 },
      { score: 800, percentile: 100 },
    ],
    note: 'Calculated on a standard 4-paper total (1 Language + 3 Domains, e.g., DU Hons). BHU / JNU / other universities may map different subject combinations.',
  },
  upsc: {
    id: 'upsc',
    name: 'UPSC CSE Prelims (GS Paper I)',
    shortName: 'UPSC Prelims',
    maxScore: 200,
    unitLabel: 'out of 200',
    step: 0.5,
    categoryCutoffs: {
      General: { qualifying: 88, good: 102, elite: 118 },
      EWS: { qualifying: 81, good: 95, elite: 112 },
      OBC: { qualifying: 84, good: 98, elite: 114 },
      SC: { qualifying: 72, good: 86, elite: 102 },
      ST: { qualifying: 68, good: 82, elite: 98 },
    },
    percentileAnchors: [
      { score: 0, percentile: 2 },
      { score: 40, percentile: 35 },
      { score: 65, percentile: 68 },
      { score: 80, percentile: 85 },
      { score: 90, percentile: 93 },
      { score: 102, percentile: 97.2 },
      { score: 115, percentile: 99.1 },
      { score: 130, percentile: 99.8 },
      { score: 200, percentile: 100 },
    ],
    note: 'Prelims is strictly a screening stage (with mandatory 33% CSAT qualifying). Final allotment to IAS, IPS, IFS, or IRS depends on Mains (1750) + Interview (275).',
  },
  ssc: {
    id: 'ssc',
    name: 'SSC CGL Tier-I (Normalized)',
    shortName: 'SSC CGL',
    maxScore: 200,
    unitLabel: 'out of 200',
    step: 0.5,
    categoryCutoffs: {
      General: { qualifying: 145, good: 158, elite: 172 },
      EWS: { qualifying: 136, good: 150, elite: 165 },
      OBC: { qualifying: 138, good: 152, elite: 167 },
      SC: { qualifying: 118, good: 134, elite: 150 },
      ST: { qualifying: 108, good: 124, elite: 142 },
    },
    percentileAnchors: [
      { score: 0, percentile: 2 },
      { score: 60, percentile: 35 },
      { score: 100, percentile: 66 },
      { score: 125, percentile: 81 },
      { score: 140, percentile: 89.5 },
      { score: 152, percentile: 94.2 },
      { score: 164, percentile: 97.6 },
      { score: 175, percentile: 99.2 },
      { score: 200, percentile: 100 },
    ],
    note: 'Tier-I is qualifying/shortlisting for Tier-II. Final post allocation (ASO, Income Tax/GST Inspector, Examiner, Auditor) depends on normalized Tier-II score.',
  },
};

export interface TargetOutcome {
  percentile: number;
  band: 'elite' | 'good' | 'qualifying' | 'below';
  bandLabel: string;
  headline: string;
  targets: string[];
  nextAction: string;
  gapToNext: number;
  nextLabel: string;
}

function interpolatePercentile(score: number, anchors: Array<{ score: number; percentile: number }>): number {
  const clamped = Math.max(0, Math.min(anchors[anchors.length - 1].score, score));
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (clamped >= a.score && clamped <= b.score) {
      const ratio = (clamped - a.score) / Math.max(1, b.score - a.score);
      return Math.round((a.percentile + ratio * (b.percentile - a.percentile)) * 100) / 100;
    }
  }
  return 99.99;
}

export function evaluateTargetScore(
  examId: CalculatorExamId,
  rawScore: number,
  category: ReservationCategory,
): TargetOutcome {
  const spec = CALCULATOR_EXAMS[examId];
  const score = Math.max(0, Math.min(spec.maxScore, rawScore));
  const percentile = interpolatePercentile(score, spec.percentileAnchors);
  const cuts = spec.categoryCutoffs[category];

  let band: TargetOutcome['band'] = 'below';
  let bandLabel = 'Needs Score Boost';
  let gapToNext = Math.max(0, Math.round((cuts.qualifying - score) * 10) / 10);
  let nextLabel = `Estimated ${category} qualifying band (${cuts.qualifying})`;

  if (score >= cuts.elite) {
    band = 'elite';
    bandLabel = 'Top-Tier Target Zone';
    gapToNext = 0;
    nextLabel = `Comfortably above top-tier trend (${cuts.elite})`;
  } else if (score >= cuts.good) {
    band = 'good';
    bandLabel = 'Strong Competitive Zone';
    gapToNext = Math.round((cuts.elite - score) * 10) / 10;
    nextLabel = `Top-tier target band (${cuts.elite})`;
  } else if (score >= cuts.qualifying) {
    band = 'qualifying';
    bandLabel = 'Qualifying / Borderline Zone';
    gapToNext = Math.round((cuts.good - score) * 10) / 10;
    nextLabel = `Safe competitive target (${cuts.good})`;
  }

  let headline = '';
  let targets: string[] = [];
  let nextAction = '';

  if (examId === 'jee') {
    if (band === 'elite') {
      headline = 'Strong JEE Advanced contender + Top NIT CS/ECE range';
      targets = [
        'JEE Advanced qualified (IIT Bombay, Delhi, Madras, Kanpur, Roorkee pathway)',
        'NIT Trichy / NIT Surathkal / NIT Warangal (CSE, ECE, EE)',
        'IIIT Allahabad / IIIT Hyderabad (via mode) & top DTU/NSUT branches',
      ];
      nextAction = 'Shift focus to JEE Advanced multi-concept problems & zero silly numerical errors.';
    } else if (band === 'good') {
      headline = 'Competitive NIT / IIIT core branch zone & JEE Advanced eligible';
      targets = [
        'Eligible for JEE Advanced (strengthen paper-solving depth for IITs)',
        'Top-to-Mid NITs (Mechanical, Electrical, ECE in home/other state)',
        'IIIT Lucknow, IIIT Jabalpur, BIT Mesra & reputed GFTIs',
      ];
      nextAction = 'Push +25–40 marks by locking NCERT Chemistry & Section B Numerical accuracy.';
    } else if (band === 'qualifying') {
      headline = 'Near JEE Advanced cutoff for category · Emerging NIT/GFTI options';
      targets = [
        'Likely JEE Advanced eligibility for your category (check final NTA cutoff)',
        'Newer NITs, IIITs & Government Funded Technical Institutes (GFTIs)',
        'Strong State Engineering Counselling backups (UPTAC, MHT-CET, WBJEE)',
      ];
      nextAction = 'Target high-ROI chapters in Physics & Inorganic/Organic Chemistry to clear 160+.';
    } else {
      headline = 'Below recent JEE Advanced qualifying range';
      targets = [
        'State government & private university entrance tracks',
        'Focus on Session 2 recovery jump (+50 to +80 marks possible with focused drills)',
      ];
      nextAction = 'Prioritize NCERT-direct formulas, PYQs, and timed 30-min Section A speed checks.';
    }
  } else if (examId === 'neet') {
    if (band === 'elite') {
      headline = 'AIIMS New Delhi / Top National AIIMS & Premier MBBS range';
      targets = [
        'AIIMS New Delhi, JIPMER Puducherry, MAMC Delhi, VMMC & IMS-BHU',
        'Top State Medical Colleges (GMC Mumbai, Bangalore Medical College, KGMU)',
        'Top-tier AIIMS campuses (Jodhpur, Bhubaneswar, Rishikesh, Bhopal)',
      ];
      nextAction = 'Protect 350+/360 in Biology and eliminate negative marks in tricky Physics statements.';
    } else if (band === 'good') {
      headline = 'Strong Government Medical College (MBBS) & newer AIIMS zone';
      targets = [
        'Government MBBS seats via 15% AIQ & 85% State Quota',
        'Newer AIIMS campuses & top autonomous state medical institutes',
        'Premier Government BDS (Dental) colleges as optional backups',
      ];
      nextAction = 'Review NCERT Assertion–Reason traps & Physics numericals to bridge into 660+.';
    } else if (band === 'qualifying') {
      headline = 'Qualifying range — BDS, AYUSH & Private/Deemed MBBS pathways';
      targets = [
        'Qualified for NEET counselling across India',
        'Government BAMS / BHMS / BVSc & Private/Deemed MBBS options',
        'State-specific cutoffs vary widely — verify last year closing ranks',
      ];
      nextAction = 'Aim for +80–120 marks through repeated NCERT Biology revision and daily mock reviews.';
    } else {
      headline = 'Below recent NEET qualifying percentile range';
      targets = [
        'Re-build core NCERT Class 11–12 Biology & Chemistry foundation first',
        'Check mandatory qualifying percentile for domestic/abroad MBBS eligibility',
      ];
      nextAction = 'Use the NCERT Mastery Module daily before jumping to full 720-mark mocks.';
    }
  } else if (examId === 'cuet') {
    if (band === 'elite') {
      headline = 'DU North Campus & BHU Main Campus top honours range';
      targets = [
        'DU North Campus: SRCC, St. Stephen’s, Hindu, Hansraj, Miranda House, KMC',
        'BHU Main Campus (Varanasi) flagship BA / B.Sc / B.Com Hons',
        'JNU (Language & General Test tracks) & Central University top programmes',
      ];
      nextAction = 'Keep accuracy near 96%+ — even one −1 mistake shifts normalized percentiles sharply.';
    } else if (band === 'good') {
      headline = 'Strong DU South Campus, BHU & Top Central Universities zone';
      targets = [
        'DU South Campus: Venky, ARSD, Gargi, DCAC, Ram Lal Anand',
        'BHU Affiliated & Main Campus secondary honours combinations',
        'University of Allahabad, Jamia Millia Islamia & Central Universities',
      ];
      nextAction = 'Tighten NCERT domain factual precision to climb into North Campus cutoff range.';
    } else if (band === 'qualifying') {
      headline = 'DU Off-Campus & State/Central University admission range';
      targets = [
        'DU Off-Campus colleges & evening/program courses',
        'Regional Central Universities (CU Haryana, CU Rajasthan, CU Punjab, etc.)',
        'Reputed State Universities accepting CUET scores',
      ];
      nextAction = 'Avoid guesswork (−1 penalty) and drill timed 45-minute mock papers per domain.';
    } else {
      headline = 'Below recent competitive DU / BHU honours cutoff bands';
      targets = [
        'Backup Central/State university diploma & general degree tracks',
        'Targeted revision on Class 12 NCERT chapters can lift scores rapidly',
      ];
      nextAction = 'Focus on 2 high-scoring domain papers first to secure reliable core marks.';
    }
  } else if (examId === 'upsc') {
    if (band === 'elite') {
      headline = 'Safe Prelims GS I buffer · Full throttle for Mains (IAS / IPS / IFS / IRS)';
      targets = [
        'Strong Prelims screening margin (assuming CSAT ≥ 33%)',
        'Stay on track for UPSC Mains → IAS, IPS, IFS, IRS & Group A Central Services',
        'Dedicate peak energy to GS I–IV answer writing, Essay & Optional subject',
      ];
      nextAction = 'Verify CSAT score separately (66+/200 mandatory) and sharpen Mains answer structure.';
    } else if (band === 'good') {
      headline = 'Likely Prelims shortlist zone (IAS / IPS / IFS / IRS pathway)';
      targets = [
        'Healthy probability of clearing GS Paper I cutoff across typical difficulty',
        'Final allocation to IAS / IPS / IFS / IRS depends on Mains (1750) + Interview (275)',
        'Maintain parallel CSAT safety buffer of 90+/200 marks',
      ];
      nextAction = 'Analyze “How many statements are correct?” errors to eliminate borderline uncertainty.';
    } else if (band === 'qualifying') {
      headline = 'Borderline Prelims zone — high sensitivity to official answer key';
      targets = [
        'Close to historical category cutoff swings (±4 to ±6 marks yearly)',
        'Keep Mains static core warm while sharpening Prelims elimination logic',
      ];
      nextAction = 'Revise Polity Articles, Economy fundamentals, Environment treaties & India Current Affairs.';
    } else {
      headline = 'Below recent UPSC Prelims GS I cutoff trend';
      targets = [
        'Re-anchor foundation on NCERT Classes 6–12 + standard reference texts',
        'Target steady +20–30 marks growth via daily statement-based practice',
      ];
      nextAction = 'Use the NCERT Mastery Module and India Current Affairs portal daily.';
    }
  } else {
    // SSC CGL
    if (band === 'elite') {
      headline = 'Strong Tier-I score — top track for 4600/4200 GP Group B Posts';
      targets = [
        'ASO in CSS / MEA / Ministry of Railways & Intelligence Bureau',
        'Income Tax Inspector, GST & Central Excise Inspector, Preventive Officer',
        'Assistant Audit Officer (AAO) & Examiner (strong Tier-II foundation)',
      ];
      nextAction = 'Pivot daily practice toward Tier-II Quant/Reasoning/English & Computer proficiency.';
    } else if (band === 'good') {
      headline = 'Solid Tier-I shortlist zone (Auditor, Accountant & Inspector track)';
      targets = [
        'GST / Excise Inspector & Divisional Accountant (with strong Tier-II)',
        'CAG Auditor, CGDA Auditor, Postal Assistant & Tax Assistant (CBDT/CBIC)',
        'Statistical Investigator & UDC across Central Ministries',
      ];
      nextAction = 'Cut silly errors in Quant & General Awareness (+10 marks makes a major difference).';
    } else if (band === 'qualifying') {
      headline = 'Borderline Tier-I shortlist zone (Tax Assistant / Jr. Posts)';
      targets = [
        'Sensitive to shift normalization — target +12 to +18 raw marks buffer',
        'SSC CHSL & MTS backups share nearly identical preparation syllabus',
      ];
      nextAction = 'Practice 60-minute TCS iON paced mocks daily to raise attempt count cleanly.';
    } else {
      headline = 'Below recent SSC CGL Tier-I normalized cutoff range';
      targets = [
        'Strengthen core Arithmetic, Algebra, Reasoning patterns & Static GK first',
        'Use SSC MTS / GD / CHSL as progressive confidence milestones',
      ];
      nextAction = 'Build speed on high-frequency English vocabulary & static Polity/Economy facts.';
    }
  }

  return {
    percentile,
    band,
    bandLabel,
    headline,
    targets,
    nextAction,
    gapToNext,
    nextLabel,
  };
}
