<template>
  <div :class="b(true)">
    <p v-if="message">{{ message }}</p>
    <UiSpinLoader v-else :size="80" />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useStyle } from '@/shared/lib/style.ts';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { userApi, useUserStore } from '@/entities/user';
import { getQueryValue, routerName } from '@/router';
import { useMindbox } from '@/shared/services/mindbox.ts';
import { isMobileDevice, useLocalStorage } from '@/shared/lib/browser';
import { AUTH_MODAL_SOURCE_PATH, ONE_CLICK_DATA } from '@/shared/config';
import { gtmEvent, GtmEventLoginType } from '@/features/analytics/gtm';
import { BuyOneClickRequest } from '@/entities/product';
import { createOrderBuyOneClick } from '@/features/product/buy-one-click/shared.ts';

const route = useRoute();
const { t } = useI18n();
const userStore = useUserStore();
const message = ref<string | null>(null);
const mindbox = useMindbox();

function getQuery(key: string) {
  return getQueryValue(
    'string',
    key in route.query && route.query[key] ? route.query[key] : null,
  );
}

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

      if (res?.isNew && userStore.data?.id) {
        await new Promise((resolve) => {
          mindbox.registrationCustomer();
          setTimeout(resolve, 1250);
        });
      }

      mindbox.emitLogin();

      gtmEvent.login(
        routerName.TINKOFF_AUTH
          ? GtmEventLoginType.tinkoff
          : GtmEventLoginType.yandex,
      );

      // возможно это покупка в 1 клик
      const oneClickData = useLocalStorage<BuyOneClickRequest | {}>(
        ONE_CLICK_DATA,
        {},
      );

      if (oneClickData.value && Object.keys(oneClickData.value).length > 0) {
        createOrderBuyOneClick(oneClickData.value as BuyOneClickRequest);
      } else {
        const authModalLS = useLocalStorage<string>(AUTH_MODAL_SOURCE_PATH, '');

        setTimeout(() => {
          if (authModalLS.value) {
            window.location.href = authModalLS.value;
          } else {
            window.location.href = '/';
          }
        }, 200);

        // это мы в пк версии авторизовались
        if (!isMobileDevice()) {
          window.close();
        }
      }

      message.value = t('authPage.success');
    } catch {
      message.value = t('authPage.error');
    }
  } else {
    message.value = t('authPage.error');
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
