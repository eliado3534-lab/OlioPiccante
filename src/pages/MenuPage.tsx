import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MenuBrowser from '@/components/menu/MenuBrowser';
import Reveal from '@/components/common/Reveal';
import { restaurant } from '@/data/restaurant';

const { menuPage } = restaurant.content;

export default function MenuPage() {
  return (
    <>
      <Navbar solid />
      <main className="min-h-screen bg-cream-100 pb-24 pt-32 sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-olive-600">{menuPage.eyebrow}</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.1] text-burgundy-950 sm:text-6xl">
              {menuPage.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-stone-600 sm:text-lg">{menuPage.description}</p>
          </Reveal>

          <Reveal delay={150} className="mt-14">
            <MenuBrowser />
          </Reveal>

          <div className="mt-16 text-center">
            <a
              href="/"
              className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-burgundy-700 transition hover:text-burgundy-900"
            >
              <ArrowLeft className="h-4 w-4 transition duration-300 group-hover:-translate-x-1" aria-hidden="true" />
              {menuPage.backLabel}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
