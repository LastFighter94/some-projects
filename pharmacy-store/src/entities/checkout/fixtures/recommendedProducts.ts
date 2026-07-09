import { ProductCardData } from '@/features/product/card';

export const recommendedProducts: ProductCardData[] = [
  {
    id: '1',
    link: '/',
    chips: [
      {
        name: 'Рекомендуем',
        colorBackground: '#00997B',
        colorText: '#fff',
      },
    ],
    title:
      'Дона порошок для приготовления раствора для приема внутрь 1,5 г 20 шт',
    description: [
      { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
      { name: 'Страна производства', value: 'Индия' },
      { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
    ],
    price: {
      value: 15432,
      discount: {
        byNum: 16273,
        byPercent: 10,
      },
    },
    purchaseProps: {
      bonus: 30,
      isQuickPurchaseAllowed: false,
    },
  },
];
