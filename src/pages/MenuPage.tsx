import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MenuBrowser from '@/components/menu/MenuBrowser';
import ActionLink from '@/components/common/ActionLink';
import { restaurant } from '@/data/restaurant';

const { menuPage } = restaurant.content;

export default function MenuPage() {
  return (
    <>
      <Navbar solid />
      <main className="min-h-screen bg-carta-100 pb-24 pt-28 text-ink-900 sm:pt-36">
        <div className="mx-auto max-w-[110rem] px-5 sm:px-8">
          <div className="press-in grid items-end gap-6 border-b-[3px] border-ink-900 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="display text-[clamp(3rem,8vw,6rem)] text-ink-900">{menuPage.title}</h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[60ch] text-base leading-relaxed text-ink-700 sm:text-lg">{menuPage.description}</p>
            </div>
          </div>

          <div className="mt-12">
            <MenuBrowser />
          </div>

          <div className="mt-16">
            <ActionLink href="/" label={menuPage.backLabel} icon={ArrowLeft} variant="outline" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
