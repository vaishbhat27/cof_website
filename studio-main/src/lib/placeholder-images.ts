export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const placeholderImagesData: ImagePlaceholder[] = [
  {
    id: 'hero-coffee',
    description: 'A beautiful latte art in a cup on a wooden table.',
    imageUrl: '/images/Cover.jpeg',
    imageHint: '',
  },
  {
    id: 'about-interior',
    description: 'The bright and airy interior of the coffee shop.',
    imageUrl:
      'https://images.unsplash.com/photo-1453614512568-c4024d13c247?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wfGVufDB8fHx8MTc2ODU4MTA1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'coffee shop',
  },
  {
    id: 'classic-latte',
    description: 'A cup of coffee with beautiful latte art.',
    imageUrl: '/images/Classic-Latte.jpeg',
    imageHint: '',
  },
  {
    id: 'cold-brew',
    description: 'A refreshing glass of iced coffee.',
    imageUrl: '/images/Cold-Brew.jpeg',
    imageHint: '',
  },
  {
    id: 'butter-croissant',
    description: 'A flaky, buttery croissant.',
    imageUrl: '/images/Butter-Croissant.jpeg',
    imageHint: '',
  },
  {
    id: 'espresso',
    description: 'A rich shot of espresso.',
    imageUrl: '/images/Espresso-Shot.jpeg',
    imageHint: '',
  },
  {
    id: 'iced-vanilla-latte',
    description: 'A layered iced latte in a tall glass.',
    imageUrl: '/images/Iced-Vanilla-Latte.jpeg',
    imageHint: '',
  },
  {
    id: 'blueberry-muffin',
    description: 'A freshly baked blueberry muffin.',
    imageUrl: '/images/Blueberry-Muffin.jpeg',
    imageHint: '',
  },
  {
    id: 'matcha-latte',
    description: 'A creamy matcha latte with a leaf design.',
    imageUrl: '/images/Matcha-Latte.jpeg',
    imageHint: '',
  },
];

export const PlaceHolderImages: ImagePlaceholder[] = placeholderImagesData;
