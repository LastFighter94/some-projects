import { RouteRecordRaw } from 'vue-router';

const moduleRoutes: RouteRecordRaw[] = [
  {
    name: 'chart-playground',
    path: '/chart-playground/:key?',
    component: () => import('./pages/ChartPlaygroundPage.vue'),
    meta: {
      subTitle: 'Настройка графика',
    },
  },
];

export default moduleRoutes;
