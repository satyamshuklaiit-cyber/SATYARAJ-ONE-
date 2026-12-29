import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Newspaper,
  Scale,
} from 'lucide-react';
import { findSubjectById, getAllSubjects } from '@/data/cbseSyllabus';
import { NCERT_CATALOG } from '@/data/ncertCatalog';
import { ExamHandbookView } from '@/components/ExamHandbookView';
import { SamplePapersPage } from '@/pages/SamplePapersPage';
import { ExamPortalId, NcertExamTag, RouteState } from '@/types/platform';

interface PortalNavItem {
  id: string;
  label: string;
}

interface PortalTheme {
  id: ExamPortalId;
  code: string;
  title: string;
  tagline: string;
  description: string;
  conductingBody: string;
  mode: string;
  accentBarClass: string;
  heroBgClass: string;
  accentTextClass: string;
  accentButtonClass: string;
  image?: string;
  imageAlt?: string;
  navItems: PortalNavItem[];
  ncertExam?: NcertExamTag;
}

const PORTAL_CONFIGS: Record<ExamPortalId, PortalTheme> = {
  cbse: {
    id: 'cbse',
    code: 'SCHOOL EDUCATION',
    title: 'CBSE Classes 1–12',
    tagline: 'Structured NCERT learning across Primary, Middle, Secondary & Senior Secondary streams.',
    description:
      'Complete class-wise pathways covering Science, Commerce, Humanities, Applied Mathematics, Computer Science, Legal Studies, Physical Education, and core languages — built around textbook clarity and board readiness.',
    conductingBody: 'Central Board of Secondary Education (CBSE)',
    mode: 'Board & School Examinations (Classes 1–12)',
    accentBarClass: 'bg-[#0C1322] text-white border-b border-slate-800',
    heroBgClass: 'bg-[#0C1322]',
    accentTextClass: 'text-[#E0B44A]',
    accentButtonClass: 'bg-[#D96B1C] text-white hover:bg-[#BF5B14]',
    image: '/assets/images/hero_indian_students_study_1798535387487.jpg',
    imageAlt: 'Indian school students studying textbooks together in a library',
    ncertExam: 'CBSE',
    navItems: [
      { id: 'overview', label: 'Home' },
      { id: 'classes', label: 'Classes' },
      { id: 'subjects', label: 'Subjects' },
      { id: 'ncert', label: 'NCERT Solutions' },
      { id: 'notes', label: 'Notes' },
      { id: 'papers', label: 'Sample Papers' },
      { id: 'practice', label: 'Practice Tests' },
    ],
  },
  upsc: {
    id: 'upsc',
    code: 'CIVIL SERVICES',
    title: 'UPSC Civil Services (CSE)',
    tagline: 'Editorial preparation architecture for Prelims, Mains, Essay & Personality Test.',
    description:
      'Disciplined, reading-first preparation built around NCERT foundations, GS Papers I–IV syllabus mapping, daily current affairs linkage, answer-writing frameworks, and timed mock evaluation.',
    conductingBody: 'Union Public Service Commission (UPSC)',
    mode: 'Three-Stage Examination (Prelims · Mains · Interview)',
    accentBarClass: 'bg-[#0B1424] text-white border-b border-[#B88A24]/30',
    heroBgClass: 'bg-[#0B1424]',
    accentTextClass: 'text-[#E0B44A]',
    accentButtonClass: 'bg-[#E0B44A] text-[#0B1424] hover:bg-[#d1a33a]',
    image: '/assets/images/portal_upsc_editorial_1798535388769.jpg',
    imageAlt: 'UPSC study desk with Indian Constitution volume, atlas, and handwritten notes',
    ncertExam: 'UPSC',
    navItems: [
      { id: 'overview', label: 'UPSC Home' },
      { id: 'prelims', label: 'Prelims (GS+CSAT)' },
      { id: 'mains', label: 'Mains (GS I–IV)' },
      { id: 'optional', label: 'Optional & Interview' },
      { id: 'ncert', label: 'NCERT' },
      { id: 'notes', label: 'GS Notes' },
      { id: 'affairs', label: 'Current Affairs' },
      { id: 'tests', label: 'Mock Tests' },
    ],
  },
  jee: {
    id: 'jee',
    code: 'ENGINEERING ENTRANCE',
    title: 'JEE Main & Advanced',
    tagline: 'Separate preparation pathways for JEE Main (NITs/IIITs) and JEE Advanced (23 IITs).',
    description:
      'Complete exam architecture, eligibility criteria, paper patterns, unit-wise PCM syllabus, upcoming 2026–27 schedule, and targeted CBT mocks for both JEE Main and JEE Advanced.',
    conductingBody: 'National Testing Agency (NTA) / Organising IIT (JAB)',
    mode: 'CBT · Paper 1 (B.E./B.Tech) · Paper 2 (B.Arch/Plan) · IIT Adv',
    accentBarClass: 'bg-[#0F2A4A] text-white border-b border-blue-900',
    heroBgClass: 'bg-[#0F2A4A]',
    accentTextClass: 'text-[#F59E56]',
    accentButtonClass: 'bg-[#D96B1C] text-white hover:bg-[#BF5B14]',
    image: '/assets/images/portal_jee_physics_1798535389098.jpg',
    imageAlt: 'Physics and calculus graphs notebook prepared for JEE preparation',
    ncertExam: 'JEE',
    navItems: [
      { id: 'overview', label: 'JEE Home' },
      { id: 'main', label: 'JEE Main' },
      { id: 'advanced', label: 'JEE Advanced' },
      { id: 'physics', label: 'Physics' },
      { id: 'chemistry', label: 'Chemistry' },
      { id: 'mathematics', label: 'Mathematics' },
      { id: 'tests', label: 'Mock Tests' },
    ],
  },
  neet: {
    id: 'neet',
    code: 'MEDICAL ENTRANCE',
    title: 'NEET UG',
    tagline: 'Line-by-line NCERT mastery for Biology, Chemistry & Physics.',
    description:
      'Focused preparation for MBBS, BDS, AYUSH, and allied medical programmes. Built around NCERT retention, Assertion–Reason exam traps, Botany & Zoology modules, and timed OMR-pattern practice.',
    conductingBody: 'National Testing Agency (NTA)',
    mode: 'Pen & Paper (OMR) · 180 Questions · PCB',
    accentBarClass: 'bg-[#0E363A] text-white border-b border-teal-900',
    heroBgClass: 'bg-[#0E363A]',
    accentTextClass: 'text-[#7DD3C8]',
    accentButtonClass: 'bg-[#D96B1C] text-white hover:bg-[#BF5B14]',
    image: '/assets/images/portal_neet_biology_1798535387935.jpg',
    imageAlt: 'Biology microscope and study desk for NEET medical preparation',
    ncertExam: 'NEET',
    navItems: [
      { id: 'overview', label: 'NEET Home' },
      { id: 'syllabus', label: 'Syllabus & Pattern' },
      { id: 'biology', label: 'Biology' },
      { id: 'physics', label: 'Physics' },
      { id: 'chemistry', label: 'Chemistry' },
      { id: 'ncert', label: 'NCERT' },
      { id: 'tests', label: 'Mock Tests' },
    ],
  },
  ssc: {
    id: 'ssc',
    code: 'GOVERNMENT CAREERS',
    title: 'SSC CGL & SSC CHSL',
    tagline: 'Distinct preparation tracks for Graduation-level CGL and 10+2-level CHSL exams.',
    description:
      'Separate syllabi, eligibility rules, age limits, Tier I & Tier II exam patterns, optional JSO/AAO papers, typing standards, and targeted mock tests for SSC CGL and SSC CHSL.',
    conductingBody: 'Staff Selection Commission (SSC)',
    mode: 'Computer Based Test (Tier I + Tier II + Typing/Skill)',
    accentBarClass: 'bg-[#1D2538] text-white border-b border-slate-700',
    heroBgClass: 'bg-[#1D2538]',
    accentTextClass: 'text-[#F59E56]',
    accentButtonClass: 'bg-[#D96B1C] text-white hover:bg-[#BF5B14]',
    navItems: [
      { id: 'overview', label: 'SSC Home' },
      { id: 'cgl', label: 'SSC CGL (Graduate)' },
      { id: 'chsl', label: 'SSC CHSL (10+2)' },
      { id: 'affairs', label: 'Current Affairs' },
      { id: 'tests', label: 'Mock Tests' },
    ],
  },
  cuet: {
    id: 'cuet',
    code: 'UNIVERSITY ENTRANCE',
    title: 'CUET UG',
    tagline: 'Direct alignment with Class 12 CBSE domain subjects across all streams.',
    description:
      'Prepare efficiently for central university admissions (DU, BHU, JNU, Jamia, and others) by connecting your board syllabus in Science, Commerce, and Humanities directly to objective domain testing.',
    conductingBody: 'National Testing Agency (NTA)',
    mode: 'Computer Based Test (CBT) · Languages + Domains + General Test',
    accentBarClass: 'bg-[#1B3358] text-white border-b border-blue-900',
    heroBgClass: 'bg-[#1B3358]',
    accentTextClass: 'text-[#E0B44A]',
    accentButtonClass: 'bg-[#D96B1C] text-white hover:bg-[#BF5B14]',
    ncertExam: 'CUET',
    navItems: [
      { id: 'overview', label: 'CUET Home' },
      { id: 'languages', label: 'Languages' },
      { id: 'domains', label: 'Domain Subjects' },
      { id: 'general', label: 'General Test' },
      { id: 'ncert', label: 'NCERT' },
      { id: 'tests', label: 'Mock Tests' },
    ],
  },
  clat: {
    id: 'clat',
    code: 'LAW ENTRANCE',
    title: 'CLAT UG',
    tagline: 'Reading-intensive legal reasoning, constitutional literacy & comprehension.',
    description:
      'Structured preparation pathway for India’s National Law Universities focusing on Legal Reasoning, English Comprehension, Current Affairs, Logical Reasoning, and Quantitative Techniques.',
    conductingBody: 'Consortium of National Law Universities',
    mode: 'Pen & Paper · Passage-Based Objective (120 Min)',
    accentBarClass: 'bg-[#261D2C] text-white border-b border-purple-900/50',
    heroBgClass: 'bg-[#261D2C]',
    accentTextClass: 'text-[#E0B44A]',
    accentButtonClass: 'bg-[#D96B1C] text-white hover:bg-[#BF5B14]',
    navItems: [
      { id: 'overview', label: 'CLAT Home' },
      { id: 'legal', label: 'Legal Reasoning' },
      { id: 'english', label: 'English' },
      { id: 'affairs', label: 'Current Affairs' },
      { id: 'logical', label: 'Logical' },
      { id: 'quant', label: 'Quantitative' },
      { id: 'tests', label: 'Mock Tests' },
    ],
  },
};

