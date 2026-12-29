import { ExamPortalId, NcertExamTag } from '@/types/platform';

export interface ExamVisualTheme {
  id: string;
  label: string;
  tagline: string;
  accentHex: string;
  surfaceClass: string;
  borderClass: string;
  badgeTextClass: string;
  activeBtnClass: string;
}

export const EXAM_THEMES: Record<NcertExamTag | 'SSC' | 'CLAT', ExamVisualTheme> = {
  UPSC: {
    id: 'UPSC',
    label: 'UPSC CSE',
    tagline: 'Polity · History · Geography · Economy · Science & Ecology',
    accentHex: '#1B4D89',
    surfaceClass: 'bg-blue-50/60 dark:bg-blue-950/20',
    borderClass: 'border-blue-200 dark:border-blue-900/60',
    badgeTextClass: 'text-[#1B4D89] dark:text-[#93C5FD]',
    activeBtnClass: 'bg-[#1B4D89] border-[#1B4D89] text-white',
  },
  NEET: {
    id: 'NEET',
    label: 'NEET UG',
    tagline: 'Line-by-Line NCERT Biology · Physics · Chemistry',
    accentHex: '#15803D',
    surfaceClass: 'bg-emerald-50/60 dark:bg-emerald-950/20',
    borderClass: 'border-emerald-200 dark:border-emerald-900/60',
    badgeTextClass: 'text-emerald-800 dark:text-emerald-400',
    activeBtnClass: 'bg-emerald-800 border-emerald-800 text-white',
  },
  JEE: {
    id: 'JEE',
    label: 'JEE Main',
    tagline: 'Concept Rigor · Derivations · Numericals (PCM)',
    accentHex: '#B45309',
    surfaceClass: 'bg-amber-50/60 dark:bg-amber-950/20',
    borderClass: 'border-amber-200 dark:border-amber-900/60',
    badgeTextClass: 'text-amber-800 dark:text-[#E0B44A]',
    activeBtnClass: 'bg-amber-700 border-amber-700 text-white',
  },
  CUET: {
    id: 'CUET',
    label: 'CUET UG',
    tagline: 'Class 12 Domain Subjects · Languages · NCERT Mastery',
    accentHex: '#4338CA',
    surfaceClass: 'bg-indigo-50/60 dark:bg-indigo-950/20',
    borderClass: 'border-indigo-200 dark:border-indigo-900/60',
    badgeTextClass: 'text-indigo-800 dark:text-indigo-300',
    activeBtnClass: 'bg-indigo-800 border-indigo-800 text-white',
  },
  CBSE: {
    id: 'CBSE',
    label: 'CBSE Boards',
    tagline: 'Class 6–12 School Syllabus · Streams & Electives',
    accentHex: '#0C1322',
    surfaceClass: 'bg-slate-50 dark:bg-slate-900/70',
    borderClass: 'border-slate-200 dark:border-slate-800',
    badgeTextClass: 'text-[#0C1322] dark:text-[#E0B44A]',
    activeBtnClass: 'bg-[#0C1322] dark:bg-[#E0B44A] border-[#0C1322] dark:border-[#E0B44A] text-white dark:text-[#0C1322]',
  },
  SSC: {
    id: 'SSC',
    label: 'SSC CGL / CHSL',
    tagline: 'Quantitative Aptitude · Reasoning · English · GA',
    accentHex: '#0F766E',
    surfaceClass: 'bg-teal-50/60 dark:bg-teal-950/20',
    borderClass: 'border-teal-200 dark:border-teal-900/60',
    badgeTextClass: 'text-teal-800 dark:text-teal-300',
    activeBtnClass: 'bg-teal-800 border-teal-800 text-white',
  },
  CLAT: {
    id: 'CLAT',
    label: 'CLAT UG',
    tagline: 'Legal Reasoning · English · GK & Quantitative Skills',
    accentHex: '#7C2D12',
    surfaceClass: 'bg-orange-50/60 dark:bg-orange-950/20',
    borderClass: 'border-orange-200 dark:border-orange-900/60',
    badgeTextClass: 'text-orange-900 dark:text-orange-300',
    activeBtnClass: 'bg-orange-900 border-orange-900 text-white',
  },
};

