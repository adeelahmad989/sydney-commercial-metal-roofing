/** Text-only wordmark set in Sora. Replace with an approved logo file when supplied. */
export function Wordmark({
  light = false,
  size = 'md',
}: {
  dark?: boolean;
  light?: boolean;
  size?: 'md' | 'lg';
}) {
  const textClass = light ? 'text-white' : 'text-brand-black';
  const ruleClass = light ? 'bg-white/35' : 'bg-brand-black/30';
  const large = size === 'lg';
  return (
    <span data-testid="wordmark" className={`inline-flex flex-col font-display leading-none ${textClass}`}>
      <span
        className={`font-bold uppercase tracking-[0.08em] ${large ? 'text-[20px] sm:text-[22px]' : 'text-[15px] sm:text-[17px]'}`}
      >
        Sydney Commercial
      </span>
      <span className={`flex items-center gap-2.5 ${large ? 'mt-2.5' : 'mt-1.5'}`}>
        <span className={`h-px flex-1 ${ruleClass}`} aria-hidden="true" />
        <span
          className={`font-semibold uppercase tracking-[0.34em] opacity-75 ${large ? 'text-[11px] sm:text-[12px]' : 'text-[9px] sm:text-[10px]'}`}
        >
          Metal Roofing
        </span>
        <span className={`h-px flex-1 ${ruleClass}`} aria-hidden="true" />
      </span>
    </span>
  );
}
