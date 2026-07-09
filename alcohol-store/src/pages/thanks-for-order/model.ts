import img from '~/assets/images/product/img.png';

interface IProductData {
  id: number;
  imageUrl: string;
  country: string;
  name: string;
  count: number;
  singlePrice: number;
}

interface ITopProductData {
  id: number;
  name: string;
  city: string;
  available: boolean;
  color: string;
  hasDiscount: boolean;
  url: string;
  checked: boolean;
  hasCheckbox: boolean;
}
export const products: IProductData[] = [
  {
    id: 0,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 2,
    singlePrice: 1450,
  },
  {
    id: 1,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 4,
    singlePrice: 1600,
  },
  {
    id: 2,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 3,
    singlePrice: 2000,
  },
  {
    id: 3,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 1,
    singlePrice: 2220,
  },
  {
    id: 4,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 5,
    singlePrice: 1100,
  },
];

export const topProducts: ITopProductData[] = [
  {
    id: 1,
    name: 'Виски шотландский «Chivas Regal 12years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#d35400',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
    hasCheckbox: true,
  },
  {
    id: 2,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#8e44ad',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
    hasCheckbox: true,
  },
  {
    id: 3,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#16a085',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
    hasCheckbox: true,
  },
  {
    id: 4,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#c0392b',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
    hasCheckbox: true,
  },
  {
    id: 5,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#2980b9',
    hasDiscount: true,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
    hasCheckbox: true,
  },
  {
    id: 6,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
    hasCheckbox: true,
  },
];