export function getPortalTheme(portalId: ExamPortalId): ExamVisualTheme {
  return EXAM_THEMES[portalId.toUpperCase() as keyof typeof EXAM_THEMES] || EXAM_THEMES.CBSE;
}

type DiagramKind =
  | 'electrostatics'
  | 'optics'
  | 'semiconductor'
  | 'genetics'
  | 'dna'
  | 'polity'
  | 'economy'
  | 'earth_layers'
  | 'atmosphere'
  | 'galvanic'
  | 'atom'
  | 'history_timeline'
  | 'calculus'
  | 'partnership'
  | 'concept_pillars';

function detectDiagramKind(subject: string, chapter: string): DiagramKind {
  const hay = `${subject} ${chapter}`.toLowerCase();
  if (/potential|capacitor|charge|electric|gauss|dipole|coulomb|current/.test(hay)) return 'electrostatics';
  if (/optic|lens|mirror|light|reflection|refraction/.test(hay)) return 'optics';
  if (/semiconductor|diode|junction|electronics/.test(hay)) return 'semiconductor';
  if (/inheritance|mendel|heredity|variation|gene/.test(hay) && !/molecular|dna/.test(hay)) return 'genetics';
  if (/molecular|dna|replication|transcription|biotech|cell/.test(hay)) return 'dna';
  if (/constitution|polity|political|judiciary|federal|rights|election|bipolarity/.test(hay)) return 'polity';
  if (/econom|national income|gdp|banking|budget|bop|lpg|macro/.test(hay)) return 'economy';
  if (/interior of the earth|geomorphic|rock|plate|earthquake/.test(hay)) return 'earth_layers';
  if (/atmosphere|weather|climate|monsoon|air/.test(hay)) return 'atmosphere';
  if (/electrochem|nernst|galvanic|kinetics|redox/.test(hay)) return 'galvanic';
  if (/atom|quantum|bonding|orbital|matter/.test(hay)) return 'atom';
  if (/history|harappa|nationalism|gandhi|mughal|ashoka|bhakti|empire/.test(hay)) return 'history_timeline';
  if (/integrat|different|calculus|matrix|matrices|relation|quadratic|probability/.test(hay)) return 'calculus';
  if (/partner|account|share|cash flow|financial/.test(hay)) return 'partnership';
  return 'concept_pillars';
}

