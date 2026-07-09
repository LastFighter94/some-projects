<template>
  <div :class="b(true)">
    <div :class="b('banner-section')">
      <picture>
        <source
          :srcset="MainBannerDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img
          :class="b('banner-section-image')"
          :src="MainBannerMobile"
          alt=""
        />
      </picture>
    </div>
    <div :class="b('banner-section')">
      <picture>
        <source
          :srcset="BannerAboutDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img :class="b('category-image')" :src="BannerAboutMobile" alt="" />
      </picture>
    </div>
    <div
      v-if="isPseudoMobile() && !isDefaultTheme"
      :class="b('banner-section')"
    >
      <div :class="b('categories-wrapper')">
        <nuxt-link
          v-for="(slide, index) in laRocheSliderItems().firstGroup"
          :key="index"
          :to="slide.link"
        >
          <div :class="b('category-card')">
            <img :class="b('category-image')" :src="slide.image" alt="" />
          </div>
        </nuxt-link>
      </div>
    </div>
    <div
      v-if="isPseudoMobile() && !isDefaultTheme"
      :class="b('banner-section')"
    >
      <nuxt-link
        v-for="(slide, index) in laRocheSliderItems().secondGroup"
        :key="index"
        :to="slide.link"
      >
        <div :class="b('category-card')">
          <img :class="b('category-image')" :src="slide.image" alt="" />
        </div>
      </nuxt-link>
    </div>
    <div :class="[b('banner-section'), b('swiper')]">
      <BrandProductSwiper :swiper-data="laRocheSliderItems().firstGroup" />
    </div>
    <div :class="[b('banner-section'), b('swiper')]">
      <BrandProductSwiper :swiper-data="laRocheSliderItems().secondGroup" />
    </div>
    <UiSkeleton v-if="isLoading" height="358px" />
    <template v-else>
      <div :class="b('banner-section')">
        <h2 :class="b('sub-title')">{{ $t('laRochePosay.titleNews') }}</h2>
        <ProductSwiper
          v-if="laRochePosayProductsNews?.length"
          :products="laRochePosayProductsNews"
        />
      </div>
      <div :class="b('banner-section')">
        <h2 :class="b('sub-title')">{{ $t('laRochePosay.titleHits') }}</h2>
        <ProductSwiper
          v-if="laRochePosayProductsHits?.length"
          :products="laRochePosayProductsHits"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { onMounted } from 'vue';
import { ProductSwiper } from '@/features/product/products-swiper';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import { isPseudoMobile } from '@/shared/lib/browser';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { laRocheSliderItems } from '@/entities/brand-products/constants';
import { BrandProductSwiper } from '@/features/brandProduct/swiper';

import MainBannerDesktop from '@/public/placeholder/global/la-roche-posay/main-banner-desktop.jpg';
import MainBannerMobile from '@/public/placeholder/global/la-roche-posay/main-banner-mobile.jpg';

import BannerAboutDesktop from '@/public/placeholder/global/la-roche-posay/banner-about-desktop.png';
import BannerAboutMobile from '@/public/placeholder/global/la-roche-posay/banner-about-mobile.png';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const {
  fetchLaRochePosayProductsNews,
  fetchLaRochePosayProductsHits,
  laRochePosayProductsNews,
  laRochePosayProductsHits,
  isLoading,
} = useBrandProducts();

onMounted(async () => {
  await fetchLaRochePosayProductsNews();
  await fetchLaRochePosayProductsHits();
});

const { b } = useStyle('la-roche-posay-widget');
</script>

<style scoped lang="scss">
$block: 'la-roche-posay-widget';

.#{$block} {
  &__banner-section {
    &-image {
      width: 100%;
    }
  }

  &__category-image {
    width: 100%;
  }

  &__sub-title {
    @include fontMedH1Little;
    line-height: 33.6px;
    text-transform: uppercase;
    color: color(black-dark);
    margin: 32px 0 12px 0;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__swiper {
      display: none;

      @include tablet {
        display: block;
      }
    }
    &__banner-section {
      padding: 15px 10px;
      border: 1px solid color(grey-concrete);
      margin-bottom: 10px;

      @include desktop {
        margin: 20px 0 15px 0;
        padding: 20px 24px;
      }
    }

    &__categories-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px 16px;
      padding: 20px 16px 0 16px;

      @include over-desktop {
        padding: 20px 40px 0 40px;
      }
    }

    &__category-image {
      width: 100%;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__banner-section {
      padding: 0 16px;
      margin-bottom: 15px;

      @include desktop {
        padding: 0 20px;
        margin-bottom: 30px;
      }
    }

    &__categories-wrapper {
      padding-right: 44px;
      @include over-desktop {
        padding: 12px 40px 0 40px;
      }
    }
  }
}
</style>
