import { ref } from 'vue';
import type { Product } from '~/features/model';

interface ICalculatorOffersProducts {
  id: number;
  title: string;
  capacity: string;
  offers: Product[];
}

export const calculatorOffersProducts = ref<ICalculatorOffersProducts[]>([
  {
    id: 0,
    title: 'Водка',
    capacity: '1 л',
    offers: [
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
        available: true,
        color: '#8e44ad',
        hasDiscount: false,
        url: '@/assets/images/testalcoimg1.png',
        checked: false,
        hasCheckbox: true,
      },
    ],
  },
  {
    id: 1,
    title: 'Текила',
    capacity: '1 л',
    offers: [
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
        available: true,
        color: '#8e44ad',
        hasDiscount: false,
        url: '@/assets/images/testalcoimg1.png',
        checked: false,
        hasCheckbox: true,
      },
      {
        id: 3,
        name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75л, 1999',
        city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
        available: true,
        color: '#8e44ad',
        hasDiscount: false,
        url: '@/assets/images/testalcoimg1.png',
        checked: false,
        hasCheckbox: true,
      },
      {
        id: 4,
        name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75л, 1999',
        city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
        available: true,
        color: '#8e44ad',
        hasDiscount: false,
        url: '@/assets/images/testalcoimg1.png',
        checked: false,
        hasCheckbox: true,
      },
    ],
  },
  {
    id: 2,
    title: 'Шампанское',
    capacity: '1 л',
    offers: [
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
        available: true,
        color: '#8e44ad',
        hasDiscount: false,
        url: '@/assets/images/testalcoimg1.png',
        checked: false,
        hasCheckbox: true,
      },
    ],
  },
  {
    id: 3,
    title: 'Сок',
    capacity: '1 л',
    offers: [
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
    ],
  },
]);
