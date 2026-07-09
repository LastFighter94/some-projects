import { type Product } from '~/features/model';
import wineWhite from '~/assets/images/grid-catalog/wine-white.png';
import wineRed from '~/assets/images/grid-catalog/wine-red.png';
import wineSparking from '~/assets/images/grid-catalog/wine-sparking.png';
import whiskey from '~/assets/images/grid-catalog/wiskey.png';
import cognacImg from '~/assets/images/grid-catalog/cognac.png';
import vodka from '~/assets/images/grid-catalog/vodka.png';
import rom from '~/assets/images/grid-catalog/rom.png';
import gin from '~/assets/images/grid-catalog/gin.png';

interface ICatalogItemsData {
  name: string;
  href: string;
  backgroundImage: string;
}

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#d35400',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 2,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#8e44ad',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 3,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#16a085',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 4,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#c0392b',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 5,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#2980b9',
    hasDiscount: true,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 6,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 7,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 8,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 9,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#2980b9',
    hasDiscount: true,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 10,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 11,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 12,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
];

export const options: string[] = [
  'Все',
  'Виски',
  'Коньяк',
  'Водка',
  'Красное вино',
  'Белое вино',
];

export const catalogItemsData: ICatalogItemsData[] = [
  {
    name: 'Вино белое',
    href: 'wine',
    backgroundImage: wineWhite,
  },
  {
    name: 'Вино красное',
    href: 'wine',
    backgroundImage: wineRed,
  },
  {
    name: 'Игристое вино',
    href: 'wine',
    backgroundImage: wineSparking,
  },
  {
    name: 'Виски',
    href: 'wiskey',
    backgroundImage: whiskey,
  },
  {
    name: 'Коньяк',
    href: 'cognac',
    backgroundImage: cognacImg,
  },
  {
    name: 'Водка',
    href: 'vodka',
    backgroundImage: vodka,
  },
  {
    name: 'Ром',
    href: 'rom',
    backgroundImage: rom,
  },
  {
    name: 'Джин',
    href: 'gin',
    backgroundImage: gin,
  },
];