export function RevisionDiagramCard({
  subject,
  chapter,
  examTheme,
}: {
  subject: string;
  chapter: string;
  examTheme: ExamVisualTheme;
}) {
  const kind = detectDiagramKind(subject, chapter);
  const accent = examTheme.accentHex;

  const meta: Record<DiagramKind, { title: string; caption: string }> = {
    electrostatics: {
      title: 'Visual Diagram: Equipotential Surfaces & Parallel-Plate Capacitor',
      caption: 'Electric field lines always intersect equipotential surfaces at 90° and point from higher to lower potential (E = −dV/dr).',
    },
    optics: {
      title: 'Visual Diagram: Convex Lens Ray Formation',
      caption: 'Object beyond 2F forms a real, inverted, diminished image between F₂ and 2F₂. Lens formula: 1/f = 1/v − 1/u.',
    },
    semiconductor: {
      title: 'Visual Diagram: p–n Junction Diode & Depletion Region',
      caption: 'Diffusion creates an immobile ion barrier (~0.7 V for Si, ~0.3 V for Ge) that narrows under forward bias and widens under reverse bias.',
    },
    genetics: {
      title: 'Visual Diagram: Mendelian Monohybrid Punnett Square (Tt × Tt)',
      caption: 'Phenotypic ratio = 3 Tall : 1 Dwarf · Genotypic ratio = 1 TT : 2 Tt : 1 tt. Law of Segregation has zero exceptions.',
    },
    dna: {
      title: 'Visual Diagram: Central Dogma & DNA Base Pairing',
      caption: 'Adenine pairs with Thymine (2 H-bonds); Guanine pairs with Cytosine (3 H-bonds). Information flows DNA → RNA → Protein.',
    },
    polity: {
      title: 'Visual Diagram: Constitutional Checks & Separation of Powers',
      caption: 'India balances Parliamentary Executive accountability with an independent Judiciary exercising Judicial Review (Articles 32 & 226).',
    },
    economy: {
      title: 'Visual Diagram: Circular Flow & National Income Conversions',
      caption: 'Real flow (goods & factor services) circulates opposite to money flow (income & consumption expenditure).',
    },
    earth_layers: {
      title: 'Visual Diagram: Internal Structure of the Earth',
      caption: 'Seismic discontinuities (Moho, Gutenberg, Lehmann) separate Crust, Mantle, liquid Outer Core, and solid Inner Core.',
    },
    atmosphere: {
      title: 'Visual Diagram: Vertical Layers of the Atmosphere',
      caption: 'All weather occurs in the Troposphere (temp drops ~6.5°C/km). Ozone sits mainly in the Stratosphere where temp rises.',
    },
    galvanic: {
      title: 'Visual Diagram: Daniell Galvanic Cell (Zn | Zn²⁺ || Cu²⁺ | Cu)',
      caption: 'Anode (−): Oxidation (Zn → Zn²⁺ + 2e⁻) · Cathode (+): Reduction (Cu²⁺ + 2e⁻ → Cu). Salt bridge maintains electrical neutrality.',
    },
    atom: {
      title: 'Visual Diagram: Bohr Quantum Energy Shells (K, L, M, N)',
      caption: 'Electrons occupy quantized orbits (E_n = −13.6 Z²/n² eV). Photon emitted on transition from higher to lower shell.',
    },
    history_timeline: {
      title: 'Visual Diagram: Chronological Anchor Framework',
      caption: 'Link every historical event to Cause → Turning Point → Primary Source → Long-Term Consequence for rapid Prelims & Mains recall.',
    },
    calculus: {
      title: 'Visual Diagram: Derivative (Tangent Slope) & Definite Integral (Area)',
      caption: 'Differentiation measures instantaneous rate of change (dy/dx); definite integration accumulates signed area under y = f(x).',
    },
    partnership: {
      title: 'Visual Diagram: P&L Appropriation Distribution Flow',
      caption: 'Net Profit + Interest on Drawings distributes sequentially to IoC, Partner Salary/Commission, Reserve, and Divisible Profit.',
    },
    concept_pillars: {
      title: 'Visual Diagram: Four-Pillar Chapter Revision Map',
      caption: 'Anchor every chapter around Core Definitions, Key Principles/Formulas, High-Risk Exam Traps, and Applied Examples.',
    },
  };

  return (
    <figure className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${examTheme.surfaceClass} ${examTheme.borderClass}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#0C1322] dark:text-white">
          {meta[kind].title}
        </h3>
        <span className={`font-mono text-[11px] font-semibold ${examTheme.badgeTextClass}`}>
          {examTheme.label} Visual Sheet
        </span>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 overflow-x-auto">
        {kind === 'electrostatics' && (
          <svg viewBox="0 0 640 200" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Equipotential surfaces and parallel plate capacitor diagram">
            {/* Point charge + equipotential rings */}
            <circle cx="140" cy="100" r="68" fill="none" stroke={accent} strokeDasharray="5 4" strokeWidth="1.5" opacity="0.55" />
            <circle cx="140" cy="100" r="44" fill="none" stroke={accent} strokeDasharray="5 4" strokeWidth="1.5" opacity="0.8" />
            <circle cx="140" cy="100" r="18" fill={accent} />
            <text x="140" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">+Q</text>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line key={deg} x1={140 + Math.cos(rad) * 22} y1={100 + Math.sin(rad) * 22} x2={140 + Math.cos(rad) * 82} y2={100 + Math.sin(rad) * 82} stroke="#64748b" strokeWidth="1.2" />
              );
            })}
            <text x="140" y="190" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">Equipotential Rings (E ⊥ V)</text>

            {/* Parallel Plate Capacitor */}
            <line x1="360" y1="36" x2="360" y2="156" stroke={accent} strokeWidth="6" />
            <line x1="510" y1="36" x2="510" y2="156" stroke="#334155" strokeWidth="6" />
            <rect x="405" y="42" width="60" height="108" fill={accent} opacity="0.12" stroke={accent} strokeDasharray="3 3" />
            <text x="435" y="100" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11" fontWeight="600">Dielectric K</text>
            {[55, 85, 115, 140].map((y) => (
              <line key={y} x1="368" y1={y} x2="500" y2={y} stroke="#94a3b8" strokeWidth="1" />
            ))}
            <text x="360" y="26" textAnchor="middle" fill={accent} fontSize="12" fontWeight="700">+Q</text>
            <text x="510" y="26" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="12" fontWeight="700">−Q</text>
            <text x="435" y="190" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">C = Kε₀A / d  ·  U = ½CV²</text>
          </svg>
        )}

        {kind === 'optics' && (
          <svg viewBox="0 0 640 190" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Convex lens ray diagram">
            <line x1="20" y1="100" x2="620" y2="100" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
            <ellipse cx="320" cy="100" rx="14" ry="72" fill={accent} opacity="0.15" stroke={accent} strokeWidth="2" />
            {/* Marks */}
            {[[120, '2F₁'], [220, 'F₁'], [420, 'F₂'], [520, '2F₂']].map(([x, label]) => (
              <g key={String(label)}>
                <circle cx={Number(x)} cy="100" r="3" fill="#475569" />
                <text x={Number(x)} y="118" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">{label}</text>
              </g>
            ))}
            {/* Object */}
            <line x1="80" y1="100" x2="80" y2="48" stroke="#0f172a" strokeWidth="3" />
            <text x="80" y="40" textAnchor="middle" className="fill-slate-800 dark:fill-white" fontSize="11" fontWeight="600">Object</text>
            {/* Rays */}
            <polyline points="80,48 320,48 485,138" fill="none" stroke={accent} strokeWidth="1.8" />
            <line x1="80" y1="48" x2="485" y2="138" stroke="#d97706" strokeWidth="1.6" />
            {/* Real Inverted Image */}
            <line x1="485" y1="100" x2="485" y2="138" stroke="#dc2626" strokeWidth="3" />
            <text x="485" y="156" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="600">Real, Inverted Image</text>
          </svg>
        )}

        {kind === 'semiconductor' && (
          <svg viewBox="0 0 640 175" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="p-n junction diode depletion layer diagram">
            <rect x="60" y="42" width="210" height="86" rx="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
            <rect x="270" y="42" width="100" height="86" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x="370" y="42" width="210" height="86" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
            <text x="165" y="80" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="700">P-Type (Holes +)</text>
            <text x="165" y="102" textAnchor="middle" fill="#1e40af" fontSize="11">Acceptor Doping (B, Al, In)</text>
            <text x="320" y="76" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">Depletion</text>
            <text x="320" y="92" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">Layer</text>
            <text x="320" y="110" textAnchor="middle" fill="#92400e" fontSize="10">− | + Barrier</text>
            <text x="475" y="80" textAnchor="middle" fill="#14532d" fontSize="16" fontWeight="700">N-Type (Electrons −)</text>
            <text x="475" y="102" textAnchor="middle" fill="#166534" fontSize="11">Donor Doping (P, As, Sb)</text>
            <text x="320" y="156" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">Forward Bias: barrier narrows (conducts)   ·   Reverse Bias: barrier widens (blocks)</text>
          </svg>
        )}

        {kind === 'genetics' && (
          <div className="max-w-md mx-auto">
            <div className="grid grid-cols-3 text-center text-xs font-mono border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 font-bold">Tt × Tt</div>
              <div className="p-3 bg-slate-100 dark:bg-slate-800 font-bold">Gamete: T</div>
              <div className="p-3 bg-slate-100 dark:bg-slate-800 font-bold">Gamete: t</div>
              <div className="p-3 bg-slate-100 dark:bg-slate-800 font-bold">Gamete: T</div>
              <div className="p-4 border-t border-l border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-950/30 font-semibold text-emerald-900 dark:text-emerald-200">TT (Tall)</div>
              <div className="p-4 border-t border-l border-slate-200 dark:border-slate-700 bg-emerald-50/60 dark:bg-emerald-950/20 font-semibold text-emerald-900 dark:text-emerald-200">Tt (Tall)</div>
              <div className="p-3 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 font-bold">Gamete: t</div>
              <div className="p-4 border-t border-l border-slate-200 dark:border-slate-700 bg-emerald-50/60 dark:bg-emerald-950/20 font-semibold text-emerald-900 dark:text-emerald-200">Tt (Tall)</div>
              <div className="p-4 border-t border-l border-slate-200 dark:border-slate-700 bg-amber-50 dark:bg-amber-950/30 font-semibold text-amber-900 dark:text-amber-200">tt (Dwarf)</div>
            </div>
          </div>
        )}

        {kind === 'dna' && (
          <svg viewBox="0 0 640 165" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Central dogma flow from DNA to RNA to Protein">
            {[
              { x: 40, label: 'DNA', sub: 'Double Helix (A=T, G≡C)', fill: '#0f766e' },
              { x: 245, label: 'mRNA', sub: 'Transcription (A=U, G≡C)', fill: accent },
              { x: 450, label: 'Protein', sub: 'Translation (Codons)', fill: '#b45309' },
            ].map((box, i) => (
              <g key={box.label}>
                <rect x={box.x} y="42" width="150" height="72" rx="10" fill={box.fill} opacity="0.12" stroke={box.fill} strokeWidth="2" />
                <text x={box.x + 75} y="76" textAnchor="middle" fill={box.fill} fontSize="18" fontWeight="700">{box.label}</text>
                <text x={box.x + 75} y="98" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.5">{box.sub}</text>
                {i < 2 && <line x1={box.x + 154} y1="78" x2={box.x + 201} y2="78" stroke="#64748b" strokeWidth="2" />}
              </g>
            ))}
            <text x="320" y="145" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">Replication (DNA → DNA)  ·  Semi-conservative (Meselson &amp; Stahl)  ·  Reverse Transcription (RNA → DNA)</text>
          </svg>
        )}

        {kind === 'polity' && (
          <svg viewBox="0 0 640 180" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Separation of powers triangle">
            <line x1="320" y1="45" x2="140" y2="135" stroke={accent} strokeWidth="2" />
            <line x1="320" y1="45" x2="500" y2="135" stroke={accent} strokeWidth="2" />
            <line x1="140" y1="135" x2="500" y2="135" stroke={accent} strokeWidth="2" />
            {[
              { x: 245, y: 16, title: 'Legislature', sub: 'Parliament · Laws' },
              { x: 65, y: 112, title: 'Executive', sub: 'Cabinet · Implementation' },
              { x: 425, y: 112, title: 'Judiciary', sub: 'SC / HC · Review' },
            ].map((node) => (
              <g key={node.title}>
                <rect x={node.x} y={node.y} width="150" height="52" rx="8" fill="#ffffff" stroke={accent} strokeWidth="2" />
                <text x={node.x + 75} y={node.y + 23} textAnchor="middle" fill={accent} fontSize="13" fontWeight="700">{node.title}</text>
                <text x={node.x + 75} y={node.y + 40} textAnchor="middle" fill="#475569" fontSize="10.5">{node.sub}</text>
              </g>
            ))}
          </svg>
        )}

        {kind === 'economy' && (
          <svg viewBox="0 0 640 175" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Circular flow of income between households and firms">
            <rect x="45" y="55" width="160" height="65" rx="10" fill={accent} opacity="0.12" stroke={accent} strokeWidth="2" />
            <text x="125" y="84" textAnchor="middle" fill={accent} fontSize="14" fontWeight="700">Households</text>
            <text x="125" y="104" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.5">Factor Owners &amp; Consumers</text>
            <rect x="435" y="55" width="160" height="65" rx="10" fill="#b45309" opacity="0.12" stroke="#b45309" strokeWidth="2" />
            <text x="515" y="84" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="700">Firms</text>
            <text x="515" y="104" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.5">Producers &amp; Employers</text>
            <line x1="210" y1="68" x2="430" y2="68" stroke={accent} strokeWidth="2" />
            <text x="320" y="58" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11">Factor Services →  /  ← Consumption Spending</text>
            <line x1="430" y1="108" x2="210" y2="108" stroke="#b45309" strokeWidth="2" />
            <text x="320" y="128" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11">← Goods &amp; Services  /  Factor Payments (Rent, Wages, Profit) →</text>
            <text x="320" y="160" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="10.5">NNP_FC = GDP_MP − Depreciation + NFIA − Net Indirect Taxes</text>
          </svg>
        )}

        {(kind === 'earth_layers' || kind === 'atmosphere') && (
          <div className="max-w-lg mx-auto space-y-1.5 text-xs">
            {(kind === 'earth_layers'
              ? [
                  { name: 'Crust (0–35 km)', note: 'Silica + Alumina (SIAL) / Oceanic (SIMA)', cls: 'bg-amber-100 text-amber-950 dark:bg-amber-950/50 dark:text-amber-200' },
                  { name: 'Mantle (35–2,900 km)', note: 'Moho discontinuity · Asthenosphere magma source', cls: 'bg-orange-200 text-orange-950 dark:bg-orange-950/50 dark:text-orange-200' },
                  { name: 'Outer Core (2,900–5,150 km)', note: 'Liquid Iron–Nickel · S-waves disappear here', cls: 'bg-red-200 text-red-950 dark:bg-red-950/50 dark:text-red-200' },
                  { name: 'Inner Core (5,150–6,371 km)', note: 'Solid Iron–Nickel due to immense pressure', cls: 'bg-rose-300 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100' },
                ]
              : [
                  { name: 'Exosphere (>400 km)', note: 'Transition to outer space · light gases', cls: 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-100' },
                  { name: 'Thermosphere (80–400 km)', note: 'Ionosphere reflects radio waves · auroras', cls: 'bg-indigo-100 text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-200' },
                  { name: 'Mesosphere (50–80 km)', note: 'Coldest layer · meteors burn up', cls: 'bg-blue-100 text-blue-950 dark:bg-blue-950/50 dark:text-blue-200' },
                  { name: 'Stratosphere (13–50 km)', note: 'Ozone layer absorbs UV · commercial jets', cls: 'bg-sky-200 text-sky-950 dark:bg-sky-950/50 dark:text-sky-200' },
                  { name: 'Troposphere (0–13 km)', note: 'All weather & clouds · temp falls 6.5°C/km', cls: 'bg-emerald-100 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-200' },
                ]
            ).map((layer) => (
              <div key={layer.name} className={`rounded-lg px-4 py-2.5 flex flex-wrap justify-between gap-2 font-medium ${layer.cls}`}>
                <span className="font-semibold">{layer.name}</span>
                <span className="opacity-85">{layer.note}</span>
              </div>
            ))}
          </div>
        )}

        {kind === 'galvanic' && (
          <svg viewBox="0 0 640 165" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Galvanic cell diagram">
            <rect x="70" y="55" width="160" height="82" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <rect x="410" y="55" width="160" height="82" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
            <path d="M210,75 L210,32 L430,32 L430,75" fill="none" stroke="#d97706" strokeWidth="10" opacity="0.5" />
            <text x="320" y="24" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="700">Salt Bridge (KCl / KNO₃)</text>
            <line x1="120" y1="36" x2="120" y2="112" stroke="#334155" strokeWidth="8" />
            <line x1="520" y1="36" x2="520" y2="112" stroke="#b45309" strokeWidth="8" />
            <text x="150" y="156" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300" fontSize="11">Anode (−): Zn → Zn²⁺ + 2e⁻</text>
            <text x="490" y="156" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300" fontSize="11">Cathode (+): Cu²⁺ + 2e⁻ → Cu</text>
            <text x="320" y="102" textAnchor="middle" fill={accent} fontSize="12" fontWeight="700">E°cell = E°cathode − E°anode</text>
          </svg>
        )}

        {kind === 'atom' && (
          <svg viewBox="0 0 640 165" className="w-full max-w-[640px] mx-auto h-auto" role="img" aria-label="Bohr atomic shells diagram">
            <circle cx="320" cy="82" r="68" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.4" />
            <circle cx="320" cy="82" r="50" fill="none" stroke={accent} strokeWidth="1.4" opacity="0.65" />
            <circle cx="320" cy="82" r="32" fill="none" stroke={accent} strokeWidth="1.6" opacity="0.85" />
            <circle cx="320" cy="82" r="14" fill={accent} />
            <text x="320" y="86" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">+Ze</text>
            <text x="362" y="85" className="fill-slate-600 dark:fill-slate-300" fontSize="10">n=1 (K)</text>
            <text x="392" y="65" className="fill-slate-600 dark:fill-slate-300" fontSize="10">n=2 (L)</text>
            <text x="408" y="45" className="fill-slate-600 dark:fill-slate-300" fontSize="10">n=3 (M)</text>
            <text x="115" y="75" className="fill-slate-700 dark:fill-slate-200" fontSize="11" fontWeight="600">E_n = −13.6 Z²/n² eV</text>
            <text x="115" y="96" className="fill-slate-500 dark:fill-slate-400" fontSize="10.5">r_n = 0.529 n²/Z Å</text>
          </svg>
        )}

        {(kind === 'history_timeline' || kind === 'partnership' || kind === 'calculus' || kind === 'concept_pillars') && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            {(kind === 'history_timeline'
              ? [
                  ['1. Context', 'Social, economic & political background conditions'],
                  ['2. Turning Point', 'Key event, movement, treaty, or policy shift'],
                  ['3. Evidence / Leaders', 'Primary texts, inscriptions, leaders & dates'],
                  ['4. Legacy', 'Impact on modern India & exam link'],
                ]
              : kind === 'partnership'
                ? [
                    ['1. Net Profit', 'Start from Profit & Loss A/c credit balance'],
                    ['2. Add IoD', 'Include Interest on Drawings credited to firm'],
                    ['3. Deduct Claims', 'Interest on Capital, Salary, Commission, Reserve'],
                    ['4. Split Ratio', 'Distribute remaining profit in agreed PSR'],
                  ]
                : kind === 'calculus'
                  ? [
                      ['1. Domain & Limit', 'Check continuity & differentiability at corners'],
                      ['2. First Derivative', 'Slope of tangent & increasing/decreasing intervals'],
                      ['3. Second Derivative', 'Test concavity, local maxima & minima'],
                      ['4. Definite Integral', 'Accumulate signed area between curves'],
                    ]
                  : [
                      ['1. Core Concept', 'Exact NCERT definition & mechanism'],
                      ['2. Key Facts / Formula', 'Units, dates, articles, or equations'],
                      ['3. Exam Trap Alert', 'Common misconception tested in MCQs'],
                      ['4. Practice Link', 'Apply immediately in Assertion–Reason sets'],
                    ]
            ).map(([step, desc]) => (
              <div key={step} className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <p className="font-semibold" style={{ color: accent }}>{step}</p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <figcaption className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        {meta[kind].caption}
      </figcaption>
    </figure>
  );
}
