import React from 'react';

const GREEK_AND_SYMBOLS: Record<string, string> = {
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\delta': 'δ',
  '\\Delta': 'Δ',
  '\\epsilon': 'ε',
  '\\varepsilon': 'ε',
  '\\theta': 'θ',
  '\\lambda': 'λ',
  '\\mu': 'μ',
  '\\pi': 'π',
  '\\sigma': 'σ',
  '\\Sigma': 'Σ',
  '\\phi': 'φ',
  '\\Phi': 'Φ',
  '\\omega': 'ω',
  '\\Omega': 'Ω',
  '\\infty': '∞',
  '\\pm': '±',
  '\\times': '×',
  '\\cdot': '·',
  '\\div': '÷',
  '\\le': '≤',
  '\\ge': '≥',
  '\\neq': '≠',
  '\\approx': '≈',
  '\\propto': '∝',
  '\\rightarrow': '→',
  '\\to': '→',
  '\\Rightarrow': '⇒',
  '\\int': '∫',
  '\\oint': '∮',
  '\\sum': '∑',
  '\\partial': '∂',
  '\\degree': '°',
  '\\circ': '°',
  '\\in': '∈',
};

function formatMathSegment(raw: string, keyPrefix: string): React.ReactNode[] {
  let expr = raw.trim();
  // Replace common LaTeX symbol macros safely
  for (const [macro, sym] of Object.entries(GREEK_AND_SYMBOLS)) {
    expr = expr.split(macro).join(sym);
  }
  expr = expr.replace(/\\vec\{([^}]+)\}/g, '$1⃗');
  expr = expr.replace(/\\hat\{([^}]+)\}/g, '$1̂');
  expr = expr.replace(/\\text\{([^}]+)\}/g, '$1');
  expr = expr.replace(/\\mathrm\{([^}]+)\}/g, '$1');
  expr = expr.replace(/\\sqrt\{([^}]+)\}/g, '√($1)');

  const nodes: React.ReactNode[] = [];
  let i = 0;
  let tokenIdx = 0;

  while (i < expr.length) {
    // Handle \frac{num}{den}
    if (expr.startsWith('\\frac{', i)) {
      const numStart = i + 6;
      const numEnd = expr.indexOf('}', numStart);
      if (numEnd !== -1 && expr[numEnd + 1] === '{') {
        const denStart = numEnd + 2;
        const denEnd = expr.indexOf('}', denStart);
        if (denEnd !== -1) {
          const num = expr.slice(numStart, numEnd);
          const den = expr.slice(denStart, denEnd);
          nodes.push(
            <span key={`${keyPrefix}-f-${tokenIdx++}`} className="math-frac">
              <span className="math-frac-num">{formatMathSegment(num, `${keyPrefix}-n-${tokenIdx}`)}</span>
              <span className="math-frac-den">{formatMathSegment(den, `${keyPrefix}-d-${tokenIdx}`)}</span>
            </span>,
          );
          i = denEnd + 1;
          continue;
        }
      }
    }

    // Handle ^{...} or ^x
    if (expr[i] === '^') {
      if (expr[i + 1] === '{') {
        const end = expr.indexOf('}', i + 2);
        if (end !== -1) {
          nodes.push(
            <sup key={`${keyPrefix}-sup-${tokenIdx++}`} className="text-[0.75em] align-super">
              {expr.slice(i + 2, end)}
            </sup>,
          );
          i = end + 1;
          continue;
        }
      } else if (i + 1 < expr.length) {
        nodes.push(
          <sup key={`${keyPrefix}-sup-${tokenIdx++}`} className="text-[0.75em] align-super">
            {expr[i + 1]}
          </sup>,
        );
        i += 2;
        continue;
      }
    }

    // Handle _{...} or _x
    if (expr[i] === '_') {
      if (expr[i + 1] === '{') {
        const end = expr.indexOf('}', i + 2);
        if (end !== -1) {
          nodes.push(
            <sub key={`${keyPrefix}-sub-${tokenIdx++}`} className="text-[0.75em] align-sub">
              {expr.slice(i + 2, end)}
            </sub>,
          );
          i = end + 1;
          continue;
        }
      } else if (i + 1 < expr.length) {
        nodes.push(
          <sub key={`${keyPrefix}-sub-${tokenIdx++}`} className="text-[0.75em] align-sub">
            {expr[i + 1]}
          </sub>,
        );
        i += 2;
        continue;
      }
    }

    // Collect plain run
    let j = i;
    while (j < expr.length && expr[j] !== '^' && expr[j] !== '_' && !expr.startsWith('\\frac{', j)) {
      j++;
    }
    nodes.push(<React.Fragment key={`${keyPrefix}-t-${tokenIdx++}`}>{expr.slice(i, j)}</React.Fragment>);
    i = j;
  }

  return nodes;
}

/**
 * XSS-safe, zero-dependency React mathematical & chemical equation renderer.
 * Supports inline `$...$` and block `$$...$$` LaTeX expressions (\frac, ^, _, \sqrt, Greek symbols)
 * alongside plain Unicode formulas.
 */
export function MathText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  if (!text) return null;

  // Split by $$...$$ or $...$
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          return (
            <span
              key={idx}
              className="block my-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-950 text-amber-300 font-mono text-sm sm:text-[15px] text-center overflow-x-auto"
            >
              {formatMathSegment(part.slice(2, -2), `b-${idx}`)}
            </span>
          );
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          return (
            <span
              key={idx}
              className="font-mono text-[0.95em] px-1 py-0.5 rounded bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 inline-block"
            >
              {formatMathSegment(part.slice(1, -1), `i-${idx}`)}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}
