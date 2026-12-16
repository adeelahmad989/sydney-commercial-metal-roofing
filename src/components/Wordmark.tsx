import { site } from '@/config/site';

/** Simple typographic wordmark. Replace with an approved logo file when supplied. */
export function Wordmark({ dark = false, light = false }: { dark?: boolean; light?: boolean }) {
  const textClass = dark ? 'text-brand-black' : light ? 'text-white' : 'text-brand-black';
  return (
    <span className={`inline-flex items-baseline gap-2 ${textClass}`}>
      <span className="inline-block h-[18px] w-[18px] translate-y-[2px] bg-brand-orange" aria-hidden="true" />
      <span className="text-[15px] font-bold leading-none tracking-tight sm:text-[16px]">
        Sydney Commercial
        <span className="block text-[11px] font-normal tracking-[0.18em] uppercase opacity-70 mt-0.5">
          Metal Roofing
        </span>
      </span>
    </span>
  );
}
