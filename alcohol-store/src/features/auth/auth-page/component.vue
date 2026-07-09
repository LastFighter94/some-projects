<template>
  <div :class="b(true)">
    <p v-if="message">{{ message }}</p>
    Loader
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useStyle } from '@/shared/lib/style.ts';
import { userApi } from '@/entities/user';
import { useUserStore } from '~/entities/user/store.ts';
import { getQueryValue, routerName } from '@/router';
// import { useMindbox } from '@/shared/services/mindbox.ts';
import {
  isOpenedByAnotherWindow,
  isPseudoMobileOrTablet,
  useLocalStorage,
} from '@/shared/lib/browser';
import { AUTH_MODAL_SOURCE_PATH, ONE_CLICK_DATA } from '@/shared/config';
// import { gtmEvent, GtmEventLoginType } from '@/features/analytics/gtm';
import { type BuyOneClickRequest } from '@/entities/product';
// import { createOrderBuyOneClick } from '@/features/product/buy-one-click/shared.ts';

const route = useRoute();
const userStore = useUserStore();
const message = ref<string | null>(null);
// const mindbox = useMindbox();

function getQuery(key: string) {
  return getQueryValue(
    'string',
    key in route.query && route.query[key] ? route.query[key] : null,
  );
}

// оставляем как есть, так как это не связано с SEO и необязательно в SSR оборачивать request
onMounted(async () => {
  const code = getQuery('code');

  if (code) {
    try {
      const res =
        route.name === routerName.TINKOFF_AUTH
          ? await userApi.getTokenFromTinkoff({
              code,
              state: getQuery('state'),
            })
          : await userApi.getTokenFromYandex({ code });

      userStore.setAccessToken(res?.accessToken ?? '');
      userStore.setRefreshToken(res?.refreshToken ?? '');

      await userStore.initialize();

      // if (res?.isNew && userStore.data?.id) {
      //   await new Promise((resolve) => {
      //     mindbox.registrationCustomer();
      //     setTimeout(resolve, 1250);
      //   });
      // }

      // это мы в моб версии авторизовались
      // вообще тут надо проверить юзер агент и убедиться что это мобилка а не просто размер экрана смотреть
      if (isPseudoMobileOrTablet()) {
        // mindbox.emitLogin();

        // gtmEvent.login(
        //   routerName.TINKOFF_AUTH
        //     ? GtmEventLoginType.tinkoff
        //     : GtmEventLoginType.yandex,
        // );

        // возможно это покупка в 1 клик
        const oneClickData = useLocalStorage<BuyOneClickRequest | {}>(
          ONE_CLICK_DATA,
          {},
        );

        if (oneClickData.value && Object.keys(oneClickData.value).length > 0) {
          // createOrderBuyOneClick(oneClickData.value as BuyOneClickRequest);
          // eslint-disable-next-line no-console
          console.log('some logic');
        } else {
          const authModalLS = useLocalStorage<string>(
            AUTH_MODAL_SOURCE_PATH,
            '',
          );

          setTimeout(() => {
            if (authModalLS.value) {
              window.location.href = authModalLS.value;
            } else {
              window.location.href = '/';
            }
          }, 200);
        }
      }

      message.value = 'success text';

      if (isOpenedByAnotherWindow()) {
        window.close();
      }
    } catch {
      message.value = 'error text';
    }
  } else {
    message.value = 'error text';
  }
});

const { b } = useStyle('user-auth-page');
</script>

<style scoped lang="scss">
$block: user-auth-page;

.#{$block} {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 18vh;
  padding: 20px;
}
</style>
