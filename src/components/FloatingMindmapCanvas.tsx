import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Maximize2,
  Minimize2,
  Printer,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { UniversalMindMapNode } from '@/types/universalChapter';
import { AppLang } from '@/contexts/LanguageContext';

export function FloatingMindmapCanvas({
  rootLabel,
  branches,
  lang,
  onPrint,
}: {
  rootLabel: string;
  branches: UniversalMindMapNode[];
  lang: AppLang;
  onPrint?: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; baseX: number; baseY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  const toggleNode = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: pan.x,
      baseY: pan.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.baseX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.baseY + (e.clientY - dragRef.current.startY),
    });
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  const wrapperClass = fullscreen
    ? 'fixed inset-4 z-50 flex flex-col glass-card overflow-hidden shadow-2xl'
    : 'relative rounded-2xl border border-slate-200/70 dark:border-slate-700/70 overflow-hidden shadow-lg';

  return (
    <div className={wrapperClass}>
      {/* Floating Control Pill */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2 py-1.5 rounded-full glass-dock">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
          className="p-1.5 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          aria-label="Zoom out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200 px-1 tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.65, Number((z + 0.15).toFixed(2))))}
          className="p-1.5 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          aria-label="Zoom in"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={resetView}
          className="p-1.5 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          aria-label="Reset zoom"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        {onPrint && (
          <button
            type="button"
            onClick={onPrint}
            className="p-1.5 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            aria-label="Print mindmap"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setFullscreen((v) => !v)}
          className="p-1.5 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-[#4F46E5] dark:text-indigo-300 cursor-pointer"
          aria-label="Toggle fullscreen"
        >
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Hint Badge */}
      <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full glass-dock text-[11px] font-medium text-slate-600 dark:text-slate-300 pointer-events-none">
        {lang === 'hi' ? 'ड्रैग करें · शाखा दबाएँ' : 'Drag canvas · Tap nodes to collapse'}
      </div>

      {/* Dot-Grid Pan/Zoom Canvas */}
      <div
        className={`dot-grid-canvas overflow-auto cursor-grab active:cursor-grabbing ${
          fullscreen ? 'flex-1 min-h-0' : 'min-h-[420px] sm:min-h-[460px]'
        } p-6 pt-14`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <div
          className="transition-transform duration-150 ease-out origin-top-left inline-flex flex-col lg:flex-row items-center gap-8 min-w-max mx-auto"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* Central Root Node */}
          <div className="px-6 py-4 rounded-2xl bg-[#4F46E5] text-white shadow-xl shadow-indigo-500/25 border border-indigo-400/40 text-center max-w-[220px] shrink-0">
            <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-indigo-200 mb-1">
              {lang === 'hi' ? 'केंद्रीय विषय' : 'CENTRAL TOPIC'}
            </p>
            <p className="text-base font-bold leading-snug">{rootLabel}</p>
          </div>

          {/* Connecting Spine & Branch Tree */}
          <div className="flex flex-col gap-4 relative lg:pl-8 lg:border-l-2 lg:border-indigo-300/60 dark:lg:border-indigo-700/60">
            {branches.map((branch) => {
              const isCollapsed = Boolean(collapsed[branch.id]);
              const accent = branch.color || '#4F46E5';
              return (
                <div key={branch.id} className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {/* Horizontal connector dot */}
                  <div className="hidden lg:flex items-center -ml-8 shrink-0">
                    <span className="w-6 h-0.5" style={{ backgroundColor: accent }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
                  </div>

                  {/* Main Branch Button */}
                  <button
                    type="button"
                    onClick={() => toggleNode(branch.id)}
                    className="px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:-translate-y-0.5 transition-all inline-flex items-center justify-between gap-2 min-w-[190px] cursor-pointer"
                    style={{ backgroundColor: accent }}
                  >
                    <span>{lang === 'hi' ? branch.label.hi : branch.label.en}</span>
                    {isCollapsed ? (
                      <ChevronRight className="w-4 h-4 opacity-90 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 opacity-90 shrink-0" />
                    )}
                  </button>

                  {/* Animated Sub-Nodes */}
                  {!isCollapsed && branch.children && branch.children.length > 0 && (
                    <div className="flex flex-wrap gap-2 pl-3 sm:pl-2 sm:border-l-2 border-slate-300/70 dark:border-slate-700 animate-glass-in">
                      {branch.children.map((leaf) => (
                        <div
                          key={leaf.id}
                          className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-800/90 border text-xs font-semibold text-slate-800 dark:text-slate-100 shadow-sm"
                          style={{ borderColor: `${accent}66` }}
                        >
                          {lang === 'hi' ? leaf.label.hi : leaf.label.en}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
