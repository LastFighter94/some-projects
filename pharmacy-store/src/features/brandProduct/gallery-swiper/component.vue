<template>
  <div :class="b(true)">
    <h2 v-if="title" :class="b('sub-title')">{{ title }}</h2>
    <swiper
      :loop="isPseudoMobile()"
      :modules="swiperOptions.modules"
      :navigation="true"
      :breakpoints="breakpoints"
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
    </swiper>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { SwiperOptions } from 'swiper/types';
import { isPseudoMobile } from '@/shared/lib/browser';
import { useStyle } from '@/shared/lib/style';
import { SliderItems } from '@/entities/brand-products/model';

import 'swiper/css';
import 'swiper/css/navigation';

defineProps({
  swiperData: {
    type: Array as PropType<SliderItems[]>,
    default: () => [],
  },
  title: {
    type: String,
    default: '',
  },
});

const swiperOptions = {
  modules: [Navigation],
  spaceBetween: 8,
  slidesPerView: 'auto',
  centeredSlides: true,
};

const breakpoints: SwiperOptions['breakpoints'] = {
  465: {
    slidesPerView: 2,
    spaceBetween: 30,
  },
  1200: {
    slidesPerView: 'auto',
  },
};

const { b } = useStyle('gallery-swiper');
</script>

<style scoped lang="scss">
$block: 'gallery-swiper';

.#{$block} {
  &__sub-title {
    color: color(black-dark);
    line-height: 33px;
  }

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

  :deep(.swiper-button-next)::after {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-prev)::after {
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
  @include desktop {
    padding: 0 40px;
  }
  :deep(.swiper-button-next),
  :deep(.swiper-button-prev) {
    display: none;

    @include tablet {
      display: flex;
    }
  }
  .#{$block} {
    &__sub-title {
      @include fontMedH3;
      margin-bottom: 20px;
      margin-left: 16px;

      @include tablet {
        @include fontMedH2;
        margin-bottom: 20px;
        line-height: 30px;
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
      max-width: max-content;
      padding: 0 8px;
      @include tablet {
        border-radius: 12px;
        padding: 0 12px;
      }

      &-image {
        max-width: 207px;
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
  }
  .#{$block} {
    &__sub-title {
      @include fontH2;
      line-height: 33.6px;

      @include desktop {
        margin-left: -60px;
        margin-bottom: 12px;
      }

      @include over-desktop {
        margin-left: -40px;
      }
    }

    &__banner-section {
      padding: 0 16px;
      margin-bottom: 15px;

      @include desktop {
        padding: 0 20px;
        margin-bottom: 30px;
      }
    }

    &__slide {
      max-width: max-content;
      padding: 0 12px;
      @include tablet {
        border-radius: 12px;
        padding: 0 25px;
      }

      &-image {
        max-width: 163px;

        @include tablet {
          max-width: 100%;
        }

        @include desktop {
          max-width: 265px;
        }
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
