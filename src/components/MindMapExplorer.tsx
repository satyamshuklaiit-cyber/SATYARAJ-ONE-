import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { MindMapData, countMindMapWords } from '@/types/platform';

export function MindMapExplorer({ data }: { data: MindMapData }) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(data.branches[0]?.id || '');
  const [selectedChildId, setSelectedChildId] = useState<string>(
    data.branches[0]?.children[0]?.id || '',
  );
  const [showAllExpanded, setShowAllExpanded] = useState(false);

  const activeBranch = data.branches.find((b) => b.id === selectedBranchId) || data.branches[0];
  const activeChild =
    activeBranch?.children.find((c) => c.id === selectedChildId) || activeBranch?.children[0];
  const totalWords = countMindMapWords(data);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 tabular-nums">
            Interactive Hierarchy · {data.branches.length} Major Branches · {totalWords} Words
          </p>
          <h3 className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white">
            {data.centralTitle}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl leading-relaxed">
            {data.overview}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAllExpanded((v) => !v)}
          className="px-3.5 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-lg text-[#0C1322] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showAllExpanded ? 'Interactive Focus View' : 'Expand All Panels'}
        </button>
      </div>

      {!showAllExpanded ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Column 1: Major Branches */}
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 pb-1">
              Primary Branches
            </p>
            {data.branches.map((branch) => {
              const active = branch.id === activeBranch?.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => {
                    setSelectedBranchId(branch.id);
                    setSelectedChildId(branch.children[0]?.id || '');
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0C1322] dark:bg-[#1B4D89] border-[#0C1322] dark:border-[#1B4D89] text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0C1322] dark:text-slate-100 hover:border-[#1B4D89]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm">{branch.title}</span>
                    <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
                  </div>
                  <p
                    className={`text-xs mt-1.5 leading-relaxed ${
                      active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {branch.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Column 2 & 3: Sub-nodes + Explanatory Panel */}
          <div className="lg:col-span-8 space-y-5">
            {activeBranch && (
              <>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Sub-Nodes inside {activeBranch.title}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeBranch.children.map((node) => {
                      const active = node.id === activeChild?.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedChildId(node.id)}
                          className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1B4D89]/8 dark:bg-[#E0B44A]/15 border-[#1B4D89] dark:border-[#E0B44A] text-[#0C1322] dark:text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                          }`}
                        >
                          <p className="text-sm font-semibold">{node.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeChild && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                    <div>
                      <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium mb-1">
                        {activeBranch.title} · Selected Concept Node
                      </p>
                      <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                        {activeChild.label}
                      </h4>
                    </div>
                    <p className="text-[15px] leading-7 text-slate-700 dark:text-slate-200">
                      {activeChild.explanation}
                    </p>
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                      <p className="text-xs font-semibold text-[#1B4D89] dark:text-[#93C5FD] mb-1">
                        Examination Focus Tip
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {activeChild.examTip}
                      </p>
                    </div>
                  </div>
                )}

                {/* Visual radial overview SVG */}
                <div className="bg-[#F8F9FB] dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Branch connection diagram">
                    <line x1="150" y1="110" x2="310" y2="110" stroke="#1B4D89" strokeWidth="2" />
                    {activeBranch.children.map((child, idx) => {
                      const cy = 42 + idx * 68;
                      const isSel = child.id === activeChild?.id;
                      return (
                        <g key={child.id}>
                          <path
                            d={`M 450 110 C 495 110, 495 ${cy}, 535 ${cy}`}
                            fill="none"
                            stroke={isSel ? '#B88A24' : '#94A3B8'}
                            strokeWidth={isSel ? '2.5' : '1.5'}
                          />
                          <rect
                            x="535"
                            y={cy - 20}
                            width="210"
                            height="40"
                            rx="8"
                            fill={isSel ? '#0C1322' : '#FFFFFF'}
                            stroke={isSel ? '#B88A24' : '#CBD5E1'}
                            strokeWidth="1.5"
                          />
                          <text
                            x="640"
                            y={cy + 4}
                            textAnchor="middle"
                            fontSize="11.5"
                            fontWeight="600"
                            fill={isSel ? '#FFFFFF' : '#0C1322'}
                          >
                            {child.label.length > 26 ? `${child.label.slice(0, 25)}…` : child.label}
                          </text>
                        </g>
                      );
                    })}
                    <rect x="14" y="82" width="140" height="56" rx="10" fill="#0C1322" />
                    <text x="84" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E0B44A">
                      CENTRAL TOPIC
                    </text>
                    <text x="84" y="124" textAnchor="middle" fontSize="10.5" fill="#F8FAFC">
                      {data.centralTitle.slice(0, 18)}…
                    </text>
                    <rect x="306" y="80" width="146" height="60" rx="10" fill="#1B4D89" />
                    <text x="379" y="114" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
                      {activeBranch.title.slice(0, 22)}
                    </text>
                  </svg>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {data.branches.map((branch) => (
            <section
              key={branch.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6"
            >
              <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
                {branch.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-5">
                {branch.summary}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {branch.children.map((node) => (
                  <div
                    key={node.id}
                    className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <h5 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
                      {node.label}
                    </h5>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {node.explanation}
                    </p>
                    <p className="text-xs text-[#1B4D89] dark:text-[#E0B44A] pt-1">
                      Tip: {node.examTip}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
