import { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';
import { isArray } from 'lodash';
import { useUserStore } from '@/store/user.ts';
import { RouterNames } from '@/router/model.ts';

export async function authMiddleware(route: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext): Promise<void> {
  const user = useUserStore();

  // еще не проинициализировали пользователя
  if (!user.isInitialized) {
    await user.initialize();
  }

  const { skipAuth = false } = route.meta;

  if (!skipAuth && !user.isAuthorized) {
    const from = route.name !== RouterNames.login ? `${window.location.pathname}${window.location.search}` : '';

    next({ name: RouterNames.login,
      query: {
        from,
      },
    });
    return;
  }

  if (user.isAuthorized && user.user?.roles && (user.user.roles.length > 0)) {
    const hasAccess = isArray(route.meta.roles)
      ? route.meta.roles.includes(user.user.roles[0].name)
      : true;

    if (!hasAccess && !skipAuth) {
      next({ name: RouterNames.accessError });
      return;
    }
  }

  next();
}
