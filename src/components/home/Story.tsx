import { ArrowRight } from 'lucide-react';
import SafeImage from '@/components/common/SafeImage';
import Reveal from '@/components/common/Reveal';
import { restaurant } from '@/data/restaurant';

const { story } = restaurant.content;

export default function Story() {
  return (
    <section id="storia" className="scroll-mt-20 bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-burgundy-950/15">
            <SafeImage
              src={restaurant.images.story.src}
              alt={restaurant.images.story.alt}
              className="h-full w-full object-cover transition duration-1000 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-burgundy-700 px-6 py-5 text-cream-100 shadow-xl sm:block">
            <p className="font-display text-4xl font-semibold leading-none">{restaurant.foundedYear}</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-cream-200">Anno di fondazione</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-olive-600">{story.eyebrow}</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.15] text-burgundy-950 sm:text-5xl">
              {story.title}
            </h2>
          </Reveal>

          <Reveal delay={150} className="mt-10 grid grid-cols-3 gap-4 border-y border-burgundy-900/10 py-8">
            {story.stats.map((stat) => (
              <div key={stat.value}>
                <p className="font-display text-4xl font-semibold text-burgundy-700 sm:text-5xl">{stat.value}</p>
                <p className="mt-2 text-xs leading-snug text-stone-600 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={250}>
            <p className="mt-8 text-base leading-[1.75] text-stone-700 sm:text-lg">{story.body}</p>
            <a
              href={story.cta.href}
              className="group mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.15em] text-burgundy-700 transition hover:text-burgundy-900"
            >
              {story.cta.label}
              <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
