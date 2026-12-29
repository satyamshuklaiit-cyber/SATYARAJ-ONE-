import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Landmark,
  Search,
} from 'lucide-react';
import { getAllSubjects, getSubjectsForClass } from '@/data/cbseSyllabus';
import { EXAM_THEMES, getPortalTheme, RevisionDiagramCard } from '@/components/RevisionDiagrams';
import { ExamPortalId, NcertExamTag, RouteState, SubjectDefinition } from '@/types/platform';
import { useFocus } from '@/contexts/FocusContext';

type SeniorStream = 'science' | 'commerce' | 'humanities';

interface SubjectGroupItem {
  key: string;
  name: string;
  codeLabel: string;
  description: string;
  chapters: Array<{
    id: string;
    title: string;
    subtitle: string;
    topics: Array<{
      id: string;
      title: string;
      summary: string;
      ready: boolean;
      route: RouteState;
    }>;
  }>;
  directRoute?: RouteState;
}

const SENIOR_CORE_CODES: Record<SeniorStream, string[]> = {
  science: ['301', '042', '043', '041', '044', '083'],
  commerce: ['301', '055', '054', '030', '241', '041'],
  humanities: ['301', '027', '028', '029', '030', '037', '039', '074'],
};

const JUNIOR_CORE_CODES: Record<string, string[]> = {
  secondary: ['041', '086', '087', '184', '002'],
  middle: ['MID-ENG', 'MID-HIN', 'MID-MATH', 'MID-SCI', 'MID-SST'],
  primary: ['PRI-ENG', 'PRI-HIN', 'PRI-MATH', 'PRI-EVS'],
};

const EXAM_INFO: Record<
  Exclude<ExamPortalId, 'cbse'>,
  { label: string; subtitle: string }
> = {
  jee: {
    label: 'JEE Main',
    subtitle: 'Select Physics, Chemistry, or Mathematics to view JEE Main chapters and topics.',
  },
  neet: {
    label: 'NEET UG',
    subtitle: 'Select Biology, Physics, or Chemistry to view NEET UG chapters and topics.',
  },
  upsc: {
    label: 'UPSC CSE',
    subtitle: 'Select a General Studies subject to view its chapters and topics.',
  },
  ssc: {
    label: 'SSC',
    subtitle: 'Select an SSC CGL / CHSL subject to view its chapters and topics.',
  },
  cuet: {
    label: 'CUET UG',
    subtitle: 'Select your CUET domain or language subject to view its chapters and topics.',
  },
  clat: {
    label: 'CLAT UG',
    subtitle: 'Select a CLAT section to view its chapters and topics.',
  },
};

function mergeSubjectsIntoGroup(
  key: string,
  name: string,
  codeLabel: string,
  description: string,
  subjects: SubjectDefinition[],
  showClassPrefix = false,
): SubjectGroupItem {
  const chapters: SubjectGroupItem['chapters'] = [];
  for (const subj of subjects) {
    const cls = subj.classLevels[0] || 12;
    for (const ch of subj.chapters) {
      chapters.push({
        id: ch.id,
        title: showClassPrefix ? `Class ${cls} · Ch ${ch.number}: ${ch.title}` : `Chapter ${ch.number}: ${ch.title}`,
        subtitle: `${ch.topics.length} ${ch.topics.length === 1 ? 'topic' : 'topics'}${
          ch.weightageMarks ? ` · Approx. ${ch.weightageMarks} marks` : ''
        }`,
        topics: ch.topics.map((tp) => ({
          id: tp.id,
          title: tp.title,
          summary: tp.summary,
          ready: Boolean(tp.hasFlagshipContent),
          route: {
            page: 'topic',
            classLevel: cls,
            subjectId: subj.id,
            chapterId: ch.id,
            topicId: tp.id,
            topicTab: 'detailed',
          },
        })),
      });
    }
  }
  return { key, name, codeLabel, description, chapters };
}

