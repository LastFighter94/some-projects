import { THEME } from '@/shared/lib/theme';
import {
  ProductCardData,
  ProductCardDeliveryType,
} from '@/features/product/card';
import { Breadcrumb } from '@/shared/ui/breadcrumbs';
import { ProductTagProp } from '@/features/product/tag';
import DocImage from '@/public/product-example/doc1.jpeg';

export async function getCatalogPage(theme: THEME) {
  return {
    title: 'Каталог лекарств по болезням',
    products: getProductsFromCatalog(theme),
    breadcrumbs: getBreadcrumbs(),
    pagination: {
      page: 1,
      total: 350,
    },
    popularManufacturers: getPopularManufacturers(),
    subsections: getSubSections(),
    docs: [
      DocImage,
      DocImage,
      DocImage,
      DocImage,
      DocImage,
      DocImage,
      DocImage,
    ],
    textBlock: `
    Инструкция по применению, фармакологическое описание, 
    цена препарата или товара медицинского назначения не являются публичной офертой. 
    Сведения предоставляются для ознакомления, перед покупкой требуется консультация врача. 
    На основании Постановления Правительства РФ № 697 (от 16 мая 2020 г.) 
    запрещена доставка на дом рецептурных лекарств и лекарственных жидкостей, 
    содержащих ≥ 25 % этанола. Данные товары можно заказать и забрать самостоятельно из ближайшей интернет-аптеки «36,6». 
    Препараты, отпускаемые без рецепта, косметика, портативные лечебно-диагностические приборы, 
    средства по уходу за больными, другие медицинские изделия доставляются курьерской службой.
    `,
  };
}

function getSubSections(): ProductTagProp[] {
  return [
    { name: 'Лекарства для акушерства и гинекологии', url: '/' },
    { name: 'Лекарства от аллергии', url: '/' },
    { name: 'Инфекционные и вирусные заболевания', url: '/' },
    { name: 'Лекарства для дыхательной системы', url: '/' },
    { name: 'Аптечки', url: '/' },
    { name: 'Гигиенические приборы', url: '/' },
    { name: 'Терапевтические приборы', url: '/' },
    { name: 'Медицинские диагностические тесты', url: '/' },
    { name: 'Медицинские расходные материалы', url: '/' },
    { name: 'Перевязочные материалы', url: '/' },
  ];
}

function getPopularManufacturers(): ProductTagProp[] {
  return [
    { name: 'Для желудка', url: '/' },
    { name: 'Для нервной системы', url: '/' },
    { name: 'Для сердца', url: '/' },
    { name: 'Для сердца', url: '/' },
    { name: 'Для сердца', url: '/' },
    { name: 'Для сердца', url: '/' },
    { name: 'Для сердца', url: '/' },
    { name: 'Для сердца', url: '/' },
    { name: 'Для нервной системы', url: '/' },
    { name: 'Для сердца', url: '/' },
  ];
}

function getBreadcrumbs(): Breadcrumb[] {
  return [
    { name: 'Главная', link: '/' },
    { name: 'Лекарства', link: '/' },
    { name: 'Каталог лекарств по болезням' },
  ];
}

