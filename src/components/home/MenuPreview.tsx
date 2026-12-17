import { ArrowRight } from 'lucide-react';
import MenuBrowser from '@/components/menu/MenuBrowser';
import ActionLink from '@/components/common/ActionLink';
import { restaurant } from '@/data/restaurant';

const { menu } = restaurant.content;

export default function MenuPreview() {
  return (
    <section id="menu" className="scroll-mt-20 border-b-[3px] border-ink-900 bg-carta-200 py-20 text-ink-900 sm:py-28">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8">
        <div className="press grid items-end gap-8 border-b-[3px] border-ink-900 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display text-[clamp(2.5rem,5.5vw,5rem)] text-ink-900">{menu.title}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[60ch] text-base leading-relaxed text-ink-700 sm:text-lg">{menu.description}</p>
          </div>
        </div>

        <div className="mt-12">
          <MenuBrowser />
        </div>

        <div className="mt-14 flex justify-start sm:justify-end">
          <ActionLink href="/menu" label={menu.fullMenuCta} icon={ArrowRight} variant="outline" />
        </div>
      </div>
    </section>
  );
}
