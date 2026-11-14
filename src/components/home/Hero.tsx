import { Mail, MapPin, Phone } from 'lucide-react';
import SafeImage from '@/components/common/SafeImage';
import ActionLink from '@/components/common/ActionLink';
import { getEmailUrl, getPhoneUrl } from '@/lib/links';
import { restaurant } from '@/data/restaurant';

const { hero } = restaurant.content;

export default function Hero() {
  const phoneUrl = getPhoneUrl();
  const emailUrl = getEmailUrl();

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-burgundy-950 text-cream-100">
      <SafeImage
        src={restaurant.images.hero.src}
        alt={restaurant.images.hero.alt}
        loading="eager"
        fallbackClassName="bg-gradient-to-br from-burgundy-900 via-burgundy-800 to-olive-900 text-cream-200/40"
        className="absolute inset-0 -z-20 h-full w-full origin-center object-cover animate-slow-zoom motion-reduce:animate-none"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-burgundy-950/85 via-burgundy-950/65 to-burgundy-950/95" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-burgundy-950/70 via-transparent to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
        <div className="max-w-3xl">
          <p className="animate-fade-up text-xs font-bold uppercase tracking-[0.3em] text-ochre-200 motion-reduce:animate-none">
            {hero.eyebrow}
          </p>
          <h1 className="animate-fade-up mt-6 font-display text-5xl font-medium leading-[1.1] sm:text-6xl lg:text-7xl [animation-delay:150ms] motion-reduce:animate-none">
            {hero.title}
          </h1>
          <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-cream-200/90 sm:text-lg [animation-delay:300ms] motion-reduce:animate-none">
            {hero.subtitle}
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row [animation-delay:450ms] motion-reduce:animate-none">
            <ActionLink href={hero.primaryCta.href} label={hero.primaryCta.label} variant="light" />
            <ActionLink
              href={hero.mobileCta.href}
              label={hero.mobileCta.label}
              variant="outline"
              className="border-cream-100/60 text-cream-100 hover:bg-cream-100 hover:text-burgundy-950 md:hidden"
            />
          </div>
        </div>

        <ul className="animate-fade-up mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-cream-100/20 pt-8 text-sm text-cream-200/90 [animation-delay:600ms] motion-reduce:animate-none">
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-ochre-200" aria-hidden="true" />
            {restaurant.address.street}, {restaurant.address.city}
          </li>
          {phoneUrl && (
            <li>
              <a href={phoneUrl} className="flex items-center gap-2 transition hover:text-cream-100">
                <Phone className="h-4 w-4 text-ochre-200" aria-hidden="true" />
                {restaurant.contact.phone}
              </a>
            </li>
          )}
          {emailUrl && (
            <li>
              <a href={emailUrl} className="flex items-center gap-2 transition hover:text-cream-100">
                <Mail className="h-4 w-4 text-ochre-200" aria-hidden="true" />
                {restaurant.contact.email}
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
