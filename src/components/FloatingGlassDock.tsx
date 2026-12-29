import React, { useEffect, useState } from 'react';
import { AlertTriangle, BookOpen, ClipboardCheck, Home } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getMistakeBank } from '@/lib/studyProgressStore';
import { RoutePath } from '@/types/platform';

export function FloatingGlassDock({
  activeRoute,
  onNavigate,
}: {
  activeRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
}) {
  const { t } = useLanguage();
  const [pendingMistakes, setPendingMistakes] = useState(
    () => getMistakeBank().filter((m) => !m.resolved).length,
  );

  useEffect(() => {
    const sync = () =>
      setPendingMistakes(getMistakeBank().filter((m) => !m.resolved).length);
    window.addEventListener('sr1:mistakes-updated', sync);
    return () => window.removeEventListener('sr1:mistakes-updated', sync);
  }, []);

  const items: Array<{
    id: RoutePath;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    badge?: number;
  }> = [
    {
      id: 'home',
      label: t('Home', 'होम'),
      icon: <Home className="w-4 h-4" />,
      active: activeRoute === 'home',
    },
    {
      id: 'universal-chapter',
      label: t('7-Tab Notes', 'अध्याय'),
      icon: <BookOpen className="w-4 h-4" />,
      active: activeRoute === 'universal-chapter' || activeRoute === 'cbse' || activeRoute === 'exams',
    },
    {
      id: 'tests',
      label: t('CBT Tests', 'टेस्ट'),
      icon: <ClipboardCheck className="w-4 h-4" />,
      active: activeRoute === 'tests',
    },
    {
      id: 'mistake-bank',
      label: t('Mistakes', 'गलतियाँ'),
      icon: <AlertTriangle className="w-4 h-4" />,
      active: activeRoute === 'mistake-bank',
      badge: pendingMistakes > 0 ? pendingMistakes : undefined,
    },
  ];

  return (
    <nav
      aria-label="Primary quick navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 no-print"
    >
      <div className="glass-dock rounded-full px-2 py-1.5 flex items-center gap-1 shadow-xl">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`relative flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
              item.active
                ? 'bg-[#4F46E5] text-white shadow-md shadow-indigo-500/30 -translate-y-0.5'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 hover:-translate-y-0.5'
            }`}
          >
            {item.icon}
            <span className="hidden xs:inline sm:inline">{item.label}</span>
            {item.badge !== undefined && (
              <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {item.badge > 99 ? '99+' : item.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
