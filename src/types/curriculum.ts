export type SupportedExamKey =
  | 'CBSE'
  | 'UPSC'
  | 'SSC CGL'
  | 'SSC CHSL'
  | 'JEE Main'
  | 'JEE Advanced'
  | 'NEET'
  | 'CUET';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface MindMapSubNode {
  id: string;
  /** Strictly concise keyword label (< 6 words). */
  labelEn: string;
  labelHi: string;
}

export interface MindMapMainBranch {
  id: string;
  /** Strictly concise branch label (< 6 words). */
  labelEn: string;
  labelHi: string;
  color: string;
  subBranches: MindMapSubNode[];
}

export interface HierarchicalMindMap {
  /** Single central root label (< 6 words). */
  rootEn: string;
  rootHi: string;
  /** 4 to 6 main branches, each with 3 to 4 keyword sub-branches. */
  branches: MindMapMainBranch[];
}

export interface NoteSectionBlock {
  headingEn: string;
  headingHi: string;
  explanationEn: string;
  explanationHi: string;
  formulaOrRule?: string;
  shortcutEn: string;
  shortcutHi: string;
  workedExampleEn: string;
  workedExampleHi: string;
}

export interface StaticOneLiner {
  factEn: string;
  factHi: string;
}

export interface ExamTrapItem {
  trapEn: string;
  trapHi: string;
  fixEn: string;
  fixHi: string;
}

export interface CurriculumMcqItem {
  id: string;
  tag: 'MCQ' | 'PYQ';
  yearOrPattern: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questionEn: string;
  questionHi: string;
  optionsEn: [string, string, string, string];
  optionsHi: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solutionStepsEn: string;
  solutionStepsHi: string;
  /** 1-line explanation of why the distractor options are wrong. */
  distractorExplanationEn: string;
  distractorExplanationHi: string;
}

export interface SscSubjectStudyModule {
  id: string;
  examId: 'ssc_cgl' | 'ssc_chsl';
  subjectCode: string;
  subjectEn: string;
  subjectHi: string;
  tierLabel: string;
  tierTag: 'Core' | 'Tier II' | 'Optional';
  weightageLabel: string;
  chapterTitleEn: string;
  chapterTitleHi: string;
  overviewEn: string;
  overviewHi: string;
  notes: NoteSectionBlock[];
  fastTricks: BilingualText[];
  oneLiners: StaticOneLiner[];
  examTraps: ExamTrapItem[];
  mindmap: HierarchicalMindMap;
  questions: CurriculumMcqItem[];
}

/**
 * Firestore-compatible bilingual chapter schema matching the SatyaRaj ONE
 * Curriculum Designer specification for CBSE, UPSC, SSC, JEE, NEET, and CUET.
 */
export interface CurriculumChapterJson {
  exam: SupportedExamKey;
  subject: string;
  chapterName: string;
  chapterNumber: number;
  languageSupport: ['en', 'hi'];
  overview: BilingualText;
  topics: BilingualText[];
  detailedNotes: NoteSectionBlock[];
  revisionSheet: {
    fastTricksOrFormulas: BilingualText[];
    keyFactsOrOneLiners: StaticOneLiner[];
    examTraps: ExamTrapItem[];
  };
  mindmap: HierarchicalMindMap;
  questions: CurriculumMcqItem[];
  updatedAtIso: string;
}

export function toFirestoreChapterJson(mod: SscSubjectStudyModule, chapterNumber = 1): CurriculumChapterJson {
  return {
    exam: mod.examId === 'ssc_cgl' ? 'SSC CGL' : 'SSC CHSL',
    subject: mod.subjectEn,
    chapterName: mod.chapterTitleEn,
    chapterNumber,
    languageSupport: ['en', 'hi'],
    overview: { en: mod.overviewEn, hi: mod.overviewHi },
    topics: mod.notes.map((n) => ({ en: n.headingEn, hi: n.headingHi })),
    detailedNotes: mod.notes,
    revisionSheet: {
      fastTricksOrFormulas: mod.fastTricks,
      keyFactsOrOneLiners: mod.oneLiners,
      examTraps: mod.examTraps,
    },
    mindmap: mod.mindmap,
    questions: mod.questions,
    updatedAtIso: new Date().toISOString(),
  };
}
