import React, { useEffect, useRef, useState } from 'react';
import {
  Calculator,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Timer,
  Trash2,
  X,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MathText } from '@/components/MathText';
import { bumpStudyStreak } from '@/lib/studyProgressStore';

type AssistantTool = 'doubt' | 'formula' | 'pomodoro';

interface ChatMessage {
  id: string;
  role: 'student' | 'tutor';
  text: string;
}

const QUICK_FORMULAS = [
  { exam: 'CBSE / JEE', label: "Coulomb's Law", expr: '$F = \\frac{1}{4\\pi\\epsilon_0} \\frac{|q_1 q_2|}{r^2}$' },
  { exam: 'CBSE / JEE', label: "Gauss's Law", expr: '$\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{in}}{\\epsilon_0}$' },
  { exam: 'SSC Quant', label: 'Successive % Change', expr: '$A + B + \\frac{AB}{100}$' },
  { exam: 'SSC Quant', label: 'Profit / Loss %', expr: '$\\frac{SP - CP}{CP} \\times 100$' },
  { exam: 'UPSC Polity', label: 'Article 32 Writs', expr: 'Habeas Corpus · Mandamus · Prohibition · Certiorari · Quo Warranto' },
  { exam: 'NEET Biology', label: 'Spermatogenesis vs Oogenesis', expr: '4 equal sperms vs 1 ovum + polar bodies' },
];

