<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <img :src="dermakosmetika" alt="" :class="b('img-block')" />

    <DermakosmetikaSwiper
      :breakpoints="manufacturesBreakpoints"
      :with-navigation="isGzTheme"
    />
    <div :class="b('catalog-container')">
      <DermakosmetikaSwiper :view="DermakosmetikaSliderViews.CATALOG" />
    </div>

    <h2 :class="b('sub-title')">{{ $t('manufacturer.whatTask') }}?</h2>
    <div :class="b('catalog-container')">
      <DermakosmetikaSwiper :view="DermakosmetikaSliderViews.TASKS" />
    </div>
    <div :class="b('catalog-container')">
      <DermakosmetikaSwiper :view="DermakosmetikaSliderViews.SECOND_TASKS" />
    </div>

    <h2 :class="b('sub-title')">
      {{ $t('manufacturer.news') }}
    </h2>
    <div :class="b('banner-section')">
      <ProductSwiper
        v-if="!isLoading && brandProductsNews?.length"
        :products="brandProductsNews as ProductCardData[]"
      />
    </div>

    <h2 :class="b('sub-title')">
      {{ $t('manufacturer.hits') }}
    </h2>
    <div :class="b('banner-section')">
      <ProductSwiper
        v-if="!isLoading && brandProductsHits?.length"
        :products="brandProductsHits as ProductCardData[]"
      />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { onMounted, ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';
import dermakosmetika from '@/public/dermakosmetika/dermakosmetika.webp';
import { DermakosmetikaSwiper } from './components/swiper';
import { seoConfig } from '@/shared/config';
import { useStyle } from '@/shared/lib/style';
import { DermakosmetikaSliderViews } from '@/pages/dermakosmetika/components/swiper/model';
import { ProductSwiper } from '@/features/product/products-swiper';
import { ProductCardData } from '@/features/product/card';
import { productApi } from '@/entities/product';
import { catalogApi } from '@/entities/catalog';
import { BrandProductCodes } from '@/entities/brand-products/model';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();
const cityStore = useCityStore();
const pageUrl = useRequestURL();

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Дермакосметика' },
];

const brandProductsNews = ref<ProductCardData[]>([]);
const brandProductsHits = ref<ProductCardData[]>([]);
const isLoading = ref(false);

const manufacturesBreakpoints = computed(() => {
  return isDefaultTheme
    ? undefined
    : {
        1024: {
          slidesPerView: 6,
        },
        650: {
          slidesPerView: 5,
        },
        320: {
          slidesPerView: 2,
        },
      };
});

onMounted(async () => {
  const { productIds: productIdsNews } = await productApi.getBrandProduct(
    BrandProductCodes.DERMAKOSMETIKA_NEW,
  );
  const { productIds: productIdsHits } = await productApi.getBrandProduct(
    BrandProductCodes.DERMAKOSMETIKA_HITS,
  );

  if (productIdsNews?.length) {
    brandProductsNews.value =
      (await catalogApi.getCatalogProductsByIds(productIdsNews, 'home')) || [];
  }

  if (productIdsHits?.length) {
    brandProductsHits.value =
      (await catalogApi.getCatalogProductsByIds(productIdsHits, 'home')) || [];
  }
});

useSeoMeta(seoConfig.dermakosmetika(pageUrl));
const { b } = useStyle('dermakosmetika');
</script>

<style scoped lang="scss">
$block: dermakosmetika;

.#{$block} {
  &__img-block {
    width: 100%;
  }

  &__sub-title {
    @include fontH2;
    line-height: 33.6px;
    text-transform: uppercase;
    color: color(black-dark);
    margin: 32px 0 12px 0;
  }

  &__banner-section {
    position: relative;
    min-height: 80px;

    @include small-desktop {
      min-height: 380px;
    }

    &:last-child {
      margin-bottom: 60px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__catalog-container {
      padding: 40px 40px;
      border: 1px solid color(grey-concrete);
      margin-bottom: 15px;
    }
  }
}
</style>
