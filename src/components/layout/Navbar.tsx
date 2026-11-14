import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import ActionLink from '@/components/common/ActionLink';
import { restaurant } from '@/data/restaurant';

const navLinks = [
  { label: 'Storia', href: '/#storia' },
  { label: 'Menu', href: '/#menu' },
  { label: 'Ristorante', href: '/#ristorante' },
  { label: 'Contatti', href: '/#prenota' },
];

interface NavbarProps {
  solid?: boolean;
}

export default function Navbar({ solid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSolid = solid || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isSolid
          ? 'border-b border-burgundy-900/10 bg-cream-100/95 text-burgundy-950 shadow-md shadow-burgundy-950/5 backdrop-blur'
          : 'bg-transparent text-cream-100'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Navigazione principale">
        <Logo />

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-bold uppercase tracking-[0.15em] transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <ActionLink
              href="/#prenota"
              label="Prenota un tavolo"
              variant={isSolid ? 'primary' : 'light'}
              className="!px-5 !py-2.5"
            />
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
          className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-current/10 md:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-cream-100 text-burgundy-950 transition-all duration-500 ease-out md:hidden ${
          open ? 'max-h-96 border-t border-burgundy-900/10 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-display text-2xl transition hover:bg-burgundy-50"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <ActionLink href="/#prenota" label="Prenota un tavolo" className="w-full" />
          </li>
          <li className="pt-2">
            <span className="block px-4 text-sm text-stone-600">{restaurant.address.street}, {restaurant.address.city}</span>
          </li>
        </ul>
      </div>
    </header>
  );
}
