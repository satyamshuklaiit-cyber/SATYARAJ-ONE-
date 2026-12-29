import React, { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  UniversalChapter,
  UniversalExamCategory,
} from '@/types/universalChapter';
import {
  generateUniversalChapterViaAi,
  saveUniversalChapterToFirestore,
} from '@/lib/universalChapterService';
import { RoutePath } from '@/types/platform';

const EXAMS: UniversalExamCategory[] = [
  'CBSE',
  'UPSC',
  'SSC',
  'JEE Main',
  'JEE Advanced',
  'NEET',
  'CUET',
];

export function AdminUniversalPage({
  adminEmail,
  onNavigate,
}: {
  adminEmail: string;
  onNavigate: (path: RoutePath, opts?: { universalChapterId?: string }) => void;
}) {
  const { t } = useLanguage();
  const [exam, setExam] = useState<UniversalExamCategory>('CBSE');
  const [stageOrClass, setStageOrClass] = useState('Class 12');
  const [subject, setSubject] = useState('Physics');
  const [chapterTitle, setChapterTitle] = useState('');
  const [chapterNumber, setChapterNumber] = useState(2);

  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedDocId, setSavedDocId] = useState('');
  const [draft, setDraft] = useState<UniversalChapter | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (chapterTitle.trim().length < 2) {
      setError('Please enter a chapter title.');
      return;
    }
    setGenerating(true);
    setError('');
    setSavedDocId('');
    try {
      const ch = await generateUniversalChapterViaAi({
        exam,
        stageOrClass: stageOrClass.trim() || 'Stage 1',
        subject: subject.trim(),
        chapterTitle: chapterTitle.trim(),
        chapterNumber,
      });
      setDraft(ch);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setError('');
    try {
      const docId = await saveUniversalChapterToFirestore(draft, adminEmail);
      setSavedDocId(docId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Generator Form Card */}
      <div className="glass-card p-6 sm:p-7">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
              {t('No-Code 7-Tab AI Chapter Studio', 'नो-कोड 7-टैब AI अध्याय स्टूडियो')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t(
                'Generate bilingual Overview, Mindmap, Smart Notes, Flashcards, PYQs, 15 MCQs & High-Yield prompts via Gemini, visually edit without JSON, and cache once to Firestore.',
                'जेमिनी द्वारा संपूर्ण द्विभाषी 7-टैब अध्याय बनाएँ, बिना JSON के संपादित करें और Firestore में सहेजें।',
              )}
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Exam
            </label>
            <select
              value={exam}
              onChange={(e) => setExam(e.target.value as UniversalExamCategory)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            >
              {EXAMS.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Class / Stage
            </label>
            <input
              type="text"
              value={stageOrClass}
              onChange={(e) => setStageOrClass(e.target.value)}
              placeholder="Class 12 / Prelims"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Physics / Polity"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Chapter No.
            </label>
            <input
              type="number"
              min={1}
              max={80}
              value={chapterNumber}
              onChange={(e) => setChapterNumber(Number(e.target.value) || 1)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-5 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={chapterTitle}
              onChange={(e) => setChapterTitle(e.target.value)}
              placeholder="Enter Chapter Name (e.g., Electrostatic Potential and Capacitance, Parliament of India...)"
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
            <button
              type="submit"
              disabled={generating}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 cursor-pointer"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
              {generating ? 'Generating 7 Tabs...' : 'Auto-Generate Complete Chapter via Gemini'}
            </button>
          </div>
        </form>

        {error && (
          <p className="mt-4 text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        {savedDocId && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              Saved & cached to Firestore ({savedDocId}) — zero repeated AI calls!
            </div>
            <button
              type="button"
              onClick={() => onNavigate('universal-chapter', { universalChapterId: savedDocId })}
              className="px-3.5 py-1.5 rounded-lg bg-[#10B981] text-white text-xs font-bold cursor-pointer"
            >
              Open Live Chapter →
            </button>
          </div>
        )}
      </div>

      {/* Visual No-Code Preview Editor */}
      {draft && (
        <div className="glass-card p-6 sm:p-7 space-y-6 animate-glass-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-700/70 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                Visual Preview Editor · No JSON Required
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {draft.exam} · {draft.subject} · Ch {draft.chapterNumber}
              </h3>
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 disabled:opacity-60 text-white text-sm font-bold shadow-md cursor-pointer"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? 'Saving to Firestore...' : 'Save & Cache to Firestore'}
            </button>
          </div>

          {/* Bilingual Title Editor */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Chapter Title (English)
              </label>
              <input
                type="text"
                value={draft.chapterTitle.en}
                onChange={(e) =>
                  setDraft({ ...draft, chapterTitle: { ...draft.chapterTitle, en: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Chapter Title (Hindi)
              </label>
              <input
                type="text"
                value={draft.chapterTitle.hi}
                onChange={(e) =>
                  setDraft({ ...draft, chapterTitle: { ...draft.chapterTitle, hi: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-hindi"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
            {[
              ['Concept Cards', draft.smartNotes.detailedCards.length],
              ['Mindmap Branches', draft.mindmap.branches.length],
              ['Flashcards', draft.flashcards.length],
              ['PYQs', draft.pyqs.length],
              ['Quiz MCQs', draft.quiz.length],
            ].map(([label, count]) => (
              <div key={String(label)} className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-3">
                <p className="text-xl font-extrabold text-[#4F46E5] dark:text-indigo-300 tabular-nums">{count}</p>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          {/* Visual Concept Cards Editor */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Smart Note Concept Cards ({draft.smartNotes.detailedCards.length})
            </h4>
            {draft.smartNotes.detailedCards.map((card, i) => (
              <div key={card.id} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2 bg-white/60 dark:bg-slate-900/40">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={card.heading.en}
                    onChange={(e) => {
                      const next = [...draft.smartNotes.detailedCards];
                      next[i] = { ...card, heading: { ...card.heading, en: e.target.value } };
                      setDraft({ ...draft, smartNotes: { ...draft.smartNotes, detailedCards: next } });
                    }}
                    className="flex-1 font-bold text-sm px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = draft.smartNotes.detailedCards.filter((_, idx) => idx !== i);
                      setDraft({ ...draft, smartNotes: { ...draft.smartNotes, detailedCards: next } });
                    }}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={card.body.en}
                  onChange={(e) => {
                    const next = [...draft.smartNotes.detailedCards];
                    next[i] = { ...card, body: { ...card.body, en: e.target.value } };
                    setDraft({ ...draft, smartNotes: { ...draft.smartNotes, detailedCards: next } });
                  }}
                  className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
