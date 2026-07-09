import { route } from 'quasar/wrappers';
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';

import { getRefreshToken } from 'src/api/auth';
import { useMetaWatcher } from 'src/composables/useMetaWatcher';
import routes from './routes';

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default route((/* { store, ssrContext } */) => {
  const metaWatcher = useMetaWatcher();

  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach((to, from, next) => {
    const requiresAuth = to.meta.auth ?? true;
    const refreshToken = getRefreshToken();

    if (requiresAuth && !refreshToken) {
      const nextUrl = to.query.next || to.fullPath;
      next({ path: '/login', query: { next: nextUrl } });
    } else {
      metaWatcher.checkVersion();
      next();
    }
  });

  return Router;
});
