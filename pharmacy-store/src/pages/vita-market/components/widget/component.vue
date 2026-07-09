<template>
  <div :class="b(true)">
    <div :class="b('banner-section')">
      <picture>
        <source
          :srcset="getDesktopBanner"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img :class="b('banner-image')" :src="getMobileBanner" alt="" />
      </picture>
    </div>
    <div :class="[b('banner-section'), b('swiper')]">
      <BrandProductSwiper
        is-vita-market-page
        :swiper-data="vitaMarketCountres()"
      />
    </div>
    <div
      v-if="isPseudoMobile() && !isDefaultTheme"
      :class="b('banner-section')"
    >
      <div :class="b('categories-wrapper')">
        <nuxt-link
          v-for="(category, index) in vitaMarketCountres()"
          :key="index"
          :class="b('category-card')"
          :to="category.link"
        >
          <img :class="b('category-image')" :src="category.image" alt="" />
          <p :class="b('text')">{{ category.text }}</p>
        </nuxt-link>
      </div>
    </div>
    <div :class="b('products-section')">
      <UiSkeleton v-if="isLoading" height="358px" />
      <template v-else>
        <h2 :class="b('sub-title')">{{ $t('vitaMarket.titleGoodDeals') }}</h2>
        <ProductSwiper
          v-if="vitaMarketProductsGoodDeals?.length"
          :products="vitaMarketProductsGoodDeals"
        />
      </template>
    </div>
    <div :class="b('section')">
      <GallerySwiper
        :title="$t('vitaMarket.titleSymptoms')"
        :swiper-data="vitaMarketSymptomsFirstGroup()[theme as THEME]"
      />
    </div>
    <div :class="[b('section'), b('second-group')]">
      <GallerySwiper
        :swiper-data="vitaMarketSymptomsSecondGroup()[theme as THEME]"
      />
    </div>
    <div :class="b('section')">
      <h2 :class="b('sub-title')">
        {{ $t('vitaMarket.titleFavoriteBrands') }}
      </h2>
      <BrandProductSwiper
        is-vita-market-page
        :swiper-data="vitaMarketFavoriteBrandsFirstGroup()[theme as THEME]"
      />
    </div>
    <div :class="b('section')">
      <BrandProductSwiper
        is-vita-market-page
        :swiper-data="vitaMarketFavoriteBrandsSecondGroup()[theme as THEME]"
      />
    </div>
    <div :class="b('section')">
      <GallerySwiper
        :title="$t('vitaMarket.titleUsefulCategories')"
        :swiper-data="vitaMarketUsefulCategoriesFirstGroup()[theme as THEME]"
      />
    </div>
    <div :class="[b('section'), b('second-group')]">
      <GallerySwiper
        :swiper-data="vitaMarketUsefulCategoriesSecondGroup()[theme as THEME]"
      />
    </div>
    <div :class="b('products-section')">
      <UiSkeleton v-if="isLoading" height="358px" />
      <template v-else>
        <h2 :class="b('sub-title')">{{ $t('vitaMarket.titleHits') }}</h2>
        <ProductSwiper
          v-if="vitaMarketProductsHits?.length"
          :products="vitaMarketProductsHits"
        />
      </template>
    </div>
    <div :class="b('section')">
      <BrandProductSwiper
        is-faq-slides
        is-vita-market-page
        :swiper-data="vitaMarketFaq()[theme as THEME]"
      />
    </div>
    <div :class="b('bottom-banner-section')">
      <picture>
        <source
          :srcset="getDesktopBottomBanner"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img :class="b('banner-image')" :src="getMobileBottomBanner" alt="" />
      </picture>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { onMounted } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media';
import { BrandProductSwiper } from '@/features/brandProduct/swiper';
import { GallerySwiper } from '@/features/brandProduct/gallery-swiper';
import {
  vitaMarketCountres,
  vitaMarketFavoriteBrandsFirstGroup,
  vitaMarketFavoriteBrandsSecondGroup,
  vitaMarketSymptomsFirstGroup,
  vitaMarketSymptomsSecondGroup,
  vitaMarketUsefulCategoriesFirstGroup,
  vitaMarketUsefulCategoriesSecondGroup,
  vitaMarketFaq,
} from '@/entities/brand-products/constants/vita-market';
import { isPseudoMobile } from '@/shared/lib/browser';
import { ProductSwiper } from '@/features/product/products-swiper';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { THEME } from '@/shared/lib/theme';

