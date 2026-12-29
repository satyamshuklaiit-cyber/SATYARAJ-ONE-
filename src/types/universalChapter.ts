export type UniversalExamCategory =
  | 'CBSE'
  | 'UPSC'
  | 'SSC'
  | 'JEE Main'
  | 'JEE Advanced'
  | 'NEET'
  | 'CUET';

export interface BiText {
  en: string;
  hi: string;
}

export interface UniversalMindMapNode {
  id: string;
  label: BiText;
  children?: UniversalMindMapNode[];
  color?: string;
}

export interface UniversalConceptCard {
  id: string;
  heading: BiText;
  body: BiText;
  equation?: string;
  example: BiText;
  tag?: BiText;
}

export interface UniversalComparisonRow {
  label: BiText;
  colA: BiText;
  colB: BiText;
}

export interface UniversalFlashcard {
  id: string;
  front: BiText;
  back: BiText;
  tag: BiText;
}

export interface UniversalPyqItem {
  id: string;
  examTag: string;
  year: number;
  question: BiText;
  options: [BiText, BiText, BiText, BiText];
  correctIndex: 0 | 1 | 2 | 3;
  solution: BiText;
  distractorNote: BiText;
}

export interface UniversalQuizItem {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: BiText;
  options: [BiText, BiText, BiText, BiText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BiText;
  topicTag: BiText;
}

export interface UniversalHighYieldItem {
  id: string;
  format: 'Assertion-Reason' | 'Integer-Type' | 'Mains Prompt' | 'Shortcut Trick' | 'Case-Study';
  prompt: BiText;
  secondaryPrompt?: BiText;
  answer: BiText;
  keyTakeaway: BiText;
}

export interface UniversalChapter {
  id: string;
  exam: UniversalExamCategory;
  stageOrClass: string;
  subject: string;
  subjectHi: string;
  chapterTitle: BiText;
  chapterNumber: number;
  markingScheme: {
    positive: number;
    negative: number;
    label: string;
  };
  /** Tab 1: Overview & Weightage */
  overview: {
    hook: [BiText, BiText, BiText];
    weightageSummary: BiText;
    weightageTrend: Array<{ year: string; questionsOrMarks: number }>;
    prerequisites: BiText[];
  };
  /** Tab 2: Interactive Mindmap */
  mindmap: {
    root: BiText;
    branches: UniversalMindMapNode[];
  };
  /** Tab 3: Smart Notes */
  smartNotes: {
    detailedCards: UniversalConceptCard[];
    onePageSheet: {
      formulas: Array<{ label: BiText; expr: string }>;
      exceptionsOrTraps: BiText[];
      datesOrConstants: BiText[];
      comparisonHeaders: [BiText, BiText, BiText];
      comparisonRows: UniversalComparisonRow[];
    };
  };
  /** Tab 4: Active Recall Flashcards */
  flashcards: UniversalFlashcard[];
  /** Tab 5: Topic-Wise PYQs */
  pyqs: UniversalPyqItem[];
  /** Tab 6: Chapter Practice Quiz (15-20 MCQs) */
  quiz: UniversalQuizItem[];
  /** Tab 7: High-Yield / Important Questions */
  highYield: UniversalHighYieldItem[];
  source: 'preloaded' | 'gemini' | 'firestore';
  updatedAtIso: string;
}

export interface MistakeBankEntry {
  id: string;
  exam: string;
  subject: string;
  chapterId?: string;
  chapterTitle: string;
  questionText: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number | null;
  explanation: string;
  status: 'unattempted' | 'wrong';
  resolved: boolean;
  personalNote: string;
  savedAtMs: number;
}

export interface SpacedRevisionEntry {
  chapterId: string;
  chapterTitle: string;
  exam: string;
  subject: string;
  lastStudiedMs: number;
  stage: 'day1' | 'day7' | 'day30' | 'mastered';
  nextDueMs: number;
}

export interface FlashcardReviewState {
  cardId: string;
  chapterId: string;
  status: 'know' | 'revise';
  updatedAtMs: number;
}
