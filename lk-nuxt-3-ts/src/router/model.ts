export enum routerName {
  HOME = 'home',
  CATALOG = 'catalog',
  CATALOG_DEVICE = 'catalog-device',
  CATALOG_EXTRAS = 'catalog-extras',
  CATALOG_USER = 'catalog-user',
  MY_RENT = 'my-rent',
  PAYMENTS = 'payments',
  BONUSES = 'bonuses',
  WORK = 'work',
  REPAIR = 'repair',
  SUCCESS_SUBSCRIPTION = 'success-subscription',
  FAQ = 'faq',
  SUPPORT = 'support',
  DOCUMENTS = 'documents',
  PROFILE = 'profile',
  PRINT = 'print-act',

  //
  AGREEMENT_SERVICE_USE = 'agreement-service-use',
  POLITIC = 'politic',
  PERSONAL_DATA = 'personal-data',
  RECURRENT = 'recurrent',

  //
  TEST = 'test',
}

export const homeRusName = 'Главная страница';
export const catalogRusName = 'Каталог';
export const catalogDeviceRusName = 'Каталог - тарифы';
export const catalogExtrasRusName = 'Каталог - дополнительные устройства';
export const catalogUserRusName = 'Каталог - данные пользователя';
export const myRentRusName = 'Моя аренда';
export const paymentsRusName = 'Платежи';
export const bonusesRusName = 'Бонусы';
export const workRusName = 'Работа';
export const repairRusName = 'Ремонт';
export const successSubscriptionRusName = 'Успешная подписка';
export const faqRusName = 'Частные вопросы';
export const supportRusName = 'Поддержка';
export const documentsRusName = 'Документы';
export const profileRusName = 'Профиль';
export const printRusName = 'Распечатать/подписать акт';

//
export const agreementServiceUse = 'Договор на использование сервиса';
export const politic = 'Политика конфиденциальности';
export const personalData = 'Согласие на обработку персональных данных';
export const recurrent = 'Соглашение о применении рекуррентных платежей';
//
export const testRusName = 'Тест';

export const routerRusNameByRouterName = {
  [routerName.HOME]: homeRusName,
  [routerName.CATALOG]: catalogRusName,
  [routerName.CATALOG_DEVICE]: catalogDeviceRusName,
  [routerName.CATALOG_EXTRAS]: catalogExtrasRusName,
  [routerName.CATALOG_USER]: catalogUserRusName,
  [routerName.MY_RENT]: myRentRusName,
  [routerName.PAYMENTS]: paymentsRusName,
  [routerName.BONUSES]: bonusesRusName,
  [routerName.WORK]: workRusName,
  [routerName.REPAIR]: repairRusName,
  [routerName.SUCCESS_SUBSCRIPTION]: successSubscriptionRusName,
  [routerName.FAQ]: faqRusName,
  [routerName.SUPPORT]: supportRusName,
  [routerName.DOCUMENTS]: documentsRusName,
  [routerName.PROFILE]: profileRusName,
  [routerName.PRINT]: printRusName,

  //
  [routerName.AGREEMENT_SERVICE_USE]: agreementServiceUse,
  [routerName.POLITIC]: politic,
  [routerName.PERSONAL_DATA]: personalData,
  [routerName.RECURRENT]: recurrent,

  //
  [routerName.TEST]: testRusName,
} as const satisfies Record<routerName, string>;

type CurrentPages = { [key in routerName]: string };

export const currentPages: CurrentPages = {
  [routerName.HOME]: '/',
  [routerName.CATALOG]: '/catalog',
  [routerName.CATALOG_DEVICE]: '/catalog-device-tariff/:device',
  [routerName.CATALOG_EXTRAS]: '/catalog-device-extras/:device',
  [routerName.CATALOG_USER]: '/catalog-device-user/:device',
  [routerName.MY_RENT]: '/my-rent',
  [routerName.PAYMENTS]: '/payments',
  [routerName.BONUSES]: '/bonuses',
  [routerName.WORK]: '/work',
  [routerName.REPAIR]: '/repair',
  [routerName.SUCCESS_SUBSCRIPTION]: '/success-subscription/:office', // query - payment type
  [routerName.FAQ]: '/faq',
  [routerName.SUPPORT]: '/support',
  [routerName.DOCUMENTS]: '/documents',
  [routerName.PROFILE]: '/profile',
  [routerName.PRINT]: '/print',

  //
  [routerName.AGREEMENT_SERVICE_USE]: '/agreement-service-use',
  [routerName.POLITIC]: '/politic',
  [routerName.PERSONAL_DATA]: '/personal-data',
  [routerName.RECURRENT]: '/recurrent',

  //
  [routerName.TEST]: '/test',
};
