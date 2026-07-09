export interface Product {
  id: number;
  name: string;
  city: string;
  available: boolean;
  color: string;
  hasDiscount: boolean;
  url: string;
  capacity?: string[];
  yearsAvailable?: number[];
  takeBox?: boolean;
  checked?: boolean | undefined;
  hasCheckbox?: boolean | undefined;
  prices?: any;
  additionalProperties?: any;
  mainImage?: any;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
  },
  {
    id: 2,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
  },
  {
    id: 3,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
  },
  {
    id: 4,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
  },
  {
    id: 5,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
  },
  {
    id: 6,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
    checked: false,
  },
];
