import SafeImage from '@/components/common/SafeImage';
import { formatPrice } from '@/lib/format';
import type { MenuItem } from '@/data/menu';

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  return (
    <article
      className="press-in group flex flex-col border-[3px] border-ink-900 bg-carta-50 transition-colors duration-200 hover:bg-carta-100"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-ink-900 bg-ink-900">
        <SafeImage
          src={item.image}
          alt={`Piatto: ${item.name}`}
          className="plate-img h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-3xl leading-[0.9] text-ink-900">{item.name}</h3>
          <span className="shrink-0 bg-vermiglio-500 px-3 py-1.5 text-sm font-extrabold tabular-nums text-carta-50">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-ink-700">{item.description}</p>
      </div>
    </article>
  );
}