export function ExamPortalPage({
  portalId,
  initialTab,
  navigate,
}: {
  portalId: ExamPortalId;
  initialTab?: string;
  navigate: (next: RouteState) => void;
}) {
  const config = PORTAL_CONFIGS[portalId];
  const [activeTab, setActiveTab] = useState<string>(initialTab || 'overview');

  useEffect(() => {
    setActiveTab(initialTab || 'overview');
  }, [portalId, initialTab]);

  // Direct action tabs navigate immediately to real platform modules
  const defaultPresetForPortal: Record<ExamPortalId, string | undefined> = {
    cbse: 'cbse_board',
    upsc: 'upsc_gs',
    jee: 'jee_main',
    neet: 'neet',
    ssc: 'ssc_cgl',
    cuet: 'cuet',
    clat: 'clat',
  };

  const handleTabClick = (tabId: string) => {
    if (tabId === 'affairs') {
      navigate({ page: 'current-affairs' });
      return;
    }
    if (tabId === 'tests' && portalId !== 'cbse') {
      navigate({ page: 'tests', testPresetId: defaultPresetForPortal[portalId] });
      return;
    }
    if (tabId === 'ncert' && config.ncertExam && portalId !== 'cbse') {
      navigate({ page: 'ncert', ncertExam: config.ncertExam });
      return;
    }
    setActiveTab(tabId);
  };

  const ncertChaptersForExam = useMemo(() => {
    if (!config.ncertExam) return [];
    const list: Array<{ classLevel: number; subject: string; title: string; id: string }> = [];
    Object.entries(NCERT_CATALOG).forEach(([clsStr, subjects]) => {
      const cls = Number(clsStr);
      subjects.forEach((sub) => {
        sub.chapters.forEach((ch) => {
          if (ch.exams.includes(config.ncertExam!)) {
            list.push({ classLevel: cls, subject: sub.name, title: ch.title, id: ch.id });
          }
        });
      });
    });
    return list;
  }, [config.ncertExam]);

  const subjectCards = (ids: string[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {ids.map((sid) => {
        const sub = findSubjectById(sid);
        if (!sub) return null;
        return (
          <div
            key={sid}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Class {sub.classLevels.join(', ')} · Code {sub.code}
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                {sub.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {sub.description}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                {sub.chapters.length} chapters indexed
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate({ page: 'subject', classLevel: sub.classLevels[0], subjectId: sub.id })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
            >
              Open Subject Notes
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );

  const renderSubjectFocus = (subjectId: string, heading: string, summary: string) => {
    const sub = findSubjectById(subjectId);
    if (!sub) return null;
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
            {config.title} · Core Subject
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
            {heading}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {summary}
          </p>
          <div className="pt-3 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() =>
                navigate({ page: 'subject', classLevel: sub.classLevels[0], subjectId: sub.id })
              }
              className="px-4 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
            >
              Open Full Chapter List
            </button>
            <button
              type="button"
              onClick={() =>
                navigate({ page: 'tests', classLevel: sub.classLevels[0], subjectId: sub.id })
              }
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white cursor-pointer"
            >
              Take Subject Practice Test
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sub.chapters.map((ch) => (
            <div
              key={ch.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-mono text-[#B88A24] dark:text-[#E0B44A]">
                    Chapter {ch.number}
                  </p>
                  <h3 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                    {ch.title}
                  </h3>
                </div>
                {ch.weightageMarks && (
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                    {ch.weightageMarks} marks
                  </span>
                )}
              </div>
              <ul className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3">
                {ch.topics.map((tp) => (
                  <li key={tp.id}>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'topic',
                          classLevel: tp.classLevel,
                          subjectId: sub.id,
                          chapterId: ch.id,
                          topicId: tp.id,
                        })
                      }
                      className="w-full text-left flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300 hover:text-[#1B4D89] dark:hover:text-[#E0B44A] py-1 cursor-pointer"
                    >
                      <span className="truncate">{tp.title}</span>
                      <span className="text-[11px] shrink-0 text-slate-400">
                        {tp.hasFlagshipContent ? 'Detailed Ready' : 'Outline'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[80vh]">
      {/* Distinct Contextual Sub-Navigation Bar for this Exam Portal */}
      <div className={`${config.accentBarClass} sticky top-16 z-30 no-print`}>
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 h-12 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => navigate({ page: 'exams' })}
            className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-white whitespace-nowrap shrink-0 pr-3 border-r border-white/15 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Exams
          </button>
          <span className={`text-xs font-bold whitespace-nowrap shrink-0 ${config.accentTextClass}`}>
            {portalId.toUpperCase()}
          </span>
          <div className="flex items-center gap-1 sm:gap-2">
            {config.navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  className={`px-2.5 py-1.5 text-xs whitespace-nowrap shrink-0 rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-white/15 text-white font-semibold'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portal Hero Banner */}
      <section className={`${config.heroBgClass} text-white`}>
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className={`grid grid-cols-1 ${config.image ? 'lg:grid-cols-12' : ''} gap-8 items-center`}>
            <div className={`${config.image ? 'lg:col-span-7' : 'max-w-3xl'} space-y-4`}>
              <p className={`text-xs font-semibold tracking-wider ${config.accentTextClass}`}>
                SATYARAJ ONE · {config.code}
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold leading-tight">
                {config.title}
              </h1>
              <p className="text-base sm:text-lg text-white/90 font-medium leading-snug">
                {config.tagline}
              </p>
              <p className="text-sm text-white/75 leading-relaxed max-w-2xl">
                {config.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                {portalId === 'cbse' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'cbse-hub' })}
                      className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide cursor-pointer ${config.accentButtonClass}`}
                    >
                      Open 3-Tap CBSE Study Hub
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'library' })}
                      className="px-5 py-2.5 rounded-lg border border-white/30 text-white text-xs font-semibold hover:bg-white/10 cursor-pointer"
                    >
                      Browse Study Library
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'tests', testPresetId: defaultPresetForPortal[portalId] })}
                      className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide cursor-pointer ${config.accentButtonClass}`}
                    >
                      Open {portalId.toUpperCase()} Mock Tests
                    </button>
                    {config.ncertExam && (
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'ncert', ncertExam: config.ncertExam })}
                        className="px-5 py-2.5 rounded-lg border border-white/30 text-white text-xs font-semibold hover:bg-white/10 cursor-pointer"
                      >
                        NCERT Mastery ({config.ncertExam})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'tracker' })}
                      className="px-5 py-2.5 rounded-lg border border-white/30 text-white text-xs font-semibold hover:bg-white/10 cursor-pointer"
                    >
                      Exam Tracker
                    </button>
                  </>
                )}
              </div>
              <div className="pt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/65">
                <span>Body: {config.conductingBody}</span>
                <span>Format: {config.mode}</span>
              </div>
            </div>

            {config.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-white/15 bg-black/20 aspect-[16/10]">
                  <img
                    src={config.image}
                    alt={config.imageAlt || config.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Portal Workspace */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* ================= CBSE PORTAL ================= */}
        {portalId === 'cbse' && activeTab === 'overview' && (
          <div className="space-y-10">
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
                    Choose Your Class (1 to 12)
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Open the 3-Tap CBSE Study Hub for bilingual notes, revision sheets, and board-pattern questions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'cbse' })}
                  className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  Open Classic Subject Directory →
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {Array.from({ length: 12 }, (_, idx) => idx + 1).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => navigate({ page: 'cbse-hub', classLevel: lvl })}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-left hover:border-[#1B4D89] dark:hover:border-[#E0B44A] transition-colors cursor-pointer"
                  >
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lvl <= 5 ? 'Primary' : lvl <= 8 ? 'Middle' : lvl <= 10 ? 'Secondary' : 'Sr. Sec.'}
                    </p>
                    <p className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-0.5">
                      Class {lvl}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
                Senior Secondary Streams &amp; Core Flagship Notes
              </h2>
              {subjectCards(['c12-phy', 'c12-chem', 'c12-math', 'c12-acc', 'c12-polsci', 'c10-math'])}
            </section>
          </div>
        )}

        {portalId === 'cbse' && activeTab === 'classes' && (
          <div className="space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
              CBSE Class Directory (1–12)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Primary Stage', classes: [1, 2, 3, 4, 5], note: 'Foundational English, Hindi, Mathematics & EVS.' },
                { label: 'Middle Stage', classes: [6, 7, 8], note: 'Core Science, Social Science, Mathematics & Languages.' },
                { label: 'Secondary Board', classes: [9, 10], note: 'Board foundation: Maths, Science, SST, Languages, IT & AI.' },
                { label: 'Senior Secondary', classes: [11, 12], note: 'Science, Commerce, Humanities, Applied Maths & Electives.' },
              ].map((stage) => (
                <div
                  key={stage.label}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
                >
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                      {stage.label}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{stage.note}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {stage.classes.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => navigate({ page: 'cbse-hub', classLevel: c })}
                        className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white hover:border-[#1B4D89] dark:hover:border-[#E0B44A] cursor-pointer"
                      >
                        Class {c}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {portalId === 'cbse' && activeTab === 'subjects' && (
          <div className="space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
              All Indexed CBSE Subjects ({getAllSubjects().length})
            </h2>
            {subjectCards(getAllSubjects().slice(0, 18).map((s) => s.id))}
            <button
              type="button"
              onClick={() => navigate({ page: 'cbse' })}
              className="px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
            >
              View Complete Class 1–12 Directory →
            </button>
          </div>
        )}

        {portalId === 'cbse' && (activeTab === 'ncert' || activeTab === 'notes') && (
          <div className="space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
              {activeTab === 'ncert' ? 'NCERT Chapter Solutions & Summaries' : 'Detailed Study & Revision Notes'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Jump directly to structured NCERT notes with bilingual Hindi/English support or open the searchable Study Material Library.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'ncert', ncertExam: 'CBSE' })}
                className="px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold cursor-pointer"
              >
                Open NCERT Mastery Module
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'cbse-hub' })}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white cursor-pointer"
              >
                Open 3-Tap Study Hub
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'library' })}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0C1322] dark:text-white cursor-pointer"
              >
                Filter Study Library
              </button>
            </div>
          </div>
        )}

        {portalId === 'cbse' && activeTab === 'papers' && (
          <SamplePapersPage embedded navigate={navigate} />
        )}

        {portalId === 'cbse' && activeTab === 'practice' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                Live CBSE Timed Assessment
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                CBSE Board Practice &amp; Chapter Tests
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Select your exact Class (1–12), subject, chapter, and question count inside the Mock Test Centre with instant scoring and review explanations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'tests', testPresetId: 'cbse_board' })}
              className="px-5 py-2.5 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Launch CBSE Test Centre
            </button>
          </div>
        )}

        {/* ================= UPSC PORTAL ================= */}
        {portalId === 'upsc' && activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: BookOpen,
                  title: 'NCERT Foundation (6–12)',
                  desc: 'Polity, History, Geography, Economics & Science chapters tagged for UPSC Prelims.',
                  action: () => navigate({ page: 'ncert', ncertExam: 'UPSC' }),
                },
                {
                  icon: Newspaper,
                  title: 'Daily Current Affairs',
                  desc: 'Bilingual English & Hindi updates linked directly to GS Papers and Prelims MCQs.',
                  action: () => navigate({ page: 'current-affairs' }),
                },
                {
                  icon: ClipboardList,
                  title: 'Prelims & Mega Mock',
                  desc: 'Statement-based practice tests, Sunday All-India Mega Mock schedule & scorecard.',
                  action: () => navigate({ page: 'mega-mock' }),
                },
                {
                  icon: Calendar,
                  title: 'Exam Tracker & Target',
                  desc: 'Countdown timer and target score planner across General, OBC, EWS, SC & ST.',
                  action: () => navigate({ page: 'tracker' }),
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.action}
                  className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-[#B88A24] transition-colors space-y-3 cursor-pointer"
                >
                  <card.icon className="w-5 h-5 text-[#B88A24] dark:text-[#E0B44A]" />
                  <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </button>
              ))}
            </div>

            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  General Studies Paper Architecture
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('syllabus')}
                  className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  View Detailed Syllabus →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                {[
                  { paper: 'GS Paper I', focus: 'Indian Heritage, Modern History, Post-Independence, Society & Geography.' },
                  { paper: 'GS Paper II', focus: 'Constitution, Polity, Governance, Social Justice & International Relations.' },
                  { paper: 'GS Paper III', focus: 'Indian Economy, Agriculture, Science & Tech, Environment & Security.' },
                  { paper: 'GS Paper IV', focus: 'Ethics, Integrity, Aptitude, Public Service Values & Case Studies.' },
                ].map((gs) => (
                  <div key={gs.paper} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <p className="font-semibold text-[#0C1322] dark:text-white">{gs.paper}</p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{gs.focus}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {portalId === 'upsc' && activeTab === 'syllabus' && (
          <div className="space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
              UPSC CSE Official Examination Structure
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {[
                {
                  stage: 'Stage 1 — Preliminary Exam',
                  rows: ['GS Paper I (200 marks · Merit)', 'CSAT Paper II (200 marks · Qualifying 33%)', 'Objective MCQs with 1/3 negative marking'],
                },
                {
                  stage: 'Stage 2 — Mains Examination',
                  rows: ['Essay (250 marks)', 'GS Papers I–IV (4 × 250 = 1,000 marks)', 'Optional Papers I & II (2 × 250 = 500 marks)', 'Language Papers A & B (Qualifying)'],
                },
                {
                  stage: 'Stage 3 — Personality Test',
                  rows: ['Board Interview (275 marks)', 'Final Merit Total: 2,025 marks', 'Tests mental alertness, clarity & balance of judgement'],
                },
              ].map((s) => (
                <div key={s.stage} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
                  <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                    {s.stage}
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {s.rows.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A24] shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {portalId === 'upsc' && activeTab === 'notes' && (
          <div className="space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
              Core Foundation Subjects Linked to GS Papers
            </h2>
            {subjectCards(['c12-polsci', 'c12-hist', 'c12-geo', 'c12-eco', 'c12-soc', 'c12-legal'])}
          </div>
        )}

        {portalId === 'upsc' && activeTab === 'prelims' && (
          <div className="space-y-8">
            <ExamHandbookView portalId="upsc" initialSubExamId="upsc-prelims" navigate={navigate} />
            <section className="space-y-4">
              <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                UPSC Prelims NCERT Reading Checklist ({ncertChaptersForExam.length} Key Chapters)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ncertChaptersForExam.slice(0, 12).map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => navigate({ page: 'ncert', ncertExam: 'UPSC' })}
                    className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:border-[#B88A24] transition-colors cursor-pointer"
                  >
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Class {ch.classLevel} · {ch.subject}
                    </p>
                    <p className="text-sm font-semibold text-[#0C1322] dark:text-white mt-0.5">
                      {ch.title}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {portalId === 'upsc' && activeTab === 'mains' && (
          <ExamHandbookView portalId="upsc" initialSubExamId="upsc-mains" navigate={navigate} />
        )}

        {portalId === 'upsc' && activeTab === 'optional' && (
          <ExamHandbookView portalId="upsc" initialSubExamId="upsc-optional" navigate={navigate} />
        )}

        {/* ================= JEE PORTAL ================= */}
        {portalId === 'jee' && activeTab === 'overview' && (
          <div className="space-y-10">
            <ExamHandbookView portalId="jee" initialSubExamId="jee-main" navigate={navigate} />
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
                Core Engineering Subjects (PCM)
              </h2>
              {subjectCards(['c12-phy', 'c12-chem', 'c12-math', 'c11-phy', 'c11-chem', 'c11-math'])}
            </section>
          </div>
        )}
        {portalId === 'jee' && activeTab === 'main' && (
          <ExamHandbookView portalId="jee" initialSubExamId="jee-main" navigate={navigate} />
        )}
        {portalId === 'jee' && activeTab === 'advanced' && (
          <ExamHandbookView portalId="jee" initialSubExamId="jee-advanced" navigate={navigate} />
        )}
        {portalId === 'jee' && activeTab === 'physics' &&
          renderSubjectFocus('c12-phy', 'JEE Physics', 'Electrostatics, Current Electricity, Ray Optics, Semiconductors & Core NCERT Derivations aligned with JEE Main & Advanced.')}
        {portalId === 'jee' && activeTab === 'chemistry' &&
          renderSubjectFocus('c12-chem', 'JEE Chemistry', 'Physical Chemistry stoichiometry, Electrochemistry, Chemical Kinetics, Coordination Compounds & functional mechanisms.')}
        {portalId === 'jee' && activeTab === 'mathematics' &&
          renderSubjectFocus('c12-math', 'JEE Mathematics', 'Relations & Functions, Matrices & Determinants, Calculus, Differential Equations & Probability.')}

        {/* ================= NEET PORTAL ================= */}
        {portalId === 'neet' && activeTab === 'overview' && (
          <div className="space-y-10">
            <ExamHandbookView portalId="neet" navigate={navigate} />
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
                Medical Entrance Subjects (PCB)
              </h2>
              {subjectCards(['c12-bio', 'c12-phy', 'c12-chem', 'c11-bio', 'c11-phy', 'c11-chem'])}
            </section>
          </div>
        )}
        {portalId === 'neet' && activeTab === 'syllabus' && (
          <ExamHandbookView portalId="neet" navigate={navigate} />
        )}
        {portalId === 'neet' && activeTab === 'biology' &&
          renderSubjectFocus('c12-bio', 'NEET Biology (Botany & Zoology)', 'Line-by-line NCERT Genetics, Molecular Basis of Inheritance, Biotechnology, and Reproduction modules.')}
        {portalId === 'neet' && activeTab === 'physics' &&
          renderSubjectFocus('c12-phy', 'NEET Physics', 'High-yield conceptual derivations, formula recall, and numerical clarity across Mechanics, Electrostatics, Optics, and Modern Physics.')}
        {portalId === 'neet' && activeTab === 'chemistry' &&
          renderSubjectFocus('c12-chem', 'NEET Chemistry', 'NCERT-anchored Physical, Inorganic, and Organic Chemistry chapters tailored for rapid MCQ elimination.')}

        {/* ================= SSC PORTAL ================= */}
        {portalId === 'ssc' && activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setActiveTab('cgl')}
                className="text-left bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#D96B1C] rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
              >
                <p className="text-xs font-mono font-bold text-[#D96B1C]">GRADUATE LEVEL · 18–32 YRS</p>
                <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  SSC CGL (Combined Graduate Level)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  ASO (CSS/MEA), Income Tax &amp; GST Inspector, CBI SI, AAO &amp; JSO — Tier I + Tier II (390M) + Optional Paper II/III details &amp; syllabus.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('chsl')}
                className="text-left bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1B4D89] rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
              >
                <p className="text-xs font-mono font-bold text-[#1B4D89] dark:text-[#E0B44A]">10+2 LEVEL · 18–27 YRS</p>
                <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
                  SSC CHSL (Higher Secondary Level)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  LDC, JSA &amp; Data Entry Operator — distinct 10+2 eligibility, Tier I + Tier II (360M), Typing/Skill Test standards &amp; syllabus.
                </p>
              </button>
            </div>
            <ExamHandbookView portalId="ssc" initialSubExamId="ssc-cgl" navigate={navigate} />
          </div>
        )}
        {portalId === 'ssc' && activeTab === 'cgl' && (
          <ExamHandbookView portalId="ssc" initialSubExamId="ssc-cgl" navigate={navigate} />
        )}
        {portalId === 'ssc' && activeTab === 'chsl' && (
          <ExamHandbookView portalId="ssc" initialSubExamId="ssc-chsl" navigate={navigate} />
        )}

        {/* ================= CUET PORTAL ================= */}
        {portalId === 'cuet' && activeTab === 'overview' && (
          <div className="space-y-10">
            <ExamHandbookView portalId="cuet" navigate={navigate} />
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
                High-Demand CUET UG Domain Subjects
              </h2>
              {subjectCards(['c12-eng-core', 'c12-acc', 'c12-eco', 'c12-polsci', 'c12-app-math', 'c12-pe'])}
            </section>
          </div>
        )}
        {portalId === 'cuet' && activeTab === 'languages' &&
          subjectCards(['c12-eng-core', 'c12-hindi-core'])}
        {portalId === 'cuet' && activeTab === 'domains' &&
          subjectCards(['c12-phy', 'c12-chem', 'c12-math', 'c12-bio', 'c12-acc', 'c12-bst', 'c12-eco', 'c12-polsci', 'c12-hist'])}
        {portalId === 'cuet' && activeTab === 'general' && (
          <ExamHandbookView portalId="cuet" navigate={navigate} />
        )}

        {/* ================= CLAT PORTAL ================= */}
        {portalId === 'clat' && activeTab === 'overview' && (
          <div className="space-y-10">
            <ExamHandbookView portalId="clat" navigate={navigate} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() =>
                  navigate({ page: 'subject', classLevel: 12, subjectId: 'c12-legal' })
                }
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-[#B88A24] transition-colors space-y-2 cursor-pointer"
              >
                <Scale className="w-5 h-5 text-[#B88A24]" />
                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  Legal Studies Foundation
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Judiciary structure, writ jurisdiction, arbitration, and human rights concepts.
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'current-affairs' })}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-[#B88A24] transition-colors space-y-2 cursor-pointer"
              >
                <Newspaper className="w-5 h-5 text-[#B88A24]" />
                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  Current Affairs &amp; Polity
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Editorial India-focused briefings aligned to legal and constitutional literacy.
                </p>
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({ page: 'subject', classLevel: 12, subjectId: 'c12-eng-core' })
                }
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-[#B88A24] transition-colors space-y-2 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-[#B88A24]" />
                <h3 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                  Reading &amp; Comprehension
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Build inference speed and vocabulary precision for passage-based questions.
                </p>
              </button>
            </div>
          </div>
        )}
        {portalId === 'clat' && activeTab === 'legal' &&
          renderSubjectFocus('c12-legal', 'CLAT Legal Reasoning Foundation', 'Indian judiciary, constitutional writs, arbitration, ADR mechanisms, and human rights principles.')}
        {portalId === 'clat' && activeTab === 'english' &&
          renderSubjectFocus('c12-eng-core', 'CLAT English Comprehension', 'Critical reading, tone detection, and structured composition practice.')}
        {portalId === 'clat' && (activeTab === 'logical' || activeTab === 'quant') && (
          <ExamHandbookView portalId="clat" navigate={navigate} />
        )}
      </div>
    </div>
  );
}
