import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';
import Hyperpigmentation from '@/public/eucerin/first-categories/hyperpigmentation.png';
import Age from '@/public/eucerin/first-categories/age.png';
import Skin from '@/public/eucerin/first-categories/skin.png';
import Everyday from '@/public/eucerin/first-categories/everyday.png';
import Hypersensitivity from '@/public/eucerin/second-categories/hypersensitivity.png';
import Head from '@/public/eucerin/second-categories/head.png';
import Dry from '@/public/eucerin/second-categories/dry.png';
import Atopy from '@/public/eucerin/second-categories/atopy.png';

interface ICatItem {
  image: string;
  link: RouteLocationRaw;
}

export const categoriesItemsFirstSection = () => {
  const items: ICatItem[] = [
    {
      image: Hyperpigmentation,
      link: routerPath.search({ text: 'Eucerin+Anti-Pigment' }),
    },
    {
      image: Age,
      link: routerPath.search({ text: 'Eucerin+Hyaluron-Filler+' }),
    },
    {
      image: Skin,
      link: routerPath.search({ text: 'Eucerin+DermoPure' }),
    },
    {
      image: Everyday,
      link: routerPath.search({ text: 'Eucerin+DermatoCLEAN' }),
    },
  ];
  return items;
};

export const categoriesItemsSecondSection = () => {
  const items: ICatItem[] = [
    {
      image: Hypersensitivity,
      link: routerPath.search({ text: 'eucerin+ultra+sensitive' }),
    },
    {
      image: Head,
      link: routerPath.search({ text: 'eucerin+dermocapillaire' }),
    },
    {
      image: Dry,
      link: routerPath.search({ text: 'eucerin+urea+repair' }),
    },
    {
      image: Atopy,
      link: routerPath.search({ text: 'eucerin+Atopi+Control' }),
    },
  ];
  return items;
};
