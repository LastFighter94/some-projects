<template>
  <div :class="b(true)">
    <img :class="b('banner')" :src="EvalarBannerImage" alt="" />
    <div :class="[b('swiper'), b('section')]">
      <BrandProductSwiper
        is-evalar-page
        :swiper-data="evalarLabSliderItems()"
      />
    </div>
    <div :class="[b('wrapper'), b('section')]">
      <nuxt-link
        v-for="(category, index) in evalarLabSliderItems()"
        :key="index"
        :class="b('slide')"
        :to="category.link"
      >
        <img :class="b('slide-image')" :src="category.image" alt="" />
      </nuxt-link>
    </div>
    <div :class="b('section')">
      <UiSkeleton
        v-if="isLoading && !evalarLabProducts?.length"
        height="358px"
      />
      <ProductSwiper v-else :products="evalarLabProducts" />
    </div>
    <div :class="b('section')">
      <img :class="b('bottom-banner')" :src="BottomBanner" alt="" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { ProductSwiper } from '@/features/product/products-swiper';
import { BrandProductSwiper } from '@/features/brandProduct/swiper';
import { useStyle } from '@/shared/lib/style';
import { evalarLabSliderItems } from '@/entities/brand-products/constants';
import EvalarBannerImage from '@/public/placeholder/global/evalar/evalar-banner.jpg';
import BottomBanner from '@/public/placeholder/global/evalar/bottom-banner.jpg';
import 'swiper/css';
import 'swiper/css/navigation';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { UiSkeleton } from '@/shared/ui/skeleton';

const { fetchEvalarLabProduct, evalarLabProducts, isLoading } =
  useBrandProducts();

onMounted(async () => {
  await fetchEvalarLabProduct();
});

const { b } = useStyle('evalar-lab-widget');
</script>

<style scoped lang="scss">
$block: 'evalar-lab-widget';

.#{$block} {
  @include tablet {
    margin-bottom: 50px;
  }
  &__banner {
    max-width: 100%;
  }

  &__slide {
    cursor: pointer;
  }
}

.#{$block}--theme--gz {
  :deep(.brand-product-swiper__slide-image) {
    border: 1px solid color(grey-concrete);
  }
  .#{$block} {
    &__banner {
      margin-bottom: 10px;
    }
    &__section {
      border: 1px solid color(grey-concrete);
      padding: 15px 10px;
      margin-bottom: 10px;

      @include desktop {
        padding: 20px 24px;
      }
    }

    &__slide {
      @include tablet {
        width: max-content;
        border: 1px solid color(grey-concrete);
        border-radius: 12px;
        margin: 0 12px;
      }

      &-image {
        max-width: 100%;
        max-height: 100%;
        border: 1px solid color(grey-concrete);

        @include tablet {
          max-width: 320px;
          max-height: 320px;
        }

        @include over-desktop {
          max-width: 100%;
          max-height: 100%;
        }
      }
    }

    &__swiper {
      display: none;
      @include tablet {
        display: flex;
        gap: 16px;
        margin-left: -20px;
        margin-right: -20px;
      }

      @include desktop {
        padding: 40px 24px 40px 52px;
        margin-left: 0;
        margin-right: 0;
      }

      @include over-desktop {
        display: none;
      }
    }

    &__wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      padding: 25px 28px 15px 28px;

      @include tablet {
        display: none;
      }

      @include over-desktop {
        display: flex;
        padding: 40px 24px 40px 52px;
      }
    }

    &__bottom-banner {
      max-width: 100%;
      margin-bottom: 10px;
    }
  }
}

.#{$block}--theme--366 {
  :deep(.swiper-button-next),
  :deep(.swiper-button-prev) {
    display: none;

    @include tablet {
      display: flex;
    }

    @include desktop {
      display: none;
    }
  }
  .#{$block} {
    &__banner {
      margin-bottom: 10px;
      padding: 10px;

      @include tablet {
        padding: 0;
      }
    }

    &__swiper {
      display: flex;
      gap: 16px;
      @include tablet {
        gap: 16px;
        padding: 40px 24px 40px 52px;
      }

      @include over-desktop {
        display: none;
      }
    }

    &__section {
      padding: 15px 32px;
      margin-bottom: 10px;

      @include tablet {
        padding: 20px 28px;
      }
    }

    &__slide {
      width: max-content;
      margin-right: 28px !important;

      &-image {
        max-width: 100%;
        max-height: 100%;

        @include tablet {
          max-width: 320px;
          max-height: 320px;
        }

        @include over-desktop {
          max-width: 100%;
          max-height: 100%;
        }
      }
    }

    &__wrapper {
      display: none;

      @include over-desktop {
        display: flex;
      }
    }

    &__bottom-banner {
      max-width: 100%;
    }
  }
}
</style>
