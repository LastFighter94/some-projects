import { RouteRecordRaw } from 'vue-router';

const moduleRoutes: RouteRecordRaw[] = [
  {
    name: 'dashboardEditor',
    path: '/dashboard-editor/:key?/:tab?',
    component: () => import('./pages/DashboardEditorPage.vue'),
    meta: {
      subTitle: 'Редактор Дашборда',
    },
  },
  {
    name: 'dashboard',
    path: '/dashboard/:key?/:tab?',
    component: () => import('./pages/DashboardViewerPage.vue'),
    meta: {
      hasCustomTitle: true,
      subTitle: 'Дашборд',
      permission: 'dashboard_read',
    },
  },
];

export default moduleRoutes;
