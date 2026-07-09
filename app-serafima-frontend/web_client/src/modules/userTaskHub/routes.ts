import { RouteRecordRaw } from 'vue-router';

const moduleRoutes: RouteRecordRaw[] = [
  {
    name: 'user',
    path: '/user/:tab?',
    component: () => import('./pages/UserTaskHubPage.vue'),
    meta: { subTitle: 'Управление задачами', auth: true },
  },
];

export default moduleRoutes;
