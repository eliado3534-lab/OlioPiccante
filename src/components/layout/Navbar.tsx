import { useEffect, useRef, useState } from 'react';
import Logo from '@/components/layout/Logo';
import ActionLink from '@/components/common/ActionLink';
import { getPhoneUrl, getWhatsAppUrl } from '@/lib/links';
import { restaurant } from '@/data/restaurant';

const navLinks = [
  { label: 'Storia', hash: '#storia', index: '01' },
  { label: 'Menu', hash: '#menu', index: '02' },
  { label: 'Ristorante', hash: '#ristorante', index: '03' },
  { label: 'Contatti', hash: '#prenota', index: '04' },
];

interface NavbarProps {
  solid?: boolean;
}

export default function Navbar({ solid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const anchorPrefix = window.location.pathname.replace(/\/$/, '') === '/menu' ? '/' : '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (open) {
      panel.removeAttribute('inert');
      panel.removeAttribute('aria-hidden');
      document.body.style.overflow = 'hidden';
      panel.querySelector<HTMLAnchorElement>('a[data-index-link]')?.focus();
    } else {
      panel.setAttribute('inert', '');
      panel.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isSolid = solid || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${isSolid
        ? 'border-ink-900/15 bg-carta-100 text-ink-900'
        : 'border-carta-100/15 bg-transparent text-carta-100'
        }`}
    >
      <div className="mx-auto flex h-20 max-w-[110rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <div className="flex items-center gap-3 sm:gap-6">
          <ActionLink
            href={`${anchorPrefix}#prenota`}
            label="Prenota un tavolo"
            variant={isSolid ? 'accent' : 'light'}
            className="hidden !px-4 !py-2.5 !text-[0.7rem] sm:inline-flex"
          />

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-index"
            className="group inline-flex items-center gap-3 py-2 text-[0.75rem] font-extrabold uppercase tracking-[0.22em]"
          >
            <span>{open ? 'Chiudi' : 'Indice'}</span>
            <span aria-hidden="true" className="flex w-7 flex-col items-end gap-[3px]">
              <span className="block h-[3px] w-7 bg-current transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="block h-[3px] w-4 bg-current transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      </div>

      {/* INDICE: full-bleed crimson panel */}
      <div
        id="site-index"
        ref={panelRef}
        className={`fixed inset-0 z-40 overflow-y-auto bg-vermiglio-500 text-carta-50 transition-[opacity,transform] duration-500 ease-out ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
      >
        <div className="mx-auto flex min-h-full max-w-[110rem] flex-col justify-between px-5 pb-16 pt-28 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <ul className="display text-[clamp(3rem,13vw,10rem)]">
              {navLinks.map((link) => (
                <li key={link.hash}>
                  <a
                    data-index-link
                    href={`${anchorPrefix}${link.hash}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-0.5 transition-colors duration-200 hover:text-ink-950 sm:gap-6"
                  >
                    <span className="font-sans text-[0.8rem] font-extrabold tracking-[0.28em] text-carta-100/75">
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="max-w-sm border-t-[3px] border-carta-100/40 pt-6 lg:border-l-[3px] lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.28em] text-carta-100/80">
                {restaurant.address.note}
              </p>
              <p className="mt-4 text-lg font-bold uppercase leading-tight">
                {restaurant.address.street}
                <br />
                {restaurant.address.city}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-carta-100/90">
                {restaurant.hours.map((slot) => `${slot.days}: ${slot.time}`).join(' · ')}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <ActionLink href={getWhatsAppUrl()} label="Prenota un tavolo" variant="solid" external />
                {getPhoneUrl() && (
                  <ActionLink href={getPhoneUrl()} label={restaurant.contact.phone} variant="outline-light" />
                )}
              </div>
            </div>
          </div>

          <p className="mt-12 max-w-2xl text-sm font-bold uppercase tracking-[0.14em] text-carta-100/85">
            {restaurant.shortName} — dal {restaurant.foundedYear}, cucina italiana e tradizione romana nel cuore di {restaurant.city}.
          </p>
        </div>
      </div>
    </header>
  );
}
