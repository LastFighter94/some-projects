import { defineStore } from 'pinia';
import { onMounted, ref, computed, inject } from 'vue';
import { useCookie, useRoute } from 'nuxt/app';
import {
  Agreements,
  IframeMessage,
  Resolve,
  User,
} from '@/entities/user/model/our-model.ts';
// import { uuidv4 } from '@/shared/lib/generate-id.ts';
import { UserInterfaceApi } from '@/entities/user/model';
import { useLocalStorage, useSessionStorage } from '@/shared/lib/browser';
import { userApi } from '@/entities/user';
import {
  KEY_OF_ACCESS_TOKEN,
  KEY_OF_ADMIN_ACCESS_TOKEN,
  KEY_OF_ASM_ACCESS_TOKEN,
  KEY_OF_ASM_TIMESTAMP,
  KEY_OF_REFRESH_TOKEN,
} from '@/shared/config';
import { serverLog } from '@/shared/lib/server-log.ts';

export const useUserStore = defineStore('user', () => {
  // данные о пользователе
  const data = ref<User | null>(null);
  const agremeents = ref<Agreements>({
    ereceipt: false,
    preferredMethodCommunications: [],
    programRules: false,
    receiveNewsAndPromotions: false,
  });
  // еще данные о пользователе не загружены
  const isLoadingUserData = ref(true);
  const accessToken = ref('');
  const refreshToken = ref('');
  const isCalledInitializeFn = ref(false);
  const refreshIsASM = ref('1');
  const isInitialized = ref(false); // проинициализировали

  const route = useRoute();

  const computedUserApi = computed(() => {
    const injectUserApi = inject('userApi') as UserInterfaceApi;

    return injectUserApi || userApi;
  });

  const sessionCookie = useCookie('pmSessionId', {
    maxAge: 60 * 60 * 24 * 365, // 365 days
  });

  const isAuthorized = computed(() => {
    return Boolean(data.value);
  });

  // сессия пользователя
  const sessionId = computed(() => {
    return sessionCookie.value;
  });

  // зашли под модулем асм
  const isAsmRole = computed(() => {
    const asmAccess = useSessionStorage<string>(KEY_OF_ASM_ACCESS_TOKEN, '');
    const adminAccess = useSessionStorage<string>(
      KEY_OF_ADMIN_ACCESS_TOKEN,
      '',
    );

    // console.log('isAsmRole asmAccess', asmAccess.value);
    // console.log('isAsmRole adminAccess', adminAccess.value);
    // console.log('isAsmRole refreshIsASM', refreshIsASM.value);

    return Boolean(refreshIsASM.value && asmAccess.value && adminAccess.value);
  });

  const getAsmToken = computed(() => {
    const asmAccess = useSessionStorage<string>(KEY_OF_ASM_ACCESS_TOKEN, '');

    return asmAccess.value;
  });

  onMounted(async () => {
    if (route.query['asm-mode']) {
      clearASMTokens();
    }

    await initialize();
  });

  async function clearASMTokens() {
    console.log('Clear ASMTokens');
    setAccessToken('');
    setRefreshToken('');
    setASMAccessToken('');
    setAdminAccessToken('');
    refreshIsASM.value = String(new Date().getTime());
  }

  async function initialize(force = false) {
    if (isCalledInitializeFn.value && !force) {
      return;
    }

    isCalledInitializeFn.value = true;

    const asmTimestamp = useSessionStorage<string>(KEY_OF_ASM_TIMESTAMP, '');

    if (
      route.query['asm-mode'] &&
      asmTimestamp.value !== route.query['asm-mode']
    ) {
      clearASMTokens();
      asmTimestamp.set(route.query['asm-mode']);
    }

    const asmAccess = useSessionStorage<string>(KEY_OF_ASM_ACCESS_TOKEN, '');
    const adminAccess = useSessionStorage<string>(
      KEY_OF_ADMIN_ACCESS_TOKEN,
      '',
    );
    const access = useLocalStorage<string>(KEY_OF_ACCESS_TOKEN, '');
    const refresh = useLocalStorage<string>(KEY_OF_REFRESH_TOKEN, '');

    // зашли под оператором КЦ но токен еще не прилетел - пока не инициализируем - ждем токен
    if (route.query['asm-mode'] && !asmAccess.value) {
      return;
    }

    if (access.value) {
      setAccessToken(access.value);
    }

    if (refresh.value) {
      setRefreshToken(refresh.value);
    }

    if ((access.value && !route.query['asm-mode']) || asmAccess.value) {
      refreshIsASM.value = String(new Date().getTime());
      const userData = await fetchUser();

      // попробуем рефрешнуть
      if (!userData && refresh.value) {
        const successRefresh = await fetchRefresh();

        // успешно рефрешнули - запросим пользователя еще раз
        if (successRefresh) {
          await fetchUser();
        } else {
          clearUser();
        }
      } else if (!userData) {
        clearUser();
      }
    }

    isLoadingUserData.value = false;
    isInitialized.value = true;
    isCalledInitializeFn.value = false;
    refreshIsASM.value = String(new Date().getTime());

    setTimeout(() => {
      console.log(
        'is ASM MODULE',
        isAsmRole.value,
        'asmAccess',
        asmAccess.value,
        'adminAccess',
        adminAccess.value,
      );
    }, 200);
  }

  function setAccessToken(token: string) {
    const accessTokenLS = useLocalStorage<string>(KEY_OF_ACCESS_TOKEN, '');

    if (token) {
      accessTokenLS.set(token);
    } else {
      accessTokenLS.remove();
    }

    accessToken.value = token;
  }

  function setASMAccessToken(token: string) {
    const asmAccess = useSessionStorage<string>(KEY_OF_ASM_ACCESS_TOKEN, '');

    if (token) {
      asmAccess.set(token);
    } else {
      asmAccess.remove();
    }
  }

  function setAdminAccessToken(token: string) {
    const adminAccess = useSessionStorage<string>(
      KEY_OF_ADMIN_ACCESS_TOKEN,
      '',
    );

    if (token) {
      adminAccess.set(token);
    } else {
      adminAccess.remove();
    }
  }

  function setRefreshToken(token: string) {
    const refreshTokenLS = useLocalStorage<string>(KEY_OF_REFRESH_TOKEN, '');

    if (token) {
      refreshTokenLS.set(token);
    } else {
      refreshTokenLS.remove();
    }

    refreshToken.value = token;
  }

  function clearUser() {
    data.value = null;
    setAccessToken('');
    setRefreshToken('');
    setASMAccessToken('');
    setAdminAccessToken('');

    if (window.parent) {
      const message: IframeMessage = {
        isIframe: true,
        type: 'LogoutUser',
      };
      console.log('message to backoffice', message);
      window.parent.postMessage(JSON.stringify(message), '*');
    }
  }

  async function fetchUser() {
    isLoadingUserData.value = true;

    const user = await computedUserApi.value.getUser();

    data.value = user ? { ...user } : null;

    if (user) {
      const serverAggrements = await computedUserApi.value.getUserAgreements();

      if (serverAggrements && typeof serverAggrements === 'object') {
        agremeents.value = { ...serverAggrements };
      }
    }

    isLoadingUserData.value = false;

    return data.value || false;
  }

  async function fetchRefresh() {
    let isSuccess = true;

    if (!refreshToken.value) {
      return false;
    }

    try {
      const data = await computedUserApi.value.refresh(
        {
          refreshToken: refreshToken.value as string,
        },
        { skipErrors: true, skipAccessToken: true },
      );

      if (data?.accessToken) {
        setAccessToken(data.accessToken);
      }

      if (data?.refreshToken) {
        setRefreshToken(data.refreshToken);
      }
    } catch (e) {
      // eslint-disable-next-line
      serverLog(e, true);
      setAccessToken('');
      setRefreshToken('');

      isSuccess = false;
    }

    return isSuccess;
  }

  async function waitInitializeUserData() {
    const checkIsLoaded = (resolve: Resolve<boolean>) => {
      if (isInitialized.value) {
        resolve(true);
        return;
      }

      setTimeout(() => {
        checkIsLoaded(resolve);
      }, 250);
    };

    return new Promise((resolve) => {
      checkIsLoaded(resolve);
    });
  }

  return {
    data,
    agremeents,
    isLoadingUserData,
    sessionId,
    isAuthorized,
    isAsmRole,
    getAsmToken,

    fetchRefresh,
    initialize,
    setRefreshToken,
    setAccessToken,
    clearUser,
    waitInitializeUserData,
    clearASMTokens,
    setASMAccessToken,
    setAdminAccessToken,
  };
});
