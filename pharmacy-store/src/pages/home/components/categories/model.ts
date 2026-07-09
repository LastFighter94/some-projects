import brandsLogo from '@/public/home/gz/brands/logo-1.png';

export interface Brands {
  id: number;
  src: string;
}

export interface HomeCategories {
  id: number;
  category: string;
}

export const homeCategoriesMockData: HomeCategories[] = [
  {
    id: 0,
    category: 'Лучшие предложения',
  },
  {
    id: 1,
    category: 'Популярные товары',
  },
  {
    id: 2,
    category: 'Первая помощь',
  },
  {
    id: 3,
    category: 'Тесты на COVID',
  },
  {
    id: 4,
    category: 'Успокоить нервы',
  },
  {
    id: 5,
    category: 'Иммунитет',
  },
];

export const homeBrandsMockData: Brands[] = [
  {
    id: 0,
    src: brandsLogo,
  },
  {
    id: 1,
    src: brandsLogo,
  },
  {
    id: 2,
    src: brandsLogo,
  },
  {
    id: 3,
    src: brandsLogo,
  },
  {
    id: 4,
    src: brandsLogo,
  },
  {
    id: 5,
    src: brandsLogo,
  },
];
