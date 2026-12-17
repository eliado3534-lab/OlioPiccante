import { Mail, MapPin, Phone } from 'lucide-react';
import SafeImage from '@/components/common/SafeImage';
import ActionLink from '@/components/common/ActionLink';
import { getEmailUrl, getPhoneUrl } from '@/lib/links';
import { restaurant } from '@/data/restaurant';

const { hero } = restaurant.content;

export default function Hero() {
  const phoneUrl = getPhoneUrl();
  const emailUrl = getEmailUrl();

  const marqueeText = `${restaurant.shortName.toUpperCase()} · DAL ${restaurant.foundedYear} · ${restaurant.city.toUpperCase()} · CUCINA TRADIZIONALE · PRIMI · SECONDI · PIZZE · `;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink-950 text-carta-100">
      <SafeImage
        src={restaurant.images.hero.src}
        alt={restaurant.images.hero.alt}
        loading="eager"
        fallbackClassName="bg-ink-900 text-carta-300/30"
        className="absolute inset-0 -z-30 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-b from-ink-950/45 via-ink-950/20 to-ink-950/85"
      />

      {/* Diagonal crimson manifesto band (scroll-driven) */}
      <div
        aria-hidden="true"
        className="hero-band pointer-events-none absolute -left-[15vw] top-[18vh] -z-10 h-32 w-[130vw] -rotate-[7deg] bg-vermiglio-500/65 mix-blend-multiply sm:h-44"
      />

      <div className="mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:pt-36">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="press-in min-w-0 lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.26em] text-vermiglio-300">
              <span>{restaurant.city}</span>
              <span aria-hidden="true">·</span>
              <span>Dal {restaurant.foundedYear}</span>
              <span aria-hidden="true">·</span>
              <span className="border border-carta-100/30 px-2 py-0.5 text-carta-200">{restaurant.demoBadge}</span>
            </div>

            <h1 className="hero-mast display text-[clamp(2.35rem,9vw,7.5rem)] tracking-[-0.02em] text-carta-50">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-2xl border-l-[3px] border-vermiglio-500 pl-4 text-lg font-bold leading-snug tracking-tight text-carta-100 sm:text-2xl">
              {hero.tagline}
            </p>
          </div>

          <div className="press-in min-w-0 lg:col-span-4 lg:border-l-[3px] lg:border-vermiglio-500 lg:pl-8 [animation-delay:120ms]">
            <p className="text-base leading-relaxed text-carta-200 sm:text-lg">{hero.subtitle}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ActionLink href={hero.primaryCta.href} label={hero.primaryCta.label} variant="accent" />
              <ActionLink href={hero.secondaryCta.href} label={hero.secondaryCta.label} variant="outline-light" />
            </div>
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t-[3px] border-carta-100/20 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-carta-200/90 sm:text-sm">
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-vermiglio-400" aria-hidden="true" />
            <span>
              {restaurant.address.street}, {restaurant.address.city}
            </span>
          </li>
          {phoneUrl && (
            <li>
              <a href={phoneUrl} className="flex items-center gap-2 transition-colors hover:text-vermiglio-300">
                <Phone className="h-4 w-4 shrink-0 text-vermiglio-400" aria-hidden="true" />
                <span>{restaurant.contact.phone}</span>
              </a>
            </li>
          )}
          {emailUrl && (
            <li>
              <a href={emailUrl} className="flex items-center gap-2 transition-colors hover:text-vermiglio-300">
                <Mail className="h-4 w-4 shrink-0 text-vermiglio-400" aria-hidden="true" />
                <span>{restaurant.contact.email}</span>
              </a>
            </li>
          )}
        </ul>
      </div>

      {/* Manifesto ticker strip */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y-[3px] border-ink-950 bg-vermiglio-500 py-2.5 text-carta-50"
      >
        <div className="animate-marquee flex w-max gap-2 whitespace-nowrap font-display text-lg tracking-[0.06em] sm:text-xl">
          <span className="pr-2">{marqueeText}</span>
          <span className="pr-2">{marqueeText}</span>
        </div>
      </div>
    </section>
  );
}
