<template>
  <NuxtLink
    v-if="hasBannerEndToEnd && bannerEndToEnd"
    :to="bannerEndToEnd.url || routerPath.index()"
    :class="b('link')"
    @click="onBannerClicked"
  >
    <AdBlock :picture="bannerEndToEnd" />
    <BannerPicture
      :key="String(bannerEndToEnd)"
      :class="b(true)"
      :picture="bannerEndToEnd"
    >
      <template #default="{ img }">
        <img :key="String(img)" :src="img" alt="" :class="b('image')" />
      </template>
    </BannerPicture>
  </NuxtLink>
</template>

<script setup lang="ts">
import { useRoute } from 'nuxt/app';
import { BannerPicture } from '@/features/banner/picture';
import { routerName, routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { useBannerStore } from '@/entities/banner/store';
import { AdBlock } from '@/features/banner/ad';
import { BannerSection } from '@/entities/banner';
import { gtmEvent } from '@/features/analytics/gtm';

const route = useRoute();
const bannerStore = useBannerStore();
const bannerEndToEnd = ref<BannerSection>(null);

const pagesAdvancedBanner = [
  routerName.CATALOG_BY_CATEGORY,
  routerName.PRODUCT_ID,
  routerName.OSP_ID,
  routerName.OSP_ANALOG,
  routerName.SEARCH,
  routerName.CHECKOUT,
  routerName.NUTRICIA,
];

onMounted(() => {
  if (!pagesAdvancedBanner.includes(route.name as routerName)) {
    bannerStore.initBanner();
  }
});

// страницы где отображаем сквозной баннер
const hasBannerEndToEnd = computed(() => {
  const pages = [
    ...pagesAdvancedBanner,
    routerName.APTEKI_MAP,
    routerName.THANKS_FOR_ORDER,
    routerName.POSOVETUDERMATOLOGA,
  ];

  return (
    pages.includes(route.name) &&
    (bannerEndToEnd.value?.desktopBannerUrl ||
      bannerEndToEnd.value?.tabletBannerUrl ||
      bannerEndToEnd.value?.mobileBannerUrl)
  );
});

watch(
  () => bannerStore.isBannerLoading,
  (val) => {
    if (!val && bannerStore.bannerList) {
      bannerEndToEnd.value =
        bannerStore.bannerList[
          Math.floor(Math.random() * bannerStore.bannerList.length)
        ];

      if (process.client && bannerEndToEnd.value && hasBannerEndToEnd.value) {
        gtmEvent.promoView(bannerEndToEnd.value, 0);
      }
    }
  },
);

function onBannerClicked() {
  if (bannerEndToEnd.value) {
    gtmEvent.promoClick(bannerEndToEnd.value, 0);
  }
}

const { b } = useStyle('banner-end-to-end');
</script>

<style scoped lang="scss">
.banner-end-to-end {
  &__image {
    display: block;
    width: 100%;
  }

  &__link {
    position: relative;
  }
}

:deep(.home-ad) {
  right: 8px;
  top: 8px;
  padding: 2px 8px 2px 6px;
}
</style>
