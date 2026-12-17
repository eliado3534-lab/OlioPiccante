import { MessageCircle, Phone } from 'lucide-react';
import ActionLink from '@/components/common/ActionLink';
import { getPhoneUrl, getWhatsAppUrl } from '@/lib/links';
import { restaurant } from '@/data/restaurant';

const { booking } = restaurant.content;

export default function MobileBookingBar() {
  const whatsappUrl = getWhatsAppUrl();
  const phoneUrl = getPhoneUrl();

  if (!whatsappUrl && !phoneUrl) return null;

  return (
    <nav
      aria-label="Prenotazione rapida"
      className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-ink-900 bg-carta-100 md:hidden"
    >
      <div className="flex items-center gap-3 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <ActionLink
          href={whatsappUrl}
          label={booking.whatsappCompactLabel}
          icon={MessageCircle}
          variant="accent"
          external
          className="min-w-0 flex-1 !px-3"
        />
        <ActionLink
          href={phoneUrl}
          label={booking.callCompactLabel}
          icon={Phone}
          variant="outline"
          className="min-w-0 flex-1 !px-3"
        />
      </div>
    </nav>
  );
}
