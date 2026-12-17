import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ActionLink from '@/components/common/ActionLink';
import { getEmailUrl, getMapsUrl, getPhoneUrl, getWhatsAppUrl } from '@/lib/links';
import { restaurant } from '@/data/restaurant';

const { booking } = restaurant.content;

export default function Booking() {
  const whatsappUrl = getWhatsAppUrl();
  const phoneUrl = getPhoneUrl();
  const mapsUrl = getMapsUrl();
  const emailUrl = getEmailUrl();

  return (
    <section id="prenota" className="scroll-mt-20 border-t-[3px] border-ink-900 bg-carta-100 py-20 text-ink-900 sm:py-28">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8">
        <div className="press grid items-end gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)] text-ink-900">{booking.title}</h2>
            <p className="mt-6 max-w-[62ch] text-base leading-[1.75] text-ink-700 sm:text-lg">{booking.body}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <ActionLink
              href={whatsappUrl}
              label={booking.whatsappLabel}
              icon={MessageCircle}
              variant="accent"
              external
            />
            <ActionLink href={phoneUrl} label={booking.callLabel} icon={Phone} variant="outline" />
            <ActionLink href={mapsUrl} label={booking.mapsLabel} icon={MapPin} variant="ghost" external />
          </div>
        </div>

        <div className="mt-14 grid border-[3px] border-ink-900 bg-carta-50 md:grid-cols-3">
          <div className="p-7 sm:p-8">
            <MapPin className="h-5 w-5 text-vermiglio-600" strokeWidth={2} aria-hidden="true" />
            <h3 className="display mt-4 text-3xl text-ink-900">Dove siamo</h3>
            <p className="mt-3 text-base font-medium text-ink-800">
              {restaurant.address.street}, {restaurant.address.city}
            </p>
            <p className="mt-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-ink-500">
              {restaurant.address.note}
            </p>
          </div>

          <div className="border-t-[3px] border-ink-900 p-7 sm:p-8 md:border-l-[3px] md:border-t-0">
            <Clock className="h-5 w-5 text-vermiglio-600" strokeWidth={2} aria-hidden="true" />
            <h3 className="display mt-4 text-3xl text-ink-900">Orari</h3>
            <ul className="mt-3 space-y-2 text-ink-800">
              {restaurant.hours.map((slot) => (
                <li key={slot.days}>
                  <span className="font-bold uppercase tracking-[0.06em]">{slot.days}</span>
                  <br />
                  <span className="text-ink-700">{slot.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-[3px] border-ink-900 p-7 sm:p-8 md:border-l-[3px] md:border-t-0">
            <Mail className="h-5 w-5 text-vermiglio-600" strokeWidth={2} aria-hidden="true" />
            <h3 className="display mt-4 text-3xl text-ink-900">Contatti</h3>
            <ul className="mt-3 space-y-2 text-ink-800">
              <li>
                {phoneUrl ? (
                  <a href={phoneUrl} className="font-bold transition-colors hover:text-vermiglio-600">
                    {restaurant.contact.phone}
                  </a>
                ) : (
                  <span className="text-ink-500">Telefono in arrivo</span>
                )}
              </li>
              <li>
                {emailUrl ? (
                  <a href={emailUrl} className="break-all font-medium transition-colors hover:text-vermiglio-600">
                    {restaurant.contact.email}
                  </a>
                ) : (
                  <span className="text-ink-500">Email in arrivo</span>
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
