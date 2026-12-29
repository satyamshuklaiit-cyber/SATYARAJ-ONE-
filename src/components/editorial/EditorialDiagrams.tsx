import { SscDiagramKind } from '@/types/editorial';

interface DiagramProps {
  kind: SscDiagramKind;
  lang: 'en' | 'hi';
}

/**
 * Original SatyaRaj ONE inline SVG educational graphics.
 * Styled to stay sharp in light mode, dark mode, mobile scrolling, and print/PDF exports.
 */
export function EditorialDiagram({ kind, lang }: DiagramProps) {
  const hi = lang === 'hi';

  if (kind === 'selection-pipeline') {
    const steps = hi
      ? [
          { n: '01', t: 'ऑनलाइन आवेदन', s: 'OTR व लाइव फोटो' },
          { n: '02', t: 'टियर-I CBT', s: 'क्वालिफाइंग (200 अंक)' },
          { n: '03', t: 'टियर-II CBT', s: 'मेरिट + कंप्यूटर + DEST' },
          { n: '04', t: 'पोस्ट वरीयता', s: 'ऑनलाइन विकल्प फ़ॉर्म' },
          { n: '05', t: 'अंतिम मेरिट व DV', s: 'विभाग द्वारा सत्यापन' },
        ]
      : [
          { n: '01', t: 'Online Application', s: 'OTR & Live Photo' },
          { n: '02', t: 'Tier-I CBT', s: 'Qualifying (200 Marks)' },
          { n: '03', t: 'Tier-II CBT', s: 'Merit + Computer + DEST' },
          { n: '04', t: 'Post Preference', s: 'Option-cum-Preference' },
          { n: '05', t: 'Final Merit & DV', s: 'Departmental Joining' },
        ];
    return (
      <svg viewBox="0 0 920 175" className="w-full h-auto" role="img" aria-label={hi ? 'SSC CGL चयन प्रक्रिया आरेख' : 'SSC CGL Selection Pipeline Diagram'}>
        <rect x="0" y="0" width="920" height="175" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'SSC CGL चयन प्रक्रिया (एंड-टू-एंड प्रवाह)' : 'SSC CGL Selection Pipeline (End-to-End Flow)'}
        </text>
        {steps.map((st, idx) => {
          const x = 24 + idx * 176;
          return (
            <g key={st.n}>
              <rect
                x={x}
                y="50"
                width="156"
                height="92"
                rx="8"
                className={
                  idx === 2
                    ? 'fill-[#1B4D89] dark:fill-[#1B4D89] stroke-[#1B4D89]'
                    : 'fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600'
                }
                strokeWidth="1.2"
              />
              <text
                x={x + 14}
                y="74"
                className={idx === 2 ? 'fill-[#E0B44A] font-mono text-[11px] font-bold' : 'fill-[#B88A24] font-mono text-[11px] font-bold'}
              >
                {st.n}
              </text>
              <text
                x={x + 14}
                y="98"
                className={idx === 2 ? 'fill-white font-sans text-[12.5px] font-bold' : 'fill-[#0C1322] dark:fill-white font-sans text-[12.5px] font-bold'}
              >
                {st.t}
              </text>
              <text
                x={x + 14}
                y="120"
                className={idx === 2 ? 'fill-blue-100 font-sans text-[10.5px]' : 'fill-slate-500 dark:fill-slate-300 font-sans text-[10.5px]'}
              >
                {st.s}
              </text>
              {idx < steps.length - 1 && (
                <path
                  d={`M ${x + 158} 96 L ${x + 174} 96 M ${x + 168} 91 L ${x + 174} 96 L ${x + 168} 101`}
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
          SatyaRaj ONE · Source: ssc.gov.in
        </text>
      </svg>
    );
  }

  if (kind === 'tier2-architecture') {
    return (
      <svg viewBox="0 0 920 220" className="w-full h-auto" role="img" aria-label={hi ? 'SSC CGL टियर-II पेपर-I संरचना' : 'SSC CGL Tier-II Paper-I Structure'}>
        <rect x="0" y="0" width="920" height="220" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'टियर-II पेपर-I अंक वितरण (कुल मेरिट: 390 अंक)' : 'Tier-II Paper-I Scoring Architecture (Final Merit Basis: 390 Marks)'}
        </text>

        {/* Section I */}
        <rect x="24" y="48" width="275" height="106" rx="8" className="fill-white dark:fill-slate-800 stroke-[#1B4D89]" strokeWidth="1.3" />
        <text x="38" y="70" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-bold">
          {hi ? 'सेक्शन-I (180 अंक · 1 घंटा)' : 'Section I (180 Marks · 1 Hour)'}
        </text>
        <text x="38" y="96" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-semibold">
          {hi ? '• गणितीय क्षमता: 30 प्रश्न (90 अंक)' : '• Mathematical Abilities: 30 Q (90 Marks)'}
        </text>
        <text x="38" y="118" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-semibold">
          {hi ? '• रीजनिंग व तर्कशक्ति: 30 प्रश्न (90 अंक)' : '• Reasoning & GI: 30 Q (90 Marks)'}
        </text>
        <text x="38" y="140" className="fill-slate-500 dark:fill-slate-400 font-sans text-[10px]">
          {hi ? 'प्रत्येक सही +3 | गलत -1' : '+3 Correct | −1 Incorrect'}
        </text>

        {/* Section II */}
        <rect x="318" y="48" width="286" height="106" rx="8" className="fill-white dark:fill-slate-800 stroke-[#4F46E5]" strokeWidth="1.3" />
        <text x="332" y="70" className="fill-[#4F46E5] dark:fill-indigo-300 font-sans text-[11px] font-bold">
          {hi ? 'सेक्शन-II (210 अंक · 1 घंटा)' : 'Section II (210 Marks · 1 Hour)'}
        </text>
        <text x="332" y="96" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-semibold">
          {hi ? '• अंग्रेज़ी भाषा: 45 प्रश्न (135 अंक)' : '• English Comprehension: 45 Q (135 Marks)'}
        </text>
        <text x="332" y="118" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-semibold">
          {hi ? '• सामान्य जागरूकता: 25 प्रश्न (75 अंक)' : '• General Awareness: 25 Q (75 Marks)'}
        </text>
        <text x="332" y="140" className="fill-slate-500 dark:fill-slate-400 font-sans text-[10px]">
          {hi ? 'सर्वाधिक वेटेज: अंग्रेज़ी (34.6%)' : 'Highest single share: English (34.6%)'}
        </text>

        {/* Section III Qualifying */}
        <rect x="623" y="48" width="273" height="106" rx="8" className="fill-amber-50/70 dark:fill-slate-800 stroke-[#B88A24]" strokeWidth="1.3" strokeDasharray="5 3" />
        <text x="637" y="70" className="fill-[#B88A24] dark:fill-[#E0B44A] font-sans text-[11px] font-bold">
          {hi ? 'सेक्शन-III (अनिवार्य · क्वालिफाइंग)' : 'Section III (Mandatory · Qualifying)'}
        </text>
        <text x="637" y="96" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-semibold">
          {hi ? '• कंप्यूटर ज्ञान: 20 प्रश्न (60 अंक, 15 मिनट)' : '• Computer Knowledge: 20 Q (60 M, 15 min)'}
        </text>
        <text x="637" y="118" className="fill-[#0C1322] dark:fill-white font-sans text-[12px] font-semibold">
          {hi ? '• DEST टाइपिंग: 15 मिनट (सत्र-II)' : '• DEST Data Entry Test: 15 min (Session II)'}
        </text>
        <text x="637" y="140" className="fill-slate-600 dark:fill-slate-400 font-sans text-[10px]">
          {hi ? 'मेरिट में नहीं जुड़ता पर पास करना ज़रूरी' : 'Not counted in merit, required to qualify'}
        </text>

        {/* Bottom proportion bar */}
        <rect x="24" y="172" width="198" height="16" rx="4" className="fill-[#1B4D89]" />
        <rect x="224" y="172" width="198" height="16" rx="4" className="fill-sky-600" />
        <rect x="424" y="172" width="297" height="16" rx="4" className="fill-[#4F46E5]" />
        <rect x="723" y="172" width="173" height="16" rx="4" className="fill-[#B88A24]" />
        <text x="123" y="184" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">MATHS 23.1%</text>
        <text x="323" y="184" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">REASONING 23.1%</text>
        <text x="572" y="184" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">ENGLISH 34.6%</text>
        <text x="809" y="184" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">GA 19.2%</text>
        <text x="896" y="208" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Source: ssc.gov.in
        </text>
      </svg>
    );
  }

  if (kind === 'age-relaxation-scale') {
    const bars = hi
      ? [
          { lbl: 'सामान्य (UR) बेस', yrs: 'उदा. 27/30/32 वर्ष', w: 300, c: 'fill-slate-600 dark:fill-slate-400' },
          { lbl: 'OBC (नॉन-क्रीमी)', yrs: '+3 वर्ष', w: 365, c: 'fill-[#1B4D89]' },
          { lbl: 'SC / ST वर्ग', yrs: '+5 वर्ष', w: 415, c: 'fill-[#4F46E5]' },
          { lbl: 'PwBD (अनारक्षित)', yrs: '+10 वर्ष', w: 500, c: 'fill-[#B88A24]' },
          { lbl: 'PwBD (OBC)', yrs: '+13 वर्ष', w: 550, c: 'fill-sky-600' },
          { lbl: 'PwBD (SC/ST)', yrs: '+15 वर्ष', w: 590, c: 'fill-emerald-600' },
        ]
      : [
          { lbl: 'General (UR) Base', yrs: 'Base limit (27 / 30 / 32 yrs)', w: 300, c: 'fill-slate-600 dark:fill-slate-400' },
          { lbl: 'OBC (Non-Creamy)', yrs: '+3 Years', w: 365, c: 'fill-[#1B4D89]' },
          { lbl: 'SC / ST', yrs: '+5 Years', w: 415, c: 'fill-[#4F46E5]' },
          { lbl: 'PwBD (UR)', yrs: '+10 Years', w: 500, c: 'fill-[#B88A24]' },
          { lbl: 'PwBD (OBC)', yrs: '+13 Years', w: 550, c: 'fill-sky-600' },
          { lbl: 'PwBD (SC/ST)', yrs: '+15 Years', w: 590, c: 'fill-emerald-600' },
        ];
    return (
      <svg viewBox="0 0 920 220" className="w-full h-auto" role="img" aria-label={hi ? 'आयु सीमा छूट आरेख' : 'SSC CGL Upper Age Relaxation Scale'}>
        <rect x="0" y="0" width="920" height="220" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'अधिकतम आयु सीमा में श्रेणीवार छूट (पोस्ट की बेस आयु के ऊपर)' : 'Upper Age Relaxation Over Post Base Limit (Central Govt. Norms)'}
        </text>
        {bars.map((b, i) => {
          const y = 46 + i * 25;
          return (
            <g key={b.lbl}>
              <text x="24" y={y + 13} className="fill-[#0C1322] dark:fill-slate-200 font-sans text-[11px] font-medium">
                {b.lbl}
              </text>
              <rect x="190" y={y + 2} width={b.w} height="14" rx="3" className={b.c} />
              <text x={200 + b.w} y={y + 13} className="fill-slate-700 dark:fill-slate-300 font-mono text-[10.5px] font-semibold">
                {b.yrs}
              </text>
            </g>
          );
        })}
        <text x="896" y="208" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Verify exact cut-off date in official notice
        </text>
      </svg>
    );
  }

  if (kind === 'pay-level-ladder') {
    const levels = hi
      ? [
          { lv: 'Level 4', basic: '₹25,500 – ₹81,100', role: 'टैक्स असिस्टेंट / डाक सहायक / UDC', h: 52 },
          { lv: 'Level 5', basic: '₹29,200 – ₹92,300', role: 'ऑडिटर / अकाउंटेंट', h: 74 },
          { lv: 'Level 6', basic: '₹35,400 – ₹1,12,400', role: 'JSO / SI-II / रिसर्च असिस्टेंट', h: 98 },
          { lv: 'Level 7', basic: '₹44,900 – ₹1,42,400', role: 'ASO (CSS/MEA) / IT व GST इंस्पेक्टर', h: 122 },
          { lv: 'Level 8', basic: '₹47,600 – ₹1,51,100', role: 'सहायक लेखा परीक्षा अधिकारी (सूचनानुसार)', h: 142 },
        ]
      : [
          { lv: 'Level 4', basic: '₹25,500 – ₹81,100', role: 'Tax Assistant / PA / SA / UDC', h: 52 },
          { lv: 'Level 5', basic: '₹29,200 – ₹92,300', role: 'Auditor / Accountant', h: 74 },
          { lv: 'Level 6', basic: '₹35,400 – ₹1,12,400', role: 'JSO / SI Gr-II / Research Asst', h: 98 },
          { lv: 'Level 7', basic: '₹44,900 – ₹1,42,400', role: 'ASO (CSS/MEA) / IT & GST Inspector', h: 122 },
          { lv: 'Level 8', basic: '₹47,600 – ₹1,51,100', role: 'AAO (when notified in cycle)', h: 142 },
        ];
    return (
      <svg viewBox="0 0 920 225" className="w-full h-auto" role="img" aria-label={hi ? '7वां वेतन आयोग पे लेवल' : 'SSC CGL 7th CPC Pay Level Ladder'}>
        <rect x="0" y="0" width="920" height="225" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? '7वें वेतन आयोग (7th CPC) के अंतर्गत मूल वेतन स्तर' : '7th CPC Basic Pay Structure Across SSC CGL Post Levels'}
        </text>
        {levels.map((l, i) => {
          const x = 32 + i * 174;
          const y = 178 - l.h;
          return (
            <g key={l.lv}>
              <rect x={x} y={y} width="154" height={l.h} rx="6" className={i === 3 ? 'fill-[#1B4D89]' : i === 4 ? 'fill-[#B88A24]' : 'fill-slate-300 dark:fill-slate-700'} />
              <text x={x + 77} y={y + 18} textAnchor="middle" className={i >= 3 ? 'fill-white font-mono text-[11px] font-bold' : 'fill-[#0C1322] dark:fill-white font-mono text-[11px] font-bold'}>
                {l.lv}
              </text>
              <text x={x + 77} y={y - 8} textAnchor="middle" className="fill-[#0C1322] dark:fill-slate-200 font-mono text-[10px] font-semibold">
                {l.basic}
              </text>
              <text x={x + 77} y="196" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-sans text-[9.5px]">
                {l.role}
              </text>
            </g>
          );
        })}
        <text x="896" y="214" textAnchor="end" className="fill-slate-400 dark:fill-slate-500 font-sans text-[9.5px]">
          SatyaRaj ONE · Basic Pay before DA, HRA &amp; TA
        </text>
      </svg>
    );
  }

  if (kind === 'weekly-timetable') {
    const blocks = hi
      ? [
          { label: 'गणित (कॉन्सेप्ट + 30 प्रश्न)', pct: 32, cls: 'fill-[#1B4D89]' },
          { label: 'अंग्रेज़ी (रीडिंग + ग्रामर + वोकैब)', pct: 28, cls: 'fill-[#4F46E5]' },
          { label: 'रीजनिंग (स्पीड सेट)', pct: 16, cls: 'fill-sky-600' },
          { label: 'GA + करेंट अफेयर्स', pct: 14, cls: 'fill-[#B88A24]' },
          { label: 'मॉक / त्रुटि नोटबुक', pct: 10, cls: 'fill-emerald-600' },
        ]
      : [
          { label: 'Quant (Concept + 30 PYQs)', pct: 32, cls: 'fill-[#1B4D89]' },
          { label: 'English (Reading + Grammar + Vocab)', pct: 28, cls: 'fill-[#4F46E5]' },
          { label: 'Reasoning (Timed Drill)', pct: 16, cls: 'fill-sky-600' },
          { label: 'GA + Static/Current Affairs', pct: 14, cls: 'fill-[#B88A24]' },
          { label: 'Mock Analysis / Mistake Bank', pct: 10, cls: 'fill-emerald-600' },
        ];
    let curX = 24;
    return (
      <svg viewBox="0 0 920 155" className="w-full h-auto" role="img" aria-label={hi ? 'साप्ताहिक समय विभाजन' : 'SSC CGL Weekly Study Allocation'}>
        <rect x="0" y="0" width="920" height="155" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
        <text x="24" y="28" className="fill-[#1B4D89] dark:fill-[#E0B44A] font-sans text-[11px] font-semibold">
          {hi ? 'अनुशंसित साप्ताहिक समय विभाजन (प्रारंभिक 6 महीने)' : 'Recommended Weekly Study Time Allocation (6-Month Beginner Cycle)'}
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
          SatyaRaj ONE Editorial Study Framework
        </text>
      </svg>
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
