import {
  catalogRusName,
  myRentRusName,
  profileRusName,
  routerName,
} from '~/router/model.ts';
import type { MenuItem } from '~/layouts/components/catalog/model.ts';

export const menuItemsMobile: MenuItem[] = [
  {
    iconName: 'svgCatalogMenuItem',
    title: catalogRusName,
    routeName: routerName.CATALOG,
    type: 'route',
  },
  {
    iconName: 'svgMyRentMenuItem',
    title: myRentRusName,
    routeName: routerName.MY_RENT,
    type: 'route',
  },
  {
    iconName: 'svgUserIcon',
    title: profileRusName,
    routeName: routerName.PROFILE,
    type: 'route',
  },
];
