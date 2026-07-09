import { create } from "zustand";
import { getMeApi } from "@/api/auth";
import type { AuthMeResponse } from "@/api/auth/types";

const FETCH_ERROR = "Не удалось загрузить профиль";

type CurrentUserState = {
  forToken: string | null;
  user: AuthMeResponse | null;
  error: string | null;
  loading: boolean;
};

type FetchOptions = {
  force?: boolean;
};

type CurrentUserStore = CurrentUserState & {
  reset: () => void;
  fetchForToken: (accessToken: string, options?: FetchOptions) => Promise<void>;
  reload: (accessToken: string) => Promise<void>;
};

const INITIAL: CurrentUserState = {
  forToken: null,
  user: null,
  error: null,
  loading: false,
};

/** In-flight запрос; не сбрасывается при force-reload, только в `reset`. */
let pending: { token: string; promise: Promise<AuthMeResponse> } | null = null;

function requestUser(accessToken: string): Promise<AuthMeResponse> {
  if (pending?.token === accessToken) {
    return pending.promise;
  }

  const promise = getMeApi()
    .then((user) => {
      if (pending?.token === accessToken) {
        pending = null;
      }
      return user;
    })
    .catch((err) => {
      if (pending?.token === accessToken) {
        pending = null;
      }
      throw err;
    });

  pending = { token: accessToken, promise };
  return promise;
}

function applySuccess(
  set: (fn: (state: CurrentUserState) => CurrentUserState) => void,
  accessToken: string,
  user: AuthMeResponse,
) {
  set((state) =>
    state.forToken !== accessToken
      ? state
      : { ...state, user, error: null, loading: false },
  );
}

function applyError(
  set: (fn: (state: CurrentUserState) => CurrentUserState) => void,
  accessToken: string,
) {
  set((state) =>
    state.forToken !== accessToken
      ? state
      : { ...state, user: null, error: FETCH_ERROR, loading: false },
  );
}

export const useCurrentUserStore = create<CurrentUserStore>((set, get) => ({
  ...INITIAL,

  reset: () => {
    pending = null;
    set(INITIAL);
  },

  fetchForToken: async (accessToken, options) => {
    const { forToken, user } = get();

    if (!options?.force && forToken === accessToken && user) {
      return;
    }

    set({
      forToken: accessToken,
      loading: true,
      error: null,
      user: options?.force ? null : forToken === accessToken ? user : null,
    });

    try {
      const next = await requestUser(accessToken);
      applySuccess(set, accessToken, next);
    } catch {
      applyError(set, accessToken);
    }
  },

  reload: (accessToken) => get().fetchForToken(accessToken, { force: true }),
}));

/** Сброс кэша и in-flight запроса (logout, login, тесты). */
export function clearCurrentUserCache() {
  useCurrentUserStore.getState().reset();
}
