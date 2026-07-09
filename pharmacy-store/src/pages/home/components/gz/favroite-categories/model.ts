import { RouteLocationRaw } from 'vue-router';
import CategoryVirus from '@/public/home/gz/favorite-categories/category-virus.png';
import CategoryCold from '@/public/home/gz/favorite-categories/category-cold.png';
import CategoryThroat from '@/public/home/gz/favorite-categories/category-throat.png';
import CategoryRunnyNose from '@/public/home/gz/favorite-categories/category-runny-nose.png';
import CategoryAllergy from '@/public/home/gz/favorite-categories/category-allergy.png';
import CategoryHeartburn from '@/public/home/gz/favorite-categories/category-heartburn.png';
import CategoryHighPressure from '@/public/home/gz/favorite-categories/category-high-pressure.png';
import CategoryLowPressure from '@/public/home/gz/favorite-categories/category-low-pressure.png';
import { routerPath } from '@/router';

export interface FavoriteCategories {
  id: number;
  src: string;
  text: string;
  link: RouteLocationRaw;
}

export const favoriteCategoriesMockData: FavoriteCategories[] = [
  {
    id: 0,
    src: CategoryVirus,
    text: 'Противовирусные средства',
    link: routerPath.categoryId({ id: 'profilaktika-i-lechenie-orvi' }),
  },
  {
    id: 1,
    src: CategoryRunnyNose,
    text: 'От насморка',
    link: routerPath.categoryId({ id: 'ot-nasmorka' }),
  },
  {
    id: 2,
    src: CategoryThroat,
    text: 'Здоровье горла',
    link: routerPath.categoryId({ id: 'zdorove-gorla' }),
  },
  {
    id: 3,
    src: CategoryCold,
    text: 'Лечение простуды',
    link: routerPath.categoryId({ id: 'lechenie-prostudy' }),
  },
  {
    id: 4,
    src: CategoryHighPressure,
    text: 'От повышенного давления',
    link: routerPath.categoryId({ id: 'ot-povyshennogo-davlenija' }),
  },
  {
    id: 5,
    src: CategoryLowPressure,
    text: 'От пониженного давления',
    link: routerPath.categoryId({ id: 'ot-ponizhennogo-davlenija' }),
  },
  {
    id: 6,
    src: CategoryAllergy,
    text: 'Лечение аллергии',
    link: routerPath.categoryId({ id: 'protivoallergicheskie' }),
  },
  {
    id: 7,
    src: CategoryHeartburn,
    text: 'От изжоги',
    link: routerPath.categoryId({ id: 'ot-izzhogi' }),
  },
];
