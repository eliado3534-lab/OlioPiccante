import { ArrowRight } from 'lucide-react';
import SafeImage from '@/components/common/SafeImage';
import ActionLink from '@/components/common/ActionLink';
import { restaurant } from '@/data/restaurant';

const { story } = restaurant.content;

export default function Story() {
  return (
    <section id="storia" className="scroll-mt-20 border-b-[3px] border-ink-900 bg-carta-100 py-20 text-ink-900 sm:py-28">
      <div className="mx-auto grid max-w-[110rem] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="press relative min-w-0 lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden border-[3px] border-ink-900 bg-ink-900">
            <SafeImage
              src={restaurant.images.story.src}
              alt={restaurant.images.story.alt}
              className="plate-img h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="mt-4 flex items-baseline justify-between border-[3px] border-ink-900 bg-vermiglio-500 px-5 py-4 text-carta-50 sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:block sm:min-w-[12rem]">
            <p className="display text-5xl leading-none sm:text-6xl">{restaurant.foundedYear}</p>
            <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.22em] sm:mt-2">Anno di fondazione</p>
          </div>
        </div>

        <div className="press lg:col-span-7 lg:pl-4">
          <h2 className="display text-[clamp(2.5rem,5.5vw,5rem)] text-ink-900">{story.title}</h2>

          <div className="mt-10 grid grid-cols-1 border-y-[3px] border-ink-900 sm:grid-cols-3">
            {story.stats.map((stat, index) => (
              <div
                key={stat.value}
                className={`py-6 ${index > 0 ? 'border-t-[3px] border-ink-900 sm:border-l-[3px] sm:border-t-0 sm:pl-6' : ''
                  } sm:pr-6`}
              >
                <p
                  className={`display text-5xl sm:text-6xl ${index === 1 ? 'type-outline-thick text-vermiglio-500' : 'text-ink-900'
                    }`}
                >
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[22ch] text-xs font-bold uppercase leading-snug tracking-[0.06em] text-ink-700">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-[65ch] text-base leading-[1.75] text-ink-700 sm:text-lg">{story.body}</p>

          <div className="mt-8">
            <ActionLink href={story.cta.href} label={story.cta.label} icon={ArrowRight} variant="solid" />
          </div>
        </div>
      </div>
    </section>
  );
}
