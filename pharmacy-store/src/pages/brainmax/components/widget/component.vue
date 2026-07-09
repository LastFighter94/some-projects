<template>
  <div :class="b(true)">
    <div :class="b('banner')">
      <div
        v-for="({ desktopImage, mobileImage }, index) in bannerImagesList"
        :key="index"
        :class="b('section')"
      >
        <picture>
          <source
            :srcset="desktopImage"
            :media="`(min-width: ${Media.desktop}px)`"
          />
          <img :class="b('banner-image')" :src="mobileImage" alt="" />
        </picture>
      </div>
    </div>
    <div :class="b('section')">
      <UiSkeleton
        v-if="isLoading && !brainmaxProducts?.length"
        height="358px"
      />
      <ProductSwiper v-else :products="brainmaxProducts" />
    </div>
    <div :class="b('section')">
      <picture>
        <source
          :srcset="getBottomBannerDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img :class="b('banner-image')" :src="getBottomBannerMobile" alt="" />
      </picture>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { onMounted } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import { ProductSwiper } from '@/features/product/products-swiper';
import { UiSkeleton } from '@/shared/ui/skeleton';

import FirstBannerImageDesktop from '@/public/placeholder/gz/brainmax/first-banner-gz-desktop.jpg';
import FirstBannerImageMobile from '@/public/placeholder/gz/brainmax/first-banner-gz-mobile.jpg';
import SecondBannerImageDesktop from '@/public/placeholder/gz/brainmax/second-banner-gz-desktop.jpg';
import SecondBannerImageMobile from '@/public/placeholder/gz/brainmax/second-banner-gz-mobile.jpg';
import ThirdBannerImageDesktop from '@/public/placeholder/gz/brainmax/third-banner-gz-desktop.jpg';
import ThirdBannerImageMobile from '@/public/placeholder/gz/brainmax/third-banner-gz-mobile.jpg';
import BottomBannerDesktopGz from '@/public/placeholder/gz/brainmax/bottom-banner-gz-desktop.jpg';
import BottomBannerMobileGz from '@/public/placeholder/gz/brainmax/bottom-banner-gz-mobile.jpg';
import BottomBannerDesktop366 from '@/public/placeholder/gz/brainmax/bottom-banner-366-desktop.jpg';
import BottomBannerMobile366 from '@/public/placeholder/gz/brainmax/bottom-banner-366-mobile.jpg';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { fetchBrainmaxProduct, brainmaxProducts, isLoading } =
  useBrandProducts();

const getBottomBannerDesktop = isDefaultTheme
  ? BottomBannerDesktop366
  : BottomBannerDesktopGz;
const getBottomBannerMobile = isDefaultTheme
  ? BottomBannerMobile366
  : BottomBannerMobileGz;

const bannerImagesList = [
  {
    desktopImage: FirstBannerImageDesktop,
    mobileImage: FirstBannerImageMobile,
  },
  {
    desktopImage: SecondBannerImageDesktop,
    mobileImage: SecondBannerImageMobile,
  },
  {
    desktopImage: ThirdBannerImageDesktop,
    mobileImage: ThirdBannerImageMobile,
  },
];

onMounted(async () => {
  await fetchBrainmaxProduct();
});

const { b } = useStyle('brainmax-widget');
</script>

<style scoped lang="scss">
$block: 'brainmax-widget';

.#{$block} {
  &__banner {
    &-image {
      width: 100%;
    }
  }
}

.#{$block}--theme--gz {
  margin-bottom: 15px;

  @include desktop {
    margin-bottom: 50px;
  }
  .#{$block} {
    &__section {
      padding: 15px 10px;
      border: 1px solid color(grey-concrete);
      margin-bottom: 10px;

      @include desktop {
        margin-bottom: 15px;
        padding: 20px 24px;
      }
    }
  }
}

.#{$block}--theme--366 {
  margin-bottom: 50px;
  .#{$block} {
    &__section {
      padding: 0 16px;
    }
    &__banner {
      &-image {
        margin-bottom: -5px;
      }
    }

    &__products {
      margin: 32px 0;
    }
  }
}
</style>
