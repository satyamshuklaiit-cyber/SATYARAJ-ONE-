import { ExamClusterDiagramKind } from '@/types/editorial';

interface ExamDiagramProps {
  kind: ExamClusterDiagramKind;
  lang: 'en' | 'hi';
}

function PipelineSvg({
  title,
  sourceNote,
  steps,
  highlightIdx,
}: {
  title: string;
  sourceNote: string;
  steps: Array<{ n: string; t: string; s: string }>;
  highlightIdx: number;
}) {
  const count = steps.length;
  const gap = 16;
  const padX = 24;
  const cardW = (920 - padX * 2 - gap * (count - 1)) / count;
  return (
    <svg viewBox="0 0 920 175" className="w-full h-auto" role="img" aria-label={title}>
      <rect
        x="0"
        y="0"
        width="920"
        height="175"
        rx="10"
        className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700"
        strokeWidth="1"
      />
      <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
        {title}
      </text>
      {steps.map((st, idx) => {
        const x = padX + idx * (cardW + gap);
        const isHi = idx === highlightIdx;
        return (
          <g key={st.n}>
            <rect
              x={x}
              y="50"
              width={cardW}
              height="92"
              rx="8"
              className={
                isHi
                  ? 'fill-[#1B4D89] stroke-[#1B4D89]'
                  : 'fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600'
              }
              strokeWidth="1.2"
            />
            <text
              x={x + 12}
              y="74"
              className={isHi ? 'fill-[#E0B44A] font-mono text-[11px] font-bold' : 'fill-[#B88A24] font-mono text-[11px] font-bold'}
            >
              {st.n}
            </text>
            <text
              x={x + 12}
              y="98"
              className={isHi ? 'fill-white font-sans text-[12px] font-bold' : 'fill-[#0C1322] dark:fill-white font-sans text-[12px] font-bold'}
            >
              {st.t}
            </text>
            <text
              x={x + 12}
              y="120"
              className={isHi ? 'fill-blue-100 font-sans text-[10px]' : 'fill-slate-500 dark:fill-slate-300 font-sans text-[10px]'}
            >
              {st.s}
            </text>
            {idx < count - 1 && (
              <path
                d={`M ${x + cardW + 2} 96 L ${x + cardW + gap - 2} 96 M ${x + cardW + gap - 7} 91 L ${x + cardW + gap - 2} 96 L ${x + cardW + gap - 7} 101`}
                className="stroke-slate-400 dark:stroke-slate-500"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        );
      })}
      <text x="896" y="161" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
        {sourceNote}
      </text>
    </svg>
  );
}

function AllocationSvg({
  title,
  sourceNote,
  blocks,
}: {
  title: string;
  sourceNote: string;
  blocks: Array<{ label: string; pct: number; cls: string }>;
}) {
  let curX = 24;
  return (
    <svg viewBox="0 0 920 155" className="w-full h-auto" role="img" aria-label={title}>
      <rect
        x="0"
        y="0"
        width="920"
        height="155"
        rx="10"
        className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700"
        strokeWidth="1"
      />
      <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
        {title}
      </text>
      {blocks.map((b) => {
        const w = (b.pct / 100) * 872;
        const x = curX;
        curX += w;
        return (
          <g key={b.label}>
            <rect x={x} y="46" width={Math.max(w - 3, 10)} height="36" rx="4" className={b.cls} />
            <text x={x + w / 2 - 1} y="68" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">
              {b.pct}%
            </text>
          </g>
        );
      })}
      {blocks.map((b, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const lx = 24 + col * 295;
        const ly = 104 + row * 22;
        return (
          <g key={`leg-${b.label}`}>
            <rect x={lx} y={ly - 9} width="10" height="10" rx="2" className={b.cls} />
            <text x={lx + 16} y={ly} className="fill-slate-700 dark:fill-slate-300 font-sans text-[11px]">
              {b.label} ({b.pct}%)
            </text>
          </g>
        );
      })}
      <text x="896" y="142" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
        {sourceNote}
      </text>
    </svg>
  );
}

/**
 * Original SatyaRaj ONE inline SVG graphics for UPSC CSE, JEE Main, NEET UG, and CUET UG.
 */
export function ExamClusterDiagram({ kind, lang }: ExamDiagramProps) {
  const hi = lang === 'hi';

  if (kind === 'upsc-stages') {
    return (
      <PipelineSvg
        title={hi ? 'UPSC सिविल सेवा परीक्षा (3-चरणीय चयन प्रक्रिया)' : 'UPSC Civil Services Examination (3-Stage Selection Pipeline)'}
        sourceNote="SatyaRaj ONE · Source: upsc.gov.in"
        highlightIdx={1}
        steps={
          hi
            ? [
                { n: '01', t: 'प्रारंभिक (Prelims)', s: 'GS-I (मेरिट) + CSAT (33%)' },
                { n: '02', t: 'मुख्य (Mains)', s: '9 पेपर · 1750 अंक (मेरिट)' },
                { n: '03', t: 'साक्षात्कार', s: 'व्यक्तित्व परीक्षण · 275 अंक' },
                { n: '04', t: 'अंतिम मेरिट', s: '2025 अंक · सेवा आवंटन' },
              ]
            : [
                { n: '01', t: 'Preliminary Exam', s: 'GS-I (Cutoff) + CSAT (33%)' },
                { n: '02', t: 'Mains Examination', s: '9 Papers · 1750 Merit Marks' },
                { n: '03', t: 'Personality Test', s: 'Interview Board · 275 Marks' },
                { n: '04', t: 'Final Merit List', s: '2025 Total · Service Allocation' },
              ]
        }
      />
    );
  }

  if (kind === 'upsc-mains-marks') {
    const bars = hi
      ? [
          { lbl: 'भाषा (A) + अंग्रेज़ी (B)', val: '300 + 300 (क्वालिफाइंग)', w: 240, c: 'fill-slate-400 dark:fill-slate-600' },
          { lbl: 'निबंध (Essay)', val: '250 अंक', w: 220, c: 'fill-[#B88A24]' },
          { lbl: 'GS पेपर I, II, III, IV', val: '4 × 250 = 1000 अंक', w: 520, c: 'fill-[#1B4D89]' },
          { lbl: 'वैकल्पिक विषय (I व II)', val: '2 × 250 = 500 अंक', w: 360, c: 'fill-[#4F46E5]' },
          { lbl: 'साक्षात्कार (Interview)', val: '275 अंक', w: 245, c: 'fill-emerald-600' },
        ]
      : [
          { lbl: 'Language A + English B', val: '300 + 300 (Qualifying)', w: 240, c: 'fill-slate-400 dark:fill-slate-600' },
          { lbl: 'Essay Paper', val: '250 Marks', w: 220, c: 'fill-[#B88A24]' },
          { lbl: 'GS Papers I, II, III, IV', val: '4 × 250 = 1000 Marks', w: 520, c: 'fill-[#1B4D89]' },
          { lbl: 'Optional Papers I & II', val: '2 × 250 = 500 Marks', w: 360, c: 'fill-[#4F46E5]' },
          { lbl: 'Personality Test', val: '275 Marks', w: 245, c: 'fill-emerald-600' },
        ];
    return (
      <svg viewBox="0 0 920 205" className="w-full h-auto" role="img" aria-label={hi ? 'UPSC मुख्य परीक्षा अंक वितरण' : 'UPSC CSE Mains & Interview Marks Distribution'}>
        <rect x="0" y="0" width="920" height="205" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'UPSC CSE अंतिम मेरिट अंक संरचना (1750 मुख्य + 275 साक्षात्कार = 2025)' : 'UPSC CSE Final Merit Marks Breakdown (1750 Mains + 275 Interview = 2025)'}
        </text>
        {bars.map((b, i) => {
          const y = 46 + i * 28;
          return (
            <g key={b.lbl}>
              <text x="24" y={y + 14} className="fill-[#0C1322] dark:fill-slate-200 font-sans text-[11px] font-medium">
                {b.lbl}
              </text>
              <rect x="200" y={y + 2} width={b.w} height="16" rx="3" className={b.c} />
              <text x={212 + b.w} y={y + 14} className="fill-slate-700 dark:fill-slate-300 font-mono text-[10.5px] font-semibold">
                {b.val}
              </text>
            </g>
          );
        })}
        <text x="896" y="193" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Source: upsc.gov.in (Qualifying language papers excluded from merit)
        </text>
      </svg>
    );
  }

  if (kind === 'upsc-attempts') {
    const rows = hi
      ? [
          { lbl: 'सामान्य / EWS', yrs: '21–32 वर्ष · 6 प्रयास', w: 280, c: 'fill-slate-600 dark:fill-slate-400' },
          { lbl: 'OBC (नॉन-क्रीमी)', yrs: '21–35 वर्ष · 9 प्रयास', w: 380, c: 'fill-[#1B4D89]' },
          { lbl: 'SC / ST', yrs: '21–37 वर्ष · असीमित (आयु तक)', w: 480, c: 'fill-[#4F46E5]' },
          { lbl: 'PwBD (सामान्य/EWS/OBC)', yrs: '42 वर्ष तक · 9 प्रयास', w: 540, c: 'fill-[#B88A24]' },
        ]
      : [
          { lbl: 'General / EWS', yrs: '21–32 Yrs · 6 Attempts', w: 280, c: 'fill-slate-600 dark:fill-slate-400' },
          { lbl: 'OBC (Non-Creamy)', yrs: '21–35 Yrs · 9 Attempts', w: 380, c: 'fill-[#1B4D89]' },
          { lbl: 'SC / ST', yrs: '21–37 Yrs · Unlimited (till age)', w: 480, c: 'fill-[#4F46E5]' },
          { lbl: 'PwBD (UR / EWS / OBC)', yrs: 'Up to 42 Yrs · 9 Attempts', w: 540, c: 'fill-[#B88A24]' },
        ];
    return (
      <svg viewBox="0 0 920 185" className="w-full h-auto" role="img" aria-label={hi ? 'UPSC आयु सीमा व प्रयास संख्या' : 'UPSC CSE Age Limit & Attempts Matrix'}>
        <rect x="0" y="0" width="920" height="185" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'UPSC CSE श्रेणीवार अधिकतम आयु एवं प्रयास संख्या' : 'UPSC CSE Category-Wise Upper Age Limit & Attempt Cap'}
        </text>
        {rows.map((b, i) => {
          const y = 48 + i * 29;
          return (
            <g key={b.lbl}>
              <text x="24" y={y + 13} className="fill-[#0C1322] dark:fill-slate-200 font-sans text-[11px] font-medium">
                {b.lbl}
              </text>
              <rect x="205" y={y + 2} width={b.w} height="15" rx="3" className={b.c} />
              <text x={215 + b.w} y={y + 13} className="fill-slate-700 dark:fill-slate-300 font-mono text-[10.5px] font-semibold">
                {b.yrs}
              </text>
            </g>
          );
        })}
        <text x="896" y="173" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Verify exact cut-off date in annual UPSC notification
        </text>
      </svg>
    );
  }

  if (kind === 'upsc-allocation') {
    return (
      <AllocationSvg
        title={hi ? 'UPSC CSE साप्ताहिक समय विभाजन (प्रारंभिक फाउंडेशन)' : 'Recommended Weekly Study Time Allocation (UPSC Foundation Cycle)'}
        sourceNote="SatyaRaj ONE Editorial Study Framework"
        blocks={
          hi
            ? [
                { label: 'GS मूल विषय (Polity/Econ/Hist/Geo)', pct: 40, cls: 'fill-[#1B4D89]' },
                { label: 'करेंट अफेयर्स व संपादकीय', pct: 20, cls: 'fill-[#B88A24]' },
                { label: 'वैकल्पिक विषय (Optional)', pct: 20, cls: 'fill-[#4F46E5]' },
                { label: 'उत्तर लेखन व CSAT', pct: 12, cls: 'fill-sky-600' },
                { label: 'साप्ताहिक दोहराव व PYQ', pct: 8, cls: 'fill-emerald-600' },
              ]
            : [
                { label: 'Core GS (Polity/Econ/Hist/Geo)', pct: 40, cls: 'fill-[#1B4D89]' },
                { label: 'Current Affairs & Editorials', pct: 20, cls: 'fill-[#B88A24]' },
                { label: 'Optional Subject', pct: 20, cls: 'fill-[#4F46E5]' },
                { label: 'Answer Writing & CSAT', pct: 12, cls: 'fill-sky-600' },
                { label: 'Revision & PYQ Review', pct: 8, cls: 'fill-emerald-600' },
              ]
        }
      />
    );
  }

  if (kind === 'jee-pathway') {
    return (
      <PipelineSvg
        title={hi ? 'JEE Main से NIT / IIIT / IIT प्रवेश मार्ग' : 'JEE Main & Advanced Engineering Admission Pathway'}
        sourceNote="SatyaRaj ONE · Source: jeemain.nta.nic.in · jeeadv.ac.in"
        highlightIdx={2}
        steps={
          hi
            ? [
                { n: '01', t: 'कक्षा 12 (PCM)', s: 'बोर्ड व NCERT आधार' },
                { n: '02', t: 'JEE Main सत्र 1 व 2', s: 'सर्वश्रेष्ठ NTA स्कोर मान्य' },
                { n: '03', t: 'JoSAA / JEE Adv', s: 'NIT/IIIT या शीर्ष 2.5 लाख' },
                { n: '04', t: 'सीट आवंटन', s: 'NIT / IIIT / IIT प्रवेश' },
              ]
            : [
                { n: '01', t: 'Class 12 (PCM)', s: 'Boards & NCERT Base' },
                { n: '02', t: 'JEE Main (S1 & S2)', s: 'Best NTA Score Counts' },
                { n: '03', t: 'JoSAA / JEE Adv', s: 'Top ~2.5L Qualify Adv' },
                { n: '04', t: 'Seat Allotment', s: 'NIT / IIIT / GFTI / IIT' },
              ]
        }
      />
    );
  }

  if (kind === 'jee-pattern') {
    return (
      <svg viewBox="0 0 920 195" className="w-full h-auto" role="img" aria-label={hi ? 'JEE Main पेपर-1 अंक संरचना' : 'JEE Main Paper 1 (B.E./B.Tech) Pattern'}>
        <rect x="0" y="0" width="920" height="195" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'JEE Main पेपर-1 (B.E./B.Tech) पैटर्न: 75 प्रश्न · 300 अंक · 180 मिनट' : 'JEE Main Paper 1 (B.E./B.Tech) Structure: 75 Questions · 300 Marks · 180 Minutes'}
        </text>
        {[
          { title: hi ? 'भौतिक विज्ञान (Physics)' : 'Physics', cls: 'stroke-[#1B4D89]', tc: 'fill-[#1B4D89] dark:fill-[#E0B44A]', x: 24 },
          { title: hi ? 'रसायन विज्ञान (Chemistry)' : 'Chemistry', cls: 'stroke-[#4F46E5]', tc: 'fill-[#4F46E5] dark:fill-indigo-300', x: 320 },
          { title: hi ? 'गणित (Mathematics)' : 'Mathematics', cls: 'stroke-[#B88A24]', tc: 'fill-[#B88A24] dark:fill-[#E0B44A]', x: 616 },
        ].map((sub) => (
          <g key={sub.title}>
            <rect x={sub.x} y="48" width="280" height="106" rx="8" className={`fill-white dark:fill-slate-800 ${sub.cls}`} strokeWidth="1.3" />
            <text x={sub.x + 14} y="72" className={`${sub.tc} font-sans text-[12px] font-bold`}>{sub.title}</text>
            <text x={sub.x + 14} y="96" className="fill-[#0C1322] dark:fill-white font-sans text-[11.5px] font-medium">
              {hi ? '• सेक्शन A: 20 अनिवार्य MCQ (80 अंक)' : '• Section A: 20 Mandatory MCQs (80 M)'}
            </text>
            <text x={sub.x + 14} y="118" className="fill-[#0C1322] dark:fill-white font-sans text-[11.5px] font-medium">
              {hi ? '• सेक्शन B: 5 न्यूमेरिकल प्रश्न (20 अंक)' : '• Section B: 5 Numerical Value Qs (20 M)'}
            </text>
            <text x={sub.x + 14} y="140" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]">
              {hi ? 'कुल: 100 अंक | +4 सही, -1 गलत' : 'Subtotal: 100 Marks | +4 / −1'}
            </text>
          </g>
        ))}
        <text x="896" y="180" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Source: jeemain.nta.nic.in (Updated mandatory Section B format)
        </text>
      </svg>
    );
  }

  if (kind === 'jee-allocation') {
    return (
      <AllocationSvg
        title={hi ? 'JEE Main साप्ताहिक अध्ययन समय विभाजन' : 'Recommended Weekly Study Time Allocation (JEE Main PCM)'}
        sourceNote="SatyaRaj ONE Editorial Study Framework"
        blocks={
          hi
            ? [
                { label: 'गणित (समस्या अभ्यास)', pct: 34, cls: 'fill-[#B88A24]' },
                { label: 'भौतिक विज्ञान (कॉन्सेप्ट + न्यूमेरिकल)', pct: 30, cls: 'fill-[#1B4D89]' },
                { label: 'रसायन (NCERT + ऑर्गेनिक/फिजिकल)', pct: 26, cls: 'fill-[#4F46E5]' },
                { label: 'CBT मॉक व त्रुटि विश्लेषण', pct: 10, cls: 'fill-emerald-600' },
              ]
            : [
                { label: 'Mathematics (Problem Drills)', pct: 34, cls: 'fill-[#B88A24]' },
                { label: 'Physics (Concepts + Numericals)', pct: 30, cls: 'fill-[#1B4D89]' },
                { label: 'Chemistry (NCERT + Reactions)', pct: 26, cls: 'fill-[#4F46E5]' },
                { label: 'CBT Mocks & Mistake Bank', pct: 10, cls: 'fill-emerald-600' },
              ]
        }
      />
    );
  }

  if (kind === 'neet-pattern') {
    return (
      <svg viewBox="0 0 920 205" className="w-full h-auto" role="img" aria-label={hi ? 'NEET UG अंक संरचना (720 अंक)' : 'NEET UG 720-Mark Paper Pattern'}>
        <rect x="0" y="0" width="920" height="205" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'NEET UG पैटर्न (कुल: 180 अनिवार्य प्रश्न · 720 अंक · 180 मिनट)' : 'NEET UG Scoring Structure (180 Compulsory Questions · 720 Marks · 180 Minutes)'}
        </text>
        <rect x="24" y="52" width="215" height="26" rx="4" className="fill-[#1B4D89]" />
        <rect x="242" y="52" width="215" height="26" rx="4" className="fill-[#4F46E5]" />
        <rect x="460" y="52" width="217" height="26" rx="4" className="fill-emerald-600" />
        <rect x="680" y="52" width="216" height="26" rx="4" className="fill-teal-600" />
        <text x="131" y="69" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">PHYSICS 25%</text>
        <text x="349" y="69" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">CHEMISTRY 25%</text>
        <text x="568" y="69" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">BOTANY 25%</text>
        <text x="788" y="69" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">ZOOLOGY 25%</text>
        {[
          { x: 24, t: hi ? 'भौतिक विज्ञान' : 'Physics', q: '45 Q · 180 Marks' },
          { x: 242, t: hi ? 'रसायन विज्ञान' : 'Chemistry', q: '45 Q · 180 Marks' },
          { x: 460, t: hi ? 'वनस्पति विज्ञान' : 'Botany', q: '45 Q · 180 Marks' },
          { x: 680, t: hi ? 'जंतु विज्ञान' : 'Zoology', q: '45 Q · 180 Marks' },
        ].map((c) => (
          <g key={c.t}>
            <rect x={c.x} y="92" width="215" height="72" rx="8" className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="1" />
            <text x={c.x + 14} y="118" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-bold">{c.t}</text>
            <text x={c.x + 14} y="140" className="fill-slate-600 dark:fill-slate-300 font-mono text-[11px]">{c.q}</text>
            <text x={c.x + 14} y="156" className="fill-slate-500 dark:fill-slate-400 font-sans text-[9.5px]">+4 Correct | −1 Wrong</text>
          </g>
        ))}
        <text x="896" y="191" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Source: neet.nta.nic.in (Biology = 50% of total marks)
        </text>
      </svg>
    );
  }

  if (kind === 'neet-counselling') {
    return (
      <PipelineSvg
        title={hi ? 'NEET UG परीक्षा से MBBS / BDS / AYUSH प्रवेश प्रक्रिया' : 'NEET UG Counselling & Medical Admission Flow'}
        sourceNote="SatyaRaj ONE · Source: neet.nta.nic.in · mcc.nic.in"
        highlightIdx={2}
        steps={
          hi
            ? [
                { n: '01', t: 'पेन-पेपर परीक्षा', s: 'OMR आधारित (720 अंक)' },
                { n: '02', t: 'AIR व पर्सेंटाइल', s: 'क्वालिफाइंग कटऑफ' },
                { n: '03', t: 'MCC / राज्य काउंसलिंग', s: '15% AIQ · 85% राज्य कोटा' },
                { n: '04', t: 'दस्तावेज़ व प्रवेश', s: 'MBBS / BDS / AYUSH' },
              ]
            : [
                { n: '01', t: 'OMR Exam', s: 'Pen & Paper (720 Marks)' },
                { n: '02', t: 'Result & AIR', s: 'Qualifying Percentile' },
                { n: '03', t: 'MCC & State Rounds', s: '15% AIQ · 85% State Quota' },
                { n: '04', t: 'Reporting & Join', s: 'MBBS / BDS / BAMS / BHMS' },
              ]
        }
      />
    );
  }

  if (kind === 'neet-allocation') {
    return (
      <AllocationSvg
        title={hi ? 'NEET UG साप्ताहिक समय विभाजन (NCERT केंद्रित)' : 'Recommended Weekly Study Time Allocation (NEET UG PCB)'}
        sourceNote="SatyaRaj ONE Editorial Study Framework"
        blocks={
          hi
            ? [
                { label: 'जीव विज्ञान (NCERT लाइन-बाय-लाइन)', pct: 44, cls: 'fill-emerald-600' },
                { label: 'रसायन विज्ञान (NCERT + MCQ)', pct: 24, cls: 'fill-[#4F46E5]' },
                { label: 'भौतिक विज्ञान (न्यूमेरिकल अभ्यास)', pct: 22, cls: 'fill-[#1B4D89]' },
                { label: 'OMR मॉक व त्रुटि समीक्षा', pct: 10, cls: 'fill-[#B88A24]' },
              ]
            : [
                { label: 'Biology (Line-by-Line NCERT)', pct: 44, cls: 'fill-emerald-600' },
                { label: 'Chemistry (NCERT + Reactions)', pct: 24, cls: 'fill-[#4F46E5]' },
                { label: 'Physics (Numerical Drills)', pct: 22, cls: 'fill-[#1B4D89]' },
                { label: 'OMR Mocks & Mistake Review', pct: 10, cls: 'fill-[#B88A24]' },
              ]
        }
      />
    );
  }

  if (kind === 'cuet-structure') {
    return (
      <svg viewBox="0 0 920 190" className="w-full h-auto" role="img" aria-label={hi ? 'CUET UG 3-सेक्शन संरचना' : 'CUET UG Subject Combination Architecture'}>
        <rect x="0" y="0" width="920" height="190" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'CUET UG परीक्षा संरचना (कुल अधिकतम 5 विषय तक चयन · प्रति प्रश्न +5 / -1)' : 'CUET UG Paper Architecture (Select up to 5 Subjects · +5 Correct / −1 Wrong)'}
        </text>
        {[
          {
            x: 24,
            t: hi ? 'भाषा अनुभाग (Languages)' : 'Languages (13 Options)',
            l1: hi ? '• अंग्रेज़ी, हिंदी व 11 अन्य भाषाएँ' : '• English, Hindi & 11 Regional Languages',
            l2: hi ? '• रीडिंग कॉम्प्रिहेंशन, व्याकरण, वोकैब' : '• Reading Comprehension, Grammar, Vocab',
            c: 'stroke-[#1B4D89]',
            tc: 'fill-[#1B4D89] dark:fill-[#E0B44A]',
          },
          {
            x: 320,
            t: hi ? 'डोमेन विषय (Domain Subjects)' : 'Domain Subjects (23 Options)',
            l1: hi ? '• कक्षा 12 NCERT सिलेबस आधारित' : '• Strictly Class 12 NCERT Syllabus',
            l2: hi ? '• 50 प्रश्न / 60 मिनट प्रति विषय' : '• 50 Qs / 60 Min per Domain Paper',
            c: 'stroke-[#4F46E5]',
            tc: 'fill-[#4F46E5] dark:fill-indigo-300',
          },
          {
            x: 616,
            t: hi ? 'जनरल एप्टीट्यूड टेस्ट (GAT)' : 'General Aptitude Test',
            l1: hi ? '• GK, करेंट अफेयर्स, रीजनिंग व गणित' : '• GK, Current Affairs, Reasoning, Quant',
            l2: hi ? '• विश्वविद्यालय व कोर्स की मांग अनुसार' : '• Required by Select Courses & Univs',
            c: 'stroke-[#B88A24]',
            tc: 'fill-[#B88A24] dark:fill-[#E0B44A]',
          },
        ].map((box) => (
          <g key={box.t}>
            <rect x={box.x} y="48" width="280" height="104" rx="8" className={`fill-white dark:fill-slate-800 ${box.c}`} strokeWidth="1.3" />
            <text x={box.x + 14} y="74" className={`${box.tc} font-sans text-[12px] font-bold`}>{box.t}</text>
            <text x={box.x + 14} y="100" className="fill-[#0C1322] dark:fill-white font-sans text-[11px]">{box.l1}</text>
            <text x={box.x + 14} y="122" className="fill-slate-600 dark:fill-slate-300 font-sans text-[11px]">{box.l2}</text>
            <text x={box.x + 14} y="142" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9.5px]">250 Marks per paper (CBT)</text>
          </g>
        ))}
        <text x="896" y="176" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Source: cuet.nta.nic.in (Check university-specific subject mapping)
        </text>
      </svg>
    );
  }

  if (kind === 'cuet-admission') {
    return (
      <PipelineSvg
        title={hi ? 'CUET UG से केंद्रीय विश्वविद्यालय (DU / BHU / JNU) प्रवेश प्रक्रिया' : 'CUET UG Central University Admission Pathway'}
        sourceNote="SatyaRaj ONE · Source: cuet.nta.nic.in"
        highlightIdx={2}
        steps={
          hi
            ? [
                { n: '01', t: 'विषय मैपिंग', s: 'विश्वविद्यालय पोर्टल नियम' },
                { n: '02', t: 'CUET UG CBT', s: 'NCERT कक्षा 12 आधार' },
                { n: '03', t: 'नॉर्मलाइज़्ड स्कोर', s: 'अलग-अलग पोर्टल आवेदन' },
                { n: '04', t: 'सीट आवंटन', s: 'DU CSAS / BHU / JNU' },
              ]
            : [
                { n: '01', t: 'Subject Mapping', s: 'Verify Univ Eligibility' },
                { n: '02', t: 'CUET UG CBT', s: 'Class 12 NCERT Based' },
                { n: '03', t: 'Separate Portals', s: 'Apply to Each Univ' },
                { n: '04', t: 'Merit & Allotment', s: 'DU CSAS / BHU / JNU' },
              ]
        }
      />
    );
  }

  if (kind === 'cuet-allocation') {
    return (
      <AllocationSvg
        title={hi ? 'CUET UG साप्ताहिक समय विभाजन' : 'Recommended Weekly Study Time Allocation (CUET UG)'}
        sourceNote="SatyaRaj ONE Editorial Study Framework"
        blocks={
          hi
            ? [
                { label: 'डोमेन विषय (NCERT कक्षा 12)', pct: 50, cls: 'fill-[#1B4D89]' },
                { label: 'भाषा (रीडिंग व व्याकरण)', pct: 22, cls: 'fill-[#4F46E5]' },
                { label: 'जनरल टेस्ट (GK / रीजनिंग)', pct: 18, cls: 'fill-[#B88A24]' },
                { label: 'CBT मॉक व गति अभ्यास', pct: 10, cls: 'fill-emerald-600' },
              ]
            : [
                { label: 'Domain Subjects (Class 12 NCERT)', pct: 50, cls: 'fill-[#1B4D89]' },
                { label: 'Language (RC & Grammar)', pct: 22, cls: 'fill-[#4F46E5]' },
                { label: 'General Test (GK & Aptitude)', pct: 18, cls: 'fill-[#B88A24]' },
                { label: 'CBT Timed Mocks', pct: 10, cls: 'fill-emerald-600' },
              ]
        }
      />
    );
  }

  // student-journey
  const journey = hi
    ? ['पात्रता समझें', 'सिलेबस देखें', 'रणनीति बनाएं', 'नोट्स पढ़ें', 'MCQs अभ्यास', 'मॉक टेस्ट दें', 'कमज़ोर विषय दोहराएं']
    : ['Check Eligibility', 'Map Syllabus', 'Plan Strategy', 'Study Notes', 'Practice MCQs', 'Take Mock Test', 'Revise Weak Topics'];
  return (
    <svg viewBox="0 0 920 120" className="w-full h-auto" role="img" aria-label={hi ? 'छात्र अध्ययन यात्रा' : 'Complete Student Preparation Journey'}>
      <rect x="0" y="0" width="920" height="120" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
      <text x="24" y="26" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
        {hi ? 'आपकी संपूर्ण तैयारी यात्रा (एक ही प्लेटफ़ॉर्म पर)' : 'Your Complete Preparation Journey on SatyaRaj ONE'}
      </text>
      {journey.map((step, i) => {
        const x = 24 + i * 126;
        return (
          <g key={step}>
            <rect x={x} y="44" width="112" height="44" rx="6" className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="1" />
            <text x={x + 56} y="62" textAnchor="middle" className="fill-[#B88A24] font-mono text-[9.5px] font-bold">
              0{i + 1}
            </text>
            <text x={x + 56} y="78" textAnchor="middle" className="fill-[#0C1322] dark:fill-white font-sans text-[10.5px] font-semibold">
              {step}
            </text>
            {i < journey.length - 1 && (
              <path d={`M ${x + 114} 66 L ${x + 124} 66`} className="stroke-slate-400" strokeWidth="1.5" />
            )}
          </g>
        );
      })}
      <text x="896" y="108" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
        SatyaRaj ONE · One Nation. One Lakshya. One Future.
      </text>
    </svg>
  );
}
