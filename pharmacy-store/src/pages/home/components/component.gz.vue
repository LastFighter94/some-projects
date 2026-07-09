<template>
  <div :class="b()">
    <NuxtLazyHydrate when-idle>
      <HomeBanner v-if="mainSlider.length" :main-slider="mainSlider" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeMobileSearch />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeBadge />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <UtilityIntersectionObserver @intersect="initProducts">
        <UiContainer v-if="isFirstTimeLoadTabs">
          <UiSkeleton height="400px" :class="b('skeleton-medicines')" />
        </UiContainer>
        <HomeCategory
          v-else
          :tabs="tabs"
          :active-index="activeIndexTab"
          @change-tab="onChangeTab"
        />

        <div v-show="!isFirstTimeLoadTabs">
          <HomeMedicinesGz
            v-for="tab in tabs"
            v-show="currentTab && tab.id === currentTab.id"
            ref="medicinesRef"
            :key="tab.id"
            :is-loading="isLoading"
            :current-tab="tab"
            @active-index-change="onChangeActiveSwiperIndex"
            @update-products="onUpdateAdProducts"
          />
        </div>
      </UtilityIntersectionObserver>
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeFavoriteCategories />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeStocks v-if="promotions?.length" :promotions="promotions" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeOrderInstructions />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeAdvices :articles="articles" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <BrandsBanners v-if="brand.length" :brand="brand" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeLetters />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeSubscription />
    </NuxtLazyHydrate>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref, computed } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { HomeBadge } from '@/pages/home/components/gz/badge';
import HomeMedicinesGz from '@/pages/home/components/medicines/component.gz.vue';
import { HomeBanner } from '@/pages/home/components/banner';
import { HomeCategory } from '@/pages/home/components/categories';
import { HomeFavoriteCategories } from '@/pages/home/components/gz/favroite-categories';
import { HomeStocks } from '@/pages/home/components/stocks';
import { HomeOrderInstructions } from '@/pages/home/components/gz/order-instructions';
import { HomeAdvices } from '@/pages/home/components/gz/advices';
import { BrandsBanners } from '@/features/brands-banners';
import { HomeLetters } from '@/pages/home/components/letters';
import { HomeSubscription } from '@/pages/home/components/subscription';
import { HomeMobileSearch } from '@/pages/home/components/search';
import { PromotionItemData } from '@/entities/promotion';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '@/shared/config';
import { articleApi, ArticleItemData } from '@/entities/article';
import { BannerFromServer, BannerSection } from '@/entities/banner';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { useAdProducts } from '@/pages/home/composables/use-ad-products.ts';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { isPseudoMobile } from '@/shared/lib/browser';
import { ProductSwiper } from '@/features/product/products-swiper';

defineProps({
  promotions: {
    type: Array as PropType<PromotionItemData[]>,
    default: () => [],
  },
  mainSlider: {
    type: Array as PropType<BannerSection[]>,
    default: () => [],
  },
  brand: {
    type: Array as PropType<BannerFromServer[]>,
    default: () => [],
  },
});

const articles = ref<ArticleItemData[]>([]);

const isFirstTimeLoadTabs = computed(
  () => isLoading.value && !tabs.value[0]?.products.length,
);
const medicinesRef = ref<Array<InstanceType<typeof HomeMedicinesGz>>>([]);

const productSwiperRef = computed<
  Ref<Array<InstanceType<typeof ProductSwiper>>>
>(() => {
  return medicinesRef.value.map((el) => el.productSwiperRef) as unknown as Ref<
    Array<InstanceType<typeof ProductSwiper>>
  >;
});
const {
  tabs,
  activeIndexTab,
  currentTab,
  isLoading,
  onChangeActiveTab,
  onChangeActiveSwiperIndex,
  getTabsAndFirstProducts,
  updateProducts,
} = useAdProducts(isPseudoMobile() ? 4 : 10);

function onUpdateAdProducts() {
  updateProducts();
}

async function initProducts() {
  // @ts-ignore
  await getTabsAndFirstProducts(productSwiperRef);
}

function onChangeTab(index: number) {
  // @ts-ignore
  onChangeActiveTab(index, productSwiperRef);
}

async function initArticle() {
  const { data } = await useAsyncData('getArticleListForMainPage', () =>
    articleApi.getList({
      page: 1,
      size: MAX_NUM_ARTICLES_IN_SLIDER,
    }),
  );
  const serverData = data.value;

  if (serverData) {
    articles.value = serverData.list;
  }
}

await initArticle();

const { b } = useStyle('home-gz');
</script>

<style scoped lang="scss">
$block: 'home-gz';

.#{$block} {
  overflow-x: hidden;

  &__skeleton-medicines {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 44px;
    }
  }
}
</style>
