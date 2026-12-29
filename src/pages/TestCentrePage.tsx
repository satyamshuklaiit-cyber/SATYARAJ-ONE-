import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Delete,
  Flag,
  Languages,
  Printer,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { VERIFIED_QUESTION_BANK, selectQuestionsForTest } from '@/data/questionBank';
import { COMPETITIVE_QUESTION_BANK } from '@/data/competitiveQuestions';
import {
  ExamPresetConfig,
  ExamPresetId,
  JEE_NUMERICAL_BANK,
  detectPresetFromTestId,
  formatScore,
  getExamPreset,
  getLocalizedQuestion,
  isNumericalQuestion,
} from '@/data/examPresets';
import { findSubjectById, findTopicLocation, getSubjectsForClass } from '@/data/cbseSyllabus';
import {
  commitTestSubmissionEffectsBatch,
  listFirestoreQuestions,
  saveTestAttempt,
} from '@/lib/firestoreService';
import { useAuth } from '@/contexts/AuthContext';
import {
  QuestionItem,
  RouteState,
  TestAttemptRecord,
  TestType,
  sanitizeId,
} from '@/types/platform';
import { BrandMark } from '@/components/BrandMark';
import { addMistakesToBank } from '@/lib/studyProgressStore';

const DURATION_OPTIONS = [
  { minutes: 5, label: '5-Min Sprint', defaultQs: 5 },
  { minutes: 10, label: '10-Min Quick Check', defaultQs: 10 },
  { minutes: 30, label: '30-Min Practice Test', defaultQs: 20 },
  { minutes: 60, label: '60-Min Subject Paper', defaultQs: 30 },
  { minutes: 120, label: '120-Min Full Mock', defaultQs: 48 },
];

const TEST_TYPES: Array<{ id: TestType; label: string }> = [
  { id: 'mock', label: 'Mock Examination' },
  { id: 'practice', label: 'Practice Test' },
  { id: 'pyq', label: 'Verified PYQ Practice' },
  { id: 'subject', label: 'Subject Test' },
  { id: 'chapter', label: 'Chapter Test' },
  { id: 'topic', label: 'Topic-wise Test' },
  { id: 'full_syllabus', label: 'Full Syllabus Test' },
  { id: 'daily', label: 'Daily Challenge' },
  { id: 'weak_topic', label: 'Weak-Topic Assessment' },
  { id: 'revision', label: 'Revision Test' },
];

const PRIMARY_PRESET_CARDS: Array<{ id: ExamPresetId; label: string; scheme: string; sub: string }> = [
  { id: 'cbse_board', label: 'CBSE Board (1–12)', scheme: '+1 / 0', sub: 'Class & subject-wise school practice' },
  { id: 'jee_main', label: 'JEE Main', scheme: '+4 / −1', sub: 'Paper 1 · MCQs + Numerical (NTA)' },
  { id: 'jee_adv', label: 'JEE Advanced', scheme: '+4 / −2', sub: 'Analytical IIT Paper 1 & 2' },
  { id: 'neet', label: 'NEET UG', scheme: '+4 / −1', sub: 'Biology, Physics & Chemistry (OMR)' },
  { id: 'cuet', label: 'CUET UG', scheme: '+5 / −1', sub: 'Class 12 NCERT Domain Tests' },
  { id: 'upsc_gs', label: 'UPSC Prelims (GS I)', scheme: '+2 / −0.66', sub: 'Polity, History, Geo, Eco & Env' },
  { id: 'upsc_csat', label: 'UPSC CSAT (Paper II)', scheme: '+2.5 / −0.83', sub: '33% Qualifying Aptitude Check' },
  { id: 'ssc_cgl', label: 'SSC CGL', scheme: '+2 / −0.50', sub: 'Graduate · Quant, Reas, Eng, GA, CS' },
  { id: 'ssc_chsl', label: 'SSC CHSL', scheme: '+2 / −0.50', sub: '10+2 · Arithmetic, Reas, Eng, GA' },
  { id: 'clat', label: 'CLAT UG', scheme: '+1 / −0.25', sub: 'Legal & Logical Reasoning' },
];

const COMPETITIVE_SECTIONS_BY_PRESET: Record<Exclude<ExamPresetId, 'cbse_board'>, string[]> = {
  jee_main: ['All PCM Sections', 'Physics', 'Chemistry', 'Mathematics'],
  jee_adv: ['All PCM Sections', 'Physics (Electrodynamics)', 'Chemistry (Coordination & Bonding)', 'Mathematics (Calculus)'],
  neet: ['All PCB Sections', 'Biology', 'Chemistry', 'Physics'],
  cuet: ['All Domains', 'Economics Domain', 'Accountancy Domain', 'Political Science Domain'],
  upsc_gs: ['All GS Paper I', 'Polity & Governance', 'Modern History', 'Economy', 'Geography', 'Environment & Ecology'],
  upsc_csat: ['All CSAT Paper II', 'Basic Numeracy', 'Logical Reasoning'],
  ssc_cgl: ['All Tier I Sections', 'Quantitative Aptitude', 'General Intelligence & Reasoning', 'English Comprehension', 'General Awareness', 'Computer Knowledge (Tier II)'],
  ssc_chsl: ['All Tier I Sections', 'Quantitative Aptitude', 'General Intelligence & Reasoning', 'English Language', 'General Awareness'],
  clat: ['All CLAT Sections', 'Legal Reasoning', 'Logical Reasoning'],
};

