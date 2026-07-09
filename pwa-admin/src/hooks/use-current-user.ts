import { useCallback, useEffect } from "react";
import { useAuthStore } from "@/store/use-auth-store";
import {
  clearCurrentUserCache,
  useCurrentUserStore,
} from "@/store/use-current-user-store";

/**
 * Профиль текущего пользователя (`GET /api/auth/me`).
 *
 * Данные и дедупликация запросов — в `useCurrentUserStore` (Zustand).
 * Все экземпляры хука читают один стор; параллельные `reload`/`fetch`
 * делят один `pending`, лишние HTTP не уходят.
 */
export function useCurrentUser() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const forToken = useCurrentUserStore((s) => s.forToken);
  const user = useCurrentUserStore((s) => s.user);
  const loading = useCurrentUserStore((s) => s.loading);
  const error = useCurrentUserStore((s) => s.error);
  const fetchForToken = useCurrentUserStore((s) => s.fetchForToken);
  const reloadForToken = useCurrentUserStore((s) => s.reload);

  const isActive = Boolean(accessToken && forToken === accessToken);

  useEffect(() => {
    if (!accessToken) {
      clearCurrentUserCache();
      return;
    }

    void fetchForToken(accessToken);
  }, [accessToken, fetchForToken]);

  const reload = useCallback(async () => {
    if (!accessToken) return;
    await reloadForToken(accessToken);
  }, [accessToken, reloadForToken]);

  return {
    user: isActive ? user : null,
    loading: Boolean(accessToken && (!isActive || loading)),
    error: isActive ? error : null,
    reload,
  };
}

export { clearCurrentUserCache };
