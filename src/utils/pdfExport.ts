/**
 * Triggers a clean A4 textbook Save-as-PDF / Print flow without using window.open().
 * The caller renders the full printable chapter inside a `.print-only-sheet` container
 * styled via `@media print` in `src/index.css`.
 */
export function exportChapterAsPdf(fileLabel: string): void {
  const prevTitle = document.title;
  const cleanTitle = fileLabel
    .replace(/[^a-zA-Z0-9\-_ ]+/g, ' ')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .slice(0, 90);

  if (cleanTitle) {
    document.title = cleanTitle;
  }

  // Toggle body print flag so @media print displays the complete textbook sheet
  document.body.classList.add('exporting-chapter-pdf');

  const cleanup = () => {
    document.title = prevTitle;
    document.body.classList.remove('exporting-chapter-pdf');
    window.removeEventListener('afterprint', cleanup);
  };

  window.addEventListener('afterprint', cleanup);

  // Defer one frame so React/CSS print rules settle cleanly
  window.setTimeout(() => {
    window.print();
    // Safety fallback if browser does not fire afterprint in headless/iframe contexts
    window.setTimeout(cleanup, 1500);
  }, 60);
}
