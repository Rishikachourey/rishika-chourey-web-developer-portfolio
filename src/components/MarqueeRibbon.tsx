import { MARQUEE_ITEMS } from '../data/defaultPortfolio';

interface MarqueeRibbonProps {
  items?: string[];
}

export function MarqueeRibbon({ items = MARQUEE_ITEMS }: MarqueeRibbonProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label="Technologies and services"
      className="marquee-wrapper overflow-hidden border-y border-[#27272A] bg-gradient-to-r from-[#0A0A0A] via-[#1F1F23] to-[#0A0A0A] py-4 select-none shadow-[0_12px_32px_-16px_rgba(0,0,0,0.4)]"
    >
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee items-center">
          {repeated.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-7 pr-7 text-sm md:text-base font-medium text-[#F4F4F5] whitespace-nowrap"
            >
              <span className="transition-colors duration-200 hover:text-[#A1A1AA]">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#71717A] font-bold">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
