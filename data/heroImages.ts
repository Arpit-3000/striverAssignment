import { HeroImage } from '@/types/calendar';

export const HERO_IMAGES: HeroImage[] = [
  {
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    alt: 'Winter landscape with snow-covered trees',
    month: 0, // January
  },
  {
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
    alt: 'Cherry blossoms in bloom',
    month: 1, // February
  },
  {
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Spring flowers in a meadow',
    month: 2, // March
  },
  {
    url: 'https://images.unsplash.com/photo-1431794062232-2a99a5431c6c?w=800&h=600&fit=crop',
    alt: 'Blooming tulips in spring',
    month: 3, // April
  },
  {
    url: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=800&h=600&fit=crop',
    alt: 'Lush green forest in late spring',
    month: 4, // May
  },
  {
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Summer beach scene',
    month: 5, // June
  },
  {
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
    alt: 'Mountain lake in summer',
    month: 6, // July
  },
  {
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Sunflower field',
    month: 7, // August
  },
  {
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
    alt: 'Autumn forest with colorful leaves',
    month: 8, // September
  },
  {
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop',
    alt: 'Golden autumn landscape',
    month: 9, // October
  },
  {
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&h=600&fit=crop',
    alt: 'Misty autumn morning',
    month: 10, // November
  },
  {
    url: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=800&h=600&fit=crop',
    alt: 'Winter wonderland with snow',
    month: 11, // December
  },
];

export const getHeroImageForMonth = (month: number): HeroImage => {
  return HERO_IMAGES[month] || HERO_IMAGES[0];
};