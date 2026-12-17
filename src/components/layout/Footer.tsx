import { Instagram, Facebook } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import { restaurant } from '@/data/restaurant';

const socialIcons = {
  Instagram,
  Facebook,
} as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-[3px] border-vermiglio-500 bg-ink-950 text-carta-200">
      <div className="mx-auto grid max-w-[110rem] gap-12 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div className="space-y-5">
          <Logo className="text-carta-100" />
          <p className="max-w-xs text-sm leading-relaxed text-carta-300">
            Dal {restaurant.foundedYear}, cucina italiana e tradizione romana nel cuore di {restaurant.city}.
          </p>
          <div className="flex items-center gap-3">
            {restaurant.social.map((item) => {
              const Icon = socialIcons[item.label as keyof typeof socialIcons];
              const available = Boolean(item.href);
              return (
                <a
                  key={item.label}
                  href={available ? item.href : undefined}
                  target={available ? '_blank' : undefined}
                  rel={available ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  aria-disabled={!available}
                  title={available ? item.label : 'Disponibile a breve'}
                  className={`flex h-11 w-11 items-center justify-center border-[2px] border-carta-100/25 transition-colors duration-200 ${
                    available
                      ? 'hover:border-vermiglio-500 hover:bg-vermiglio-500 hover:text-carta-50'
                      : 'cursor-not-allowed opacity-40'
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
                </a>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="display text-2xl text-carta-100">Visita il ristorante</h3>
          <p className="leading-relaxed text-carta-300">
            {restaurant.address.street}, {restaurant.address.city}
          </p>
          {restaurant.hours.map((slot) => (
            <p key={slot.days} className="leading-relaxed text-carta-300">
              {slot.days}: {slot.time}
            </p>
          ))}
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="display text-2xl text-carta-100">Informazioni</h3>
          <ul className="space-y-3">
            <li>
              <a href="/menu" className="text-carta-300 transition-colors hover:text-vermiglio-400">
                Menu digitale
              </a>
            </li>
            {restaurant.legal.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-carta-300 transition-colors hover:text-vermiglio-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-carta-100/15">
        <div className="mx-auto flex max-w-[110rem] flex-col items-center justify-between gap-3 px-5 py-6 pb-24 text-xs font-bold uppercase tracking-[0.14em] text-carta-300 sm:flex-row sm:px-8 md:pb-6">
          <p>
            &copy; {year} {restaurant.name}. Tutti i diritti riservati.
          </p>
          <span className="border-[2px] border-carta-100/30 px-3 py-1 text-carta-100">
            {restaurant.demoBadge}
          </span>
        </div>
      </div>
    </footer>
  );
}