function buildExamOptionalSubjects(examId: Exclude<ExamPortalId, 'cbse'>): SubjectGroupItem[] {
  const all = getAllSubjects();
  const byId = (ids: string[]) => all.filter((s) => ids.includes(s.id));

  if (examId === 'upsc') {
    return [
      mergeSubjectsIntoGroup('upsc-opt-soc', 'Sociology (Optional)', 'Mains Optional · 500 Marks', 'Indian Society, Social Institutions, Stratification, Caste, Tribe & Social Change.', byId(['c11-soc', 'c12-soc']), true),
      mergeSubjectsIntoGroup('upsc-opt-psir', 'PSIR (Optional)', 'Mains Optional · 500 Marks', 'Political Theory, Indian Government, International Relations & Global Politics.', byId(['c11-polsci', 'c12-polsci']), true),
      mergeSubjectsIntoGroup('upsc-opt-geo', 'Geography (Optional)', 'Mains Optional · 500 Marks', 'Geomorphology, Climatology, Human Geography & Indian Economic Geography.', byId(['c11-geo', 'c12-geo']), true),
      mergeSubjectsIntoGroup('upsc-opt-his', 'History (Optional)', 'Mains Optional · 500 Marks', 'Ancient, Medieval, Modern India & World History themes.', byId(['c11-hist', 'c12-hist']), true),
      mergeSubjectsIntoGroup('upsc-opt-eco', 'Economics (Optional)', 'Mains Optional · 500 Marks', 'Macroeconomics, National Income, Monetary Policy & Indian Economic Development.', byId(['c11-eco', 'c12-eco']), true),
      mergeSubjectsIntoGroup('upsc-opt-psy', 'Psychology (Optional)', 'Mains Optional · 500 Marks', 'Cognitive Attributes, Personality, Disorders, Therapies & Social Psychology.', byId(['c11-psych', 'c12-psych']), true),
    ];
  }
  if (examId === 'cuet') {
    return [
      mergeSubjectsIntoGroup('cuet-opt-cs', 'Computer Science', 'CUET Elective · 083', 'Python, File Handling, Stacks, Networks & SQL queries.', byId(['c12-cs'])),
      mergeSubjectsIntoGroup('cuet-opt-ip', 'Informatics Practices', 'CUET Elective · 065', 'Pandas DataFrames, Matplotlib, SQL & Societal Impacts.', byId(['c12-ip'])),
      mergeSubjectsIntoGroup('cuet-opt-leg', 'Legal Studies', 'CUET Elective · 074', 'Indian Judiciary, Arbitration, Human Rights & Legal Profession.', byId(['c12-legal'])),
      mergeSubjectsIntoGroup('cuet-opt-pe', 'Physical Education', 'CUET Elective · 048', 'Sports Management, Fixtures, Yoga & Biomechanics.', byId(['c12-pe'])),
      mergeSubjectsIntoGroup('cuet-opt-ent', 'Entrepreneurship', 'CUET Elective · 066', 'Enterprise Planning, PESTEL, Marketing & Growth Strategies.', byId(['c12-entr'])),
      mergeSubjectsIntoGroup('cuet-opt-fa', 'Fine Arts (Painting)', 'CUET Elective · 049', 'Rajasthani, Pahari, Mughal, Bengal & Modern Indian Art.', byId(['c12-finearts'])),
    ];
  }
  if (examId === 'jee') {
    return [
      mergeSubjectsIntoGroup('jee-opt-cs', 'Computer Science (Foundation)', 'Supporting Elective', 'Algorithmic thinking, Python, SQL & Networking foundations for engineering.', byId(['c12-cs'])),
      mergeSubjectsIntoGroup('jee-opt-pe', 'Physical Education (5th Subject)', 'Common Board Pairing', 'Scoring Class 12 fifth-subject pairing with PCM for board aggregate.', byId(['c12-pe'])),
    ];
  }
  if (examId === 'neet') {
    return [
      mergeSubjectsIntoGroup('neet-opt-bt', 'Biotechnology', 'Supporting Elective · 045', 'Protein & gene manipulation, recombinant DNA & bioinformatics.', byId(['c12-biotech'])),
      mergeSubjectsIntoGroup('neet-opt-psy', 'Psychology', 'Allied Health Elective · 037', 'Clinical disorders, therapy approaches, stress & cognitive attributes.', byId(['c12-psych'])),
      mergeSubjectsIntoGroup('neet-opt-pe', 'Physical Education (5th Subject)', 'Common Board Pairing', 'Anatomy, biomechanics, yoga & lifestyle diseases alongside PCB.', byId(['c12-pe'])),
    ];
  }
  if (examId === 'ssc') {
    return [
      mergeSubjectsIntoGroup('ssc-opt-stats', 'Statistics (JSO Paper II)', 'Tier II Optional Paper', 'Probability distributions, inferential statistics, variance & regression.', byId(['c12-app-math'])),
      mergeSubjectsIntoGroup('ssc-opt-econ', 'Finance & Economics (AAO)', 'Tier II Optional Paper', 'National income, banking, budget deficits & financial accounting basics.', byId(['c12-eco', 'c12-acc']), true),
      mergeSubjectsIntoGroup('ssc-opt-comp', 'Computer Proficiency Module', 'Tier II Qualifying', 'Networks, cyber safety, SQL databases & data tools.', byId(['c12-cs'])),
    ];
  }
  if (examId === 'clat') {
    return [
      mergeSubjectsIntoGroup('clat-opt-pol', 'Political Science (Constitution Base)', 'Recommended Foundation', 'Constitutional framework, federalism, judiciary & international bodies.', byId(['c12-polsci'])),
      mergeSubjectsIntoGroup('clat-opt-soc', 'Sociology (Legal Context)', 'Recommended Reading', 'Social stratification, equality, caste, tribe & reform movements.', byId(['c12-soc'])),
    ];
  }
  return [];
}

