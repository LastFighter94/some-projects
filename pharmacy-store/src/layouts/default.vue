<template>
  <div :class="b()">
    <NuxtLazyHydrate>
      <noscript v-if="gtmId">
        <iframe
          height="0"
          width="0"
          style="display: none; visibility: hidden"
          :src="gtmIframeLink"
        ></iframe>
      </noscript>
      <noscript v-if="yandexId">
        <div>
          <img
            :src="`https://mc.yandex.ru/watch/${yandexId}`"
            style="position: absolute; left: -9999px"
            alt=""
          />
        </div>
      </noscript>
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-idle>
      <ClientOnly>
        <HeaderAsmPanel />
      </ClientOnly>
      <HeaderApplicationButton />
      <HeaderWidget />

      <div v-if="isGzTheme" :class="b('notification-container')">
        <NotificationAlert :is-modal-opened="isBuyNotificationModalOpened" />
      </div>

      <UiNotification :text="notificationText" />
    </NuxtLazyHydrate>

    <BannerEndToEnd />

    <slot />

    <NuxtLazyHydrate when-visible>
      <SubscriptionWidget v-if="isVisibleSubscription" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate v-if="isHomePage">
      <HomeSeo />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate v-if="!hiddenSeoBlock" when-idle>
      <FooterSeoBlock />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate v-if="!hiddenFooter" when-visible>
      <FooterWidget />
    </NuxtLazyHydrate>

    <ServerCacheTime />

    <FeatureFeedback />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRuntimeConfig, useRoute } from 'nuxt/app';
import { HomeSeo } from '@/pages/home/components/366/seo';
import { SubscriptionWidget } from '@/features/subcription/subscription-widget';
import { HeaderWidget } from '@/features/header';
import { FooterWidget } from '@/features/footer/footer-widget';
import { useStyle } from '@/shared/lib/style';
import { routerName } from '@/router';
import { FooterSeoBlock } from '@/features/footer/footer-seo-block';
import { ServerCacheTime } from '@/features/cache/server-cache-time';
import { NotificationAlert } from '@/features/catalog/notification-alert';
import emitter from '@/utils/globalEventEmitter';
import { BannerEndToEnd } from '@/features/banner/end-to-end';
import { HeaderApplicationButton } from '@/features/header/app-button';
import { useUserStore } from '@/entities/user';
import { FeatureFeedback } from '@/features/feedback';
import { UiNotification } from '@/shared/ui/notification';
import { HeaderAsmPanel } from '@/features/header/asm-panel';

const {
  public: { isDefaultTheme, isGzTheme, gtmId, yandexId },
} = useRuntimeConfig();

const route = useRoute();
const userStore = useUserStore();

defineProps({
  hiddenFooter: {
    type: Boolean,
    default: false,
  },
  hiddenSeoBlock: {
    type: Boolean,
    default: false,
  },
});

onMounted(() => {
  emitter.on('showBuyNotification', showBuyNotification);
  emitter.on('showNotification', showNotification);
  userStore.initialize();
});

const isHomePage = computed(() => {
  return route.name === routerName.INDEX && isDefaultTheme;
});

const isBuyNotificationModalOpened = ref(false);

const showBuyNotification = () => {
  isBuyNotificationModalOpened.value = true;

  setTimeout(() => {
    isBuyNotificationModalOpened.value = false;
  }, 3000);
};

const notificationText = ref('');

const showNotification = (text: string) => {
  notificationText.value = text;

  setTimeout(() => {
    notificationText.value = '';
  }, 6000);
};

const noSubsPages = [
  routerName.APTEKI_ID,
  routerName.APTEKI_MAP,
  routerName.APTEKI_LIST,
];

const isVisibleSubscription = computed(() => {
  return isDefaultTheme && !noSubsPages.includes(route.name);
});

const gtmIframeLink = computed(() => {
  if (isDefaultTheme) {
    return `https://gtm.366.ru/ns.html?id=${gtmId}`;
  }

  return `https://gtm.gorzdrav.org/ns.html?id=${gtmId}`;
});

const { b } = useStyle('layout');
</script>

<style scoped lang="scss">
$block: layout;

.#{$block} {
  &__notification-container {
    position: fixed;
    transform: translateX(-50%);
    left: 50%;
    width: 100%;
    max-width: 1600px;
    margin: 0 auto;
    z-index: 1000;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
