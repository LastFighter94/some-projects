<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <img :class="b('banner', { desktop: true })" :src="HeaderDesktop" alt="" />
    <img :class="b('banner', { mobile: true })" :src="HeaderMobile" alt="" />

    <div :class="b('swiper-block')">
      <swiper
        :class="b('swiper')"
        :breakpoints="{
          300: {
            slidesPerView: 1.9,
            spaceBetween: 40,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }"
      >
        <swiper-slide
          v-for="(slide, index) in swiperItems()"
          :key="index"
          :class="b('slide')"
        >
          <NuxtLink :to="slide.link" :class="b('img-link')">
            <img
              :class="b('slide-image', { desktop: true })"
              :src="slide.imageDesktop"
              alt=""
            />
            <img
              :class="b('slide-image', { mobile: true })"
              :src="slide.imageMobile"
              alt=""
            />
          </NuxtLink>
        </swiper-slide>
      </swiper>
    </div>

    <UiSkeleton v-if="isLoading" height="358px" />
    <template v-else>
      <div :class="b('banner-section')">
        <ProductSwiper
          v-if="otProstudyProducts?.length"
          :products="otProstudyProducts as ProductCardData[]"
        />
      </div>

      <div :class="b('banner-section')">
        <h2 :class="b('title')">При простуде и гриппе</h2>
        <ProductSwiper
          v-if="otProstudySimptomProducts?.length"
          :products="otProstudySimptomProducts as ProductCardData[]"
        />
      </div>

      <div :class="b('banner-section')">
        <h2 :class="b('title')">При кашле</h2>
        <ProductSwiper
          v-if="otProstudyKashlProducts?.length"
          :products="otProstudyKashlProducts as ProductCardData[]"
        />
      </div>

      <div :class="b('banner-section')">
        <h2 :class="b('title')">При насморке</h2>
        <ProductSwiper
          v-if="otProstudyNasmorkProducts?.length"
          :products="otProstudyNasmorkProducts as ProductCardData[]"
        />
      </div>

      <div :class="b('banner-section')">
        <h2 :class="b('title')">При боли в горле</h2>
        <ProductSwiper
          v-if="otProstudyGorloProducts?.length"
          :products="otProstudyGorloProducts as ProductCardData[]"
        />
      </div>
    </template>

    <img
      :class="b('banner', { desktop: true })"
      :src="SymptomsDesktop"
      alt=""
    />
    <img :class="b('banner', { mobile: true })" :src="SymptomsMobile" alt="" />

    <img :class="b('banner', { desktop: true })" :src="HelpersDesktop" alt="" />
    <img :class="b('banner', { mobile: true })" :src="HelpersMobile" alt="" />
  </UiContainer>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { useRequestURL } from 'nuxt/app';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';
import HeaderDesktop from '@/public/ot-prostudy-i-grippa/header-d.png';
import HeaderMobile from '@/public/ot-prostudy-i-grippa/header-m.png';
import { swiperItems } from '@/pages/ot-prostudy-i-grippa/model';
import HelpersDesktop from '@/public/ot-prostudy-i-grippa/helpers-d.png';
import HelpersMobile from '@/public/ot-prostudy-i-grippa/helpers-m.png';
import SymptomsDesktop from '@/public/ot-prostudy-i-grippa/symptoms-d.png';
import SymptomsMobile from '@/public/ot-prostudy-i-grippa/symptoms-m.png';
import { ProductSwiper } from '@/features/product/products-swiper';
import { UiSkeleton } from '@/shared/ui/skeleton';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { ProductCardData } from '@/features/product/card';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'От простуды и гриппа' },
];

const {
  fetchOtProstudyIGrippaProducts,
  isLoading,
  otProstudyProducts,
  otProstudySimptomProducts,
  otProstudyKashlProducts,
  otProstudyNasmorkProducts,
  otProstudyGorloProducts,
} = useBrandProducts();

onMounted(async () => {
  await fetchOtProstudyIGrippaProducts();
});

useSeoMeta(seoConfig.otProstudyIGrippa(pageUrl));
const { b } = useStyle('ot-prostudy-i-grippa');
</script>

<style scoped lang="scss">
$block: ot-prostudy-i-grippa;

.#{$block} {
  &__banner {
    width: 100%;
    margin-bottom: 30px;

    &--desktop {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &--mobile {
      display: block;

      @include tablet {
        display: none;
      }
    }
  }

  &__img-link {
    width: 100%;
    height: 100%;
  }

  &__slide-image {
    width: 100%;
    height: 100%;

    &--desktop {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &--mobile {
      display: block;

      @include tablet {
        display: none;
      }
    }
  }

  &__swiper-block {
    margin-bottom: 30px;
  }

  :deep(.swiper-slide) {
    @include tablet {
      display: flex;
      justify-content: center;
      width: 24%;
    }
  }

  &__banner-section {
    margin-bottom: 20px;
  }
}
</style>
