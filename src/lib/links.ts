import { restaurant } from '@/data/restaurant';

export function getWhatsAppUrl(): string | null {
  const number = restaurant.contact.whatsapp.replace(/\D/g, '');
  if (!number) return null;
  const text = encodeURIComponent(restaurant.contact.whatsappMessage);
  return `https://wa.me/${number}?text=${text}`;
}

export function getPhoneUrl(): string | null {
  const number = restaurant.contact.phone.replace(/[^\d+]/g, '');
  return number ? `tel:${number}` : null;
}

export function getMapsUrl(): string | null {
  return restaurant.contact.mapsUrl || null;
}

export function getEmailUrl(): string | null {
  return restaurant.contact.email ? `mailto:${restaurant.contact.email}` : null;
}
