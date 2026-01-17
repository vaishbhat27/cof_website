import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type MenuCategory = 'hot' | 'cold' | 'pastries';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: ImagePlaceholder;
}

const getImage = (id: string): ImagePlaceholder => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  if (!img) {
    throw new Error(`Image with id "${id}" not found.`);
  }
  return img;
};

export const menuData: MenuItem[] = [
  {
    id: 'item-1',
    name: 'Classic Latte',
    description: 'Rich espresso with perfectly steamed milk.',
    price: '4.50',
    category: 'hot',
    image: getImage('classic-latte'),
  },
  {
    id: 'item-2',
    name: 'Espresso Shot',
    description: 'A bold and intense single shot of our house blend.',
    price: '3.00',
    category: 'hot',
    image: getImage('espresso'),
  },
  {
    id: 'item-7',
    name: 'Matcha Latte',
    description: 'A smooth and creamy matcha tea blend with steamed milk.',
    price: '5.25',
    category: 'hot',
    image: getImage('matcha-latte'),
  },
  {
    id: 'item-3',
    name: 'Cold Brew',
    description: 'Slow-steeped for 12 hours for a smooth, rich flavor.',
    price: '5.00',
    category: 'cold',
    image: getImage('cold-brew'),
  },
  {
    id: 'item-4',
    name: 'Iced Vanilla Latte',
    description: 'A sweet and creamy treat to cool you down.',
    price: '5.50',
    category: 'cold',
    image: getImage('iced-vanilla-latte'),
  },
  {
    id: 'item-5',
    name: 'Butter Croissant',
    description: 'Flaky, buttery, and baked fresh daily.',
    price: '3.50',
    category: 'pastries',
    image: getImage('butter-croissant'),
  },
  {
    id: 'item-6',
    name: 'Blueberry Muffin',
    description: 'A soft muffin bursting with fresh blueberries.',
    price: '3.75',
    category: 'pastries',
    image: getImage('blueberry-muffin'),
  },
];
