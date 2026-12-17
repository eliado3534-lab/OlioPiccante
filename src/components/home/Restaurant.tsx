import SafeImage from '@/components/common/SafeImage';
import { restaurant } from '@/data/restaurant';

const { restaurant: copy } = restaurant.content;

export default function Restaurant() {
  return (
    <section id="ristorante" className="scroll-mt-20 bg-ink-950 py-20 text-carta-100 sm:py-28">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="press lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="mb-6 h-1.5 w-16 bg-vermiglio-500" aria-hidden="true" />
            <h2 className="display text-[clamp(2.5rem,5vw,4.75rem)] text-carta-50">{copy.title}</h2>
            <p className="mt-6 max-w-[60ch] text-base leading-[1.75] text-carta-200/85 sm:text-lg">{copy.body}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            {restaurant.images.gallery.map((image, index) => (
              <div
                key={image.src}
                className={`group overflow-hidden border-[3px] border-carta-100/20 bg-ink-900 ${
                  index === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={image.src}
                  alt={image.alt}
                  fallbackClassName="bg-ink-900 text-carta-300/40"
                  className={`plate-img h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    index === 1 || index === 2 ? 'object-[center_80%]' : ''
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
