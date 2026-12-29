import React, { useEffect, useState } from 'react';
import {
  Calculator,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Timer,
  X,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MathText } from '@/components/MathText';
import { bumpStudyStreak } from '@/lib/studyProgressStore';

type AssistantTool = 'doubt' | 'formula' | 'pomodoro';

const QUICK_FORMULAS = [
  { exam: 'CBSE / JEE', label: "Coulomb's Law", expr: '$F = \\frac{1}{4\\pi\\epsilon_0} \\frac{|q_1 q_2|}{r^2}$' },
  { exam: 'CBSE / JEE', label: "Gauss's Law", expr: '$\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{in}}{\\epsilon_0}$' },
  { exam: 'SSC Quant', label: 'Successive % Change', expr: '$A + B + \\frac{AB}{100}$' },
  { exam: 'SSC Quant', label: 'Profit / Loss %', expr: '$\\frac{SP - CP}{CP} \\times 100$' },
  { exam: 'UPSC Polity', label: 'Article 32 Writs', expr: 'Habeas Corpus · Mandamus · Prohibition · Certiorari · Quo Warranto' },
  { exam: 'NEET Biology', label: 'Spermatogenesis vs Oogenesis', expr: '4 equal sperms vs 1 ovum + polar bodies' },
];

export function FloatingStudyAssistant({
  contextChapterTitle,
  contextExam,
}: {
  contextChapterTitle?: string;
  contextExam?: string;
}) {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [tool, setTool] = useState<AssistantTool>('doubt');

  // Doubt solver state
  const [doubtLang, setDoubtLang] = useState<'en' | 'hi' | 'hinglish'>(lang === 'hi' ? 'hi' : 'hinglish');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pomodoro state (persists as mini floating pill even when drawer closes)
  const [pomoMode, setPomoMode] = useState<'focus' | 'break'>('focus');
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = window.setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          if (pomoMode === 'focus') {
            bumpStudyStreak(25);
            setPomoMode('break');
            return 5 * 60;
          }
          setPomoMode('focus');
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomoRunning, pomoMode]);

  const askDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (trimmed.length < 3) return;
    setLoading(true);
    setError('');
    setAnswer('');
    try {
      const resp = await fetch('/api/doubt-solver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          chapterTitle: contextChapterTitle || '',
          exam: contextExam || 'General',
          language: doubtLang,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Could not answer doubt right now.');
      setAnswer(data.answer || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach doubt solver.');
    } finally {
      setLoading(false);
    }
  };

  const mm = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
  const ss = String(pomoSeconds % 60).padStart(2, '0');

  return (
    <div className="fixed bottom-20 sm:bottom-5 right-4 z-40 flex flex-col items-end gap-2 no-print">
      {/* Persistent mini Pomodoro pill when running & drawer is closed */}
      {!open && pomoRunning && (
        <button
          type="button"
          onClick={() => {
            setTool('pomodoro');
            setOpen(true);
          }}
          className="glass-dock rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs font-mono font-bold text-[#4F46E5] dark:text-indigo-300 shadow-lg cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span>{mm}:{ss}</span>
        </button>
      )}

      {/* Expandable Glass Mini-Drawer */}
      {open && (
        <div className="glass-card w-[calc(100vw-2rem)] sm:w-[370px] max-h-[70vh] flex flex-col overflow-hidden shadow-2xl animate-glass-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/70 dark:border-slate-700/70 bg-[#4F46E5] text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="text-sm font-bold">{t('Study Assistant', 'स्टडी असिस्टेंट')}</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 3-Tool Selector */}
          <div className="grid grid-cols-3 gap-1 p-2 bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-700/70">
            {(
              [
                ['doubt', t('AI Doubt', 'डाउट'), <Sparkles key="d" className="w-3.5 h-3.5" />],
                ['formula', t('Formulas', 'सूत्र'), <Calculator key="f" className="w-3.5 h-3.5" />],
                ['pomodoro', t('Focus', 'टाइमर'), <Timer key="p" className="w-3.5 h-3.5" />],
              ] as const
            ).map(([key, label, icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTool(key)}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tool === key
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                }`}
              >
                {icon}
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="p-4 overflow-y-auto flex-1">
            {tool === 'doubt' && (
              <div className="space-y-3">
                <div className="flex items-center gap-1">
                  {(['en', 'hi', 'hinglish'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setDoubtLang(code)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                        doubtLang === code
                          ? 'bg-indigo-100 dark:bg-indigo-950/70 text-[#4F46E5] dark:text-indigo-300'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {code === 'en' ? 'English' : code === 'hi' ? 'हिंदी' : 'Hinglish'}
                    </button>
                  ))}
                </div>
                <form onSubmit={askDoubt} className="space-y-2">
                  <textarea
                    rows={3}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={t(
                      'Ask any concept doubt, formula step, or exam trap...',
                      'कोई भी प्रश्न, सूत्र या कॉन्सेप्ट डाउट पूछें...',
                    )}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5] resize-none"
                  />
                  <button
                    type="submit"
                    disabled={loading || question.trim().length < 3}
                    className="w-full py-2.5 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {loading ? t('Solving...', 'हल हो रहा है...') : t('Explain Simply', 'सरल भाषा में समझें')}
                  </button>
                </form>
                {error && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 p-2.5 rounded-xl">
                    {error}
                  </p>
                )}
                {answer && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                    <MathText text={answer} />
                  </div>
                )}
              </div>
            )}

            {tool === 'formula' && (
              <div className="space-y-2.5">
                {QUICK_FORMULAS.map((f, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70"
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300 mb-1">
                      <span>{f.label}</span>
                      <span className="text-slate-400">{f.exam}</span>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900 dark:text-amber-300 font-medium">
                      <MathText text={f.expr} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tool === 'pomodoro' && (
              <div className="text-center space-y-4 py-2">
                <div className="inline-flex rounded-full bg-slate-100 dark:bg-slate-800 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPomoRunning(false);
                      setPomoMode('focus');
                      setPomoSeconds(25 * 60);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                      pomoMode === 'focus' ? 'bg-[#4F46E5] text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t('Focus 25m', 'फोकस 25m')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPomoRunning(false);
                      setPomoMode('break');
                      setPomoSeconds(5 * 60);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                      pomoMode === 'break' ? 'bg-[#10B981] text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t('Break 5m', 'ब्रेक 5m')}
                  </button>
                </div>

                <p className="font-mono text-5xl font-extrabold text-slate-900 dark:text-white tabular-nums tracking-tight">
                  {mm}:{ss}
                </p>

                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPomoRunning((r) => !r)}
                    className="px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {pomoRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {pomoRunning ? t('Pause', 'रोकें') : t('Start', 'शुरू करें')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPomoRunning(false);
                      setPomoSeconds(pomoMode === 'focus' ? 25 * 60 : 5 * 60);
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t(
                    'Closing this drawer keeps the timer pill running.',
                    'पैनल बंद करने पर भी टाइमर चालू रहेगा।',
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Floating Action Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#4F46E5] hover:bg-indigo-700 text-white shadow-xl shadow-indigo-500/35 flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        aria-label="Open Study Assistant"
      >
        {open ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6 text-amber-300" />}
      </button>
    </div>
  );
}
