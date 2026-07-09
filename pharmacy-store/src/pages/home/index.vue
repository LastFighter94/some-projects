<template>
  <UserSignIn :show="isShowAuthModal" @update:show="closeSignInModal" />
  <HomeWidget
    :promotions="promotions"
    :main-slider="mainSlider"
    :brand="brand"
  />
</template>

<script lang="ts" setup>
import { useAsyncData, useRequestURL } from 'nuxt/app';
import { computed } from 'vue';
import { useLocalStorage } from '@/shared/lib/browser';
import { HomeWidget } from '@/pages/home/components';
import {
  CACHE_TIME,
  MAX_NUM_ARTICLES_IN_SLIDER,
  seoConfig,
  KEY_OF_AUTH_MODAL,
} from '@/shared/config';
import { UserSignIn } from '@/features/user/authorization-modal';
import { promotionApi, PromotionItemData } from '@/entities/promotion';
import {
  bannerApi,
  BannerFromServer,
  BannerSection,
  BannerSlotCode,
} from '@/entities/banner';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const pageUrl = useRequestURL();
const authModalStorage = useLocalStorage(KEY_OF_AUTH_MODAL, false);

const promotions = ref<PromotionItemData[]>([]);
const mainSlider = ref<BannerSection[]>([]);
const brand = ref<BannerFromServer[]>([]);
const isShowSignInModal = ref(false);

const isShowAuthModal = computed<boolean>(
  () => authModalStorage.value && isShowSignInModal.value,
);

function closeSignInModal() {
  isShowSignInModal.value = false;
  authModalStorage.remove();
}

async function initPromotion() {
  const { data } = await useAsyncData('getPromotionListForMainPage', () =>
    promotionApi.getList({
      page: 1,
      size: MAX_NUM_ARTICLES_IN_SLIDER,
      showOnMainPage: true,
      filterExpired: true,
    }),
  );
  const serverData = data.value;

  if (serverData) {
    promotions.value = serverData.list;
  }
}

async function initBanner() {
  const q = (q: string | BannerSlotCode) =>
    bannerApi.getList({ page: 1, size: 30, q });

  const { data } = await useAsyncData('getBannerListForMainPage', () =>
    isDefaultTheme
      ? q(BannerSlotCode.TSS_MAIN_PAGE_MAIN_SLIDER)
      : q(BannerSlotCode.GZ_MAIN_PAGE_MAIN_SLIDER),
  );

  const serverData = data.value?.list;

  if (serverData?.length) {
    mainSlider.value = serverData;
  }
}

async function initBrand() {
  const { data } = await useAsyncData('getManufactureListForMainPage', () =>
    bannerApi.getList({
      page: 1,
      size: 30,
      q: isDefaultTheme
        ? BannerSlotCode.TSS_MAIN_PAGE_MANUFACTURER_SLOT
        : BannerSlotCode.GZ_MAIN_PAGE_MANUFACTURER_SLOT,
    }),
  );

  const serverData = data.value;

  if (serverData?.list.length) {
    brand.value = serverData.list;
  }
}

await initPromotion();
await initBanner();
await initBrand();

useRouteCache((helper) => {
  helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:home-cache']);
});

useSeoMeta(seoConfig.homePage(pageUrl));

onMounted(() => {
  isShowSignInModal.value = true;
});
</script>
