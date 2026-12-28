export function BrandMark({
  inverted = false,
  size = 'md',
}: {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl tracking-tight'
      : size === 'sm'
        ? 'text-base tracking-tight'
        : 'text-lg sm:text-xl tracking-tight';

  return (
    <span
      className={`inline-flex items-baseline font-editorial font-semibold whitespace-nowrap shrink-0 select-none ${sizeClass}`}
    >
      <span className={inverted ? 'text-white' : 'text-[#0C1322] dark:text-slate-100'}>
        SatyaRaj&nbsp;
      </span>
      <span className={inverted ? 'text-[#E0B44A]' : 'text-[#B88A24] dark:text-[#E0B44A]'}>
        ONE
      </span>
    </span>
  );
}