const UI_COPY = {
  en: {
    liveBadge: 'Live Examination Session · Auto-Saved',
    submitTest: 'Submit Test',
    question: 'Question',
    of: 'of',
    markForReview: 'Mark for Review',
    markedForReview: 'Marked for Review',
    sectionA: 'Section A · Single-Choice MCQ',
    sectionB: 'Section B · Numerical Value Answer',
    previous: 'Previous',
    clearResponse: 'Clear Response',
    saveNext: 'Save & Next',
    reviewSubmit: 'Review & Submit',
    palette: 'Question Palette',
    answered: 'Answered',
    unanswered: 'Unanswered',
    marked: 'Marked for Review',
    numericPlaceholder: 'Enter numerical value (e.g. 18 or 29.16)',
    numericHint: 'Use keyboard or on-screen keypad below. Negative and decimal values supported.',
    clearAll: 'Clear All',
    englishOnlyNotice: 'Official Hindi translation pending for this bank item — displaying original English.',
    reportHeading: 'Official Examination Report Card',
    reviewHeading: 'Question-by-Question Review & Explanations',
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    none: 'None',
    confirmTitle: 'Confirm test submission',
    continueTest: 'Continue Test',
    submitView: 'Submit & View Report',
  },
  hi: {
    liveBadge: 'लाइव परीक्षा सत्र · स्वतः सहेजा गया',
    submitTest: 'परीक्षा जमा करें',
    question: 'प्रश्न',
    of: 'का',
    markForReview: 'समीक्षा हेतु चिह्नित करें',
    markedForReview: 'समीक्षा हेतु चिह्नित',
    sectionA: 'खंड A · बहुविकल्पीय प्रश्न (MCQ)',
    sectionB: 'खंड B · संख्यात्मक मान उत्तर',
    previous: 'पिछला',
    clearResponse: 'उत्तर हटाएँ',
    saveNext: 'सहेजें और अगला',
    reviewSubmit: 'समीक्षा और जमा करें',
    palette: 'प्रश्न पैलेट',
    answered: 'उत्तरित',
    unanswered: 'अनुत्तरित',
    marked: 'समीक्षा हेतु चिह्नित',
    numericPlaceholder: 'संख्यात्मक मान दर्ज करें (जैसे 18 या 29.16)',
    numericHint: 'कीबोर्ड या नीचे दिए गए ऑन-स्क्रीन कीपैड का उपयोग करें। ऋणात्मक व दशमलव मान समर्थित हैं।',
    clearAll: 'सब साफ़ करें',
    englishOnlyNotice: 'इस प्रश्न का हिन्दी अनुवाद अभी उपलब्ध नहीं है — मूल अंग्रेज़ी प्रदर्शित की जा रही है।',
    reportHeading: 'आधिकारिक परीक्षा रिपोर्ट कार्ड',
    reviewHeading: 'प्रश्न-वार समीक्षा और व्याख्या',
    yourAnswer: 'आपका उत्तर',
    correctAnswer: 'सही उत्तर',
    none: 'कोई नहीं',
    confirmTitle: 'परीक्षा जमा करने की पुष्टि करें',
    continueTest: 'परीक्षा जारी रखें',
    submitView: 'जमा करें और रिपोर्ट देखें',
  },
};

function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function completedTitleSafe(title: string): string {
  return title || 'CBT Mock Test';
}

function isValidNumericString(raw: string): boolean {
  if (!raw || raw === '-' || raw === '.' || raw === '-.') return false;
  return !Number.isNaN(Number(raw)) && Number.isFinite(Number(raw));
}

function evaluateAnswer(
  q: QuestionItem,
  pickedValue: number | undefined,
  rawNumeric: string | undefined,
): 'correct' | 'wrong' | 'unanswered' {
  if (isNumericalQuestion(q)) {
    const str = rawNumeric !== undefined ? rawNumeric : pickedValue !== undefined ? String(pickedValue) : '';
    if (!isValidNumericString(str)) return 'unanswered';
    const num = Number(str);
    return Math.abs(num - q.numericAnswer) <= q.numericTolerance + 1e-9 ? 'correct' : 'wrong';
  }
  if (pickedValue === undefined) return 'unanswered';
  return pickedValue === q.correctIndex ? 'correct' : 'wrong';
}

