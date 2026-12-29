import { useState } from 'react';
import { CheckCircle2, Loader2, Plus, Save, Trash2, X } from 'lucide-react';
import { FactoryChapterContent } from '@/lib/cbseFactoryService';

type EditorTab = 'topics' | 'brief' | 'revision' | 'questions';

export function FactoryVisualEditor({
  chapterNumber,
  chapterTitle,
  subjectName,
  classLevel,
  initialStatus,
  initialContent,
  saving,
  onSave,
  onClose,
}: {
  chapterNumber: number;
  chapterTitle: string;
  subjectName: string;
  classLevel: number;
  initialStatus: 'pending' | 'live';
  initialContent: FactoryChapterContent;
  saving: boolean;
  onSave: (nextContent: FactoryChapterContent, nextStatus: 'pending' | 'live') => Promise<void>;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<EditorTab>('topics');
  const [status, setStatus] = useState<'pending' | 'live'>(initialStatus);
  const [draft, setDraft] = useState<FactoryChapterContent>(() =>
    JSON.parse(JSON.stringify(initialContent)),
  );

  const inputCls =
    'w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[#0C1322] dark:text-slate-100 focus:outline-none focus:border-[#1B4D89] dark:focus:border-[#E0B44A]';
  const labelCls = 'block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#0C1322] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#E0B44A]">
              Visual Text Editor · Class {classLevel} · {subjectName} · Chapter {chapterNumber}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold truncate">
              {chapterTitle}
            </h2>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'pending' | 'live')}
              className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/25 text-xs font-semibold text-white"
            >
              <option value="live" className="text-slate-900">Status: Live</option>
              <option value="pending" className="text-slate-900">Status: Pending</option>
            </select>
            <button
              type="button"
              disabled={saving}
              onClick={() => onSave(draft, status)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#E0B44A] text-[#0C1322] text-xs font-bold hover:bg-[#d1a236] disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
              aria-label="Close Visual Editor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="px-5 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 bg-slate-50 dark:bg-slate-950/50 shrink-0">
          {(
            [
              ['topics', `Topics (${draft.topics.length})`],
              ['brief', `Brief Notes (${draft.briefNotes.length})`],
              ['revision', '1-Page Revision Notes'],
              ['questions', 'Important Questions'],
            ] as Array<[EditorTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Scrollable Form Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB: TOPICS */}
          {tab === 'topics' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Edit every sub-topic covered inside this chapter in English and Hindi.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((d) => ({ ...d, topics: [...d.topics, { titleEn: '', titleHi: '' }] }))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1B4D89] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Topic
                </button>
              </div>
              {draft.topics.map((t, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <div className="md:col-span-5">
                    <label className={labelCls}>Topic {i + 1} (English)</label>
                    <input
                      type="text"
                      value={t.titleEn}
                      onChange={(e) => {
                        const next = [...draft.topics];
                        next[i] = { ...next[i], titleEn: e.target.value };
                        setDraft({ ...draft, topics: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div className="md:col-span-6">
                    <label className={labelCls}>Topic {i + 1} (हिन्दी)</label>
                    <input
                      type="text"
                      value={t.titleHi}
                      onChange={(e) => {
                        const next = [...draft.topics];
                        next[i] = { ...next[i], titleHi: e.target.value };
                        setDraft({ ...draft, topics: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((d) => ({ ...d, topics: d.topics.filter((_, idx) => idx !== i) }))
                      }
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg cursor-pointer"
                      aria-label="Remove topic"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: BRIEF NOTES */}
          {tab === 'brief' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Step-by-step simple explanations with daily life examples.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((d) => ({
                      ...d,
                      briefNotes: [
                        ...d.briefNotes,
                        {
                          headingEn: '',
                          headingHi: '',
                          explanationEn: '',
                          explanationHi: '',
                          dailyExampleEn: '',
                          dailyExampleHi: '',
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1B4D89] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Note Card
                </button>
              </div>
              {draft.briefNotes.map((bn, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#B88A24] dark:text-[#E0B44A]">
                      Note Card {i + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((d) => ({
                          ...d,
                          briefNotes: d.briefNotes.filter((_, idx) => idx !== i),
                        }))
                      }
                      className="text-xs text-red-500 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={labelCls}>Heading (English)</label>
                      <input
                        type="text"
                        value={bn.headingEn}
                        onChange={(e) => {
                          const next = [...draft.briefNotes];
                          next[i] = { ...next[i], headingEn: e.target.value };
                          setDraft({ ...draft, briefNotes: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Heading (हिन्दी)</label>
                      <input
                        type="text"
                        value={bn.headingHi}
                        onChange={(e) => {
                          const next = [...draft.briefNotes];
                          next[i] = { ...next[i], headingHi: e.target.value };
                          setDraft({ ...draft, briefNotes: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Easy Explanation (English)</label>
                      <textarea
                        rows={3}
                        value={bn.explanationEn}
                        onChange={(e) => {
                          const next = [...draft.briefNotes];
                          next[i] = { ...next[i], explanationEn: e.target.value };
                          setDraft({ ...draft, briefNotes: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Easy Explanation (हिन्दी)</label>
                      <textarea
                        rows={3}
                        value={bn.explanationHi}
                        onChange={(e) => {
                          const next = [...draft.briefNotes];
                          next[i] = { ...next[i], explanationHi: e.target.value };
                          setDraft({ ...draft, briefNotes: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Daily Life Example (English)</label>
                      <textarea
                        rows={2}
                        value={bn.dailyExampleEn}
                        onChange={(e) => {
                          const next = [...draft.briefNotes];
                          next[i] = { ...next[i], dailyExampleEn: e.target.value };
                          setDraft({ ...draft, briefNotes: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Daily Life Example (हिन्दी)</label>
                      <textarea
                        rows={2}
                        value={bn.dailyExampleHi}
                        onChange={(e) => {
                          const next = [...draft.briefNotes];
                          next[i] = { ...next[i], dailyExampleHi: e.target.value };
                          setDraft({ ...draft, briefNotes: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: 1-PAGE REVISION NOTES */}
          {tab === 'revision' && (
            <div className="space-y-6">
              {/* Definitions */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">Key Definitions</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        revisionNotes: {
                          ...d.revisionNotes,
                          definitions: [
                            ...d.revisionNotes.definitions,
                            { termEn: '', termHi: '', meaningEn: '', meaningHi: '' },
                          ],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Definition
                  </button>
                </div>
                {draft.revisionNotes.definitions.map((def, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Term (EN)"
                      value={def.termEn}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.definitions];
                        next[i] = { ...next[i], termEn: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, definitions: next } });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="शब्द (HI)"
                      value={def.termHi}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.definitions];
                        next[i] = { ...next[i], termHi: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, definitions: next } });
                      }}
                      className={inputCls}
                    />
                    <textarea
                      rows={2}
                      placeholder="Meaning (EN)"
                      value={def.meaningEn}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.definitions];
                        next[i] = { ...next[i], meaningEn: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, definitions: next } });
                      }}
                      className={inputCls}
                    />
                    <textarea
                      rows={2}
                      placeholder="अर्थ (HI)"
                      value={def.meaningHi}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.definitions];
                        next[i] = { ...next[i], meaningHi: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, definitions: next } });
                      }}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>

              {/* Formulas */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">Key Formulas / Rules</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        revisionNotes: {
                          ...d.revisionNotes,
                          formulas: [...d.revisionNotes.formulas, { labelEn: '', labelHi: '', expression: '' }],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Formula
                  </button>
                </div>
                {draft.revisionNotes.formulas.map((f, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      placeholder="Label (EN)"
                      value={f.labelEn}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.formulas];
                        next[i] = { ...next[i], labelEn: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, formulas: next } });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="नाम (HI)"
                      value={f.labelHi}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.formulas];
                        next[i] = { ...next[i], labelHi: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, formulas: next } });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="Expression / Formula"
                      value={f.expression}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.formulas];
                        next[i] = { ...next[i], expression: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, formulas: next } });
                      }}
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                ))}
              </div>

              {/* Important Dates & Facts */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">Important Dates &amp; Facts</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        revisionNotes: {
                          ...d.revisionNotes,
                          datesOrFacts: [...(d.revisionNotes.datesOrFacts || []), { factEn: '', factHi: '' }],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Date / Fact
                  </button>
                </div>
                {(draft.revisionNotes.datesOrFacts || []).map((df, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
                    <div className="md:col-span-5">
                      <input
                        type="text"
                        placeholder="Date or Key Fact (EN)"
                        value={df.factEn}
                        onChange={(e) => {
                          const next = [...(draft.revisionNotes.datesOrFacts || [])];
                          next[i] = { ...next[i], factEn: e.target.value };
                          setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, datesOrFacts: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="md:col-span-6">
                      <input
                        type="text"
                        placeholder="तिथि या मुख्य तथ्य (HI)"
                        value={df.factHi}
                        onChange={(e) => {
                          const next = [...(draft.revisionNotes.datesOrFacts || [])];
                          next[i] = { ...next[i], factHi: e.target.value };
                          setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, datesOrFacts: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((d) => ({
                            ...d,
                            revisionNotes: {
                              ...d.revisionNotes,
                              datesOrFacts: (d.revisionNotes.datesOrFacts || []).filter((_, idx) => idx !== i),
                            },
                          }))
                        }
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg cursor-pointer"
                        aria-label="Remove fact"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Exam Traps */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">Exam Traps</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        revisionNotes: {
                          ...d.revisionNotes,
                          examTraps: [...d.revisionNotes.examTraps, { trapEn: '', trapHi: '', fixEn: '', fixHi: '' }],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Exam Trap
                  </button>
                </div>
                {draft.revisionNotes.examTraps.map((tr, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/40 dark:bg-amber-950/20 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Common Trap (EN)"
                      value={tr.trapEn}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.examTraps];
                        next[i] = { ...next[i], trapEn: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, examTraps: next } });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="सामान्य गलती (HI)"
                      value={tr.trapHi}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.examTraps];
                        next[i] = { ...next[i], trapHi: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, examTraps: next } });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="Correct Fix (EN)"
                      value={tr.fixEn}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.examTraps];
                        next[i] = { ...next[i], fixEn: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, examTraps: next } });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="सही उत्तर/नियम (HI)"
                      value={tr.fixHi}
                      onChange={(e) => {
                        const next = [...draft.revisionNotes.examTraps];
                        next[i] = { ...next[i], fixHi: e.target.value };
                        setDraft({ ...draft, revisionNotes: { ...draft.revisionNotes, examTraps: next } });
                      }}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: IMPORTANT QUESTIONS */}
          {tab === 'questions' && (
            <div className="space-y-6">
              {/* MCQs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
                    MCQs ({draft.importantQuestions.mcqs.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        importantQuestions: {
                          ...d.importantQuestions,
                          mcqs: [
                            ...d.importantQuestions.mcqs,
                            {
                              questionEn: '',
                              questionHi: '',
                              optionsEn: ['', '', '', ''],
                              optionsHi: ['', '', '', ''],
                              answerEn: '',
                              answerHi: '',
                              explanationEn: '',
                              explanationHi: '',
                            },
                          ],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add MCQ
                  </button>
                </div>
                {draft.importantQuestions.mcqs.map((m, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelCls}>Question {i + 1} (EN)</label>
                        <textarea
                          rows={2}
                          value={m.questionEn}
                          onChange={(e) => {
                            const next = [...draft.importantQuestions.mcqs];
                            next[i] = { ...next[i], questionEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>प्रश्न {i + 1} (HI)</label>
                        <textarea
                          rows={2}
                          value={m.questionHi}
                          onChange={(e) => {
                            const next = [...draft.importantQuestions.mcqs];
                            next[i] = { ...next[i], questionHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Options (EN · A to D)</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[0, 1, 2, 3].map((oi) => (
                            <input
                              key={oi}
                              type="text"
                              placeholder={`Option ${String.fromCharCode(65 + oi)} (EN)`}
                              value={m.optionsEn?.[oi] || ''}
                              onChange={(e) => {
                                const next = [...draft.importantQuestions.mcqs];
                                const opts = [...(next[i].optionsEn || ['', '', '', ''])];
                                opts[oi] = e.target.value;
                                next[i] = { ...next[i], optionsEn: opts };
                                setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                              }}
                              className={inputCls}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>विकल्प (HI · A से D)</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[0, 1, 2, 3].map((oi) => (
                            <input
                              key={oi}
                              type="text"
                              placeholder={`विकल्प ${String.fromCharCode(65 + oi)} (HI)`}
                              value={m.optionsHi?.[oi] || ''}
                              onChange={(e) => {
                                const next = [...draft.importantQuestions.mcqs];
                                const opts = [...(next[i].optionsHi || ['', '', '', ''])];
                                opts[oi] = e.target.value;
                                next[i] = { ...next[i], optionsHi: opts };
                                setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                              }}
                              className={inputCls}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Correct Answer (EN)</label>
                        <input
                          type="text"
                          value={m.answerEn}
                          onChange={(e) => {
                            const next = [...draft.importantQuestions.mcqs];
                            next[i] = { ...next[i], answerEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>सही उत्तर (HI)</label>
                        <input
                          type="text"
                          value={m.answerHi}
                          onChange={(e) => {
                            const next = [...draft.importantQuestions.mcqs];
                            next[i] = { ...next[i], answerHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Explanation (EN)</label>
                        <textarea
                          rows={2}
                          value={m.explanationEn}
                          onChange={(e) => {
                            const next = [...draft.importantQuestions.mcqs];
                            next[i] = { ...next[i], explanationEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>व्याख्या (HI)</label>
                        <textarea
                          rows={2}
                          value={m.explanationHi}
                          onChange={(e) => {
                            const next = [...draft.importantQuestions.mcqs];
                            next[i] = { ...next[i], explanationHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, mcqs: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Assertion-Reason Questions */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
                    Assertion–Reason ({(draft.importantQuestions.assertionReason || []).length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        importantQuestions: {
                          ...d.importantQuestions,
                          assertionReason: [
                            ...(d.importantQuestions.assertionReason || []),
                            {
                              assertionEn: '',
                              assertionHi: '',
                              reasonEn: '',
                              reasonHi: '',
                              answerEn: '',
                              answerHi: '',
                              explanationEn: '',
                              explanationHi: '',
                            },
                          ],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Assertion–Reason
                  </button>
                </div>
                {(draft.importantQuestions.assertionReason || []).map((ar, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#B88A24] dark:text-[#E0B44A]">
                        Assertion–Reason {i + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((d) => ({
                            ...d,
                            importantQuestions: {
                              ...d.importantQuestions,
                              assertionReason: (d.importantQuestions.assertionReason || []).filter((_, idx) => idx !== i),
                            },
                          }))
                        }
                        className="text-xs text-red-500 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelCls}>Assertion (EN)</label>
                        <textarea
                          rows={2}
                          value={ar.assertionEn}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], assertionEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>कथन (HI)</label>
                        <textarea
                          rows={2}
                          value={ar.assertionHi}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], assertionHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Reason (EN)</label>
                        <textarea
                          rows={2}
                          value={ar.reasonEn}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], reasonEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>कारण (HI)</label>
                        <textarea
                          rows={2}
                          value={ar.reasonHi}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], reasonHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Answer (EN)</label>
                        <input
                          type="text"
                          value={ar.answerEn}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], answerEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>उत्तर (HI)</label>
                        <input
                          type="text"
                          value={ar.answerHi}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], answerHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Explanation (EN)</label>
                        <textarea
                          rows={2}
                          value={ar.explanationEn}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], explanationEn: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>व्याख्या (HI)</label>
                        <textarea
                          rows={2}
                          value={ar.explanationHi}
                          onChange={(e) => {
                            const next = [...(draft.importantQuestions.assertionReason || [])];
                            next[i] = { ...next[i], explanationHi: e.target.value };
                            setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, assertionReason: next } });
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Short Answers */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
                    Short Answers 2–3 Marks ({draft.importantQuestions.shortAnswers.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        importantQuestions: {
                          ...d.importantQuestions,
                          shortAnswers: [
                            ...d.importantQuestions.shortAnswers,
                            { marks: 3, questionEn: '', questionHi: '', answerEn: '', answerHi: '' },
                          ],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Short Answer
                  </button>
                </div>
                {draft.importantQuestions.shortAnswers.map((qa, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    <div>
                      <label className={labelCls}>Question (EN · {qa.marks}M)</label>
                      <textarea
                        rows={2}
                        value={qa.questionEn}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.shortAnswers];
                          next[i] = { ...next[i], questionEn: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, shortAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>प्रश्न (HI · {qa.marks}M)</label>
                      <textarea
                        rows={2}
                        value={qa.questionHi}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.shortAnswers];
                          next[i] = { ...next[i], questionHi: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, shortAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Model Answer (EN)</label>
                      <textarea
                        rows={3}
                        value={qa.answerEn}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.shortAnswers];
                          next[i] = { ...next[i], answerEn: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, shortAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>आदर्श उत्तर (HI)</label>
                      <textarea
                        rows={3}
                        value={qa.answerHi}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.shortAnswers];
                          next[i] = { ...next[i], answerHi: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, shortAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Long Answers */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0C1322] dark:text-white">
                    Long Answers 5 Marks ({draft.importantQuestions.longAnswers.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        importantQuestions: {
                          ...d.importantQuestions,
                          longAnswers: [
                            ...d.importantQuestions.longAnswers,
                            { marks: 5, questionEn: '', questionHi: '', answerEn: '', answerHi: '' },
                          ],
                        },
                      }))
                    }
                    className="text-xs font-semibold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                  >
                    + Add Long Answer
                  </button>
                </div>
                {draft.importantQuestions.longAnswers.map((qa, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    <div>
                      <label className={labelCls}>Question (EN · 5M)</label>
                      <textarea
                        rows={2}
                        value={qa.questionEn}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.longAnswers];
                          next[i] = { ...next[i], questionEn: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, longAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>प्रश्न (HI · 5M)</label>
                      <textarea
                        rows={2}
                        value={qa.questionHi}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.longAnswers];
                          next[i] = { ...next[i], questionHi: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, longAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Model Answer (EN)</label>
                      <textarea
                        rows={4}
                        value={qa.answerEn}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.longAnswers];
                          next[i] = { ...next[i], answerEn: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, longAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>आदर्श उत्तर (HI)</label>
                      <textarea
                        rows={4}
                        value={qa.answerHi}
                        onChange={(e) => {
                          const next = [...draft.importantQuestions.longAnswers];
                          next[i] = { ...next[i], answerHi: e.target.value };
                          setDraft({ ...draft, importantQuestions: { ...draft.importantQuestions, longAnswers: next } });
                        }}
                        className={inputCls}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            All edits save directly into Firestore <code className="font-mono">cbse_chapters</code>.
          </span>
          <button type="button" onClick={onClose} className="font-semibold hover:text-[#0C1322] dark:hover:text-white cursor-pointer">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
