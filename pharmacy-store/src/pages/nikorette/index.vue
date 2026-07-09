<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <img :src="Logo" alt="" :class="b('logo')" />

    <div :class="b('swiper-container')">
      <NikoretteSwiper />
    </div>

    <div :class="b('swiper-container')">
      <NikoretteSwiper :view="NikoretteSliderViews.REASONS" with-navigation />
    </div>

    <div :class="b('banner-section')">
      <img :class="b('fullwidth-image')" :src="AboutSystem" alt="" />
    </div>

    <div :class="b('banner-section')">
      <ProductSwiper
        v-if="!isLoading && nicoretteFirstSection?.length"
        :products="nicoretteFirstSection as ProductCardData[]"
        navigation-props
      />
    </div>

    <div :class="b('banner-section')">
      <ProductSwiper
        v-if="!isLoading && nicoretteSecondSection?.length"
        :products="nicoretteSecondSection as ProductCardData[]"
        navigation-props
      />
    </div>

    <div :class="[b('swiper-container'), b('description-container')]">
      <NikoretteSwiper :view="NikoretteSliderViews.DESCRIPTIONS" />
    </div>

    <div :class="b('swiper-container')">
      <NikoretteSwiper :view="NikoretteSliderViews.SECOND_DESCRIPTIONS" />
    </div>

    <div :class="b('text-block')">
      <p :class="b('title')">Ссылки</p>
      <p :class="b('description')">
        *Упрощённая схематическая демонстрация плазменной концентрации никотина
        при курении и при применении никотин-заместительной терапии.
      </p>
      <ul :class="b('list')">
        <li
          v-for="(link, index) in linksList"
          :key="link"
          :class="b('list-item')"
        >
          <div :class="b('list-counter')">{{ index }}</div>
          <div v-html="link" />
        </li>
      </ul>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { seoConfig } from '@/shared/config';
import Logo from '@/public/nikorette/logo.jpg';
import { NikoretteSwiper } from '@/pages/nikorette/components/swiper';
import { NikoretteSliderViews } from '@/pages/nikorette/components/swiper/model';
import { ProductCardData } from '@/features/product/card';
import { ProductSwiper } from '@/features/product/products-swiper';
import { productApi } from '@/entities/product';
import { BrandProductCodes } from '@/entities/brand-products/model';
import { catalogApi } from '@/entities/catalog';
import { linksList } from '@/pages/nikorette/model.ts';
import AboutSystem from '@/public/nikorette/about-system.png';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const nicoretteFirstSection = ref<ProductCardData[]>([]);
const nicoretteSecondSection = ref<ProductCardData[]>([]);
const isLoading = ref(false);

onMounted(async () => {
  const { productIds: nicoretteFirstSectionIds } =
    await productApi.getBrandProduct(BrandProductCodes.NICORETTE_FIRST_SECTION);
  const { productIds: nicoretteSecondSectionIds } =
    await productApi.getBrandProduct(
      BrandProductCodes.NICORETTE_SECOND_SECTION,
    );

  if (nicoretteFirstSectionIds?.length) {
    nicoretteFirstSection.value =
      (await catalogApi.getCatalogProductsByIds(
        nicoretteFirstSectionIds,
        'home',
      )) || [];
  }

  if (nicoretteSecondSectionIds?.length) {
    nicoretteSecondSection.value =
      (await catalogApi.getCatalogProductsByIds(
        nicoretteSecondSectionIds,
        'home',
      )) || [];
  }
});

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Никоретте' },
];

useSeoMeta(seoConfig.nikorette(pageUrl));
const { b } = useStyle('nikorette');
</script>

<style scoped lang="scss">
$block: nikorette;

.#{$block} {
  &__logo {
    width: 100%;
    margin-bottom: 10px;
  }

  &__reason-img {
    width: 26%;
    max-width: 380px;
    min-width: 260px;
    padding: 0 20px;
  }

  &__description-container {
    margin-bottom: 10px;
  }

  &__banner-section {
    padding: 40px;
  }

  &__text-block {
    @include fontSmall;
    line-height: 24px;
    margin-bottom: 60px;
    padding: 0 14px;

    @include tablet {
      padding: 0;
    }
  }

  &__title,
  &__description {
    margin-bottom: 10px;
    line-height: 22px;
  }

  &__list {
    list-style-type: none;
    padding: 0;
  }

  &__list-item {
    display: flex;
    gap: 10px;
    padding: 3px 0;
    align-items: center;
  }

  &__list-counter {
    color: color(white-light);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: color(primary);
    width: 30px;
    height: 30px;
    flex-shrink: 0;
  }

  &__fullwidth-image {
    width: 100%;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__logo {
      margin-bottom: 0;
    }

    &__swiper-container {
      padding: 20px 24px;
      border: 1px solid color(grey-concrete);
      margin-bottom: 15px;
    }

    &__banner-section {
      border: 1px solid color(grey-concrete);
      margin-bottom: 15px;
    }

    &__text-block {
      @include fontSmall;
      line-height: 24px;
      padding: 20px;
      border: 1px solid color(grey-concrete);
    }

    &__list {
      margin-bottom: 10px;
    }
  }
}
</style>
