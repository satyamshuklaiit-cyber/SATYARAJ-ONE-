import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  NotebookPen,
  Play,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  getMistakeBank,
  removeMistake,
  toggleMistakeResolved,
  updateMistakeNote,
} from '@/lib/studyProgressStore';
import { MistakeBankEntry } from '@/types/universalChapter';
import { MathText } from '@/components/MathText';
import { RoutePath } from '@/types/platform';
import { useAuth } from '@/contexts/AuthContext';
import { deleteMistakeFromCloud, syncMistakeToCloud } from '@/lib/universalCloudSync';

export function MistakeBankPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, opts?: { universalChapterId?: string }) => void;
}) {
  const { lang, t } = useLanguage();
  const { firebaseUser } = useAuth();
  const [items, setItems] = useState<MistakeBankEntry[]>(() => getMistakeBank());
  const [examFilter, setExamFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'resolved' | 'wrong' | 'unattempted'>('all');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  // Retest mini-quiz mode
  const [retestOpen, setRetestOpen] = useState(false);
  const [retestIdx, setRetestIdx] = useState(0);
  const [retestPicked, setRetestPicked] = useState<number | null>(null);
  const [retestScore, setRetestScore] = useState(0);

  useEffect(() => {
    const sync = () => setItems(getMistakeBank());
    window.addEventListener('sr1:mistakes-updated', sync);
    return () => window.removeEventListener('sr1:mistakes-updated', sync);
  }, []);

  const examOptions = useMemo(() => {
    const set = new Set<string>(['ALL']);
    items.forEach((m) => set.add(m.exam));
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((m) => {
      if (examFilter !== 'ALL' && m.exam !== examFilter) return false;
      if (statusFilter === 'pending' && m.resolved) return false;
      if (statusFilter === 'resolved' && !m.resolved) return false;
      if (statusFilter === 'wrong' && m.status !== 'wrong') return false;
      if (statusFilter === 'unattempted' && m.status !== 'unattempted') return false;
      return true;
    });
  }, [items, examFilter, statusFilter]);

  const pendingList = useMemo(() => items.filter((m) => !m.resolved), [items]);
  const resolvedCount = items.length - pendingList.length;

  const startRetest = () => {
    if (pendingList.length === 0) return;
    setRetestIdx(0);
    setRetestPicked(null);
    setRetestScore(0);
    setRetestOpen(true);
  };

  const handleSaveNote = (id: string) => {
    updateMistakeNote(id, noteDraft);
    const updatedList = getMistakeBank();
    setItems(updatedList);
    const found = updatedList.find((x) => x.id === id);
    if (found) syncMistakeToCloud(found).catch(() => undefined);
    setEditingNoteId(null);
  };

  const retestItem = pendingList[retestIdx];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="glass-card p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-indigo-300 hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('Back to Study Hub', 'स्टडी हब पर वापस')}
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('Auto Error Notebook & Mistake Bank', 'ऑटो एरर नोटबुक और मिस्टेक बैंक')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              {t(
                'Every wrong or unattempted question from chapter quizzes and CBT mocks is saved here automatically so you can revise weak spots and turn mistakes into marks.',
                'चैप्टर क्विज़ और CBT मॉक टेस्ट के हर गलत या छूटे हुए प्रश्न यहाँ स्वतः सहेजे जाते हैं ताकि आप कमजोर हिस्सों का त्वरित रिवीज़न कर सकें।',
              )}
            </p>
            <p className={`text-xs font-semibold mt-2 ${firebaseUser ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
              {firebaseUser
                ? t('Synced to your signed-in account across devices.', 'आपके लॉगिन खाते में सभी डिवाइस पर सुरक्षित।')
                : t('Saved in this browser — sign in to keep your Mistake Bank across visits.', 'इस ब्राउज़र में सहेजा गया — स्थायी रिकॉर्ड हेतु साइन इन करें।')}
            </p>
          </div>
          {pendingList.length > 0 && (
            <button
              type="button"
              onClick={startRetest}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              {t(`Re-test ${pendingList.length} Pending`, `${pendingList.length} प्रश्न पुनः हल करें`)}
            </button>
          )}
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          <div className="rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('Total Saved', 'कुल प्रश्न')}
            </p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {items.length}
            </p>
          </div>
          <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              {t('Needs Review', 'समीक्षा आवश्यक')}
            </p>
            <p className="text-2xl font-extrabold text-rose-700 dark:text-rose-300 tabular-nums mt-0.5">
              {pendingList.length}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {t('Mastered', 'सही कर लिए')}
            </p>
            <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
              {resolvedCount}
            </p>
          </div>
          <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              {t('Unattempted', 'छूटे हुए')}
            </p>
            <p className="text-2xl font-extrabold text-amber-700 dark:text-amber-300 tabular-nums mt-0.5">
              {items.filter((m) => m.status === 'unattempted').length}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Retest Drawer */}
      {retestOpen && retestItem && (
        <div className="glass-card p-6 mb-6 border-2 border-[#4F46E5]/40 animate-glass-in">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                {t('Mistake Re-test Mode', 'गलती सुधार क्विज़')} · {retestIdx + 1}/{pendingList.length}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {retestItem.exam} · {retestItem.subject} · {retestItem.chapterTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRetestOpen(false)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {t('Exit', 'बंद करें')}
            </button>
          </div>

          <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed mb-4">
            <MathText text={retestItem.questionText} />
          </p>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {retestItem.options.map((opt, idx) => {
              const chosen = retestPicked === idx;
              const isCorrect = idx === retestItem.correctIndex;
              let cls =
                'border-slate-200/80 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 hover:border-[#4F46E5]';
              if (retestPicked !== null) {
                if (isCorrect) cls = 'border-[#10B981] bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                else if (chosen) cls = 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={retestPicked !== null}
                  onClick={() => {
                    setRetestPicked(idx);
                    if (idx === retestItem.correctIndex) {
                      setRetestScore((s) => s + 1);
                      toggleMistakeResolved(retestItem.id);
                      const updated = getMistakeBank().find((x) => x.id === retestItem.id);
                      if (updated) syncMistakeToCloud(updated).catch(() => undefined);
                    }
                  }}
                  className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>
          {retestPicked !== null && (
            <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                <strong className={retestPicked === retestItem.correctIndex ? 'text-[#10B981]' : 'text-rose-600'}>
                  {retestPicked === retestItem.correctIndex
                    ? t('Correct! Marked as Resolved.', 'सही! इसे सुधारा हुआ चिह्नित किया गया।')
                    : t('Still tricky — review explanation below.', 'अभी और अभ्यास चाहिए — नीचे व्याख्या देखें।')}
                </strong>{' '}
                <MathText text={retestItem.explanation} />
              </div>
              {retestIdx + 1 < pendingList.length ? (
                <button
                  type="button"
                  onClick={() => {
                    setRetestIdx((i) => i + 1);
                    setRetestPicked(null);
                  }}
                  className="shrink-0 inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-[#4F46E5] text-white text-xs font-semibold cursor-pointer"
                >
                  {t('Next', 'अगला')}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="shrink-0 text-xs font-bold text-[#10B981]">
                  {t(`Done! Score ${retestScore}/${pendingList.length}`, `पूर्ण! स्कोर ${retestScore}/${pendingList.length}`)}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5">
          {examOptions.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setExamFilter(ex)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                examFilter === ex
                  ? 'bg-[#4F46E5] text-white shadow-sm'
                  : 'bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#4F46E5]/50'
              }`}
            >
              {ex === 'ALL' ? t('All Exams', 'सभी परीक्षाएँ') : ex}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', t('All', 'सभी')],
              ['pending', t('Pending', 'लंबित')],
              ['wrong', t('Wrong', 'गलत')],
              ['unattempted', t('Skipped', 'छोड़े गए')],
              ['resolved', t('Resolved', 'सुधारे गए')],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === key
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <AlertTriangle className="w-10 h-10 text-[#F59E0B] mx-auto mb-3" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {items.length === 0
              ? t('Your Error Notebook is clean!', 'आपकी एरर नोटबुक अभी साफ है!')
              : t('No mistakes match this filter.', 'इस फ़िल्टर में कोई प्रश्न नहीं मिला।')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-md mx-auto">
            {items.length === 0
              ? t(
                  'Attempt any 7-Tab Chapter Practice Quiz or CBT Mock Test — wrong and unattempted questions will automatically appear here.',
                  'किसी भी 7-टैब चैप्टर क्विज़ या CBT मॉक टेस्ट का अभ्यास करें — गलत और छूटे हुए प्रश्न स्वतः यहाँ जुड़ जाएंगे।',
                )
              : t('Try switching back to All Exams or All Status.', 'सभी परीक्षाएँ या सभी स्थिति चुनकर देखें।')}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => onNavigate('universal-chapter', { universalChapterId: 'univ_cbse_c12_physics_ch1' })}
              className="px-4 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-semibold hover:bg-indigo-700 cursor-pointer"
            >
              {t('Open Class 12 Physics Quiz', 'कक्षा 12 भौतिकी क्विज़ खोलें')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tests')}
              className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:border-[#4F46E5] cursor-pointer"
            >
              {t('Go to CBT Mock Tests', 'CBT मॉक टेस्ट पर जाएँ')}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => (
            <div
              key={m.id}
              className={`glass-card p-5 transition-all ${
                m.resolved ? 'opacity-80 border-emerald-200/70 dark:border-emerald-900/50' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-[#4F46E5] dark:text-indigo-300">
                    {m.exam}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {m.subject} · {m.chapterTitle}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      m.status === 'wrong'
                        ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                        : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {m.status === 'wrong'
                      ? t('Incorrect', 'गलत')
                      : t('Unattempted', 'छूटा हुआ')}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      toggleMistakeResolved(m.id);
                      const updatedList = getMistakeBank();
                      setItems(updatedList);
                      const found = updatedList.find((x) => x.id === m.id);
                      if (found) syncMistakeToCloud(found).catch(() => undefined);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      m.resolved
                        ? 'bg-[#10B981] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                    }`}
                  >
                    {m.resolved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                    {m.resolved ? t('Resolved', 'सुधरा') : t('Mark Resolved', 'सुधरा चिह्नित करें')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      removeMistake(m.id);
                      setItems(getMistakeBank());
                      deleteMistakeFromCloud(m.id).catch(() => undefined);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                    aria-label="Delete mistake"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className={`text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed mb-3 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                <MathText text={m.questionText} />
              </p>

              <div className="grid sm:grid-cols-2 gap-2 mb-3">
                {m.options.map((opt, idx) => {
                  const isCorrect = idx === m.correctIndex;
                  const isPicked = m.selectedIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`px-3 py-2 rounded-xl border text-xs sm:text-sm flex items-start gap-2 ${
                        isCorrect
                          ? 'border-[#10B981]/60 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-semibold'
                          : isPicked
                            ? 'border-rose-400/70 bg-rose-50/80 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                            : 'border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      ) : isPicked ? (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      ) : (
                        <span className="font-bold text-slate-400 shrink-0">{String.fromCharCode(65 + idx)}.</span>
                      )}
                      <span>
                        <MathText text={opt} />
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50/80 dark:bg-slate-900/50 rounded-xl px-3.5 py-2.5 border border-slate-200/60 dark:border-slate-700/60">
                <strong className="text-slate-900 dark:text-white">{t('Solution:', 'हल:')}</strong>{' '}
                <MathText text={m.explanation} />
              </p>

              {/* Personal error note */}
              <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
                {editingNoteId === m.id ? (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder={t('Write why you missed this (e.g., unit error, forgot exception)...', 'लिखें गलती क्यों हुई (जैसे सूत्र भूले, चिह्न गलत)...')}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSaveNote(m.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#4F46E5] text-white text-xs font-semibold cursor-pointer"
                      >
                        {t('Save', 'सहेजें')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingNoteId(null)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                      >
                        {t('Cancel', 'रद्द')}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoteId(m.id);
                      setNoteDraft(m.personalNote || '');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-[#4F46E5] cursor-pointer"
                  >
                    <NotebookPen className="w-3.5 h-3.5" />
                    {m.personalNote ? (
                      <span>
                        <strong>{t('My Note:', 'मेरा नोट:')}</strong> {m.personalNote}
                      </span>
                    ) : (
                      <span>{t('Add a personal takeaway note', 'अपना संक्षिप्त नोट जोड़ें')}</span>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