const STARTER_PROMPTS = [
  { en: "Explain Gauss's Law simply", hi: 'गॉस का नियम सरल भाषा में समझाएँ' },
  { en: 'Article 32 writs trick (UPSC)', hi: 'अनुच्छेद 32 की 5 रिट की ट्रिक' },
  { en: 'SSC % shortcut trick', hi: 'SSC प्रतिशत शॉर्टकट ट्रिक' },
  { en: 'NEET mitosis vs meiosis trap', hi: 'NEET समसूत्री vs अर्धसूत्री विभाजन अंतर' },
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

  // Multi-turn student chat state
  const [doubtLang, setDoubtLang] = useState<'en' | 'hi' | 'hinglish'>(
    lang === 'hi' ? 'hi' : 'hinglish',
  );
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Pomodoro state (persists as mini floating pill even when drawer closes)
  const [pomoMode, setPomoMode] = useState<'focus' | 'break'>('focus');
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  useEffect(() => {
    if (open && tool === 'doubt') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open, tool]);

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

  const sendQuestionText = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (trimmed.length < 2 || loading) return;

    const studentMsg: ChatMessage = {
      id: `s_${Date.now()}`,
      role: 'student',
      text: trimmed,
    };
    setMessages((prev) => [...prev, studentMsg]);
    setQuestion('');
    setLoading(true);
    setError('');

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
      if (!resp.ok) throw new Error(data.error || 'Could not answer right now.');
      setMessages((prev) => [
        ...prev,
        {
          id: `t_${Date.now()}`,
          role: 'tutor',
          text: String(data.answer || 'Please rephrase your question slightly so I can help.'),
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach doubt solver.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestionText(question);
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

      {/* Expandable Glass Student Chat Drawer */}
      {open && (
        <div className="glass-card w-[calc(100vw-2rem)] sm:w-[390px] h-[500px] max-h-[75vh] flex flex-col overflow-hidden shadow-2xl animate-glass-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/70 dark:border-slate-700/70 bg-gradient-to-r from-[#0C1322] via-[#1B4D89] to-[#4F46E5] text-white shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 text-amber-300" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight truncate">
                  {t('Ask Anything — Study Chat', 'कुछ भी पूछें — स्टडी चैट')}
                </p>
                <p className="text-[10px] text-indigo-100 truncate">
                  {t('CBSE · JEE · NEET · UPSC · SSC · CUET · CLAT', 'सभी परीक्षाओं के लिए त्वरित मदद')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {tool === 'doubt' && messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setError('');
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
                  aria-label="Clear chat"
                  title={t('Clear chat', 'चैट साफ करें')}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3-Tool Selector */}
          <div className="grid grid-cols-3 gap-1 p-2 bg-slate-50/90 dark:bg-slate-900/70 border-b border-slate-200/70 dark:border-slate-700/70 shrink-0">
            {(
              [
                ['doubt', t('Ask Chat', 'चैट पूछें'), <MessageCircle key="d" className="w-3.5 h-3.5" />],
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

          {/* Active Tab Body */}
          {tool === 'doubt' && (
            <div className="flex flex-col flex-1 min-h-0">
              {/* Reply Language Bar */}
              <div className="px-3 py-2 border-b border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0 bg-white/50 dark:bg-slate-900/40">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t('Reply Language', 'उत्तर भाषा')}
                </span>
                <div className="flex items-center gap-1">
                  {(['en', 'hi', 'hinglish'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setDoubtLang(code)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                        doubtLang === code
                          ? 'bg-indigo-100 dark:bg-indigo-950 text-[#4F46E5] dark:text-indigo-300'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {code === 'en' ? 'English' : code === 'hi' ? 'हिंदी' : 'Hinglish'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversation Area */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                {messages.length === 0 ? (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl rounded-tl-sm bg-indigo-50/90 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900/50 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                      <p className="font-bold text-[#4F46E5] dark:text-indigo-300 mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {t('Hi Student! Ask me anything.', 'नमस्ते! पढ़ाई से जुड़ा कुछ भी पूछें।')}
                      </p>
                      <p>
                        {t(
                          'Type a concept doubt, numerical step, syllabus question, or exam strategy in English, Hindi, or Hinglish.',
                          'कॉन्सेप्ट डाउट, न्यूमेरिकल स्टेप, सिलेबस या परीक्षा रणनीति हिंदी, English या Hinglish में पूछें।',
                        )}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1">
                        {t('Quick Questions', 'त्वरित प्रश्न')}
                      </p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {STARTER_PROMPTS.map((sp, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => sendQuestionText(lang === 'hi' ? sp.hi : sp.en)}
                            className="text-left px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/70 hover:border-[#4F46E5] text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                          >
                            {lang === 'hi' ? sp.hi : sp.en}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                          msg.role === 'student'
                            ? 'rounded-2xl rounded-br-sm bg-[#4F46E5] text-white shadow-sm'
                            : 'rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/70 dark:border-slate-700'
                        }`}
                      >
                        {msg.role === 'tutor' ? <MathText text={msg.text} /> : msg.text}
                      </div>
                    </div>
                  ))
                )}

                {loading && (
                  <div className="flex justify-start">
                    <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-300 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#4F46E5] animate-pulse" />
                      {t('Thinking clearly...', 'सरल उत्तर तैयार हो रहा है...')}
                    </div>
                  </div>
                )}

                {error && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 p-2.5 rounded-xl border border-rose-200/70 dark:border-rose-900/50">
                    {error}
                  </p>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Footer */}
              <form
                onSubmit={handleSubmit}
                className="p-2.5 border-t border-slate-200/70 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 flex items-end gap-2 shrink-0"
              >
                <textarea
                  rows={1}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendQuestionText(question);
                    }
                  }}
                  placeholder={t(
                    'Ask anything about your study...',
                    'अपना कोई भी डाउट यहाँ लिखें...',
                  )}
                  className="flex-1 min-w-0 max-h-24 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5] resize-none"
                />
                <button
                  type="submit"
                  disabled={loading || question.trim().length < 2}
                  className="w-9 h-9 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 disabled:opacity-45 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  aria-label="Send question"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {tool === 'formula' && (
            <div className="p-4 overflow-y-auto flex-1 space-y-2.5">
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
            <div className="p-6 overflow-y-auto flex-1 text-center space-y-4">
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
      )}

      {/* Main Floating "Ask Anything" Student Chat Pill Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`h-12 sm:h-13 rounded-full bg-gradient-to-r from-[#0C1322] via-[#1B4D89] to-[#4F46E5] hover:brightness-110 text-white shadow-xl shadow-indigo-600/35 border border-white/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.04] cursor-pointer ${
          open ? 'w-12 sm:w-13 px-0' : 'px-4 sm:px-5'
        }`}
        aria-label="Ask Anything — Open Student Study Chat"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <span className="relative flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-amber-300" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#10B981] ring-2 ring-[#0C1322]" />
            </span>
            <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
              {t('Ask Anything', 'कुछ भी पूछें')}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
