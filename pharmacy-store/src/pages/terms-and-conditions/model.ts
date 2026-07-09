import { RouteLocationRaw } from 'vue-router';
import { routerPath } from '@/router';

interface IRulesMenuItem {
  label: string;
  link: RouteLocationRaw;
}

export const rulesMenu = (): IRulesMenuItem[] => [
  {
    label: 'Акции',
    link: routerPath.promos(),
  },
  {
    label: 'Выгода',
    link: routerPath.benefits(),
  },
  {
    label: 'Вопросы-ответы',
    link: routerPath.club5(),
  },
  {
    label: 'Правила программы',
    link: '#',
  },
  {
    label: 'Партнеры',
    link: routerPath.partners(),
  },
];
