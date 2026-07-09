import cloneDeep from 'lodash/cloneDeep';
import { type RouteLocationRaw } from 'vue-router';
import { routerName } from '~/router';

export interface MenuItem {
  name: string;
  link: RouteLocationRaw;
  items?: Array<MenuItem>;
}

const menuItems = [
  {
    name: 'Водка',
    link: 'vodka',
    items: [
      {
        name: 'Самогон',
        link: 'samogon',
        items: [],
      },
      {
        name: 'Шнапс',
        link: 'shnaps',
        items: [],
      },
    ],
  },
  {
    name: 'Вино',
    link: 'wine',
    items: [
      {
        name: 'Портвейн',
        link: 'portwein',
        items: [],
      },
      {
        name: 'Саке',
        link: 'sake',
        items: [],
      },
    ],
  },
  {
    name: 'Абсент',
    link: 'absent',
    items: [],
  },
];

export function getMenuItems(): Array<MenuItem> {
  const resItems = cloneDeep(menuItems);

  resItems.forEach((menuItem: MenuItem) => {
    menuItem.link = {
      name: routerName.CATALOG_BY_CATEGORY,
      params: { id: getString(menuItem.link) },
    } as RouteLocationRaw;

    if (menuItem.items && menuItem.items.length) {
      menuItem.items.forEach((subMenu) => {
        // @ts-ignore
        subMenu.link = {
          name: routerName.CATALOG_BY_CATEGORY,
          params: { id: getString(subMenu.link) },
        } as RouteLocationRaw;

        if (subMenu.items && subMenu.items.length) {
          subMenu.items.forEach((subMenu2) => {
            // @ts-ignore
            subMenu2.link = {
              name: routerName.CATALOG_BY_CATEGORY,
              params: { id: getString(subMenu2.link) },
            } as RouteLocationRaw;
          });
        }
      });
    }
  });

  return resItems;
}

function getString(link: RouteLocationRaw) {
  return typeof link === 'string' ? link : '';
}
