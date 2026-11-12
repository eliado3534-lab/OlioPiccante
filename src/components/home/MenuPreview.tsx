import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/common/Reveal';
import MenuBrowser from '@/components/menu/MenuBrowser';
import { restaurant } from '@/data/restaurant';

const { menu } = restaurant.content;

export default function MenuPreview() {
  return (
    <section id="menu" className="scroll-mt-20 bg-cream-200/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-olive-600">{menu.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.15] text-burgundy-950 sm:text-5xl">
            {menu.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-stone-600 sm:text-lg">{menu.description}</p>
        </Reveal>

        <Reveal delay={150} className="mt-14">
          <MenuBrowser />
        </Reveal>

        <Reveal className="mt-14 text-center">
          <a
            href="/menu"
            className="group inline-flex items-center gap-3 rounded-full border border-burgundy-700 px-7 py-3 text-sm font-bold uppercase tracking-[0.15em] text-burgundy-700 transition duration-300 hover:bg-burgundy-700 hover:text-cream-100"
          >
            {menu.fullMenuCta}
            <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
