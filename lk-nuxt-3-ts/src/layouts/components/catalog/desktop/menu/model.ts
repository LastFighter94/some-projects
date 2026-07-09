import {
  bonusesRusName,
  catalogRusName,
  documentsRusName,
  faqRusName,
  myRentRusName,
  paymentsRusName,
  repairRusName,
  routerName,
  supportRusName,
  workRusName,
} from '~/router/model.ts';
import type { MenuItem } from '~/layouts/components/catalog/model.ts';

export const menuItemsMainDesktop: MenuItem[] = [
  {
    type: 'route',
    iconName: 'svgCatalogMenuItem',
    title: catalogRusName,
    routeName: routerName.CATALOG,
  },
  {
    type: 'route',
    iconName: 'svgMyRentMenuItem',
    title: myRentRusName,
    routeName: routerName.MY_RENT,
  },
  {
    type: 'route',
    iconName: 'svgPaymentsMenuItem',
    title: paymentsRusName,
    routeName: routerName.PAYMENTS,
  },
  {
    type: 'route',
    iconName: 'svgBonusesMenuItem',
    title: bonusesRusName,
    routeName: routerName.BONUSES,
  },
  // {
  //   type: 'route',
  //   iconName: 'svgWorkMenuItem',
  //   title: workRusName,
  //   routeName: routerName.WORK,
  // },
  // {
  //   type: 'route',
  //   iconName: 'svgRepairMenuItem',
  //   title: repairRusName,
  //   routeName: routerName.REPAIR,
  // },
  {
    type: 'route',
    iconName: 'svgFaqMenuItem',
    title: faqRusName,
    routeName: routerName.FAQ,
  },
];

export const menuItemsSubDesktop: MenuItem[] = [
  {
    type: 'route',
    iconName: 'svgSupportMenuItem',
    title: supportRusName,
    routeName: routerName.SUPPORT,
  },
  {
    type: 'route',
    iconName: 'svgDocumentsMenuItem',
    title: documentsRusName,
    routeName: routerName.DOCUMENTS,
  },
];

export const contactsItemsOne: MenuItem[] = [
  {
    type: 'custom',
    iconName: 'svgPhone',
    title: '+7 (495) 032-46-60',
    link: '-',
  },
  {
    type: 'custom',
    iconName: 'svgSms',
    title: 'info@krutikolesa.ru',
    link: '-',
  },
];

export const contactsItemsTwo: MenuItem[] = [
  {
    type: 'custom',
    iconName: 'svgPhone',
    title: 'Telegram',
    link: '-',
  },
  {
    type: 'custom',
    iconName: 'svgSms',
    title: 'WhatsApp',
    link: '-',
  },
];
