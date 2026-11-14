import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ActionLink from '@/components/common/ActionLink';
import Reveal from '@/components/common/Reveal';
import { getEmailUrl, getMapsUrl, getPhoneUrl, getWhatsAppUrl } from '@/lib/links';
import { restaurant } from '@/data/restaurant';

const { booking } = restaurant.content;

export default function Booking() {
  const whatsappUrl = getWhatsAppUrl();
  const phoneUrl = getPhoneUrl();
  const mapsUrl = getMapsUrl();
  const emailUrl = getEmailUrl();

  return (
    <section id="prenota" className="scroll-mt-20 bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-olive-600">{booking.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.15] text-burgundy-950 sm:text-5xl">
            {booking.title}
          </h2>
          <p className="mt-6 text-base leading-[1.75] text-stone-600 sm:text-lg">{booking.body}</p>
        </Reveal>

        <Reveal delay={150} className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <ActionLink
            href={whatsappUrl}
            label={booking.whatsappLabel}
            icon={MessageCircle}
            variant="outline"
            external
            className="!px-8 !py-4 text-base"
          />
          <ActionLink
            href={phoneUrl}
            label={booking.callLabel}
            icon={Phone}
            variant="outline"
            className="!px-8 !py-4 text-base"
          />
          <ActionLink
            href={mapsUrl}
            label={booking.mapsLabel}
            icon={MapPin}
            variant="outline"
            external
            className="!px-8 !py-4 text-base"
          />
        </Reveal>

        <Reveal delay={250} className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-cream-50 p-8 ring-1 ring-burgundy-900/5">
            <MapPin className="h-6 w-6 text-olive-600" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl text-burgundy-950">Dove siamo</h3>
            <p className="mt-3 text-stone-600">
              {restaurant.address.street}, {restaurant.address.city}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-stone-500">{restaurant.address.note}</p>
          </div>

          <div className="rounded-3xl bg-cream-50 p-8 ring-1 ring-burgundy-900/5">
            <Clock className="h-6 w-6 text-olive-600" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl text-burgundy-950">Orari</h3>
            <ul className="mt-3 space-y-2 text-stone-600">
              {restaurant.hours.map((slot) => (
                <li key={slot.days}>
                  <span className="font-bold text-stone-700">{slot.days}</span>
                  <br />
                  {slot.time}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-cream-50 p-8 ring-1 ring-burgundy-900/5">
            <Mail className="h-6 w-6 text-olive-600" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl text-burgundy-950">Contatti</h3>
            <ul className="mt-3 space-y-2 text-stone-600">
              <li>
                {phoneUrl ? (
                  <a href={phoneUrl} className="transition hover:text-burgundy-700">{restaurant.contact.phone}</a>
                ) : (
                  <span className="text-stone-500">Telefono in arrivo</span>
                )}
              </li>
              <li>
                {emailUrl ? (
                  <a href={emailUrl} className="break-all transition hover:text-burgundy-700">{restaurant.contact.email}</a>
                ) : (
                  <span className="text-stone-500">Email in arrivo</span>
                )}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
