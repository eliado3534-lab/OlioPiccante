import { restaurant } from '@/data/restaurant';

interface LogoProps {
  className?: string;
}

/**
 * Manifesto wordmark: a crimson counter rotating on its axis beside the name
 * pressed in two tiers of display caps. No glyph stands in for the mark.
 */
export default function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="/"
      aria-label={restaurant.name}
      className={`group inline-flex items-end gap-2.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="mb-[0.45rem] h-3.5 w-3.5 shrink-0 bg-vermiglio-500 transition-transform duration-500 ease-out group-hover:rotate-[225deg]"
      />
      <span className="display leading-[0.78]">
        <span className="block text-[1.3rem] tracking-[-0.03em]">Olio</span>
        <span className="block text-[1.3rem] tracking-[-0.03em]">Piccante</span>
      </span>
    </a>
  );
}