function buildExamSubjects(examId: Exclude<ExamPortalId, 'cbse'>): SubjectGroupItem[] {
  const all = getAllSubjects();
  const byId = (ids: string[]) => all.filter((s) => ids.includes(s.id));

  if (examId === 'jee') {
    return [
      mergeSubjectsIntoGroup(
        'jee-phy',
        'Physics',
        'JEE Main · Paper 1',
        'Mechanics, Electrostatics, Current Electricity, Magnetism, Optics & Modern Physics.',
        byId(['c11-phy', 'c12-phy']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'jee-chem',
        'Chemistry',
        'JEE Main · Paper 1',
        'Physical, Inorganic & Organic Chemistry chapters aligned to NTA syllabus.',
        byId(['c11-chem', 'c12-chem']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'jee-math',
        'Mathematics',
        'JEE Main · Paper 1',
        'Relations, Matrices, Calculus, Differential Equations, Vectors & Probability.',
        byId(['c11-math', 'c12-math']),
        true,
      ),
    ];
  }

  if (examId === 'neet') {
    return [
      mergeSubjectsIntoGroup(
        'neet-bio',
        'Biology',
        'NEET UG · 90 Qs',
        'Botany & Zoology covering Reproduction, Genetics, Biotechnology & Ecology.',
        byId(['c11-bio', 'c12-bio']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'neet-phy',
        'Physics',
        'NEET UG · 45 Qs',
        'Electrostatics, Current Electricity, Optics, Atoms & Semiconductor Electronics.',
        byId(['c11-phy', 'c12-phy']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'neet-chem',
        'Chemistry',
        'NEET UG · 45 Qs',
        'Solutions, Electrochemistry, Kinetics, Coordination Compounds & Organic Chemistry.',
        byId(['c11-chem', 'c12-chem']),
        true,
      ),
    ];
  }

  if (examId === 'upsc') {
    return [
      mergeSubjectsIntoGroup(
        'upsc-hist',
        'History',
        'GS Paper I',
        'Ancient, Medieval & Modern Indian History plus Constitutional origins.',
        byId(['c11-hist', 'c12-hist']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'upsc-pol',
        'Polity & International Relations',
        'GS Paper II',
        'Indian Polity, Governance, International Organizations & World Politics.',
        byId(['c11-polsci', 'c12-polsci']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'upsc-geo',
        'Geography',
        'GS Paper I',
        'Human Geography, Indian Physical & Economic Geography.',
        byId(['c11-geo', 'c12-geo']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'upsc-eco',
        'Indian Economy',
        'GS Paper III',
        'Macroeconomics, National Income, Monetary Policy, Budget & 1991 Reforms.',
        byId(['c11-eco', 'c12-eco']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'upsc-soc',
        'Sociology & Society',
        'GS Paper I',
        'Demographic structure, caste, tribe, family & social change in India.',
        byId(['c11-soc', 'c12-soc']),
        true,
      ),
      {
        key: 'upsc-ca',
        name: 'Current Affairs',
        codeLabel: 'Daily Updates',
        description: 'Daily India-focused briefings linked to static GS syllabus topics.',
        chapters: [],
        directRoute: { page: 'current-affairs' },
      },
    ];
  }

  if (examId === 'ssc') {
    return [
      mergeSubjectsIntoGroup(
        'ssc-quant',
        'Quantitative Aptitude',
        'Tier I & II',
        'Number systems, algebra, ratios, mixtures, time-speed-distance, geometry & data.',
        byId(['c12-app-math', 'c10-math']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'ssc-eng',
        'English Language',
        'Tier I & II',
        'Reading comprehension, grammar usage, vocabulary & structured writing.',
        byId(['c12-eng-core', 'c10-eng']),
        true,
      ),
      {
        key: 'ssc-ga',
        name: 'General Awareness & Current Affairs',
        codeLabel: 'Tier I & II',
        description: 'Daily national, economic, polity, science & sports updates for SSC.',
        chapters: [],
        directRoute: { page: 'current-affairs' },
      },
    ];
  }

  if (examId === 'clat') {
    return [
      mergeSubjectsIntoGroup(
        'clat-legal',
        'Legal Reasoning',
        'CLAT UG Core',
        'Indian Judiciary, Writs, PIL, Contracts, Torts, Human Rights & ADR.',
        byId(['c11-legal', 'c12-legal']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'clat-eng',
        'English Reading',
        'CLAT UG Core',
        'Passage-based comprehension, themes, tone analysis & vocabulary.',
        byId(['c11-eng-core', 'c12-eng-core']),
        true,
      ),
      mergeSubjectsIntoGroup(
        'clat-quant',
        'Quantitative Techniques',
        'CLAT UG Core',
        'Applied arithmetic, ratios, equations & numerical reasoning.',
        byId(['c10-math']),
        true,
      ),
      {
        key: 'clat-ca',
        name: 'Current Affairs & GK',
        codeLabel: 'Daily Briefings',
        description: 'Contemporary national, legal & international events for CLAT passages.',
        chapters: [],
        directRoute: { page: 'current-affairs' },
      },
    ];
  }

  // CUET UG — Class 12 core domains & languages (optional electives rendered separately)
  const cuetCodes = ['301', '302', '042', '043', '041', '044', '055', '054', '030', '027', '028', '029', '037', '039'];
  return getSubjectsForClass(12)
    .filter((s) => cuetCodes.includes(s.code))
    .map((s) => mergeSubjectsIntoGroup(s.id, s.name, `CUET Domain · ${s.code}`, s.description, [s], false));
}

export function StudyLibraryPage({ navigate }: { navigate: (next: RouteState) => void }) {
  const { activeExam, activeClass, activeStream, lockExam, setActiveClass, setActiveStream, unlockExam } =
    useFocus();

  const [selectedSubjectKey, setSelectedSubjectKey] = useState<string | null>(null);
  const [topicQuery, setTopicQuery] = useState('');

  const isSeniorCbse = activeExam === 'cbse' && (activeClass === 11 || activeClass === 12);
  const seniorStream: SeniorStream =
    activeStream === 'commerce' || activeStream === 'humanities' ? activeStream : 'science';

  // Reset subject selection whenever the user changes class, exam, or stream
  useEffect(() => {
    setSelectedSubjectKey(null);
    setTopicQuery('');
  }, [activeExam, activeClass, activeStream]);

  // Build ONLY the subjects relevant to the chosen CBSE class/stream OR chosen exam
  const { coreSubjects, optionalSubjects } = useMemo<{
    coreSubjects: SubjectGroupItem[];
    optionalSubjects: SubjectGroupItem[];
  }>(() => {
    if (!activeExam) return { coreSubjects: [], optionalSubjects: [] };

    if (activeExam === 'cbse') {
      const classSubjs = getSubjectsForClass(activeClass);
      const asGroup = (s: SubjectDefinition) =>
        mergeSubjectsIntoGroup(s.id, s.name, `Code ${s.code}`, s.description, [s], false);

      if (activeClass === 11 || activeClass === 12) {
        const coreCodes = SENIOR_CORE_CODES[seniorStream];
        const core = coreCodes
          .map((code) => classSubjs.find((s) => s.code === code))
          .filter((s): s is SubjectDefinition => Boolean(s))
          .map(asGroup);
        const coreIds = new Set(core.map((c) => c.key));
        const optional = classSubjs.filter((s) => !coreIds.has(s.id)).map(asGroup);
        return { coreSubjects: core, optionalSubjects: optional };
      }

      const stageKey = activeClass >= 9 ? 'secondary' : activeClass >= 6 ? 'middle' : 'primary';
      const coreCodes = JUNIOR_CORE_CODES[stageKey];
      const core = classSubjs.filter((s) => coreCodes.includes(s.code)).map(asGroup);
      const optional = classSubjs.filter((s) => !coreCodes.includes(s.code)).map(asGroup);
      return { coreSubjects: core, optionalSubjects: optional };
    }

    return {
      coreSubjects: buildExamSubjects(activeExam),
      optionalSubjects: buildExamOptionalSubjects(activeExam),
    };
  }, [activeExam, activeClass, seniorStream]);

  const activeSubject = useMemo(
    () => [...coreSubjects, ...optionalSubjects].find((s) => s.key === selectedSubjectKey) || null,
    [coreSubjects, optionalSubjects, selectedSubjectKey],
  );

  // =========================================================================
  // LEVEL 1: Pick a CBSE Class (1–12) OR one Exam
  // =========================================================================
  if (!activeExam) {
    return (
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
            Study Notes · Session 2026–27
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
            Choose Your Class or Exam
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Pick a CBSE class (1–12) or a competitive exam. You will see only that class or exam’s subjects, and inside each subject only its chapters and topics.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            CBSE Classes 1–12
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2.5">
            {Array.from({ length: 12 }, (_, idx) => idx + 1).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setActiveClass(lvl)}
                className="py-4 px-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors text-center cursor-pointer tabular-nums"
              >
                <span className="block text-[11px] text-slate-500 dark:text-slate-400">Class</span>
                <span className="font-mono text-lg font-semibold text-[#0C1322] dark:text-white">
                  {lvl}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            Competitive Exams
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(['jee', 'neet', 'cuet', 'upsc', 'ssc', 'clat'] as const).map((eid) => (
              <button
                key={eid}
                type="button"
                onClick={() => lockExam(eid)}
                className="text-left p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                    {EXAM_INFO[eid].label}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {EXAM_INFO[eid].subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                  View {EXAM_INFO[eid].label} Subjects
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const isCbse = activeExam === 'cbse';
  const portalTheme = getPortalTheme(activeExam);
  const scopeTitle = isCbse ? `CBSE Class ${activeClass}` : EXAM_INFO[activeExam].label;
  const scopeSubtitle = isCbse
    ? isSeniorCbse
      ? `Core ${seniorStream.charAt(0).toUpperCase()}${seniorStream.slice(1)} subjects plus all optional & elective choices for CBSE Class ${activeClass}.`
      : `Core and optional CBSE subjects prescribed for Class ${activeClass}. Tap any subject to open its chapters and topics.`
    : EXAM_INFO[activeExam].subtitle;
  const ncertLensTag: NcertExamTag =
    activeExam === 'jee'
      ? 'JEE'
      : activeExam === 'neet'
        ? 'NEET'
        : activeExam === 'upsc'
          ? 'UPSC'
          : activeExam === 'cuet'
            ? 'CUET'
            : 'CBSE';

  // =========================================================================
  // LEVEL 3: Inside ONE Subject → ONLY that subject's Chapters & Topics
  // =========================================================================
  if (activeSubject) {
    const q = topicQuery.trim().toLowerCase();
    const visibleChapters = activeSubject.chapters
      .map((ch) => ({
        ...ch,
        topics: q
          ? ch.topics.filter(
              (tp) =>
                tp.title.toLowerCase().includes(q) ||
                tp.summary.toLowerCase().includes(q) ||
                ch.title.toLowerCase().includes(q),
            )
          : ch.topics,
      }))
      .filter((ch) => ch.topics.length > 0);

    return (
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              setSelectedSubjectKey(null);
              setTopicQuery('');
            }}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#0C1322] dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {scopeTitle} Subjects
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#B88A24] dark:text-[#E0B44A]">
                {scopeTitle} · {activeSubject.codeLabel}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white">
                {activeSubject.name}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                Chapters and topics for {activeSubject.name} only.
              </p>
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder={`Filter ${activeSubject.name} chapters…`}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-white focus:outline-none focus:border-[#1B4D89]"
              />
            </div>
          </div>
        </header>

        {visibleChapters.length > 0 && (
          <RevisionDiagramCard
            subject={activeSubject.name}
            chapter={visibleChapters[0].title}
            examTheme={portalTheme || EXAM_THEMES.CBSE}
          />
        )}

        {visibleChapters.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500">
            No matching chapters or topics inside {activeSubject.name}.
          </div>
        ) : (
          <div className="space-y-6">
            {visibleChapters.map((ch) => (
              <section
                key={ch.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                    {ch.title}
                  </h2>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {ch.subtitle}
                  </span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {ch.topics.map((tp) => (
                    <div
                      key={tp.id}
                      className="py-4 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          {tp.ready ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <h3 className="text-sm sm:text-base font-semibold text-[#0C1322] dark:text-white">
                            {tp.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                          {tp.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pl-6 sm:pl-0 shrink-0">
                        <span
                          className={`text-[11px] font-medium whitespace-nowrap ${
                            tp.ready
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {tp.ready ? 'Notes Ready' : 'Under Preparation'}
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate(tp.route)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1B4D89] text-white hover:bg-[#153e70] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Open Topic
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: ONLY that Class's / Exam's Subjects (no cross-exam topics dumped!)
  // =========================================================================
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className={`rounded-2xl border ${portalTheme.borderClass} ${portalTheme.surfaceClass} p-6 sm:p-7 space-y-5`}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className={`text-xs font-semibold ${portalTheme.badgeTextClass}`}>
              {scopeTitle} · Study Notes · Session 2026–27
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white tracking-tight">
              {scopeTitle} Subjects
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {scopeSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => navigate({ page: 'ncert', ncertExam: ncertLensTag })}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${portalTheme.activeBtnClass}`}
            >
              {ncertLensTag} NCERT Diagrams &amp; Traps →
            </button>
            <button
              type="button"
              onClick={() => unlockExam()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0C1322] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Change Class / Exam
            </button>
          </div>
        </div>

        {/* Stream selector ONLY for CBSE Class 11–12 */}
        {isSeniorCbse && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            {(
              [
                { id: 'science' as const, label: 'Science', sub: 'PCM / PCB', icon: BookOpen },
                { id: 'commerce' as const, label: 'Commerce', sub: 'Accounts & Economics', icon: Briefcase },
                { id: 'humanities' as const, label: 'Humanities', sub: 'Arts subjects', icon: Landmark },
              ] as const
            ).map((st) => {
              const Icon = st.icon;
              const active = seniorStream === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStream(st.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-slate-200 hover:border-[#1B4D89]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#E0B44A]' : 'text-[#1B4D89] dark:text-[#E0B44A]'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold leading-tight">{st.label}</p>
                    <p
                      className={`text-[11px] ${
                        active ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {st.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Core Subjects Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            Core Subjects
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {coreSubjects.length} core subjects · {scopeTitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreSubjects.map((subj) => {
            const totalTopics = subj.chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
            return (
              <button
                key={subj.key}
                type="button"
                onClick={() => {
                  if (subj.directRoute) {
                    navigate(subj.directRoute);
                  } else {
                    setSelectedSubjectKey(subj.key);
                  }
                }}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer"
              >
                <div className="space-y-2">
                  <p className={`text-xs font-medium tabular-nums ${portalTheme.badgeTextClass}`}>
                    {subj.codeLabel}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                    {subj.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                    {subj.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {subj.directRoute
                      ? 'Rolling Daily Updates'
                      : `${subj.chapters.length} ${subj.chapters.length === 1 ? 'chapter' : 'chapters'} · ${totalTopics} ${totalTopics === 1 ? 'topic' : 'topics'}`}
                  </span>
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${portalTheme.badgeTextClass}`}>
                    {subj.directRoute ? 'Open Briefings' : 'Chapters & Topics'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Optional & Elective Subjects Section — ALWAYS VISIBLE */}
      {optionalSubjects.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                Optional &amp; Elective Subjects
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isCbse
                  ? `Additional fifth/sixth subject choices and electives available in CBSE Class ${activeClass}.`
                  : `Optional papers, domain electives, and recommended supporting subjects for ${scopeTitle}.`}
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {optionalSubjects.length} optional {optionalSubjects.length === 1 ? 'subject' : 'subjects'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {optionalSubjects.map((subj) => {
              const totalTopics = subj.chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
              return (
                <button
                  key={subj.key}
                  type="button"
                  onClick={() => {
                    if (subj.directRoute) {
                      navigate(subj.directRoute);
                    } else {
                      setSelectedSubjectKey(subj.key);
                    }
                  }}
                  className="text-left bg-slate-50/70 dark:bg-slate-900/60 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      Optional · {subj.codeLabel}
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      {subj.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {subj.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {subj.chapters.length} {subj.chapters.length === 1 ? 'chapter' : 'chapters'} · {totalTopics} {totalTopics === 1 ? 'topic' : 'topics'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] whitespace-nowrap">
                      Explore
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
