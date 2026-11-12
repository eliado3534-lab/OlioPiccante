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
      className="animate-fade-up group flex flex-col overflow-hidden rounded-3xl bg-cream-50 shadow-md shadow-burgundy-950/5 ring-1 ring-burgundy-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-burgundy-950/10 motion-reduce:animate-none"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={item.image}
          alt={`Piatto: ${item.name}`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold leading-tight text-burgundy-950">{item.name}</h3>
          <span className="shrink-0 rounded-full bg-olive-600 px-3 py-1 text-sm font-bold text-cream-50">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-stone-600">{item.description}</p>
      </div>
    </article>
  );
}
