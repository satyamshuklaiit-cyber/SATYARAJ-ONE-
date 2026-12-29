export type StudyLanguage = 'en' | 'hi' | 'hinglish';
export type StreamType = 'none' | 'science' | 'commerce' | 'humanities' | 'custom';
export type ContentStatus = 'incomplete' | 'draft' | 'in_review' | 'approved';
export type TestType =
  | 'topic'
  | 'chapter'
  | 'subject'
  | 'full_syllabus'
  | 'daily'
  | 'practice'
  | 'pyq'
  | 'mock'
  | 'weak_topic'
  | 'revision';

export interface MindMapChildNode {
  id: string;
  label: string;
  explanation: string;
  examTip: string;
}

export interface MindMapBranch {
  id: string;
  title: string;
  summary: string;
  children: MindMapChildNode[];
}

export interface MindMapData {
  centralTitle: string;
  overview: string;
  branches: MindMapBranch[];
}

export interface BookResource {
  id: string;
  title: string;
  publisher: string;
  type: 'NCERT Textbook' | 'CBSE Curriculum Guide' | 'Exemplar Problems' | 'Reference Companion';
  description: string;
  chaptersCovered: string;
  url: string;
}

export interface VisualDiagramSpec {
  id: string;
  title: string;
  caption: string;
  kind: 'electrostatics' | 'quadratic' | 'solution-curve' | 'knockout-fixture' | 'bipolarity-timeline' | 'partnership-flow' | 'modular-clock' | 'generic-concept';
  formula?: string;
}

export interface QuestionItem {
  id: string;
  classLevel: number;
  subjectId: string;
  chapterId: string;
  topicId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  examTag: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  language: StudyLanguage;
  status: 'draft' | 'verified';
}

export interface TopicDefinition {
  id: string;
  title: string;
  chapterId: string;
  subjectId: string;
  classLevel: number;
  summary: string;
  keyTerms: string[];
  estimatedMinutes: number;
  hasFlagshipContent?: boolean;
  diagramSpec?: VisualDiagramSpec;
}

export interface ChapterDefinition {
  id: string;
  number: number;
  title: string;
  subjectId: string;
  classLevel: number;
  weightageMarks?: number;
  topics: TopicDefinition[];
}

export interface SubjectDefinition {
  id: string;
  code: string;
  name: string;
  classLevels: number[];
  streams?: StreamType[];
  category: 'Core Language' | 'Mathematics' | 'Science' | 'Commerce' | 'Humanities' | 'Computing & Skill' | 'Elective & Wellness' | 'Creative Arts';
  description: string;
  chapters: ChapterDefinition[];
  books: BookResource[];
}

export interface StoredTopicContent {
  topicId: string;
  subjectId: string;
  chapterId: string;
  classLevel: number;
  language: StudyLanguage;
  detailedMarkdown: string;
  revisionMarkdown: string;
  mindMapData?: MindMapData;
  detailedWordCount: number;
  revisionWordCount: number;
  mindMapWordCount: number;
  status: ContentStatus;
  updatedBy: string;
  source?: 'flagship' | 'firestore' | 'generated';
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'admin';
  selectedClass: number;
  stream: StreamType;
  selectedSubjects: string[];
  language: StudyLanguage;
  dailyTargetMinutes: number;
  streakDays: number;
  totalStudyMinutes: number;
  academicSession: string;
  onboardingComplete: boolean;
  lastActiveDate?: string;
}

export interface TopicProgressRecord {
  ownerId: string;
  topicId: string;
  subjectId: string;
  chapterId: string;
  topicTitle: string;
  classLevel: number;
  detailedRead: boolean;
  revisionRead: boolean;
  mindMapExplored: boolean;
  practiceAttempted: boolean;
  completed: boolean;
  timeSpentMinutes: number;
  updatedAtMs?: number;
}

export interface BookmarkRecord {
  id: string;
  ownerId: string;
  itemType: 'topic' | 'book' | 'note' | 'question';
  itemId: string;
  title: string;
  subjectId: string;
  classLevel: number;
  personalNote: string;
  createdAtMs: number;
}

export interface TestAttemptRecord {
  id: string;
  ownerId: string;
  testId: string;
  title: string;
  testType: TestType;
  durationMinutes: number;
  classLevel: number;
  subjectId: string;
  status: 'in_progress' | 'submitted' | 'auto_submitted';
  startedAtMs: number;
  endsAtMs: number;
  remainingSeconds: number;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  maxScore: number;
  percentage: number;
  questionIds: string[];
  markedIds: string[];
  answersMap: Record<string, number>;
  updatedAtMs?: number;
}

export interface WeakTopicRecord {
  ownerId: string;
  topicId: string;
  subjectId: string;
  chapterTitle: string;
  topicTitle: string;
  accuracy: number;
  attempts: number;
  wrongCount: number;
}

export interface ActivityRecord {
  id: string;
  ownerId: string;
  kind: 'note' | 'revision' | 'mindmap' | 'test' | 'bookmark' | 'practice';
  title: string;
  subtitle: string;
  durationMinutes: number;
  createdAtMs: number;
}

export type RoutePath =
  | 'home'
  | 'cbse'
  | 'class'
  | 'subject'
  | 'topic'
  | 'ncert'
  | 'current-affairs'
  | 'tracker'
  | 'mega-mock'
  | 'cbse-cms'
  | 'cbse-hub'
  | 'sample-papers'
  | 'admin-cbse'
  | 'cbse-factory'
  | 'exams'
  | 'portal'
  | 'library'
  | 'tests'
  | 'dashboard'
  | 'progress'
  | 'bookmarks'
  | 'admin'
  | 'profile'
  | 'about'
  | 'ajs-group'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'copyright'
  | 'universal-chapter'
  | 'mistake-bank'
  | 'blogs'
  | 'exam-guide'
  | 'editorial-policy';

export type NcertExamTag = 'CBSE' | 'NEET' | 'JEE' | 'CUET' | 'UPSC';
export type ExamPortalId = 'cbse' | 'upsc' | 'jee' | 'neet' | 'ssc' | 'cuet' | 'clat';

export interface RouteState {
  page: RoutePath;
  classLevel?: number;
  subjectId?: string;
  chapterId?: string;
  topicId?: string;
  universalChapterId?: string;
  blogSlug?: string;
  guideSlug?: string;
  examId?: string;
  portalId?: ExamPortalId;
  portalTab?: string;
  ncertExam?: NcertExamTag;
  testPresetId?: string;
  contactCategory?: string;
  topicTab?: 'detailed' | 'revision' | 'mindmap' | 'visual' | 'books' | 'practice';
}

export function countMeaningfulWords(text: string): number {
  if (!text) return 0;
  return text
    .replace(/[#*`>|_~-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function countMindMapWords(mindMap?: MindMapData): number {
  if (!mindMap) return 0;
  const parts: string[] = [mindMap.centralTitle || '', mindMap.overview || ''];
  for (const branch of mindMap.branches || []) {
    parts.push(branch.title || '', branch.summary || '');
    for (const child of branch.children || []) {
      parts.push(child.label || '', child.explanation || '', child.examTip || '');
    }
  }
  return countMeaningfulWords(parts.join(' '));
}

export function sanitizeId(raw: string): string {
  return raw
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 120);
}