export function getProductsFromCatalog(theme: THEME): ProductCardData[] {
  let list: ProductCardData[] = [];

  if (theme === THEME.GZ) {
    list = [
      {
        id: '1',
        chips: [],
        title:
          'Экспресс-тест для выявления антигена к коронавирусу SARS-CoV-2 COVID-19 Ag WhiteProduct в мазке из носоглотки 1 шт',
        description: [
          { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
          { name: 'Страна производства', value: 'Индия' },
          { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
        ],
        price: {
          value: 432,
          discount: {
            byNum: 273,
            byPercent: 10,
          },
        },
        purchaseProps: {
          bonus: 31,
          isQuickPurchaseAllowed: true,
        },
        isDesktop: true,
        themeProps: {
          [THEME.GZ]: {
            deliveryType: ProductCardDeliveryType.BY_RECIPE,
            cheapestPrice: 310,
          },
        },
      },
      {
        id: '1',
        chips: [],
        title: 'Но-шпа Дуо таблетки 40 мг+500 мг 12 шт',
        description: [
          { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
          { name: 'Страна производства', value: 'Индия' },
          { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
        ],
        price: {
          value: 432,
          discount: {
            byNum: 273,
            byPercent: 10,
          },
        },
        purchaseProps: {
          bonus: 31,
          isQuickPurchaseAllowed: true,
        },
        isDesktop: true,
        themeProps: {
          [THEME.GZ]: {
            deliveryType: ProductCardDeliveryType.PICKUP,
            cheapestPrice: 310,
          },
        },
      },
      {
        id: '1',
        chips: [],
        title: 'Эссенциале форте Н капсулы 90 шт',
        description: [
          { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
          { name: 'Страна производства', value: 'Индия' },
          { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
        ],
        price: {
          value: 153,
          discount: {
            byNum: 0,
            byPercent: 0,
          },
        },
        purchaseProps: {
          bonus: 31,
          isQuickPurchaseAllowed: true,
        },
        isDesktop: true,
        themeProps: {
          [THEME.GZ]: {
            deliveryType: ProductCardDeliveryType.PICKUP,
            cheapestPrice: 310,
          },
        },
      },
      {
        id: '1',
        chips: [],
        title: 'AND CN-233 ингалятор компрессорный',
        description: [
          { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
          { name: 'Страна производства', value: 'Индия' },
          { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
        ],
        price: {
          value: 15432,
          discount: {
            byNum: 46500,
            byPercent: 40,
          },
        },
        purchaseProps: {
          bonus: 31,
          isQuickPurchaseAllowed: true,
        },
        isDesktop: true,
        themeProps: {
          [THEME.GZ]: {
            deliveryType: ProductCardDeliveryType.PICKUP,
            cheapestPrice: 13310,
          },
        },
      },
      {
        id: '1',
        chips: [],
        title:
          'Лазолван раствор для приема внутрь и ингаляций 7,5 мг/мл 100 мл',
        description: [
          { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
          { name: 'Страна производства', value: 'Индия' },
          { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
        ],
        price: {
          value: 15432,
          discount: {
            byNum: 46500,
            byPercent: 40,
          },
        },
        purchaseProps: {
          bonus: 31,
          isQuickPurchaseAllowed: true,
        },
        isDesktop: true,
        themeProps: {
          [THEME.GZ]: {
            deliveryType: ProductCardDeliveryType.PICKUP,
            cheapestPrice: 0,
          },
        },
      },
    ];
  } else if (theme === THEME.THIRTY_SIX_SIX) {
    list = [
      {
        id: '1',
        chips: [],
        title: 'Бепантен крем 5% 100 г',
        description: [
          { name: 'Производитель', value: 'БАЙЕР' },
          { name: 'Страна производства', value: 'Италия' },
        ],
        price: {
          value: 139,
          discount: {
            byNum: 0,
            byPercent: 0,
          },
        },
        purchaseProps: {
          bonus: 310.5,
          isQuickPurchaseAllowed: false,
        },
        isDesktop: true,
      },
      {
        id: '1',
        chips: [],
        title: 'Мезим 20000 таблетки покрытые оболочкой кишечнораств. N20',
        description: [
          { name: 'Производитель', value: 'БЕРЛИН ХЕМИ' },
          { name: 'Страна производства', value: 'Германия' },
          { name: 'Действующее вещество (МНН)', value: 'Панкреатин' },
        ],
        price: {
          value: 450.45,
          discount: {
            byNum: 520.45,
            byPercent: 12,
          },
        },
        purchaseProps: {
          bonus: 0,
          isQuickPurchaseAllowed: false,
        },
        isDesktop: true,
      },
      {
        id: '1',
        chips: [],
        title: 'Релиф суппозитории ректальные N12',
        description: [
          { name: 'Производитель', value: 'БАЙЕР' },
          { name: 'Страна производства', value: 'Италия' },
          { name: 'Действующее вещество (МНН)', value: 'Фенилэфрин' },
        ],
        price: {
          value: 1520.45,
          discount: {
            byNum: 0,
            byPercent: 0,
          },
        },
        purchaseProps: {
          bonus: 310.5,
          isQuickPurchaseAllowed: true,
        },
        isDesktop: true,
      },
      {
        id: '1',
        chips: [],
        title: 'Аква Марис спрей назальный классический 30 мл',
        description: [
          { name: 'Производитель', value: 'ЯДРАН' },
          { name: 'Страна производства', value: 'Хорватия' },
          { name: 'Действующее вещество (МНН)', value: 'Морская вода' },
        ],
        price: {
          value: 271,
          discount: {
            byNum: 0,
            byPercent: 0,
          },
        },
        purchaseProps: {
          bonus: 0,
          isQuickPurchaseAllowed: false,
        },
        isDesktop: true,
      },
    ];
  }

  return list;
}
