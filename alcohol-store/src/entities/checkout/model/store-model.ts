export enum stepNamesMobile {
  shop = 'Магазин',
  data = 'Данные',
  check = 'Проверка',
  payment = 'Оплата',
}

export enum stepNamesDesktop {
  shop = 'Выбор магазина',
  data = 'Заполнение данных',
  check = 'Подтверждение',
  payment = 'Выбор способа оплаты',
}

export interface MapStoresRequest {
  productIds?: Array<string>;
  bundleIds?: Array<string>;
  emptyStock: boolean;
}

// export enum stepStates {
//   active = 'Текущий шаг',
//   done = 'Выполненный шаг',
//   undone = 'Невыполненный шаг',
// }

// export type StepState = (typeof stepStates)[keyof typeof stepStates];
export type stepNameMobile =
  (typeof stepNamesMobile)[keyof typeof stepNamesMobile];
export type stepNameDesktop =
  (typeof stepNamesDesktop)[keyof typeof stepNamesDesktop];

// модели описываем в отдельном файле model.ts
export type OrderStep = {
  stepNum: number;
  stepNameMobile: stepNameMobile;
  stepNameDesktop: stepNameDesktop;
  isActive: boolean;
};

// модели описываем в отдельном файле model.ts
export const defaultIndividualOrderSteps: OrderStep[] = [
  {
    stepNum: 1,
    stepNameMobile: stepNamesMobile.shop,
    stepNameDesktop: stepNamesDesktop.shop,
    isActive: false,
  },
  {
    stepNum: 2,
    stepNameMobile: stepNamesMobile.data,
    stepNameDesktop: stepNamesDesktop.data,
    isActive: false,
  },
  {
    stepNum: 3,
    stepNameMobile: stepNamesMobile.check,
    stepNameDesktop: stepNamesDesktop.check,
    isActive: true,
  },
];

// модели описываем в отдельном файле model.ts
export const defaultLegalEntityOrderSteps: OrderStep[] = [
  {
    stepNum: 1,
    stepNameDesktop: stepNamesDesktop.shop,
    stepNameMobile: stepNamesMobile.shop,
    isActive: false,
  },
  {
    stepNum: 2,
    stepNameDesktop: stepNamesDesktop.data,
    stepNameMobile: stepNamesMobile.data,
    isActive: true,
  },
  {
    stepNum: 3,
    stepNameDesktop: stepNamesDesktop.payment,
    stepNameMobile: stepNamesMobile.payment,
    isActive: false,
  },
  {
    stepNum: 4,
    stepNameDesktop: stepNamesDesktop.check,
    stepNameMobile: stepNamesMobile.check,
    isActive: false,
  },
];