import BannerDesktop366 from '@/public/placeholder/366/vita-market/banner-desktop.png';
import BannerMobile366 from '@/public/placeholder/366/vita-market/banner-mobile.png';
import BannerDesktopGz from '@/public/placeholder/gz/vita-market/banner-desktop.jpg';
import BannerMobileGz from '@/public/placeholder/gz/vita-market/banner-mobile.jpg';
import BannerBottomDesktop366 from '@/public/placeholder/366/vita-market/banner-bottom-desktop.jpg';
import BannerBottomMobile366 from '@/public/placeholder/366/vita-market/banner-bottom-mobile.jpg';
import BannerBottomDesktopGz from '@/public/placeholder/gz/vita-market/banner-bottom-desktop.jpg';
import BannerBottomMobileGz from '@/public/placeholder/gz/vita-market/banner-bottom-mobile.jpg';

const {
  public: { isDefaultTheme, theme },
} = useRuntimeConfig();

const {
  fetchVitaMarketGoodDeals,
  fetchVitaMarketHits,
  isLoading,
  vitaMarketProductsGoodDeals,
  vitaMarketProductsHits,
} = useBrandProducts();

const getDesktopBanner = isDefaultTheme ? BannerDesktop366 : BannerDesktopGz;
const getMobileBanner = isDefaultTheme ? BannerMobile366 : BannerMobileGz;
const getDesktopBottomBanner = isDefaultTheme
  ? BannerBottomDesktop366
  : BannerBottomDesktopGz;
const getMobileBottomBanner = isDefaultTheme
  ? BannerBottomMobile366
  : BannerBottomMobileGz;

onMounted(async () => {
  await fetchVitaMarketGoodDeals();
  await fetchVitaMarketHits();
});

const { b } = useStyle('vita-market-widget');
</script>

<style scoped lang="scss">
$block: 'vita-market-widget';

.#{$block} {
  &__banner-image {
    max-width: 100%;
  }

  &__category-image {
    width: 100%;
  }

  &__category-card {
    text-decoration: none;
  }

  &__sub-title {
    color: color(black-dark);
    line-height: 33px;
  }
}

.#{$block}--theme--gz {
  :deep(.swiper-slide):first-child {
    border-left: none;
  }
  .#{$block} {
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

    &__swiper {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__text {
      @include fontBold18;
      text-align: center;
      line-height: 22px;
      color: color(black-dark);

      @include hover {
        color: color(secondary);
      }
    }

    &__banner-section {
      padding-bottom: 16px;
    }

    &__section {
      border: 1px solid color(grey-concrete);
      padding: 15px 18px;
      margin-bottom: 10px;

      @include tablet {
        margin: 0 -26px;
        padding: 20px 40px;
      }

      @include small-desktop {
        margin: 0 0 15px 0;
      }

      @include desktop {
        padding: 20px 24px;
      }
    }

    &__products-section {
      border: 1px solid color(grey-concrete);
      padding: 15px 20px;
      margin-bottom: 10px;

      @include tablet {
        margin: 0 -26px;
        padding: 20px 40px;
      }

      @include small-desktop {
        margin: 0;
      }

      @include desktop {
        padding: 20px 24px;
      }
    }

    &__sub-title {
      @include fontMedH3Little;
      margin-bottom: 15px;

      @include tablet {
        @include fontMedH2;
        margin-bottom: 20px;
        line-height: 30px;
      }
    }

    &__second-group {
      margin-top: 10px;

      @include desktop {
        margin-top: 15px;
      }
    }

    &__bottom-banner-section {
      border: 1px solid color(grey-concrete);
      margin: 10px 0;
      padding: 15px 10px;

      @include desktop {
        margin: 15px 0;
        padding: 20px 24px;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__categories-wrapper {
      padding-right: 44px;
      @include over-desktop {
        padding: 12px 40px 0 40px;
      }
    }

    &__banner-section {
      padding: 0 16px;
    }

    &__section {
      padding: 40px 16px 0 16px;
      margin-top: 32px;

      @include tablet {
        padding: 40px 12px 0 12px;
      }

      @include small-desktop {
        padding: 40px 16px 0 16px;
      }

      @include desktop {
        padding: 40px 40px 0 40px;
      }
    }

    &__products-section {
      padding: 40px 16px;
      margin-top: 32px;

      @include tablet {
        padding: 40px 12px;
      }

      @include small-desktop {
        padding: 40px 16px;
      }

      @include desktop {
        padding: 40px;
      }
    }

    &__sub-title {
      @include fontH2;
      line-height: 33.6px;
      margin-bottom: 10px;
    }

    &__second-group {
      margin: 0;
      padding: 0 16px;

      @include tablet {
        padding: 0 12px;
      }

      @include small-desktop {
        padding: 0 16px;
      }

      @include desktop {
        padding: 0 40px;
      }
    }

    &__bottom-banner-section {
      padding: 0 16px;
      margin-top: 10px;

      @include desktop {
        padding: 0;
      }
    }
  }
}
</style>
