// Menu del ristorante. Per aggiungere, modificare o eliminare un piatto basta modificare questo file.
// image: percorso in /public/images/ (se manca viene mostrato un segnaposto).

export type MenuCategoryId = 'primi' | 'secondi' | 'pizze';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  image?: string;
}

export const menuCategories: MenuCategory[] = [
  { id: 'primi', label: 'Primi' },
  { id: 'secondi', label: 'Secondi' },
  { id: 'pizze', label: 'Pizze' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'carbonara',
    categoryId: 'primi',
    name: 'Carbonara',
    description: 'Pasta, guanciale, pecorino, uova e pepe.',
    price: 14,
    image: '/images/carbonara.jfif',
  },
  {
    id: 'pasta-al-pomodoro',
    categoryId: 'primi',
    name: 'Pasta al pomodoro',
    description: 'Pasta con salsa di pomodoro e basilico fresco.',
    price: 11,
    image: '/images/amatriciana.jfif',
  },
  {
    id: 'tagliata-di-manzo',
    categoryId: 'secondi',
    name: 'Tagliata di manzo',
    description: 'Tagliata con rucola, Parmigiano e olio extravergine.',
    price: 22,
    image: '/images/carne 2.jfif',
  },
  {
    id: 'agnello-al-forno',
    categoryId: 'secondi',
    name: 'Agnello al forno',
    description: 'Agnello arrosto con patate e rosmarino.',
    price: 20,
    image: '/images/carne.jfif',
  },
  {
    id: 'margherita',
    categoryId: 'pizze',
    name: 'Margherita',
    description: 'Pomodoro, mozzarella e basilico.',
    price: 8,
    image: '/images/Pizza margh.jfif',
  },
  {
    id: 'funghi',
    categoryId: 'pizze',
    name: 'Funghi',
    description: 'Pomodoro, mozzarella e funghi.',
    price: 10,
    image: '/images/pizza funghi.jfif',
  },
  {
    id: 'pomodorini-e-stracciatella',
    categoryId: 'pizze',
    name: 'Pomodorini e stracciatella',
    description: 'Mozzarella, pomodorini e stracciatella.',
    price: 12,
    image: '/images/pizza pom e strac.jfif',
  },
];
