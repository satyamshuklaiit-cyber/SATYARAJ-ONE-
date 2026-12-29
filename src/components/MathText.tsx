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

function findMatchingBrace(str: string, openBraceIdx: number): number {
  let depth = 0;
  for (let k = openBraceIdx; k < str.length; k++) {
    if (str[k] === '{') depth++;
    else if (str[k] === '}') {
      depth--;
      if (depth === 0) return k;
    }
  }
  return -1;
}

function formatMathSegment(raw: string, keyPrefix: string, depth = 0): React.ReactNode[] {
  if (depth > 8) return [raw];
  let expr = raw.trim();
  // Replace common LaTeX symbol macros safely
  for (const [macro, sym] of Object.entries(GREEK_AND_SYMBOLS)) {
    expr = expr.split(macro).join(sym);
  }
  expr = expr.replace(/\\vec\{([^{}]+)\}/g, '$1⃗');
  expr = expr.replace(/\\hat\{([^{}]+)\}/g, '$1̂');
  expr = expr.replace(/\\text\{([^{}]+)\}/g, '$1');
  expr = expr.replace(/\\mathrm\{([^{}]+)\}/g, '$1');
  expr = expr.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');

  const nodes: React.ReactNode[] = [];
  let i = 0;
  let tokenIdx = 0;

  while (i < expr.length) {
    // Handle \frac{num}{den} with balanced nested braces
    if (expr.startsWith('\\frac{', i)) {
      const numOpen = i + 5;
      const numEnd = findMatchingBrace(expr, numOpen);
      if (numEnd !== -1 && expr[numEnd + 1] === '{') {
        const denOpen = numEnd + 1;
        const denEnd = findMatchingBrace(expr, denOpen);
        if (denEnd !== -1) {
          const num = expr.slice(numOpen + 1, numEnd);
          const den = expr.slice(denOpen + 1, denEnd);
          nodes.push(
            <span key={`${keyPrefix}-f-${tokenIdx++}`} className="math-frac">
              <span className="math-frac-num">
                {formatMathSegment(num, `${keyPrefix}-n-${tokenIdx}`, depth + 1)}
              </span>
              <span className="math-frac-den">
                {formatMathSegment(den, `${keyPrefix}-d-${tokenIdx}`, depth + 1)}
              </span>
            </span>,
          );
          i = denEnd + 1;
          continue;
        }
      }
      // Malformed \frac fallback: emit literal text and advance past '\\frac{'
      nodes.push(<React.Fragment key={`${keyPrefix}-tf-${tokenIdx++}`}>{'\\frac{'}</React.Fragment>);
      i += 6;
      continue;
    }

    // Handle ^{...} or ^x
    if (expr[i] === '^') {
      if (expr[i + 1] === '{') {
        const end = findMatchingBrace(expr, i + 1);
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
      nodes.push(<React.Fragment key={`${keyPrefix}-care-${tokenIdx++}`}>{'^'}</React.Fragment>);
      i += 1;
      continue;
    }

    // Handle _{...} or _x
    if (expr[i] === '_') {
      if (expr[i + 1] === '{') {
        const end = findMatchingBrace(expr, i + 1);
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
      nodes.push(<React.Fragment key={`${keyPrefix}-und-${tokenIdx++}`}>{'_'}</React.Fragment>);
      i += 1;
      continue;
    }

    // Collect plain run (guaranteed forward progress)
    let j = i;
    while (j < expr.length && expr[j] !== '^' && expr[j] !== '_' && !expr.startsWith('\\frac{', j)) {
      j++;
    }
    if (j === i) {
      nodes.push(<React.Fragment key={`${keyPrefix}-c-${tokenIdx++}`}>{expr[i]}</React.Fragment>);
      i += 1;
    } else {
      nodes.push(<React.Fragment key={`${keyPrefix}-t-${tokenIdx++}`}>{expr.slice(i, j)}</React.Fragment>);
      i = j;
    }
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
