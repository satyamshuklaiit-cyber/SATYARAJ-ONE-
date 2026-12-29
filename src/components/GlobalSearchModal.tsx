import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Compass, FileText, Search, X } from 'lucide-react';
import { getAllSubjects } from '@/data/cbseSyllabus';
import { ExamPortalId, RouteState } from '@/types/platform';

interface SearchEntry {
  id: string;
  category: 'Exam Portal' | 'CBSE Subject' | 'Chapter' | 'Topic' | 'Study Tool';
  title: string;
  subtitle: string;
  route: RouteState;
}

const PORTAL_ENTRIES: SearchEntry[] = [
  { id: 'p-cbse', category: 'Exam Portal', title: 'CBSE Class 1–12 Portal', subtitle: 'School learning, NCERT notes, streams & sample papers', route: { page: 'portal', portalId: 'cbse' } },
  { id: 'p-upsc', category: 'Exam Portal', title: 'UPSC Civil Services (CSE)', subtitle: 'GS I–IV, Prelims, Mains, Optional, Essay & Current Affairs', route: { page: 'portal', portalId: 'upsc' } },
  { id: 'p-jee', category: 'Exam Portal', title: 'JEE Main & Advanced', subtitle: 'Physics, Chemistry, Mathematics, formulas & numericals', route: { page: 'portal', portalId: 'jee' } },
  { id: 'p-neet', category: 'Exam Portal', title: 'NEET UG Medical', subtitle: 'Biology (Botany & Zoology), Physics, Chemistry & NCERT MCQs', route: { page: 'portal', portalId: 'neet' } },
  { id: 'p-ssc', category: 'Exam Portal', title: 'SSC CGL, CHSL, MTS & GD', subtitle: 'Quantitative Aptitude, Reasoning, English & General Awareness', route: { page: 'portal', portalId: 'ssc' } },
  { id: 'p-cuet', category: 'Exam Portal', title: 'CUET UG University Entrance', subtitle: 'Domain subjects, languages & general test preparation', route: { page: 'portal', portalId: 'cuet' } },
  { id: 'p-clat', category: 'Exam Portal', title: 'CLAT UG Law Entrance', subtitle: 'Legal reasoning, comprehension, current affairs & quantitative', route: { page: 'portal', portalId: 'clat' } },
  { id: 't-lib', category: 'Study Tool', title: 'Digital Study Material Library', subtitle: 'Filter notes, NCERT solutions, formula sheets & mock papers', route: { page: 'library' } },
  { id: 't-hub', category: 'Study Tool', title: 'CBSE 3-Tap Study Hub', subtitle: 'Mobile-first Class → Subject → Chapter workspace', route: { page: 'cbse-hub' } },
  { id: 't-ncert', category: 'Study Tool', title: 'NCERT Mastery (Classes 6–12)', subtitle: 'Bilingual notes with Exam Trap alerts & A–R practice', route: { page: 'ncert' } },
  { id: 't-tests', category: 'Study Tool', title: 'Mock Test Centre (5–120 Min)', subtitle: 'Timed tests with scoring, review palette & explanations', route: { page: 'tests' } },
  { id: 't-mega', category: 'Study Tool', title: 'Sunday All-India Mega Mock', subtitle: 'Live schedule, AIR rank & question accuracy scorecard', route: { page: 'mega-mock' } },
  { id: 't-ca', category: 'Study Tool', title: 'India Current Affairs', subtitle: 'Polity, Economy, Science & Tech, Environment & IR updates', route: { page: 'current-affairs' } },
  { id: 't-track', category: 'Study Tool', title: 'Exam Tracker & Target Calculator', subtitle: 'Countdowns & percentile-to-college estimator', route: { page: 'tracker' } },
];

export function GlobalSearchModal({
  open,
  initialQuery = '',
  onClose,
  navigate,
}: {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
  navigate: (next: RouteState) => void;
}) {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery, open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const index = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [...PORTAL_ENTRIES];
    for (const s of getAllSubjects()) {
      const cls = s.classLevels[0] || 12;
      items.push({
        id: `sub-${s.id}`,
        category: 'CBSE Subject',
        title: `${s.name} (Class ${s.classLevels.join(', ')})`,
        subtitle: `Code ${s.code} · ${s.category} · ${s.chapters.length} chapters`,
        route: { page: 'subject', classLevel: cls, subjectId: s.id },
      });
      for (const ch of s.chapters) {
        items.push({
          id: `ch-${ch.id}`,
          category: 'Chapter',
          title: `Ch ${ch.number}: ${ch.title}`,
          subtitle: `Class ${ch.classLevel} · ${s.name}`,
          route: { page: 'subject', classLevel: ch.classLevel, subjectId: s.id, chapterId: ch.id },
        });
        for (const tp of ch.topics) {
          items.push({
            id: `tp-${tp.id}`,
            category: 'Topic',
            title: tp.title,
            subtitle: `Class ${tp.classLevel} · ${s.name} · Ch ${ch.number}`,
            route: { page: 'topic', classLevel: tp.classLevel, subjectId: s.id, chapterId: ch.id, topicId: tp.id },
          });
        }
      }
    }
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PORTAL_ENTRIES.slice(0, 8);
    const terms = q.split(/\s+/).filter(Boolean);
    return index
      .filter((entry) => {
        const hay = `${entry.title} ${entry.subtitle} ${entry.category}`.toLowerCase();
        return terms.every((term) => hay.includes(term));
      })
      .slice(0, 18);
  }, [index, query]);

  if (!open) return null;

  const quickPortals: Array<{ id: ExamPortalId; label: string }> = [
    { id: 'cbse', label: 'CBSE' },
    { id: 'jee', label: 'JEE Main' },
    { id: 'neet', label: 'NEET' },
    { id: 'upsc', label: 'UPSC' },
    { id: 'ssc', label: 'SSC' },
    { id: 'cuet', label: 'CUET' },
    { id: 'clat', label: 'CLAT' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0C1322]/60 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search SatyaRaj ONE"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your exam, class, subject, chapter or study material..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#0C1322] dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-slate-500 hover:text-[#0C1322] dark:hover:text-white cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 sm:px-5 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Exam Portals:</span>
          {quickPortals.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                onClose();
                navigate({ page: 'portal', portalId: p.id });
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0C1322] dark:text-slate-200 font-medium hover:border-[#1B4D89] dark:hover:border-[#D96B1C] cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {results.map((entry) => {
            const Icon =
              entry.category === 'Exam Portal'
                ? Compass
                : entry.category === 'Study Tool'
                  ? FileText
                  : BookOpen;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  onClose();
                  navigate(entry.route);
                }}
                className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-3.5 transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4 text-[#1B4D89] dark:text-[#E0B44A] shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#0C1322] dark:text-white truncate">
                    {entry.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {entry.category} · {entry.subtitle}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}

          {results.length === 0 && (
            <div className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching exams, subjects, or chapters found for “{query}”. Try searching for Physics, Class 10, UPSC, NEET, or SSC.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
