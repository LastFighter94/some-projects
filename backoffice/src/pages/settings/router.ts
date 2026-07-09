import { RouteRecordRaw } from 'vue-router';
import { RouterNames, RouterUrls } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';
import SettingsAuth from '@/pages/settings/auth/index/index.vue';

export const routerUrls: RouterUrls = {
  [RouterNames.settings]: '/settings',
  [RouterNames.settingsAuth]: '/settings/auth',
};

export const routes: Array<RouteRecordRaw> = [
  { // Настройки - Аутентификация
    path: routerUrls[RouterNames.settingsAuth] as string,
    name: RouterNames.settingsAuth,
    meta: {
      title: translate('page.auth.title'),
    },
    // component: () => import('@/pages/settings/auth/index'),
    component: SettingsAuth,
  },
];
