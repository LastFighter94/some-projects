<template>
  <swiper
    :modules="swiperOptions.modules"
    :class="b(true)"
    :breakpoints="breakpoints"
    :navigation="navigationProps"
  >
    <swiper-slide
      v-for="(slide, index) in swiperData"
      :key="index"
      :class="b('slide')"
    >
      <NuxtLink :to="slide.link" :class="b('link')">
        <img :src="slide.image" alt="" :class="b('slide-image')" />
        <p v-if="slide.text" :class="b('text')">{{ slide.text }}</p>
      </NuxtLink>
    </swiper-slide>
    <div class="swiper-button-prev" />
    <div class="swiper-button-next" />
  </swiper>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { PropType, reactive } from 'vue';
import { NavigationOptions } from 'swiper/types';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { SliderItems } from '@/entities/brand-products/model';

import 'swiper/css';
import 'swiper/css/navigation';

const props = defineProps({
  swiperData: {
    type: Array as PropType<SliderItems[]>,
    default: () => [],
  },
  isEvalarPage: {
    type: Boolean,
    default: false,
  },
  isVitaMarketPage: {
    type: Boolean,
    default: false,
  },
  isFaqSlides: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const navigationProps = reactive<NavigationOptions>({
  nextEl: '.swiper-button-next',
  prevEl: '.swiper-button-prev',
});

const swiperOptions = {
  modules: [Navigation],
  spaceBetween: 8,
  slidesPerView: 'auto',
  centeredSlides: true,
};

const breakpoints = {
  320: {
    slidesPerView: props.isEvalarPage || props.isVitaMarketPage ? 2 : 1,
    spaceBetween: props.isEvalarPage || props.isVitaMarketPage ? 30 : 0,
  },
  465: {
    slidesPerView: 2,
    spaceBetween: 30,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 16,
  },
  1024: {
    slidesPerView: props.isFaqSlides && !isDefaultTheme ? 3 : 4,
    spaceBetween: 12,
  },
  1400: {
    slidesPerView: props.isFaqSlides && !isDefaultTheme ? 3 : 4,
    spaceBetween: 24,
  },
};

const { b } = useStyle('brand-product-swiper');
</script>

<style scoped lang="scss">
$block: 'brand-product-swiper';

.#{$block} {
  :deep(.swiper-button-prev) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 50%;
  }

  :deep(.swiper-button-next) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 50%;
  }

  :deep(.swiper-button-next::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-prev::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-disabled) {
    display: none;
  }

  &__link {
    text-decoration: none;
  }
}

.#{$block}--theme--gz {
  padding: 20px 16px 0 16px;

  @include over-desktop {
    padding: 20px 40px 0 40px;
  }
  .#{$block} {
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
        border-radius: 12px;
      }

      &-image {
        max-width: 100%;
        max-height: 100%;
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
  :deep(.swiper-wrapper) {
    gap: 0 !important;
  }
  .#{$block} {
    &__banner-section {
      padding: 0 16px;
      margin-bottom: 15px;

      @include desktop {
        padding: 0 20px;
        margin-bottom: 30px;
      }
    }

    &__slide {
      @include tablet {
        border-radius: 12px;
      }

      &-image {
        max-width: 100%;
        max-height: 100%;
      }
    }

    &__categories-wrapper {
      padding-right: 44px;
      @include over-desktop {
        padding: 12px 40px 0 40px;
      }
    }

    &__text {
      @include fontBold18;
      text-align: center;
      line-height: 20px;
      color: color(black-dark);

      @include hover {
        color: color(secondary);
      }
    }
  }
}
</style>
