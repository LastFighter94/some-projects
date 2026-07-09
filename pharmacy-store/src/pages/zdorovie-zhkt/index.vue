<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <div :class="b('img-container')">
      <img
        :src="ZdorovieZhktDesktop"
        alt=""
        :class="b('img-block', { screen: 'wide' })"
      />
      <img
        :src="ZdorovieZhktMobile"
        alt=""
        :class="b('img-block', { screen: 'narrow' })"
      />
    </div>

    <div
      v-if="!isLoading && prizaporeProducts?.length"
      :class="b('products-block')"
    >
      <h2 :class="b('sub-title')">
        {{ $t('zdorovieZhkt.prizapore') }}
      </h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          :products="prizaporeProducts as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>

    <div
      v-if="!isLoading && pridiareeProducts?.length"
      :class="b('products-block')"
    >
      <h2 :class="b('sub-title')">
        {{ $t('zdorovieZhkt.pridiaree') }}
      </h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          :products="pridiareeProducts as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>

    <div
      v-if="!isLoading && prigazoobrazovaniiProducts?.length"
      :class="b('products-block')"
    >
      <h2 :class="b('sub-title')">
        {{ $t('zdorovieZhkt.prigazoobrazovanii') }}
      </h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          :products="prigazoobrazovaniiProducts as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>

    <div
      v-if="!isLoading && dlyaDesenProducts?.length"
      :class="b('products-block')"
    >
      <h2 :class="b('sub-title')">Для десен</h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          :products="dlyaDesenProducts as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { ProductCardData } from '@/features/product/card';
import { seoConfig } from '@/shared/config';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import ZdorovieZhktDesktop from '@/public/placeholder/global/zdorovie-zhkt/zdorovie-zhkt-desktop.jpg';
import ZdorovieZhktMobile from '@/public/placeholder/global/zdorovie-zhkt/zdorovie-zhkt-mobile.jpg';
import { ProductSwiper } from '@/features/product/products-swiper';
import { productApi } from '@/entities/product';
import { BrandProductCodes } from '@/entities/brand-products/model';
import { catalogApi } from '@/entities/catalog';

const cityStore = useCityStore();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Здоровье ЖКТ' },
];
const pageUrl = useRequestURL();
const isLoading = ref(false);
const prizaporeProducts = ref<ProductCardData[]>([]);
const pridiareeProducts = ref<ProductCardData[]>([]);
const prigazoobrazovaniiProducts = ref<ProductCardData[]>([]);
const dlyaDesenProducts = ref<ProductCardData[]>([]);

onMounted(async () => {
  const { productIds: prizaporeProductsIds } = await productApi.getBrandProduct(
    BrandProductCodes.PRIZAPORE,
  );
  const { productIds: pridiareeProductsIds } = await productApi.getBrandProduct(
    BrandProductCodes.PRIDIAREE,
  );
  const { productIds: prigazoobrazovaniiProductsIds } =
    await productApi.getBrandProduct(BrandProductCodes.PRIGAZOOBRAZOVANII);

  const { productIds: dlyaDesenProductsIds } = await productApi.getBrandProduct(
    BrandProductCodes.DLYA_DESEN,
  );

  if (prizaporeProductsIds?.length) {
    prizaporeProducts.value =
      (await catalogApi.getCatalogProductsByIds(
        prizaporeProductsIds,
        'home',
      )) || [];
  }

  if (pridiareeProductsIds?.length) {
    pridiareeProducts.value =
      (await catalogApi.getCatalogProductsByIds(
        pridiareeProductsIds,
        'home',
      )) || [];
  }

  if (prigazoobrazovaniiProductsIds?.length) {
    prigazoobrazovaniiProducts.value =
      (await catalogApi.getCatalogProductsByIds(
        prigazoobrazovaniiProductsIds,
        'home',
      )) || [];
  }

  if (dlyaDesenProductsIds?.length) {
    dlyaDesenProducts.value =
      (await catalogApi.getCatalogProductsByIds(
        dlyaDesenProductsIds,
        'home',
      )) || [];
  }
});

useSeoMeta(seoConfig.zdorovieZhkt(pageUrl));
const { b } = useStyle('zdorovie-zhkt');
</script>

<style scoped lang="scss">
$block: zdorovie-zhkt;

.#{$block} {
  &__img-block {
    padding: 10px;
    width: 100%;
    border-radius: 20px;
    object-fit: cover;

    &--screen--wide {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &--screen--narrow {
      display: block;

      @include tablet {
        display: none;
      }
    }
  }

  &__sub-title {
    @include fontH2;
    line-height: 33.6px;
    margin-bottom: 12px;
  }

  &__products-block {
    padding: 40px;

    &:last-child {
      margin-bottom: 64px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__sub-title {
      @include fontMedH1Little;
      line-height: 44px;
    }

    &__products-block {
      border: 1px solid color(grey-concrete);
      padding: 20px 24px;
      margin-bottom: 15px;
    }

    &__img-block {
      margin-bottom: 15px;
    }
  }

  :deep(.swiper-slide) {
    border-top: 1px solid color(grey-concrete);
  }
}
</style>
