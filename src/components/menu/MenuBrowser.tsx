import { useState } from 'react';
import { Beef, Pizza, Soup, type LucideIcon } from 'lucide-react';
import MenuCard from '@/components/menu/MenuCard';
import { menuCategories, menuItems, type MenuCategoryId } from '@/data/menu';

const categoryIcons: Record<MenuCategoryId, LucideIcon> = {
  primi: Soup,
  secondi: Beef,
  pizze: Pizza,
};

export default function MenuBrowser() {
  const [activeId, setActiveId] = useState<MenuCategoryId>(menuCategories[0].id);
  const visibleItems = menuItems.filter((item) => item.categoryId === activeId);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Categorie del menu"
        className="grid w-full max-w-2xl grid-cols-3 border-[3px] border-ink-900 bg-carta-50"
      >
        {menuCategories.map((category, index) => {
          const Icon = categoryIcons[category.id];
          const selected = category.id === activeId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={selected}
              aria-controls="menu-panel"
              onClick={() => setActiveId(category.id)}
              className={`flex min-w-0 items-center justify-center gap-1.5 px-2 py-3.5 text-[0.7rem] font-extrabold uppercase tracking-[0.1em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-vermiglio-500 sm:gap-2.5 sm:px-5 sm:text-xs sm:tracking-[0.18em] ${index > 0 ? 'border-l-[3px] border-ink-900' : ''
                } ${selected
                  ? 'bg-ink-900 text-carta-50'
                  : 'text-ink-900 hover:bg-vermiglio-500 hover:text-carta-50'
                }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{category.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeId}`}
        key={activeId}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleItems.map((item, index) => (
          <MenuCard key={item.id} item={item} index={index} />
        ))}
        {visibleItems.length === 0 && (
          <p className="col-span-full border-[3px] border-ink-900 bg-carta-50 py-16 text-center text-sm font-bold uppercase tracking-[0.14em] text-ink-600">
            Nessun piatto disponibile in questa categoria.
          </p>
        )}
      </div>
    </div >
  );
}
