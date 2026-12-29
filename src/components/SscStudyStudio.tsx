import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Copy,
  Download,
  GitBranch,
  Lightbulb,
  Printer,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { SSC_CGL_STUDY_MODULES } from '@/data/sscCglStudyData';
import { SSC_CHSL_STUDY_MODULES } from '@/data/sscChslStudyData';
import {
  HierarchicalMindMap,
  SscSubjectStudyModule,
  toFirestoreChapterJson,
} from '@/types/curriculum';
import { exportChapterAsPdf } from '@/utils/pdfExport';
import { useAuth } from '@/contexts/AuthContext';

type StudioTab = 'notes' | 'mindmap' | 'practice';

function HierarchicalMindMapViewer({
  mindmap,
  lang,
}: {
  mindmap: HierarchicalMindMap;
  lang: 'en' | 'hi';
}) {
  const [activeBranchId, setActiveBranchId] = useState<string>(
    mindmap.branches[0]?.id || '',
  );
  const [expandAll, setExpandAll] = useState(false);

  useEffect(() => {
    setActiveBranchId(mindmap.branches[0]?.id || '');
  }, [mindmap]);

  const activeBranch =
    mindmap.branches.find((b) => b.id === activeBranchId) || mindmap.branches[0];

  const rootLabel = lang === 'hi' ? mindmap.rootHi : mindmap.rootEn;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#B88A24] dark:text-[#E0B44A]">
            {lang === 'hi'
              ? `1 केंद्रीय विषय · ${mindmap.branches.length} मुख्य शाखाएँ`
              : `1 Central Root · ${mindmap.branches.length} Main Branches`}
          </p>
          <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
            {rootLabel}
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setExpandAll((v) => !v)}
          className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          {expandAll
            ? lang === 'hi'
              ? 'फोकस ट्री व्यू'
              : 'Interactive Tree View'
            : lang === 'hi'
              ? 'सभी शाखाएँ खोलें'
              : 'Expand Full Mindmap'}
        </button>
      </div>

      {!expandAll ? (
        <div className="space-y-5">
          {/* Interactive Branch Pill Bar */}
          <div className="flex flex-wrap gap-2">
            {mindmap.branches.map((branch) => {
              const active = branch.id === activeBranch?.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1B4D89]'
                  }`}
                >
                  {lang === 'hi' ? branch.labelHi : branch.labelEn}
                </button>
              );
            })}
          </div>

          {/* Crisp SVG Hierarchical Tree Diagram */}
          {activeBranch && (
            <div className="bg-[#F8F9FB] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 overflow-x-auto">
              <svg
                viewBox="0 0 820 280"
                className="w-full min-w-[640px] h-auto"
                role="img"
                aria-label={`${rootLabel} mindmap`}
              >
                {/* Root -> Active Branch */}
                <line
                  x1="196"
                  y1="140"
                  x2="294"
                  y2="140"
                  stroke={activeBranch.color}
                  strokeWidth="3"
                />
                {/* Branch -> Sub-Branches */}
                {activeBranch.subBranches.map((sub, idx) => {
                  const count = activeBranch.subBranches.length;
                  const startY = count === 3 ? 62 : 42;
                  const step = count === 3 ? 78 : 65;
                  const cy = startY + idx * step;
                  return (
                    <g key={sub.id}>
                      <path
                        d={`M 496 140 C 538 140, 538 ${cy}, 574 ${cy}`}
                        fill="none"
                        stroke={activeBranch.color}
                        strokeWidth="2.2"
                        strokeOpacity="0.85"
                      />
                      <circle cx="574" cy={cy} r="4" fill={activeBranch.color} />
                      <rect
                        x="582"
                        y={cy - 22}
                        width="224"
                        height="44"
                        rx="9"
                        fill="#FFFFFF"
                        stroke={activeBranch.color}
                        strokeWidth="1.6"
                      />
                      <text
                        x="694"
                        y={cy + 5}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill="#0C1322"
                      >
                        {lang === 'hi' ? sub.labelHi : sub.labelEn}
                      </text>
                    </g>
                  );
                })}

                {/* Central Root Node */}
                <rect x="14" y="102" width="182" height="76" rx="12" fill="#0C1322" />
                <text
                  x="105"
                  y="130"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#E0B44A"
                  letterSpacing="0.08em"
                >
                  {lang === 'hi' ? 'केंद्रीय विषय' : 'CENTRAL ROOT'}
                </text>
                <text
                  x="105"
                  y="153"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {rootLabel}
                </text>

                {/* Active Main Branch Node */}
                <rect
                  x="294"
                  y="106"
                  width="202"
                  height="68"
                  rx="11"
                  fill={activeBranch.color}
                />
                <text
                  x="395"
                  y="133"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#F8FAFC"
                  opacity="0.88"
                >
                  {lang === 'hi' ? 'मुख्य शाखा' : 'MAIN BRANCH'}
                </text>
                <text
                  x="395"
                  y="154"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {lang === 'hi' ? activeBranch.labelHi : activeBranch.labelEn}
                </text>
              </svg>
            </div>
          )}

          {/* Overview Strip of All Branches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {mindmap.branches.map((branch) => {
              const active = branch.id === activeBranch?.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-2 ${
                    active
                      ? 'bg-white dark:bg-slate-900 border-[#1B4D89] dark:border-[#E0B44A] shadow-sm'
                      : 'bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: branch.color }}
                    />
                    <span className="text-xs font-bold text-[#0C1322] dark:text-white">
                      {lang === 'hi' ? branch.labelHi : branch.labelEn}
                    </span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                    {branch.subBranches.map((sub) => (
                      <li key={sub.id}>• {lang === 'hi' ? sub.labelHi : sub.labelEn}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mindmap.branches.map((branch, idx) => (
            <div
              key={branch.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-6 h-6 rounded-md text-white text-xs font-bold flex items-center justify-center shrink-0"
                  style={{ backgroundColor: branch.color }}
                >
                  {idx + 1}
                </span>
                <h5 className="font-editorial text-lg font-semibold text-[#0C1322] dark:text-white">
                  {lang === 'hi' ? branch.labelHi : branch.labelEn}
                </h5>
              </div>
              <div className="flex flex-wrap gap-2">
                {branch.subBranches.map((sub) => (
                  <span
                    key={sub.id}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FAFAF8] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-[#0C1322] dark:text-slate-200"
                  >
                    {lang === 'hi' ? sub.labelHi : sub.labelEn}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function SscStudyStudio({
  examId,
}: {
  examId: 'ssc_cgl' | 'ssc_chsl';
}) {
  const { isAdmin } = useAuth();
  const modules: SscSubjectStudyModule[] =
    examId === 'ssc_cgl' ? SSC_CGL_STUDY_MODULES : SSC_CHSL_STUDY_MODULES;

  const [selectedModId, setSelectedModId] = useState<string>(modules[0].id);
  const [activeTab, setActiveTab] = useState<StudioTab>('notes');
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    setSelectedModId(modules[0].id);
    setActiveTab('notes');
    setSelectedAnswers({});
  }, [examId, modules]);

  const activeModule =
    modules.find((m) => m.id === selectedModId) || modules[0];

  const handlePrintPdf = () => {
    exportChapterAsPdf(
      `${examId.toUpperCase()}_${activeModule.subjectEn.replace(/\s+/g, '_')}`,
    );
  };

  const handleCopyJson = async () => {
    const idx = modules.findIndex((m) => m.id === activeModule.id) + 1;
    const jsonText = JSON.stringify(
      toFirestoreChapterJson(activeModule, idx),
      null,
      2,
    );
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Fallback blob download
      const blob = new Blob([jsonText], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeModule.id}_firestore_schema.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleDownloadJson = () => {
    const idx = modules.findIndex((m) => m.id === activeModule.id) + 1;
    const jsonText = JSON.stringify(
      toFirestoreChapterJson(activeModule, idx),
      null,
      2,
    );
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeModule.id}_firestore_schema.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const examTitle = examId === 'ssc_cgl' ? 'SSC CGL' : 'SSC CHSL';

  return (
    <section className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
      {/* Studio Heading & Language Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#1B4D89] dark:text-[#E0B44A]">
            {examTitle} Complete Study Studio · Bilingual
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0C1322] dark:text-white">
            {lang === 'hi'
              ? `${examTitle} विषयवार विस्तृत नोट्स, माइंडमैप एवं PYQs`
              : `${examTitle} Subject Notes, Mindmaps & Practice`}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {lang === 'hi'
              ? 'तेज़ गणना ट्रिक्स, वन-लाइनर तथ्य, पदानुक्रमित माइंडमैप और गलत विकल्पों की व्याख्या सहित हल किए गए प्रश्न।'
              : 'Original bilingual notes featuring fast calculation tricks, static one-liners, hierarchical mindmaps, and MCQs with distractor explanations.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="min-h-[36px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0C1322] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {lang === 'hi' ? 'A4 PDF सेव करें' : 'Print / Save PDF'}
          </button>

          {isAdmin && (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyJson}
                className="min-h-[36px] px-3 py-2 rounded-lg bg-[#1B4D89] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90"
                title="Copy valid Firestore JSON schema (Admin only)"
              >
                {copiedJson ? <Copy className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
                {copiedJson ? 'Copied JSON' : 'Copy JSON'}
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="min-h-[36px] px-2.5 py-2 rounded-lg border border-[#1B4D89]/40 text-[#1B4D89] dark:text-[#E0B44A] text-xs font-semibold inline-flex items-center cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-800"
                title="Download Firestore JSON file"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Subject Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {modules.map((mod) => {
          const active = mod.id === activeModule.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                setSelectedModId(mod.id);
                setActiveTab('notes');
              }}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                active
                  ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded ${
                    active
                      ? 'bg-[#E0B44A] text-[#0C1322]'
                      : mod.tierTag === 'Optional'
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-[#9A6E12] dark:text-[#E0B44A]'
                        : mod.tierTag === 'Tier II'
                          ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
                          : 'bg-blue-50 dark:bg-blue-950/40 text-[#1B4D89] dark:text-blue-300'
                  }`}
                >
                  {mod.tierTag}
                </span>
                <span className={`text-[10px] font-mono ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                  {mod.subjectCode}
                </span>
              </div>
              <p className="font-editorial text-base font-semibold leading-snug">
                {lang === 'hi' ? mod.subjectHi : mod.subjectEn}
              </p>
              <p className={`text-[11px] leading-snug ${active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                {mod.tierLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Subject Banner + Mode Tabs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
        <div className="space-y-2 pb-5 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-mono text-[#B88A24] dark:text-[#E0B44A]">
            {activeModule.weightageLabel} · {activeModule.tierLabel}
          </p>
          <h4 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            {lang === 'hi' ? activeModule.chapterTitleHi : activeModule.chapterTitleEn}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            {lang === 'hi' ? activeModule.overviewHi : activeModule.overviewEn}
          </p>

          {/* 3-Tab Switcher */}
          <div className="flex flex-wrap gap-2 pt-3">
            {(
              [
                ['notes', lang === 'hi' ? 'विस्तृत नोट्स व ट्रिक्स' : 'Detailed Notes & Tricks', BookOpen],
                ['mindmap', lang === 'hi' ? 'इंटरैक्टिव माइंडमैप' : 'Interactive Mindmap', GitBranch],
                ['practice', lang === 'hi' ? `MCQs व PYQs (${activeModule.questions.length})` : `MCQs & PYQs (${activeModule.questions.length})`, ClipboardCheck],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === id
                    ? 'bg-[#D96B1C] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: DETAILED NOTES */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="space-y-4">
              {activeModule.notes.map((sec, idx) => (
                <article
                  key={idx}
                  className="p-5 rounded-xl bg-[#FAFAF8] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <h5 className="font-editorial text-lg sm:text-xl font-semibold text-[#0C1322] dark:text-white flex items-baseline gap-2">
                    <span className="text-xs font-mono font-bold text-[#1B4D89] dark:text-[#E0B44A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {lang === 'hi' ? sec.headingHi : sec.headingEn}
                  </h5>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {lang === 'hi' ? sec.explanationHi : sec.explanationEn}
                  </p>
                  {sec.formulaOrRule && (
                    <div className="px-4 py-2.5 rounded-lg bg-[#0C1322] text-[#E0B44A] font-mono text-xs sm:text-[13px] overflow-x-auto">
                      {sec.formulaOrRule}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/50 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6E12] dark:text-[#E0B44A] inline-flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        {lang === 'hi' ? 'फास्ट शॉर्टकट ट्रिक' : 'Fast Exam Shortcut'}
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                        {lang === 'hi' ? sec.shortcutHi : sec.shortcutEn}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-900/50 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B4D89] dark:text-blue-300 inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {lang === 'hi' ? 'हल किया गया उदाहरण' : 'Worked Example'}
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                        {lang === 'hi' ? sec.workedExampleHi : sec.workedExampleEn}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Fast Tricks + One-Liners */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1B4D89] dark:text-[#E0B44A] inline-flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  {lang === 'hi' ? 'तेज़ गणना एवं स्मरण ट्रिक्स' : 'High-Frequency Tricks & Formulas'}
                </h5>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {activeModule.fastTricks.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4D89] dark:text-[#E0B44A] shrink-0 mt-1" />
                      <span>{lang === 'hi' ? t.hi : t.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-[#0E6B63] dark:text-teal-400 inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  {lang === 'hi' ? 'महत्वपूर्ण वन-लाइनर तथ्य' : 'Static One-Liner Facts'}
                </h5>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {activeModule.oneLiners.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#0E6B63] dark:text-teal-400 font-bold">•</span>
                      <span>{lang === 'hi' ? f.factHi : f.factEn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Common Exam Traps */}
            <div className="p-5 rounded-xl bg-red-50/50 dark:bg-red-950/15 border border-red-200/70 dark:border-red-900/40 space-y-3">
              <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400 inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                {lang === 'hi' ? 'सामान्य परीक्षा गलतियाँ व बचाव' : 'Common Exam Traps & How to Avoid Them'}
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeModule.examTraps.map((tr, i) => (
                  <div key={i} className="text-xs space-y-1 bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-red-100 dark:border-red-900/40">
                    <p className="text-red-700 dark:text-red-400 font-semibold">
                      ✕ {lang === 'hi' ? tr.trapHi : tr.trapEn}
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-400">
                      ✓ {lang === 'hi' ? tr.fixHi : tr.fixEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE MINDMAP */}
        {activeTab === 'mindmap' && (
          <HierarchicalMindMapViewer mindmap={activeModule.mindmap} lang={lang} />
        )}

        {/* TAB 3: MCQs & PYQs WITH DISTRACTOR EXPLANATIONS */}
        {activeTab === 'practice' && (
          <div className="space-y-4">
            {activeModule.questions.map((q, qIdx) => {
              const picked = selectedAnswers[q.id];
              const answered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              const opts = lang === 'hi' ? q.optionsHi : q.optionsEn;

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-xl bg-[#FAFAF8] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]">
                        {q.tag} {qIdx + 1}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{q.yearOrPattern}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#1B4D89] dark:text-[#E0B44A]">
                      {q.difficulty}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] font-semibold text-[#0C1322] dark:text-white leading-relaxed">
                    {lang === 'hi' ? q.questionHi : q.questionEn}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {opts.map((opt, optIdx) => {
                      const isSel = picked === optIdx;
                      const isAns = optIdx === q.correctIndex;
                      let btnClass =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#1B4D89]';
                      if (answered) {
                        if (isAns) {
                          btnClass =
                            'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                        } else if (isSel) {
                          btnClass =
                            'bg-red-50 dark:bg-red-950/30 border-red-500 text-red-900 dark:text-red-200';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-center gap-2.5 cursor-pointer ${btnClass}`}
                        >
                          <span className="w-5 h-5 rounded-full border border-current/40 text-[11px] font-bold flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 text-xs sm:text-sm">
                      <p
                        className={`font-semibold inline-flex items-center gap-1.5 ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <XCircle className="w-4 h-4" />
                        )}
                        {lang === 'hi'
                          ? `सही उत्तर: विकल्प ${String.fromCharCode(65 + q.correctIndex)} (${opts[q.correctIndex]})`
                          : `Correct Answer: Option ${String.fromCharCode(65 + q.correctIndex)} (${opts[q.correctIndex]})`}
                      </p>
                      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        <strong>{lang === 'hi' ? 'हल: ' : 'Step-by-step Solution: '}</strong>
                        {lang === 'hi' ? q.solutionStepsHi : q.solutionStepsEn}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
                        <strong>{lang === 'hi' ? 'अन्य विकल्प क्यों गलत हैं: ' : 'Why distractors are wrong: '}</strong>
                        {lang === 'hi' ? q.distractorExplanationHi : q.distractorExplanationEn}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Print-only A4 Textbook Export Sheet */}
      <div className="print-only-sheet space-y-4">
        <div className="border-b-2 border-[#0C1322] pb-3">
          <p className="text-xs font-bold tracking-widest uppercase">
            SATYARAJ ONE · satyarajone.in · {examTitle}
          </p>
          <h1 className="text-2xl font-bold mt-1">
            {lang === 'hi' ? activeModule.subjectHi : activeModule.subjectEn} —{' '}
            {lang === 'hi' ? activeModule.chapterTitleHi : activeModule.chapterTitleEn}
          </h1>
          <p className="text-xs text-slate-600 mt-1">{activeModule.tierLabel}</p>
        </div>

        <p className="text-sm leading-relaxed">
          {lang === 'hi' ? activeModule.overviewHi : activeModule.overviewEn}
        </p>

        {activeModule.notes.map((sec, idx) => (
          <div key={idx} className="space-y-1 border-t border-slate-300 pt-3">
            <h2 className="text-base font-bold">
              {idx + 1}. {lang === 'hi' ? sec.headingHi : sec.headingEn}
            </h2>
            <p className="text-xs leading-relaxed">
              {lang === 'hi' ? sec.explanationHi : sec.explanationEn}
            </p>
            {sec.formulaOrRule && (
              <p className="text-xs font-mono bg-slate-100 p-2 rounded">{sec.formulaOrRule}</p>
            )}
            <p className="text-xs">
              <strong>Shortcut:</strong> {lang === 'hi' ? sec.shortcutHi : sec.shortcutEn}
            </p>
            <p className="text-xs">
              <strong>Example:</strong> {lang === 'hi' ? sec.workedExampleHi : sec.workedExampleEn}
            </p>
          </div>
        ))}

        <div className="border-t border-slate-300 pt-3 space-y-2">
          <h2 className="text-base font-bold">
            Mindmap Hierarchy: {lang === 'hi' ? activeModule.mindmap.rootHi : activeModule.mindmap.rootEn}
          </h2>
          {activeModule.mindmap.branches.map((b) => (
            <p key={b.id} className="text-xs">
              <strong>{lang === 'hi' ? b.labelHi : b.labelEn}:</strong>{' '}
              {b.subBranches.map((s) => (lang === 'hi' ? s.labelHi : s.labelEn)).join(' · ')}
            </p>
          ))}
        </div>

        <div className="border-t border-slate-300 pt-3 space-y-2">
          <h2 className="text-base font-bold">Practice MCQs &amp; PYQs (with Distractor Notes)</h2>
          {activeModule.questions.map((q, idx) => (
            <div key={q.id} className="text-xs space-y-0.5">
              <p className="font-semibold">
                Q{idx + 1} [{q.tag}]: {lang === 'hi' ? q.questionHi : q.questionEn}
              </p>
              <p>
                Options: {(lang === 'hi' ? q.optionsHi : q.optionsEn).map((o, i) => `(${String.fromCharCode(65 + i)}) ${o}`).join('  ')}
              </p>
              <p>
                <strong>Answer:</strong> {String.fromCharCode(65 + q.correctIndex)} ·{' '}
                {lang === 'hi' ? q.solutionStepsHi : q.solutionStepsEn}
              </p>
              <p className="text-slate-600">
                <strong>Distractors:</strong> {lang === 'hi' ? q.distractorExplanationHi : q.distractorExplanationEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
