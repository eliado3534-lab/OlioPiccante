import type { LucideIcon } from 'lucide-react';

type ActionVariant = 'accent' | 'solid' | 'light' | 'outline' | 'outline-light' | 'ghost';

interface ActionLinkProps {
  href: string | null;
  label: string;
  icon?: LucideIcon;
  variant?: ActionVariant;
  className?: string;
  external?: boolean;
}

const variantClasses: Record<ActionVariant, string> = {
  accent: 'bg-vermiglio-500 text-carta-50 hover:bg-ink-900',
  solid: 'bg-ink-900 text-carta-50 hover:bg-vermiglio-500',
  light: 'bg-carta-100 text-ink-900 hover:bg-vermiglio-500 hover:text-carta-50',
  outline: 'border-[3px] border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-carta-50',
  'outline-light': 'border-[3px] border-carta-100/70 text-carta-50 hover:bg-carta-100 hover:text-ink-900',
  ghost: 'px-0 py-1 text-ink-900 underline decoration-2 underline-offset-4 hover:text-vermiglio-600',
};

export default function ActionLink({
  href,
  label,
  icon: Icon,
  variant = 'accent',
  className = '',
  external = false,
}: ActionLinkProps) {
  const base =
    'inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-center text-[0.8rem] font-extrabold uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermiglio-500 focus-visible:ring-offset-2 focus-visible:ring-offset-carta-100';

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Disponibile a breve"
        className={`${base} cursor-not-allowed border-[3px] border-ink-900/15 text-ink-900/35 ${className}`}
      >
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {label}
      </span>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${base} ${variantClasses[variant]} ${className}`}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {label}
    </a>
  );
}
