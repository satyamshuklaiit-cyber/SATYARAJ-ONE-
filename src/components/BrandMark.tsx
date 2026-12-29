const LOGO_SRC = '/assets/aistudio/Web_Header_Light_defc74a7.png';

export function BrandMark({
  inverted = false,
  size = 'md',
}: {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightClass =
    size === 'lg'
      ? 'h-14 sm:h-16 md:h-[72px]'
      : size === 'sm'
        ? 'h-10 sm:h-11'
        : 'h-11 sm:h-[52px]';

  const plateClass = inverted
    ? 'bg-white rounded-xl px-3 py-1.5 shadow-sm'
    : 'dark:bg-white dark:rounded-xl dark:px-3 dark:py-1.5';

  return (
    <span className={`inline-flex items-center shrink-0 select-none ${plateClass}`}>
      <img
        src={LOGO_SRC}
        alt="SatyaRaj ONE — One Nation. One Lakshya. One Future."
        className={`${heightClass} w-auto max-w-[230px] sm:max-w-[280px] object-contain block`}
      />
    </span>
  );
}

