import { Breadcrumb } from '@/shared/ui/breadcrumbs';
import { ProductCardData } from '@/features/product/card';

export async function getProductIdPage(id: string) {
  return {
    breadcrumbs: getBreadcrumbs(id),
  };
}

function getBreadcrumbs(id: string): Breadcrumb[] {
  return [
    { name: 'Главная', link: '/' },
    { name: 'Лекарства', link: '/' },
    { name: id },
  ];
}

export async function getAnalogues(): Promise<ProductCardData[]> {
  return [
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
    {
      id: '1',
      chips: [],
      title:
        'Дона порошок ля приготовления раствора для приема внутрь 1,5 г 20 шт',
      description: [
        { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
        { name: 'Страна производства', value: 'Индия' },
        { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
      ],
      price: {
        value: 432,
        discount: {
          byNum: 0,
          byPercent: 0,
        },
      },
      purchaseProps: {
        bonus: 30,
        isQuickPurchaseAllowed: false,
      },
    },
    {
      id: '1',
      chips: [],
      title:
        'Дона порошок для приготовления раствора для приема внутрь 1,5 г 20 шт Дона порошок для приготовления раствора для приема внутрь 1,5 г 20 шт',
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
    {
      id: '1',
      chips: [],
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
    {
      id: '1',
      chips: [],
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
    {
      id: '1',
      chips: [],
      title:
        'Доппельгерц Актив Магний + Калий Таблетки шипучие со вкусом лимона и грейпфрута массой 6600 мг 15 шт                         ',
      description: [
        { name: 'Производитель', value: 'КВАЙССЕР ФАРМА' },
        { name: 'Страна производства', value: 'Германия' },
      ],
      price: {
        value: 438,
        discount: {
          byNum: 0,
          byPercent: 0,
        },
      },
      purchaseProps: {
        bonus: 13,
        isQuickPurchaseAllowed: false,
      },
    },
    {
      id: '1',
      chips: [],
      title: 'Дона порошок для приготовления раствора',
      description: [
        { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
        { name: 'Страна производства', value: 'Индия' },
        { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
      ],
      price: {
        value: 500,
        discount: {
          byNum: 0,
          byPercent: 0,
        },
      },
      purchaseProps: {
        bonus: 5,
        isQuickPurchaseAllowed: false,
      },
    },
  ];
}