export function TestCentrePage({
  initialClassLevel,
  initialSubjectId,
  initialTopicId,
  initialPresetId,
  navigate,
}: {
  initialClassLevel?: number;
  initialSubjectId?: string;
  initialTopicId?: string;
  initialPresetId?: string;
  navigate: (next: RouteState) => void;
}) {
  const { firebaseUser, profile, attempts, weakTopics, addAttemptLocal, refreshStudentData } = useAuth();
  const [extraQuestions, setExtraQuestions] = useState<QuestionItem[]>([]);

  const resolvePreset = (raw?: string): ExamPresetId => {
    const valid: ExamPresetId[] = ['cbse_board', 'jee_main', 'jee_adv', 'neet', 'cuet', 'upsc_gs', 'upsc_csat', 'ssc_cgl', 'ssc_chsl', 'clat'];
    if (raw && valid.includes(raw as ExamPresetId)) return raw as ExamPresetId;
    return initialClassLevel || initialSubjectId ? 'cbse_board' : 'jee_main';
  };

  // Config state
  const [selectedPresetId, setSelectedPresetId] = useState<ExamPresetId>(() => resolvePreset(initialPresetId));
  const [selectedCompSection, setSelectedCompSection] = useState<string>('ALL');
  const [selectedClass, setSelectedClass] = useState<number>(initialClassLevel || profile?.selectedClass || 12);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(initialSubjectId || 'c12-phy');
  const [selectedDuration, setSelectedDuration] = useState<number>(15);
  const [selectedQuestionCount, setSelectedQuestionCount] = useState<10 | 20 | 50>(10);
  const [selectedType, setSelectedType] = useState<TestType>(initialTopicId ? 'chapter' : 'subject');

  useEffect(() => {
    if (initialPresetId) {
      setSelectedPresetId(resolvePreset(initialPresetId));
      setSelectedCompSection('ALL');
    }
  }, [initialPresetId]);

  // Active exam session state
  const [activeAttempt, setActiveAttempt] = useState<TestAttemptRecord | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<QuestionItem[]>([]);
  const [numericDrafts, setNumericDrafts] = useState<Record<string, string>>({});
  const [examLang, setExamLang] = useState<'en' | 'hi'>(() =>
    profile?.language === 'hi' ? 'hi' : 'en',
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [reportAttempt, setReportAttempt] = useState<TestAttemptRecord | null>(null);
  const [reportQuestions, setReportQuestions] = useState<QuestionItem[]>([]);
  const [reportNumericDrafts, setReportNumericDrafts] = useState<Record<string, string>>({});
  const [syncError, setSyncError] = useState<string | null>(null);
  const submitLockRef = useRef(false);

  const selectedPreset = useMemo(() => getExamPreset(selectedPresetId), [selectedPresetId]);
  const classSubjects = useMemo(() => getSubjectsForClass(selectedClass), [selectedClass]);

  const draftStorageKey = firebaseUser ? `sr1_active_test_${firebaseUser.uid}` : 'sr1_active_test_guest';
  const langStorageKey = 'sr1_exam_lang';
  const numericStorageKey = (attId: string) => `sr1_num_answers_${attId}`;

  useEffect(() => {
    listFirestoreQuestions()
      .then((qs) => setExtraQuestions(qs))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(langStorageKey);
    if (saved === 'en' || saved === 'hi') setExamLang(saved);
  }, []);

  const toggleExamLanguage = (lang: 'en' | 'hi') => {
    setExamLang(lang);
    localStorage.setItem(langStorageKey, lang);
  };

  // Recover in-progress test automatically on mount or refresh
  useEffect(() => {
    const allPool = [...VERIFIED_QUESTION_BANK, ...COMPETITIVE_QUESTION_BANK, ...JEE_NUMERICAL_BANK, ...extraQuestions];
    const qMap = new Map(allPool.map((q) => [q.id, q]));

    const tryRecover = (att: TestAttemptRecord) => {
      if (att.status !== 'in_progress') return false;
      const qs = att.questionIds.map((id) => qMap.get(id)).filter((q): q is QuestionItem => Boolean(q));
      if (qs.length === 0) return false;
      const secsLeft = Math.max(0, Math.floor((att.endsAtMs - Date.now()) / 1000));
      let savedNums: Record<string, string> = {};
      try {
        const rawNums = localStorage.getItem(numericStorageKey(att.id));
        if (rawNums) savedNums = JSON.parse(rawNums);
      } catch {
        savedNums = {};
      }
      setActiveAttempt(att);
      setActiveQuestions(qs);
      setNumericDrafts(savedNums);
      setRemainingSeconds(secsLeft);
      setCurrentIndex(0);
      return true;
    };

    const inProgCloud = attempts.find((a) => a.status === 'in_progress');
    if (inProgCloud && !activeAttempt && !reportAttempt) {
      tryRecover(inProgCloud);
      return;
    }

    const raw = localStorage.getItem(draftStorageKey);
    if (raw && !activeAttempt && !reportAttempt) {
      try {
        const parsed = JSON.parse(raw) as TestAttemptRecord;
        tryRecover(parsed);
      } catch {
        localStorage.removeItem(draftStorageKey);
      }
    }
  }, [attempts, extraQuestions, draftStorageKey, activeAttempt, reportAttempt]);

  const persistProgress = useCallback(
    async (nextAttempt: TestAttemptRecord, isNew = false, nextNumeric?: Record<string, string>) => {
      if (nextNumeric) {
        localStorage.setItem(numericStorageKey(nextAttempt.id), JSON.stringify(nextNumeric));
      }
      if (nextAttempt.status === 'in_progress') {
        localStorage.setItem(draftStorageKey, JSON.stringify(nextAttempt));
      } else {
        localStorage.removeItem(draftStorageKey);
      }
      addAttemptLocal(nextAttempt);
      if (firebaseUser) {
        try {
          await saveTestAttempt(firebaseUser.uid, nextAttempt, isNew);
        } catch (err) {
          setSyncError(err instanceof Error ? err.message : 'Unable to sync test progress to cloud right now.');
        }
      }
    },
    [draftStorageKey, firebaseUser, addAttemptLocal],
  );

  const finalizeSubmission = useCallback(
    async (reason: 'submitted' | 'auto_submitted') => {
      if (!activeAttempt || submitLockRef.current) return;
      submitLockRef.current = true;
      setShowConfirmSubmit(false);

      const preset = detectPresetFromTestId(activeAttempt.testId);
      let correct = 0;
      let wrong = 0;
      let unanswered = 0;
      const topicStats: Record<string, { attempts: number; wrong: number; subjectId: string; title: string; chapter: string }> = {};

      for (const q of activeQuestions) {
        const verdict = evaluateAnswer(q, activeAttempt.answersMap[q.id], numericDrafts[q.id]);
        if (!topicStats[q.topicId]) {
          const loc = findTopicLocation(q.topicId);
          topicStats[q.topicId] = {
            attempts: 0,
            wrong: 0,
            subjectId: q.subjectId,
            title: loc?.topic.title || q.topicId,
            chapter: loc?.chapter.title || q.chapterId,
          };
        }
        topicStats[q.topicId].attempts += 1;
        if (verdict === 'unanswered') {
          unanswered += 1;
          topicStats[q.topicId].wrong += 1;
        } else if (verdict === 'correct') {
          correct += 1;
        } else {
          wrong += 1;
          topicStats[q.topicId].wrong += 1;
        }
      }

      // Auto-populate Mistake Bank with wrong and unattempted MCQs
      const mistakeItems = activeQuestions
        .filter((q) => !isNumericalQuestion(q) && evaluateAnswer(q, activeAttempt.answersMap[q.id], numericDrafts[q.id]) !== 'correct')
        .map((q) => {
          const picked = activeAttempt.answersMap[q.id];
          const verdict = evaluateAnswer(q, picked, numericDrafts[q.id]);
          const loc = findTopicLocation(q.topicId);
          return {
            id: `cbt_${preset.id}_${q.id}`,
            exam: preset.label,
            subject: findSubjectById(q.subjectId)?.name || q.examTag || preset.label,
            chapterTitle: loc?.chapter.title || completedTitleSafe(activeAttempt.title),
            questionText: q.prompt,
            options: [...q.options],
            correctIndex: q.correctIndex,
            selectedIndex: typeof picked === 'number' ? picked : null,
            explanation: q.explanation,
            status: (verdict === 'wrong' ? 'wrong' : 'unattempted') as 'wrong' | 'unattempted',
            resolved: false,
            personalNote: '',
            savedAtMs: Date.now(),
          };
        });
      addMistakesToBank(mistakeItems);

      const maxScore = Math.round(activeQuestions.length * preset.positiveMarks * 100) / 100;
      const rawScore = Math.round((correct * preset.positiveMarks - wrong * preset.negativeMarks) * 100) / 100;
      // Clamp firestore score safely within rules [-120, 600]
      const score = Math.max(-120, Math.min(600, rawScore));
      const percentage = maxScore > 0 ? Math.max(0, Math.min(100, Math.round((rawScore / maxScore) * 1000) / 10)) : 0;

      const completedAttempt: TestAttemptRecord = {
        ...activeAttempt,
        status: reason,
        remainingSeconds: Math.max(0, remainingSeconds),
        answeredCount: correct + wrong,
        correctCount: correct,
        wrongCount: wrong,
        unansweredCount: unanswered,
        score,
        maxScore,
        percentage,
      };

      await persistProgress(completedAttempt, false, numericDrafts);

      if (firebaseUser) {
        const existingWeakTopicIds = new Set(weakTopics.map((wt) => sanitizeId(wt.topicId)));
        const weakUpdates = Object.entries(topicStats)
          .map(([tid, st]) => {
            const acc = Math.round(((st.attempts - st.wrong) / st.attempts) * 100);
            if (acc >= 75) return null;
            return {
              ownerId: firebaseUser.uid,
              topicId: tid,
              subjectId: st.subjectId,
              chapterTitle: st.chapter,
              topicTitle: st.title,
              accuracy: acc,
              attempts: st.attempts,
              wrongCount: st.wrong,
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null);

        await commitTestSubmissionEffectsBatch({
          uid: firebaseUser.uid,
          activityEntry: {
            kind: 'test',
            title: `Completed ${completedAttempt.title}`,
            subtitle: `${completedAttempt.correctCount}/${completedAttempt.totalQuestions} correct · ${formatScore(score)}/${formatScore(maxScore)} (${percentage}%)`,
            durationMinutes: Math.max(1, Math.round((Date.now() - completedAttempt.startedAtMs) / 60000)),
          },
          weakTopics: weakUpdates,
          existingWeakTopicIds,
        }).catch(() => undefined);
        refreshStudentData().catch(() => undefined);
      }

      setReportAttempt(completedAttempt);
      setReportQuestions(activeQuestions);
      setReportNumericDrafts(numericDrafts);
      setActiveAttempt(null);
      setActiveQuestions([]);
      submitLockRef.current = false;
    },
    [activeAttempt, activeQuestions, numericDrafts, remainingSeconds, persistProgress, firebaseUser, weakTopics, refreshStudentData],
  );

  // Live countdown timer & auto-submission
  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'in_progress') return;
    const id = window.setInterval(() => {
      const next = Math.max(0, Math.floor((activeAttempt.endsAtMs - Date.now()) / 1000));
      setRemainingSeconds(next);
      if (next <= 0) {
        window.clearInterval(id);
        finalizeSubmission('auto_submitted');
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeAttempt, finalizeSubmission]);

  const startNewTest = async () => {
    setSyncError(null);
    const desiredCount = selectedQuestionCount;
    const preset = selectedPreset;
    const targetSubjectId =
      selectedType === 'full_syllabus' || selectedType === 'daily'
        ? undefined
        : selectedSubjectId;

    let selectedQs: QuestionItem[] = [];
    const seenIds = new Set<string>();
    const pushUnique = (items: QuestionItem[], max: number) => {
      for (const item of items) {
        if (selectedQs.length >= max) break;
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          selectedQs.push(item);
        }
      }
    };

    if (selectedPresetId === 'cbse_board') {
      const { questions } = selectQuestionsForTest({
        classLevel: selectedClass,
        subjectId: targetSubjectId,
        topicId: selectedType === 'topic' || selectedType === 'chapter' ? initialTopicId : undefined,
        desiredCount,
        extraQuestions,
      });
      pushUnique(questions, desiredCount);
    } else {
      // Prioritize exact competitive track + section questions first!
      const trackMatches = COMPETITIVE_QUESTION_BANK.filter((q) => {
        if (!q.tracks.includes(selectedPresetId)) return false;
        if (selectedCompSection !== 'ALL') {
          return q.sectionLabel.toLowerCase().includes(selectedCompSection.toLowerCase());
        }
        return true;
      });
      const widerTrackMatches = COMPETITIVE_QUESTION_BANK.filter((q) => q.tracks.includes(selectedPresetId));
      pushUnique(trackMatches, desiredCount);
      if (selectedQs.length < desiredCount) {
        pushUnique(widerTrackMatches, desiredCount);
      }

      if (preset.supportsNumerical) {
        const numTarget = Math.min(
          JEE_NUMERICAL_BANK.length,
          desiredCount <= 10 ? 2 : desiredCount <= 20 ? 4 : 6,
        );
        pushUnique(JEE_NUMERICAL_BANK, Math.min(desiredCount, selectedQs.length + numTarget));
      }

      // Top up cleanly from related NCERT bank for JEE / NEET / CUET if longer length chosen
      if (
        selectedQs.length < desiredCount &&
        (selectedPresetId === 'jee_main' || selectedPresetId === 'jee_adv' || selectedPresetId === 'neet' || selectedPresetId === 'cuet')
      ) {
        const { questions: fallback } = selectQuestionsForTest({
          classLevel: 12,
          subjectId: undefined,
          desiredCount,
          extraQuestions,
        });
        pushUnique(fallback, desiredCount);
      }
    }

    if (selectedQs.length === 0) {
      setSyncError('No unique verified questions available for this filter.');
      return;
    }

    const now = Date.now();
    const scopeTitle =
      selectedPresetId === 'cbse_board'
        ? selectedType === 'full_syllabus'
          ? `Class ${selectedClass}`
          : findSubjectById(selectedSubjectId)?.name || `Class ${selectedClass}`
        : selectedCompSection === 'ALL'
          ? 'Full Paper Mix'
          : selectedCompSection;
    const typeLabel = TEST_TYPES.find((t) => t.id === selectedType)?.label || 'Assessment';
    const maxScore = Math.round(selectedQs.length * preset.positiveMarks * 100) / 100;

    const attempt: TestAttemptRecord = {
      id: sanitizeId(`att_${now}_${Math.random().toString(36).slice(2, 6)}`),
      ownerId: firebaseUser?.uid || 'guest',
      testId: sanitizeId(`${preset.codePrefix}__${selectedType}_${selectedDuration}m_c${selectedClass}`),
      title: `[${preset.shortLabel}] ${typeLabel} — ${selectedDuration} Min (${scopeTitle})`,
      testType: selectedType,
      durationMinutes: selectedDuration,
      classLevel: selectedClass,
      subjectId: targetSubjectId || `c${selectedClass}-all`,
      status: 'in_progress',
      startedAtMs: now,
      endsAtMs: now + selectedDuration * 60 * 1000,
      remainingSeconds: selectedDuration * 60,
      totalQuestions: selectedQs.length,
      answeredCount: 0,
      correctCount: 0,
      wrongCount: 0,
      unansweredCount: selectedQs.length,
      score: 0,
      maxScore,
      percentage: 0,
      questionIds: selectedQs.map((q) => q.id),
      markedIds: [],
      answersMap: {},
    };

    submitLockRef.current = false;
    setReportAttempt(null);
    setNumericDrafts({});
    setActiveQuestions(selectedQs);
    setActiveAttempt(attempt);
    setRemainingSeconds(selectedDuration * 60);
    setCurrentIndex(0);
    await persistProgress(attempt, true, {});
  };

  const selectOption = async (questionId: string, optionIdx: number) => {
    if (!activeAttempt) return;
    const nextAnswers = { ...activeAttempt.answersMap, [questionId]: optionIdx };
    const answeredCount = Object.keys(nextAnswers).length;
    const next: TestAttemptRecord = {
      ...activeAttempt,
      answersMap: nextAnswers,
      answeredCount,
      unansweredCount: Math.max(0, activeAttempt.totalQuestions - answeredCount),
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false, numericDrafts);
  };

  const updateNumericInput = async (questionId: string, rawVal: string) => {
    if (!activeAttempt) return;
    // Allow digits, optional leading minus, optional single decimal point
    const sanitized = rawVal.replace(/[^0-9.\-]/g, '');
    if ((sanitized.match(/\./g) || []).length > 1) return;
    if (sanitized.includes('-') && sanitized.indexOf('-') !== 0) return;

    const nextDrafts = { ...numericDrafts, [questionId]: sanitized };
    setNumericDrafts(nextDrafts);

    const nextAnswers = { ...activeAttempt.answersMap };
    if (isValidNumericString(sanitized)) {
      nextAnswers[questionId] = Number(sanitized);
    } else {
      delete nextAnswers[questionId];
    }
    const answeredCount = Object.keys(nextAnswers).length;
    const next: TestAttemptRecord = {
      ...activeAttempt,
      answersMap: nextAnswers,
      answeredCount,
      unansweredCount: Math.max(0, activeAttempt.totalQuestions - answeredCount),
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false, nextDrafts);
  };

  const clearResponse = async (questionId: string) => {
    if (!activeAttempt) return;
    const nextAnswers = { ...activeAttempt.answersMap };
    delete nextAnswers[questionId];
    const nextDrafts = { ...numericDrafts };
    delete nextDrafts[questionId];
    setNumericDrafts(nextDrafts);

    const answeredCount = Object.keys(nextAnswers).length;
    const next: TestAttemptRecord = {
      ...activeAttempt,
      answersMap: nextAnswers,
      answeredCount,
      unansweredCount: Math.max(0, activeAttempt.totalQuestions - answeredCount),
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false, nextDrafts);
  };

  const toggleReviewMark = async (questionId: string) => {
    if (!activeAttempt) return;
    const exists = activeAttempt.markedIds.includes(questionId);
    const nextMarked = exists
      ? activeAttempt.markedIds.filter((id) => id !== questionId)
      : [...activeAttempt.markedIds, questionId];
    const next: TestAttemptRecord = {
      ...activeAttempt,
      markedIds: nextMarked,
      remainingSeconds,
    };
    setActiveAttempt(next);
    await persistProgress(next, false, numericDrafts);
  };

  const viewPastReport = (att: TestAttemptRecord) => {
    const pool = [...VERIFIED_QUESTION_BANK, ...COMPETITIVE_QUESTION_BANK, ...JEE_NUMERICAL_BANK, ...extraQuestions];
    const qMap = new Map(pool.map((q) => [q.id, q]));
    const qs = att.questionIds.map((id) => qMap.get(id)).filter((q): q is QuestionItem => Boolean(q));
    let savedNums: Record<string, string> = {};
    try {
      const rawNums = localStorage.getItem(numericStorageKey(att.id));
      if (rawNums) savedNums = JSON.parse(rawNums);
    } catch {
      savedNums = {};
    }
    setReportAttempt(att);
    setReportQuestions(qs);
    setReportNumericDrafts(savedNums);
    setActiveAttempt(null);
  };

  const t = UI_COPY[examLang];

  // =========================================================================
  // REPORT CARD VIEW
  // =========================================================================
  if (reportAttempt) {
    const preset: ExamPresetConfig = detectPresetFromTestId(reportAttempt.testId);
    const requiredQualifyingMarks = preset.isQualifying
      ? Math.round(reportAttempt.maxScore * ((preset.qualifyingPercent || 33) / 100) * 100) / 100
      : 0;
    const csatQualified = preset.isQualifying && reportAttempt.score >= requiredQualifyingMarks;
    const csatGap = preset.isQualifying
      ? Math.round(Math.abs(reportAttempt.score - requiredQualifyingMarks) * 100) / 100
      : 0;

    return (
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="bg-[#0C1322] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <BrandMark inverted size="md" />
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold">
                {t.reportHeading}
              </h1>
              <p className="text-sm text-slate-300">{reportAttempt.title}</p>
              <p className="font-mono text-xs text-[#E0B44A]">
                {preset.label} · {preset.penaltyDisplay} · {preset.conductingBody}
              </p>
            </div>
            <div className="text-left sm:text-right font-mono tabular-nums space-y-1">
              <p className="text-xs text-[#E0B44A]">
                {reportAttempt.status === 'auto_submitted' ? 'Auto-Submitted on Time' : 'Submitted'}
              </p>
              <p className="text-4xl font-semibold mt-1">{reportAttempt.percentage}%</p>
              <p className="text-xs text-slate-300">
                Score {formatScore(reportAttempt.score)} / {formatScore(reportAttempt.maxScore)}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* UPSC CSAT 33% Qualifying Status Banner */}
            {preset.isQualifying && (
              <div
                className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  csatQualified
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/30'
                    : 'border-red-300 dark:border-red-800 bg-red-50/80 dark:bg-red-950/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  {csatQualified ? (
                    <Award className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <ShieldAlert className="w-6 h-6 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p
                      className={`text-sm font-bold ${
                        csatQualified
                          ? 'text-emerald-900 dark:text-emerald-200'
                          : 'text-red-900 dark:text-red-200'
                      }`}
                    >
                      UPSC CSAT 33% Qualifying Check:{' '}
                      {csatQualified ? 'QUALIFIED' : 'NOT QUALIFIED (Below 33% Cutoff)'}
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      Mandatory minimum: <strong>{formatScore(requiredQualifyingMarks)}</strong> /{' '}
                      {formatScore(reportAttempt.maxScore)} marks (33%). Your score:{' '}
                      <strong>{formatScore(reportAttempt.score)}</strong> (
                      {csatQualified
                        ? `+${formatScore(csatGap)} marks above cutoff`
                        : `−${formatScore(csatGap)} marks short of qualifying`}
                      ).
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono text-xs font-bold px-3 py-1.5 rounded-lg shrink-0 ${
                    csatQualified
                      ? 'bg-emerald-700 text-white'
                      : 'bg-red-700 text-white'
                  }`}
                >
                  {csatQualified ? 'PASS · ≥33%' : 'SHORT · <33%'}
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
              {[
                ['Total Questions', reportAttempt.totalQuestions],
                [`Correct (+${preset.positiveMarks})`, reportAttempt.correctCount],
                [`Incorrect (−${formatScore(preset.negativeMarks)})`, reportAttempt.wrongCount],
                ['Unanswered (0)', reportAttempt.unansweredCount],
              ].map(([label, val]) => (
                <div key={String(label)} className="bg-[#F8F9FB] dark:bg-slate-800/60 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="font-mono text-2xl font-semibold text-[#0C1322] dark:text-white mt-1">
                    {val}
                  </p>
                </div>
              ))}
            </div>

            <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print Report Card
                </button>
                <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => toggleExamLanguage('en')}
                    className={`px-3 py-2 cursor-pointer ${
                      examLang === 'en'
                        ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleExamLanguage('hi')}
                    className={`px-3 py-2 cursor-pointer ${
                      examLang === 'hi'
                        ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'dashboard' })}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  View Analytics
                </button>
              </div>
              <button
                type="button"
                onClick={() => setReportAttempt(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Back to Test Centre
              </button>
            </div>
          </div>
        </div>

        {/* What to Improve Next — Real Weak-Topic Breakdown */}
        {(() => {
          const breakdownMap = new Map<
            string,
            { topicId: string; title: string; chapter: string; total: number; missed: number }
          >();
          for (const q of reportQuestions) {
            const verdict = evaluateAnswer(q, reportAttempt.answersMap[q.id], reportNumericDrafts[q.id]);
            const loc = findTopicLocation(q.topicId);
            const cur = breakdownMap.get(q.topicId) || {
              topicId: q.topicId,
              title: loc?.topic.title || q.topicId,
              chapter: loc?.chapter.title || q.chapterId,
              total: 0,
              missed: 0,
            };
            cur.total += 1;
            if (verdict !== 'correct') cur.missed += 1;
            breakdownMap.set(q.topicId, cur);
          }
          const improveItems = Array.from(breakdownMap.values())
            .map((item) => ({
              ...item,
              accuracy: item.total > 0 ? Math.round(((item.total - item.missed) / item.total) * 100) : 0,
            }))
            .filter((item) => item.missed > 0)
            .sort((a, b) => a.accuracy - b.accuracy);

          if (improveItems.length === 0) {
            return (
              <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-2xl p-6">
                <h2 className="font-editorial text-xl font-semibold text-emerald-900 dark:text-emerald-200">
                  What to Improve Next
                </h2>
                <p className="text-sm text-emerald-800 dark:text-emerald-300 mt-1">
                  Clean sweep — 100% accuracy across every topic in this attempt. Move up to the next chapter or try a 50-question full-syllabus mock.
                </p>
              </div>
            );
          }

          return (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                  Actionable Study Plan
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
                  What to Improve Next
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  Jump directly into Revision Mode for any topic where you missed questions below.
                </p>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {improveItems.map((item) => (
                  <div
                    key={item.topicId}
                    className="py-3.5 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0C1322] dark:text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {item.chapter} · {item.total - item.missed}/{item.total} correct ({item.accuracy}% accuracy)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'topic',
                          topicId: item.topicId,
                          topicTab: 'revision',
                        })
                      }
                      className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Revise Weak Topic →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          );
        })()}

        {/* Solution Review */}
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            {t.reviewHeading}
          </h2>
          {reportQuestions.map((q, idx) => {
            const loc = getLocalizedQuestion(q, examLang);
            const picked = reportAttempt.answersMap[q.id];
            const rawNum = reportNumericDrafts[q.id];
            const verdict = evaluateAnswer(q, picked, rawNum);
            const isNum = isNumericalQuestion(q);

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    {t.question} {idx + 1} · {q.examTag} {isNum ? '· Numerical Value' : ''}
                  </span>
                  <span
                    className={
                      verdict === 'correct'
                        ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                        : verdict === 'unanswered'
                          ? 'text-amber-700 dark:text-amber-400 font-semibold'
                          : 'text-red-700 dark:text-red-400 font-semibold'
                    }
                  >
                    {verdict === 'correct'
                      ? `Correct (+${preset.positiveMarks})`
                      : verdict === 'unanswered'
                        ? 'Unanswered (0)'
                        : `Incorrect (−${formatScore(preset.negativeMarks)})`}
                  </span>
                </div>
                {!loc.isTranslated && examLang === 'hi' && (
                  <p className="text-[11px] text-amber-700 dark:text-amber-400">
                    {t.englishOnlyNotice}
                  </p>
                )}
                <p className="text-sm sm:text-base font-medium text-[#0C1322] dark:text-white">
                  {loc.prompt}
                </p>
                <div className="text-xs sm:text-sm space-y-1 text-slate-700 dark:text-slate-300">
                  {isNum ? (
                    <>
                      <p>
                        {t.yourAnswer}:{' '}
                        <strong className="font-mono">
                          {verdict === 'unanswered'
                            ? t.none
                            : `${rawNum !== undefined ? rawNum : picked}${q.unitLabel ? ` ${q.unitLabel}` : ''}`}
                        </strong>
                      </p>
                      <p>
                        {t.correctAnswer}:{' '}
                        <strong className="font-mono text-emerald-700 dark:text-emerald-400">
                          {q.numericAnswer}
                          {q.unitLabel ? ` ${q.unitLabel}` : ''}
                          {q.numericTolerance > 0 ? ` (±${q.numericTolerance})` : ''}
                        </strong>
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        {t.yourAnswer}:{' '}
                        <strong>
                          {picked === undefined
                            ? t.none
                            : `${String.fromCharCode(65 + picked)}. ${loc.options[picked]}`}
                        </strong>
                      </p>
                      <p>
                        {t.correctAnswer}:{' '}
                        <strong className="text-emerald-700 dark:text-emerald-400">
                          {String.fromCharCode(65 + q.correctIndex)}. {loc.options[q.correctIndex]}
                        </strong>
                      </p>
                    </>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                  {loc.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE EXAM INTERFACE (NTA & TCS iON STYLE WITH BILINGUAL HEADER TOGGLE)
  // =========================================================================
  if (activeAttempt && activeQuestions.length > 0) {
    const preset = detectPresetFromTestId(activeAttempt.testId);
    const q = activeQuestions[currentIndex];
    const loc = getLocalizedQuestion(q, examLang);
    const isNum = isNumericalQuestion(q);
    const picked = activeAttempt.answersMap[q.id];
    const rawNumVal = numericDrafts[q.id] ?? (picked !== undefined && isNum ? String(picked) : '');
    const marked = activeAttempt.markedIds.includes(q.id);
    const lowTime = remainingSeconds < 60;

    const keypadKeys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '-', '0', '.'];

    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top Exam Control Bar — NTA / TCS iON style with Mid-Test Bilingual Toggle */}
        <div className="bg-[#0C1322] text-white rounded-xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs text-[#E0B44A]">
              {t.liveBadge} · {preset.shortLabel} ({preset.penaltyDisplay})
            </p>
            <h1 className="font-sans text-sm sm:text-base font-semibold truncate">
              {activeAttempt.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Mid-Test Bilingual Switch (English / हिन्दी) */}
            <div
              className="inline-flex items-center rounded-lg bg-white/10 p-0.5 border border-white/15"
              role="group"
              aria-label="Switch question language"
            >
              <Languages className="w-3.5 h-3.5 text-[#E0B44A] ml-2 mr-1.5" />
              <button
                type="button"
                onClick={() => toggleExamLanguage('en')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  examLang === 'en'
                    ? 'bg-[#E0B44A] text-[#0C1322]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => toggleExamLanguage('hi')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  examLang === 'hi'
                    ? 'bg-[#E0B44A] text-[#0C1322]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-base font-semibold tabular-nums ${
                lowTime ? 'bg-red-600 text-white' : 'bg-white/10 text-[#E0B44A]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(remainingSeconds)}
            </div>
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#E0B44A] text-[#0C1322] hover:bg-[#d1a236] cursor-pointer"
            >
              {t.submitTest}
            </button>
          </div>
        </div>

        {syncError && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-800">
            {syncError} (Progress remains safely backed up locally in this browser.)
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                  {isNum ? t.sectionB : t.sectionA}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {t.question} {currentIndex + 1} {t.of} {activeQuestions.length} · {q.examTag} ·{' '}
                  {q.difficulty} · +{preset.positiveMarks} / −{formatScore(preset.negativeMarks)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleReviewMark(q.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  marked
                    ? 'border-violet-600 bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {marked ? t.markedForReview : t.markForReview}
              </button>
            </div>

            {!loc.isTranslated && examLang === 'hi' && (
              <p className="text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
                {t.englishOnlyNotice}
              </p>
            )}

            <p className="text-lg font-medium text-[#0C1322] dark:text-white leading-relaxed">
              {loc.prompt}
            </p>

            {isNum ? (
              /* JEE Main Section B Numerical Input + NTA-style On-Screen Keypad */
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="relative flex-1 max-w-sm">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={rawNumVal}
                      onChange={(e) => updateNumericInput(q.id, e.target.value)}
                      placeholder={t.numericPlaceholder}
                      className="w-full px-4 py-3 font-mono text-lg font-semibold rounded-xl border-2 border-[#1B4D89]/40 dark:border-[#E0B44A]/50 bg-[#F8F9FB] dark:bg-slate-950 text-[#0C1322] dark:text-white focus:outline-none focus:border-[#1B4D89] dark:focus:border-[#E0B44A]"
                      aria-label="Numerical answer input"
                    />
                  </div>
                  {q.unitLabel && (
                    <span className="font-mono text-sm font-semibold text-slate-600 dark:text-slate-300">
                      Unit: {q.unitLabel}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">{t.numericHint}</p>

                <div className="max-w-[280px] bg-[#F8F9FB] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-3 space-y-2">
                  <div className="grid grid-cols-3 gap-2">
                    {keypadKeys.map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => updateNumericInput(q.id, `${rawNumVal}${key}`)}
                        className="h-11 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-base font-semibold text-[#0C1322] dark:text-white hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer"
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateNumericInput(q.id, rawNumVal.slice(0, -1))}
                      className="h-10 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Delete className="w-3.5 h-3.5" />
                      Backspace
                    </button>
                    <button
                      type="button"
                      onClick={() => clearResponse(q.id)}
                      className="h-10 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                    >
                      {t.clearAll}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Single-Choice MCQ Options */
              <div className="space-y-3">
                {loc.options.map((opt, idx) => {
                  const selected = picked === idx;
                  return (
                    <button
                      key={`${q.id}-${idx}`}
                      type="button"
                      onClick={() => selectOption(q.id, idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-colors cursor-pointer flex items-start gap-3 ${
                        selected
                          ? 'border-[#1B4D89] bg-[#1B4D89]/8 dark:bg-[#1B4D89]/25 text-[#0C1322] dark:text-white font-medium'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="font-mono font-semibold shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  {t.previous}
                </button>
                {(picked !== undefined || rawNumVal.length > 0) && (
                  <button
                    type="button"
                    onClick={() => clearResponse(q.id)}
                    className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    {t.clearResponse}
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  currentIndex < activeQuestions.length - 1
                    ? setCurrentIndex((i) => i + 1)
                    : setShowConfirmSubmit(true)
                }
                className="px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] cursor-pointer"
              >
                {currentIndex < activeQuestions.length - 1 ? t.saveNext : t.reviewSubmit}
              </button>
            </div>
          </div>

          {/* Question Palette */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
              {t.palette}
            </h2>
            <div className="grid grid-cols-5 gap-2 tabular-nums">
              {activeQuestions.map((item, idx) => {
                const isAns = activeAttempt.answersMap[item.id] !== undefined;
                const isRev = activeAttempt.markedIds.includes(item.id);
                const isNumItem = isNumericalQuestion(item);
                const isCurr = idx === currentIndex;
                let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent';
                if (isRev) cls = 'bg-violet-600 text-white border-violet-600';
                else if (isAns) cls = 'bg-emerald-600 text-white border-emerald-600';
                if (isCurr) cls += ' ring-2 ring-[#B88A24] ring-offset-1';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    title={isNumItem ? 'Numerical Value Question' : 'Multiple-Choice Question'}
                    className={`h-10 rounded-lg border text-xs font-mono font-semibold cursor-pointer relative ${cls}`}
                  >
                    {idx + 1}
                    {isNumItem && (
                      <span className="absolute top-0.5 right-1 text-[8px] opacity-80">N</span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs space-y-1.5 text-slate-600 dark:text-slate-400 tabular-nums">
              <p>{t.answered}: <strong>{activeAttempt.answeredCount}</strong></p>
              <p>{t.unanswered}: <strong>{activeAttempt.unansweredCount}</strong></p>
              <p>{t.marked}: <strong>{activeAttempt.markedIds.length}</strong></p>
              {preset.supportsNumerical && (
                <p className="pt-1 text-[11px] text-[#1B4D89] dark:text-[#E0B44A]">
                  “N” indicates Section B Numerical Value question.
                </p>
              )}
              {preset.isQualifying && (
                <p className="pt-1 text-[11px] text-amber-700 dark:text-amber-400">
                  UPSC CSAT requires ≥33% to qualify.
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Modal */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4" role="dialog" aria-modal="true">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  {t.confirmTitle}
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                You have answered <strong>{activeAttempt.answeredCount}</strong> of{' '}
                <strong>{activeAttempt.totalQuestions}</strong> questions with{' '}
                <strong>{formatTimer(remainingSeconds)}</strong> remaining ({preset.penaltyDisplay}). Once submitted, this attempt generates your official report card.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  {t.continueTest}
                </button>
                <button
                  type="button"
                  onClick={() => finalizeSubmission('submitted')}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
                >
                  {t.submitView}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // TEST CENTRE LAUNCHER
  // =========================================================================
  const completedHistory = attempts.filter((a) => a.status !== 'in_progress');
  const availableUniqueCount =
    VERIFIED_QUESTION_BANK.length + COMPETITIVE_QUESTION_BANK.length + JEE_NUMERICAL_BANK.length + extraQuestions.length;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
          Browser Examination Centre · NTA &amp; TCS iON Bilingual Interface
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
          Timed Tests &amp; Mock Examinations
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
          Choose an official Indian exam preset with exact marking schemes, JEE Main Section B Numerical Value inputs, UPSC CSAT 33% qualifying checks, and a live mid-test English/Hindi switch. Question bank currently holds{' '}
          <strong className="tabular-nums">{availableUniqueCount}</strong> unique verified questions.
        </p>
      </div>

      {/* Sunday All-India Mega Mock Banner */}
      <section className="bg-[#0C1322] text-white rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <p className="text-xs font-medium text-[#E0B44A]">
            Live Every Sunday · JEE Main · NEET UG · CUET · UPSC · SSC · CBSE 12
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
            Sunday All-India Mega Mock &amp; AIR Scorecard
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            View upcoming live schedules, registered aspirant counts, and inspect your All-India Rank, Percentile, Category Rank, Topper Time Comparison, and Question-by-Question Accuracy.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'mega-mock' })}
          className="px-5 py-2.5 rounded-lg bg-[#E0B44A] text-[#0C1322] text-xs sm:text-sm font-semibold hover:bg-[#d1a236] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Open Sunday Mega Mock →
        </button>
      </section>

      {/* Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-7">
          {/* Step 1: Official Exam Preset */}
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
              1. Official Exam Preset &amp; Marking Scheme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {PRIMARY_PRESET_CARDS.map((card) => {
                const active = selectedPresetId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setSelectedPresetId(card.id);
                      setSelectedCompSection('ALL');
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                      active
                        ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                        : 'border-slate-200 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold">{card.label}</span>
                      <span
                        className={`font-mono text-[10px] font-semibold shrink-0 ${
                          active ? 'text-[#E0B44A]' : 'text-[#1B4D89] dark:text-[#E0B44A]'
                        }`}
                      >
                        {card.scheme}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] leading-snug ${
                        active ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {card.sub}
                    </p>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 bg-[#F8F9FB] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 rounded-lg px-3.5 py-2.5">
              <strong>{selectedPreset.label}:</strong> {selectedPreset.description}
            </p>
          </div>

          {/* Step 2: Question Count (10 / 20 / 50) & Scope */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                2. Test Length (10, 20, or 50 Questions)
              </h2>
              <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setSelectedType('chapter')}
                  className={`px-3 py-1.5 cursor-pointer ${
                    selectedType !== 'full_syllabus'
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Chapter / Subject
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType('full_syllabus')}
                  className={`px-3 py-1.5 cursor-pointer ${
                    selectedType === 'full_syllabus'
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Full Syllabus
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  { count: 10 as const, minutes: 15, title: 'Quick Check', note: 'Best after finishing one chapter' },
                  { count: 20 as const, minutes: 30, title: 'Practice Test', note: 'Balanced concept & accuracy drill' },
                  { count: 50 as const, minutes: 60, title: 'Full Mock', note: 'Exam-stamina full paper run' },
                ] as const
              ).map((opt) => {
                const active = selectedQuestionCount === opt.count;
                return (
                  <button
                    key={opt.count}
                    type="button"
                    onClick={() => {
                      setSelectedQuestionCount(opt.count);
                      setSelectedDuration(opt.minutes);
                    }}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                      active
                        ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                        : 'border-slate-200 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <p className="font-mono text-xl font-semibold tabular-nums">
                      {opt.count} Questions
                    </p>
                    <p
                      className={`text-xs font-semibold ${
                        active ? 'text-[#E0B44A]' : 'text-[#1B4D89] dark:text-[#E0B44A]'
                      }`}
                    >
                      {opt.title} · {opt.minutes} min
                    </p>
                    <p
                      className={`text-[11px] ${
                        active ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {opt.note}
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              If a narrow chapter filter has fewer verified items than selected, the test pulls additional related class questions without duplicates.
            </p>
          </div>

          {/* Step 3: Assessment Type */}
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
              3. Time Limit &amp; Assessment Type
            </h2>
            <div className="flex flex-wrap gap-2">
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.minutes}
                  type="button"
                  onClick={() => setSelectedDuration(opt.minutes)}
                  className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                    selectedDuration === opt.minutes
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.minutes} min
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {TEST_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedType(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    selectedType === item.id
                      ? 'bg-[#1B4D89] border-[#1B4D89] text-white'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {selectedPresetId === 'cbse_board' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-[#0C1322] dark:text-white">CBSE Class</span>
                <select
                  value={selectedClass}
                  onChange={(e) => {
                    const lvl = Number(e.target.value);
                    setSelectedClass(lvl);
                    const subjs = getSubjectsForClass(lvl);
                    if (subjs[0]) setSelectedSubjectId(subjs[0].id);
                  }}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      Class {lvl}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-[#0C1322] dark:text-white">Class {selectedClass} Subject</span>
                <select
                  value={selectedSubjectId}
                  onChange={(e) => setSelectedSubjectId(e.target.value)}
                  disabled={selectedType === 'full_syllabus' || selectedType === 'daily'}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-50"
                >
                  {classSubjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.code})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-[#0C1322] dark:text-white">Language</span>
                <select
                  value={examLang}
                  onChange={(e) => toggleExamLanguage(e.target.value as 'en' | 'hi')}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  <option value="en">English (Switchable)</option>
                  <option value="hi">हिन्दी (Switchable)</option>
                </select>
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-[#0C1322] dark:text-white">
                  {selectedPreset.shortLabel} Paper / Section
                </span>
                <select
                  value={selectedCompSection}
                  onChange={(e) => setSelectedCompSection(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  {COMPETITIVE_SECTIONS_BY_PRESET[selectedPresetId].map((sec, i) => (
                    <option key={sec} value={i === 0 ? 'ALL' : sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-sm">
                <span className="font-semibold text-[#0C1322] dark:text-white">Default Language</span>
                <select
                  value={examLang}
                  onChange={(e) => toggleExamLanguage(e.target.value as 'en' | 'hi')}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  <option value="en">English (Switchable mid-test)</option>
                  <option value="hi">हिन्दी (Switchable mid-test)</option>
                </select>
              </label>
            </div>
          )}

          {syncError && (
            <p className="text-xs text-red-600 dark:text-red-400">{syncError}</p>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              +{selectedPreset.positiveMarks} correct · −{formatScore(selectedPreset.negativeMarks)} wrong · 0 unanswered
            </p>
            <button
              type="button"
              onClick={startNewTest}
              className="px-6 py-3 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] hover:bg-[#1B4D89] transition-colors cursor-pointer"
            >
              Start {selectedQuestionCount}-Q Test ({selectedDuration} Min)
            </button>
          </div>
        </section>

        {/* Weak Topics & Recent Attempts */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
              Past Report Cards
            </h3>
            {completedHistory.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No completed test attempts yet. Complete a timed assessment to generate your first report card.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {completedHistory.slice(0, 6).map((att) => {
                  const p = detectPresetFromTestId(att.testId);
                  return (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => viewPastReport(att)}
                      className="w-full py-3 first:pt-0 last:pb-0 text-left flex items-center justify-between gap-3 hover:opacity-80 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0C1322] dark:text-white truncate">
                          {att.title}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {formatScore(att.score)}/{formatScore(att.maxScore)} · {p.penaltyDisplay}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#1B4D89] dark:text-[#E0B44A] shrink-0 tabular-nums">
                        {att.percentage}%
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {weakTopics.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                Flagged Weak Topics
              </h3>
              <ul className="space-y-2.5 text-sm">
                {weakTopics.slice(0, 4).map((wt) => (
                  <li key={wt.topicId} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'topic', topicId: wt.topicId })}
                      className="text-left text-slate-700 dark:text-slate-300 hover:underline truncate cursor-pointer"
                    >
                      {wt.topicTitle}
                    </button>
                    <span className="font-mono text-xs text-red-700 dark:text-red-400 tabular-nums shrink-0">
                      {wt.accuracy}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!firebaseUser && (
            <div className="bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p className="font-semibold flex items-center gap-1.5 text-[#0C1322] dark:text-white">
                <CheckCircle2 className="w-4 h-4 text-[#B88A24]" />
                Guest Test Mode Active
              </p>
              <p>
                Sign in with Google to sync test attempts, weak topics, and report cards across both website and mobile app.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
