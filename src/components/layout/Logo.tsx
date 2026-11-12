import { Flame } from 'lucide-react';
import { restaurant } from '@/data/restaurant';

interface LogoProps {
  className?: string;
  textClassName?: string;
}

export default function Logo({ className = '', textClassName = '' }: LogoProps) {
  return (
    <a href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label={restaurant.name}>
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current transition duration-500 group-hover:rotate-12">
        <Flame className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className={`leading-none ${textClassName}`}>
        <span className="block font-display text-2xl font-semibold tracking-wide">{restaurant.shortName}</span>
        <span className="block text-[0.65rem] font-bold uppercase tracking-[0.3em] opacity-80">
          Dal {restaurant.foundedYear}
        </span>
      </span>
    </a>
  );
}
