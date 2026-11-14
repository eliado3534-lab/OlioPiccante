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
        className="mx-auto flex w-full max-w-xl gap-2 rounded-full bg-cream-200/70 p-1.5 ring-1 ring-burgundy-900/10"
      >
        {menuCategories.map((category) => {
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
              className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 py-3 text-[0.7rem] font-bold uppercase tracking-[0.08em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 sm:gap-2 sm:px-4 sm:text-sm sm:tracking-[0.15em] ${
                selected
                  ? 'bg-burgundy-700 text-cream-100 shadow-md shadow-burgundy-950/20'
                  : 'text-burgundy-900 hover:bg-cream-100'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeId}`}
        key={activeId}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleItems.map((item, index) => (
          <MenuCard key={item.id} item={item} index={index} />
        ))}
        {visibleItems.length === 0 && (
          <p className="col-span-full py-16 text-center text-stone-600">Nessun piatto disponibile in questa categoria.</p>
        )}
      </div>
    </div>
  );
}
