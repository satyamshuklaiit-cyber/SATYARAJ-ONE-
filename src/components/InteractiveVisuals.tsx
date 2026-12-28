import { useState } from 'react';
import { TopicDefinition } from '@/types/platform';

function ElectrostaticsSim() {
  const [q1, setQ1] = useState(4);
  const [q2, setQ2] = useState(6);
  const [dist, setDist] = useState(0.5);
  const k = 8.988e9;
  const forceN = (k * Math.abs(q1 * 1e-6) * Math.abs(q2 * 1e-6)) / (dist * dist);
  const flux = (q1 * 1e-6) / 8.854e-12;
  const attractive = q1 * q2 < 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between">
        <div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            F = (1 / 4πε₀) · |q₁q₂| / r² · Φ = q₁ / ε₀
          </p>
          <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white mt-1">
            Coulomb Force &amp; Gaussian Surface Simulation
          </h4>
        </div>
        <svg viewBox="0 0 640 240" className="w-full h-auto my-4" role="img" aria-label="Coulomb force between charges">
          <circle cx={200 - dist * 60} cy="120" r="68" fill="none" stroke="#B88A24" strokeDasharray="6 4" strokeWidth="1.5" />
          <text x={200 - dist * 60} y="44" textAnchor="middle" fontSize="11" fill="#B88A24" fontWeight="600">
            Gaussian Surface (q₁)
          </text>
          <line
            x1={200 - dist * 60}
            y1="120"
            x2={440 + dist * 60}
            y2="120"
            stroke={attractive ? '#059669' : '#DC2626'}
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <circle cx={200 - dist * 60} cy="120" r="24" fill={q1 >= 0 ? '#1B4D89' : '#DC2626'} />
          <text x={200 - dist * 60} y="124" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="700">
            {q1 >= 0 ? `+${q1}μC` : `${q1}μC`}
          </text>
          <circle cx={440 + dist * 60} cy="120" r="24" fill={q2 >= 0 ? '#1B4D89' : '#DC2626'} />
          <text x={440 + dist * 60} y="124" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="700">
            {q2 >= 0 ? `+${q2}μC` : `${q2}μC`}
          </text>
          <text x="320" y="106" textAnchor="middle" fontSize="12" fontWeight="600" fill={attractive ? '#059669' : '#DC2626'}>
            {attractive ? 'ATTRACTIVE FORCE' : 'REPULSIVE FORCE'} · {forceN.toFixed(2)} N
          </text>
          <text x="320" y="146" textAnchor="middle" fontSize="11" fill="#64748B">
            r = {dist.toFixed(2)} m
          </text>
        </svg>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 font-mono tabular-nums">
          <div>
            <p className="text-xs text-slate-500">Force Magnitude</p>
            <p className="text-lg font-semibold text-[#0C1322] dark:text-white">{forceN.toFixed(3)} N</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Gaussian Flux (q₁)</p>
            <p className="text-lg font-semibold text-[#0C1322] dark:text-white">{(flux / 1e5).toFixed(2)}×10⁵ V·m</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Interaction</p>
            <p className={`text-sm font-semibold mt-1 ${attractive ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
              {attractive ? 'Unlike — Attract' : 'Like — Repel'}
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <h5 className="font-sans text-sm font-bold text-[#0C1322] dark:text-white">
          Simulation Controls
        </h5>
        <label className="block space-y-2 text-sm">
          <span className="flex justify-between tabular-nums">
            <span className="text-slate-600 dark:text-slate-300">Charge q₁</span>
            <span className="font-mono font-semibold">{q1 > 0 ? `+${q1}` : q1} μC</span>
          </span>
          <input type="range" min={-10} max={10} step={1} value={q1} onChange={(e) => setQ1(Number(e.target.value) || 1)} className="w-full accent-[#1B4D89]" />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="flex justify-between tabular-nums">
            <span className="text-slate-600 dark:text-slate-300">Charge q₂</span>
            <span className="font-mono font-semibold">{q2 > 0 ? `+${q2}` : q2} μC</span>
          </span>
          <input type="range" min={-10} max={10} step={1} value={q2} onChange={(e) => setQ2(Number(e.target.value) || 1)} className="w-full accent-[#1B4D89]" />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="flex justify-between tabular-nums">
            <span className="text-slate-600 dark:text-slate-300">Separation r</span>
            <span className="font-mono font-semibold">{dist.toFixed(2)} m</span>
          </span>
          <input type="range" min={0.2} max={1.5} step={0.05} value={dist} onChange={(e) => setDist(Number(e.target.value))} className="w-full accent-[#B88A24]" />
        </label>
        <button
          type="button"
          onClick={() => {
            setQ1(4);
            setQ2(6);
            setDist(0.5);
          }}
          className="w-full py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          Reset Parameters
        </button>
      </div>
    </div>
  );
}

function ModuloClockSim() {
  const [a, setA] = useState(29);
  const [m, setM] = useState(12);
  const rem = ((a % m) + m) % m;
  const cx = 140;
  const cy = 140;
  const r = 98;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center justify-center">
        <svg viewBox="0 0 280 280" className="w-full max-w-[280px] h-auto" role="img" aria-label="Modulo arithmetic clock">
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {Array.from({ length: m }, (_, i) => {
            const angle = (i / m) * Math.PI * 2 - Math.PI / 2;
            const tx = cx + Math.cos(angle) * (r - 18);
            const ty = cy + Math.sin(angle) * (r - 18);
            const active = i === rem;
            return (
              <g key={i}>
                {active && (
                  <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#B88A24" strokeWidth="3" strokeLinecap="round" />
                )}
                <circle cx={tx} cy={ty} r={active ? 15 : 11} fill={active ? '#0C1322' : 'transparent'} />
                <text x={tx} y={ty + 4} textAnchor="middle" fontSize="11" fontWeight={active ? '700' : '500'} fill={active ? '#E0B44A' : '#334155'}>
                  {i}
                </text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="5" fill="#1B4D89" />
        </svg>
      </div>
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
          Modulo Congruence Calculator
        </h4>
        <label className="block space-y-1.5 text-sm">
          <span className="text-slate-600 dark:text-slate-300">Integer a</span>
          <input
            type="number"
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-transparent rounded-lg font-mono tabular-nums"
          />
        </label>
        <label className="block space-y-1.5 text-sm">
          <span className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-300">Modulus m</span>
            <span className="font-mono font-semibold">{m}</span>
          </span>
          <input type="range" min={2} max={16} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-[#1B4D89]" />
        </label>
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 font-mono space-y-1">
          <p className="text-xs text-slate-500">Least Non-Negative Residue</p>
          <p className="text-2xl font-semibold text-[#1B4D89] dark:text-[#E0B44A] tabular-nums">
            {a} ≡ {rem} (mod {m})
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Because {a} − {rem} = {a - rem} is divisible by {m}.
          </p>
        </div>
      </div>
    </div>
  );
}

function KnockoutSim() {
  const [teams, setTeams] = useState(13);
  const safeN = Math.max(2, Math.min(64, teams));
  let pow2 = 2;
  let rounds = 1;
  while (pow2 < safeN) {
    pow2 *= 2;
    rounds += 1;
  }
  const byes = pow2 - safeN;
  const upperTeams = safeN % 2 === 0 ? safeN / 2 : (safeN + 1) / 2;
  const lowerTeams = safeN - upperTeams;
  const upperByes = byes % 2 === 0 ? byes / 2 : (byes - 1) / 2;
  const lowerByes = byes - upperByes;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
            Knock-Out Fixture &amp; Bye Calculator
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Official CBSE Class 12 Physical Education bracket mathematics computed live.
          </p>
        </div>
        <label className="flex items-center gap-3 text-sm">
          <span className="text-slate-600 dark:text-slate-300 whitespace-nowrap">Teams (N):</span>
          <input
            type="number"
            min={2}
            max={64}
            value={safeN}
            onChange={(e) => setTeams(Number(e.target.value) || 2)}
            className="w-20 px-3 py-1.5 border border-slate-300 dark:border-slate-700 bg-transparent rounded-lg font-mono font-semibold tabular-nums"
          />
        </label>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 tabular-nums">
        {[
          ['Total Matches', String(safeN - 1)],
          ['Next 2ᵏ', String(pow2)],
          ['Rounds', String(rounds)],
          ['Total Byes', String(byes)],
          ['Upper (T / B)', `${upperTeams} / ${upperByes}`],
          ['Lower (T / B)', `${lowerTeams} / ${lowerByes}`],
        ].map(([label, value]) => (
          <div key={label} className="bg-[#F8F9FB] dark:bg-slate-800/60 p-3.5 rounded-lg">
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            <p className="font-mono text-xl font-semibold text-[#0C1322] dark:text-white mt-1">{value}</p>
          </div>
        ))}
      </div>
      <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong>4-Step Bye Allocation Order:</strong>{' '}
        {byes === 0
          ? `Since ${safeN} is an exact power of 2, zero byes are required — every team plays Round 1.`
          : `1st Bye → Team ${safeN} (last of Lower Half) · 2nd Bye → Team 1 (first of Upper Half)${byes >= 3 ? ` · 3rd Bye → Team ${upperTeams + 1} (first of Lower Half)` : ''}${byes >= 4 ? ` · 4th Bye → Team ${upperTeams} (last of Upper Half)` : ''}.`}
      </div>
    </div>
  );
}

function QuadraticSim() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const safeA = a === 0 ? 1 : a;
  const disc = b * b - 4 * safeA * c;
  const vx = -b / (2 * safeA);
  const vy = safeA * vx * vx + b * vx + c;

  const points: string[] = [];
  for (let x = -6; x <= 6; x += 0.25) {
    const y = safeA * x * x + b * x + c;
    const sx = 200 + x * 28;
    const sy = 150 - y * 12;
    if (sy > -40 && sy < 320) points.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <svg viewBox="0 0 400 280" className="w-full h-auto" role="img" aria-label="Quadratic parabola graph">
          <line x1="20" y1="150" x2="380" y2="150" stroke="#94A3B8" strokeWidth="1" />
          <line x1="200" y1="20" x2="200" y2="260" stroke="#94A3B8" strokeWidth="1" />
          <polyline fill="none" stroke="#1B4D89" strokeWidth="2.5" points={points.join(' ')} />
          <circle cx={200 + vx * 28} cy={150 - vy * 12} r="4.5" fill="#B88A24" />
        </svg>
      </div>
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
          Parabola &amp; Discriminant Explorer
        </h4>
        <label className="block text-sm space-y-1">
          <span className="flex justify-between"><span>Coefficient a</span><span className="font-mono">{safeA}</span></span>
          <input type="range" min={-3} max={3} step={1} value={safeA} onChange={(e) => setA(Number(e.target.value) || 1)} className="w-full accent-[#1B4D89]" />
        </label>
        <label className="block text-sm space-y-1">
          <span className="flex justify-between"><span>Coefficient b</span><span className="font-mono">{b}</span></span>
          <input type="range" min={-6} max={6} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-[#1B4D89]" />
        </label>
        <label className="block text-sm space-y-1">
          <span className="flex justify-between"><span>Constant c</span><span className="font-mono">{c}</span></span>
          <input type="range" min={-6} max={6} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-[#B88A24]" />
        </label>
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 font-mono text-sm space-y-1 tabular-nums">
          <p>D = b² − 4ac = <strong>{disc}</strong></p>
          <p>
            Nature:{' '}
            <strong>
              {disc > 0
                ? 'Two distinct real roots'
                : disc === 0
                  ? 'Two equal real roots'
                  : 'No real roots (complex)'}
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export function InteractiveVisuals({ topic }: { topic: TopicDefinition }) {
  const kind = topic.diagramSpec?.kind || 'generic-concept';
  if (kind === 'electrostatics') return <ElectrostaticsSim />;
  if (kind === 'modular-clock') return <ModuloClockSim />;
  if (kind === 'knockout-fixture') return <KnockoutSim />;
  if (kind === 'quadratic') return <QuadraticSim />;

  // Structured flowchart diagram for all other topics
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Visual Concept Flowchart</p>
        <h4 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white mt-1">
          {topic.diagramSpec?.title || topic.title}
        </h4>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {topic.diagramSpec?.caption || topic.summary}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        {topic.keyTerms.slice(0, 4).map((term, i) => (
          <div
            key={term}
            className="bg-[#F8F9FB] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg p-4"
          >
            <p className="text-xs font-mono text-[#B88A24] dark:text-[#E0B44A] mb-1">
              0{i + 1}
            </p>
            <p className="text-sm font-semibold text-[#0C1322] dark:text-white">{term}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Core pillar linked inside {topic.title}.
            </p>
          </div>
        ))}
      </div>
      {topic.diagramSpec?.formula && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 font-mono text-sm text-[#1B4D89] dark:text-[#93C5FD]">
          {topic.diagramSpec.formula}
        </div>
      )}
    </div>
  );
}
