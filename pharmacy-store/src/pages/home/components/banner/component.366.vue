<template>
  <div :class="b()">
    <div :class="b('banner')">
      <swiper
        :modules="swiperOptions.modules"
        :slides-per-view="swiperOptions.sliderPerView"
        :autoplay="swiperOptions.autoplay"
        :pagination="{ clickable: true }"
        :class="b('swiper-wrp', { initialize: !initializedSwiper })"
        @slide-change="onSlideChange"
        @init="onInit"
      >
        <swiper-slide
          v-for="(slide, index) in mainSlider"
          :key="index"
          :class="b('slide')"
        >
          <BannerSlide
            :images="slide"
            :position="index"
            :is-lazy-loading="index !== 0"
          />
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper as SwiperClass } from 'swiper/types';
import { useStyle } from '@/shared/lib/style';
import 'swiper/css';
import 'swiper/css/pagination';
import { BannerSection } from '@/entities/banner';
import { BannerSlide } from '../banner-slide';
import { gtmEvent } from '@/features/analytics/gtm';
import { useBannerObserver } from '@/pages/home/composables/use-banner-observer.ts';

const props = defineProps({
  mainSlider: {
    type: Array as PropType<BannerSection[]>,
    default: () => [],
  },
});

const swiperRef = ref<SwiperClass | null>(null);

const swiperOptions = {
  sliderPerView: 1,
  modules: [Pagination, Autoplay],
  autoplay: {
    delay: 7000,
    pauseOnMouseEnter: true,
  },
};
const initializedSwiper = ref(false);

const { initObserver, onSlideChange, onInitSwiper } = useBannerObserver(props.mainSlider);

onMounted(() => {
  initializedSwiper.value = true;
  initObserver();
});
const { b } = useStyle('home-banner');

function onInit(swiper: SwiperClass) {
  swiperRef.value = swiper;
  onInitSwiper(swiper);
}
</script>

<style scoped lang="scss">
$block: 'home-banner';

.#{$block} {
  &__banner-img {
    width: 100%;
    display: block;
    aspect-ratio: 320 / 133;

    @include small-desktop {
      aspect-ratio: 60 / 13;
    }
  }

  &__banner {
    position: relative;
    max-width: 1920px;
    margin: 0 auto;
  }

  :deep(.swiper-pagination-bullet-active) {
    background: color(black-dark);
    @include small-desktop {
      background: color(shamrock) !important;
      border: 1px solid color(shamrock) !important;
    }
  }

  :deep(.swiper-pagination-bullet) {
    @include small-desktop {
      width: 12px;
      height: 12px;
      border: 2px solid color(grey-nobel);
      background: color(white-light);
      opacity: 1;
    }
  }

  :deep(.swiper-pagination) {
    @include small-desktop {
      position: relative;
      bottom: -3px;
    }
  }

  :deep(.home-ad) {
    right: 8px;
    top: 8px;
    padding: 2px 8px 2px 6px;
  }

  :deep(.home-ad__text) {
    color: color(white-light);
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 16px;
  }

  :deep(.home-ad__icon) {
    width: 50px;
    color: color(white-light);
  }
}
</style>

<style lang="scss">
$block: 'home-banner';

.#{$block} {
  &__swiper-wrp {
    &--initialize {
      & > .swiper-wrapper {
        display: flex;

        & > .swiper-slide {
          width: 100%;
          flex: 0 0 auto;
        }
      }
    }
  }
}
</style>
