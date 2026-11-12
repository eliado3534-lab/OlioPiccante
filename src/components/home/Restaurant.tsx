import SafeImage from '@/components/common/SafeImage';
import Reveal from '@/components/common/Reveal';
import { restaurant } from '@/data/restaurant';

const { restaurant: copy } = restaurant.content;

export default function Restaurant() {
  return (
    <section id="ristorante" className="scroll-mt-20 bg-burgundy-950 py-24 text-cream-100 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-ochre-200">{copy.eyebrow}</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.15] sm:text-5xl">{copy.title}</h2>
            <p className="mt-6 text-base leading-[1.75] text-cream-200/85 sm:text-lg">{copy.body}</p>
          </Reveal>

          <Reveal delay={150} className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            {restaurant.images.gallery.map((image, index) => (
              <div
                key={image.src}
                className={`group overflow-hidden rounded-2xl bg-burgundy-900 ${
                  index === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'
                }`}
              >
                <SafeImage
                  src={image.src}
                  alt={image.alt}
                  fallbackClassName="bg-gradient-to-br from-burgundy-800 to-olive-900 text-cream-200/40"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
