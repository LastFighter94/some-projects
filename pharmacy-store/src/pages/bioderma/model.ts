import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';
import { SliderItems } from '@/entities/brand-products/model';
import Dry from '@/public/bioderma/categories/dry.png';
import Sensitive from '@/public/bioderma/categories/sensitive.png';
import Oily from '@/public/bioderma/categories/oily.png';
import Dehydrated from '@/public/bioderma/categories/dehydrated.png';
import Hyperpigmented from '@/public/bioderma/categories/hyperpigmented.png';
import Protection from '@/public/bioderma/categories/protection.png';
import Damaged from '@/public/bioderma/categories/damaged.png';
import Head from '@/public/bioderma/categories/head.png';
import Innovation from '@/public/bioderma/swiper/innovation.png';
import Experts from '@/public/bioderma/swiper/experts.png';
import France from '@/public/bioderma/swiper/france.png';

interface ICatItem {
  image: string;
  link: RouteLocationRaw;
}

export const categoriesItemsFirstSection = () => {
  const items: ICatItem[] = [
    {
      image: Dry,
      link: routerPath.search({ text: 'биодерма+атодерм' }),
    },
    {
      image: Sensitive,
      link: routerPath.search({ text: 'биодерма+гидрабио' }),
    },
    {
      image: Oily,
      link: routerPath.search({ text: 'биодерма+себиум' }),
    },
    {
      image: Dehydrated,
      link: routerPath.search({ text: 'биодерма+себиум' }),
    },
  ];
  return items;
};

export const categoriesItemsSecondSection = () => {
  const items: ICatItem[] = [
    {
      image: Hyperpigmented,
      link: routerPath.search({ text: 'биодерма+пигментбио' }),
    },
    {
      image: Protection,
      link: routerPath.search({ text: 'биодерма+фотодерм' }),
    },
    {
      image: Damaged,
      link: routerPath.search({ text: 'биодерма+цикабио' }),
    },
    {
      image: Head,
      link: routerPath.search({ text: 'биодерма+нодэ' }),
    },
  ];
  return items;
};

export const swiperItems = [
  {
    image: Innovation,
  },
  {
    image: Experts,
  },
  {
    image: France,
  },
];
