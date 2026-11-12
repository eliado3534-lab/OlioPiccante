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
    <footer className="bg-burgundy-950 text-cream-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div className="space-y-5">
          <Logo className="text-cream-100" />
          <p className="max-w-xs text-sm leading-relaxed text-cream-300">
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
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 transition duration-300 ${
                    available ? 'hover:-translate-y-0.5 hover:border-cream-100 hover:bg-cream-100 hover:text-burgundy-950' : 'cursor-not-allowed opacity-40'
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
                </a>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="font-display text-xl text-cream-100">Visita il ristorante</h3>
          <p className="leading-relaxed text-cream-300">
            {restaurant.address.street}, {restaurant.address.city}
          </p>
          {restaurant.hours.map((slot) => (
            <p key={slot.days} className="leading-relaxed text-cream-300">
              {slot.days}: {slot.time}
            </p>
          ))}
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="font-display text-xl text-cream-100">Informazioni</h3>
          <ul className="space-y-3">
            <li>
              <a href="/menu" className="text-cream-300 transition hover:text-cream-100">Menu digitale</a>
            </li>
            {restaurant.legal.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-cream-300 transition hover:text-cream-100">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-cream-300 sm:flex-row sm:px-8">
          <p>
            &copy; {year} {restaurant.name}. Tutti i diritti riservati.
          </p>
          <span className="rounded-full border border-cream-100/20 px-3 py-1 uppercase tracking-[0.2em]">
            {restaurant.demoBadge}
          </span>
        </div>
      </div>
    </footer>
  );
}
