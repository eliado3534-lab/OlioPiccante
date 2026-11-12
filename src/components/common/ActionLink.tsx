import type { LucideIcon } from 'lucide-react';

type ActionVariant = 'primary' | 'outline' | 'light';

interface ActionLinkProps {
  href: string | null;
  label: string;
  icon?: LucideIcon;
  variant?: ActionVariant;
  className?: string;
  external?: boolean;
}

const variantClasses: Record<ActionVariant, string> = {
  primary:
    'bg-burgundy-700 text-cream-100 shadow-lg shadow-burgundy-900/20 hover:bg-burgundy-800 focus-visible:ring-burgundy-700',
  outline:
    'border border-burgundy-700 text-burgundy-700 hover:bg-burgundy-700 hover:text-cream-100 focus-visible:ring-burgundy-700',
  light:
    'bg-cream-100 text-burgundy-900 shadow-lg shadow-black/20 hover:bg-white focus-visible:ring-cream-100',
};

export default function ActionLink({
  href,
  label,
  icon: Icon,
  variant = 'primary',
  className = '',
  external = false,
}: ActionLinkProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${className}`;

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Disponibile a breve"
        className={`${base} cursor-not-allowed border border-stone-300 bg-stone-100 text-stone-500`}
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
      className={`${base} ${variantClasses[variant]} hover:-translate-y-0.5 active:translate-y-0`}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {label}
    </a>
  );
}
