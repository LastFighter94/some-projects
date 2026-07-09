import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { UserDto } from '@/api/generated/auth';
import api from '@/api';

export const useUserStore = defineStore('user', () => {
  const user = ref<UserDto | null>(null);
  const accessToken = ref('');
  const refreshToken = ref('');
  const isAuthorized = computed(() => Boolean(user.value));
  const isInitialized = ref(false); // проинициализировали

  // восстановить токены и запросить данные о пользователе
  async function initialize() {
    const access = window.localStorage.getItem('accessToken');
    const refresh = window.localStorage.getItem('refreshToken');
    let successInitialize = true;

    if (access) {
      setAccessToken(access);
    }

    if (refresh) {
      setRefreshToken(refresh);
    }

    if (access) {
      const userData = await fetchUser();

      if (!userData) {
        successInitialize = false;
      }

      // // попробуем рефрешнуть
      // if (!userData && refresh) {
      //   successInitialize = await fetchRefresh();
      //
      //   // успешно рефрешнули - запросим пользователя еще раз
      //   if (successInitialize) {
      //     await fetchUser();
      //   }
      // } else if (!userData) {
      //   successInitialize = false;
      // }
    }

    isInitialized.value = true;

    return successInitialize;
  }

  async function fetchUser() {
    let userData = null;

    try {
      const { data } = await api.auth.user.current({ skipErrors: true });
      userData = { ...data };
      setUser(userData);
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }

    return userData;
  }

  async function fetchRefresh() {
    let isSuccess = true;

    if (!refreshToken.value) {
      return false;
    }

    try {
      const { data } = await api.auth.auth.refresh({
        token: refreshToken.value as string,
        expiresIn: 60 * 24 * 2,
      }, { skipErrors: true, skipAccessToken: true });

      if (data && data.token) {
        setAccessToken(data.token);
      }
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
      setAccessToken('');
      setRefreshToken('');

      isSuccess = false;
    }

    return isSuccess;
  }

  function setUser(userData: UserDto) {
    user.value = { ...userData };
  }

  function setAccessToken(token: string) {
    if (token) {
      window.localStorage.setItem('accessToken', token);
    } else {
      window.localStorage.removeItem('accessToken');
    }

    accessToken.value = token;
  }

  function setRefreshToken(token: string) {
    if (token) {
      window.localStorage.setItem('refreshToken', token);
    } else {
      window.localStorage.removeItem('refreshToken');
    }

    refreshToken.value = token;
  }

  return {
    accessToken,
    refreshToken,
    user,
    isAuthorized,
    isInitialized,
    initialize,
    setUser,
    setAccessToken,
    setRefreshToken,
    fetchRefresh,
  };
});
