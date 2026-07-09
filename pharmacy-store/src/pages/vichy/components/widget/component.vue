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
        <img
          :class="b('banner-section-image')"
          :src="BannerAboutMobile"
          alt=""
        />
      </picture>
    </div>
    <div :class="b('chopped-banner')">
      <picture>
        <source
          :srcset="FirstChapterDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img :class="b('first-chapter')" :src="FirstChapterMobile" alt="" />
      </picture>
      <picture>
        <source
          :class="b('second-chapter')"
          :srcset="SecondChapterDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img :class="b('second-chapter')" :src="SecondChapterMobile" alt="" />
      </picture>
    </div>

    <div
      v-if="isPseudoMobile() && !isDefaultTheme"
      :class="b('banner-section')"
    >
      <div :class="b('categories-wrapper')">
        <nuxt-link
          v-for="(category, index) in vichySliderItems().firstGroup"
          :key="index"
          :class="b('category-card')"
          :to="category.link"
        >
          <img :class="b('category-image')" :src="category.image" alt="" />
        </nuxt-link>
      </div>
    </div>
    <div
      v-if="isPseudoMobile() && !isDefaultTheme"
      :class="b('banner-section')"
    >
      <div :class="b('categories-wrapper')">
        <nuxt-link
          v-for="(category, index) in vichySliderItems().secondGroup"
          :key="index"
          :class="b('category-card')"
          :to="category.link"
        >
          <img :class="b('category-image')" :src="category.image" alt="" />
        </nuxt-link>
      </div>
    </div>
    <div :class="[b('banner-section'), b('swiper')]">
      <BrandProductSwiper :swiper-data="vichySliderItems().firstGroup" />
    </div>
    <div :class="[b('banner-section'), b('swiper')]">
      <BrandProductSwiper :swiper-data="vichySliderItems().secondGroup" />
    </div>
    <UiSkeleton v-if="isLoading" height="358px" />
    <template v-else>
      <div :class="b('banner-section')">
        <h2 :class="b('sub-title')">{{ $t('vichy.titleNews') }}</h2>
        <ProductSwiper
          v-if="vichyProductsNews?.length"
          :products="vichyProductsNews"
          :navigation-props="true"
        />
      </div>
      <div :class="b('banner-section')">
        <h2 :class="b('sub-title')">{{ $t('vichy.titleHits') }}</h2>
        <ProductSwiper
          v-if="vichyProductsHits?.length"
          :products="vichyProductsHits"
          :navigation-props="true"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { onMounted } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import { isPseudoMobile } from '@/shared/lib/browser';
import { ProductSwiper } from '@/features/product/products-swiper';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { vichySliderItems } from '@/entities/brand-products/constants';
import { BrandProductSwiper } from '@/features/brandProduct/swiper';

import MainBannerDesktop from '@/public/placeholder/global/vichy/main-banner-desktop.jpg';
import MainBannerMobile from '@/public/placeholder/global/vichy/main-banner-mobile.jpg';
import BannerAboutDesktop from '@/public/placeholder/global/vichy/banner-about-desktop.jpg';
import BannerAboutMobile from '@/public/placeholder/global/vichy/banner-about-mobile.jpg';
import FirstChapterDesktop from '@/public/placeholder/global/vichy/first-chapter-desktop.jpg';
import FirstChapterMobile from '@/public/placeholder/global/vichy/first-chapter-mobile.jpg';
import SecondChapterDesktop from '@/public/placeholder/global/vichy/second-chapter-desktop.jpg';
import SecondChapterMobile from '@/public/placeholder/global/vichy/second-chapter-mobile.jpg';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const {
  fetchVichyNewsProduct,
  fetchVichyHitsProduct,
  isLoading,
  vichyProductsNews,
  vichyProductsHits,
} = useBrandProducts();

onMounted(async () => {
  await fetchVichyNewsProduct();
  await fetchVichyHitsProduct();
});

const { b } = useStyle('vichy-widget');
</script>

<style scoped lang="scss">
$block: 'vichy-widget';

.#{$block} {
  &__banner-section-image {
    border-radius: 12px;
  }

  &__banner-section {
    &-image {
      width: 100%;
    }
  }

  &__category-image {
    width: 100%;
  }

  &__first-chapter {
    margin-bottom: -5px;
    width: 100%;
  }

  &__second-chapter {
    width: 100%;
  }

  &__chopped-banner {
    margin: 20px -20px 0 -20px;
    max-width: 100%;

    @include tablet {
      padding: 0;
    }

    @include desktop {
      margin: 20px 0 0 0;
    }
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
      margin: 20px -20px 0 -20px;
      padding: 16px;

      @include tablet {
        padding: 0;
      }

      @include desktop {
        margin: 20px 0 0 0;
      }
    }

    &__categories-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px 16px;
      padding: 20px 16px 0 16px;

      @include desktop {
        padding: 0 12px;
      }

      @include over-desktop {
        padding: 0 40px;
      }
    }

    &__category-image {
      width: 100%;
    }

    &__swapper {
      display: none;
      @include tablet {
        display: grid;
      }
    }

    &__slide {
      @include tablet {
        width: max-content;
        border-radius: 12px;
        margin: 0 12px;
      }

      @include desktop {
        border: 1px solid color(grey-concrete);
      }

      @include over-desktop {
        margin: 0;
      }
      &-image {
        max-width: 100%;
        max-height: 100%;

        @include tablet {
          max-width: 320px;
          max-height: 320px;
        }

        @include over-desktop {
          width: max-content;
          height: max-content;
        }
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__chopped-banner {
      padding: 0 32px;

      @include desktop {
        padding: 0 20px;
      }
    }
    &__banner-section {
      margin-top: 32px;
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
