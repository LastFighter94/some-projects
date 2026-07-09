<template>
  <UiContainer :with-paddings="false">
    <div :class="b()">
      <swiper
        :space-between="swiperOptions.spaceBetween"
        :modules="swiperOptions.modules"
        :initial-slide="swiperOptions.initialSlider"
        :slides-per-view="1.1"
        :centered-slides="swiperOptions.centeredSlides"
        :navigation="true"
        :breakpoints="getBreakPoints"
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
  </UiContainer>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { computed, onMounted, PropType, ref } from 'vue';
import { Swiper as SwiperClass } from 'swiper/types';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import 'swiper/css';
import 'swiper/css/navigation';
import { BannerSection } from '@/entities/banner';
import { BannerSlide } from '@/pages/home/components/banner-slide';
import { useBannerObserver } from '@/pages/home/composables/use-banner-observer.ts';

const props = defineProps({
  mainSlider: {
    type: Array as PropType<BannerSection[]>,
    default: () => [],
  },
});

const swiperRef = ref<SwiperClass | null>(null);

const swiperOptions = {
  spaceBetween: 8,
  modules: [Navigation],
  initialSlider: 0,
  centeredSlides: true,
};

const getBreakPoints = computed(() => {
  return {
    768: {
      slidesPerView: 1,
    },
  };
});
const initializedSwiper = ref(false);

const { initObserver, onSlideChange, onInitSwiper } = useBannerObserver(
  props.mainSlider,
);

onMounted(() => {
  initializedSwiper.value = true;
  initObserver();
});

function onInit(swiper: SwiperClass) {
  swiperRef.value = swiper;
  onInitSwiper(swiper);
}

const { b } = useStyle('home-banner');
</script>

<style scoped lang="scss">
$block: 'home-banner';

.#{$block} {
  margin-top: 10px;

  @include small-desktop {
    margin: 32px 0;
  }

  &__slide-content {
    position: relative;

    @include tablet {
      padding: 0 20px;
    }

    @include small-desktop {
      padding: 0 27.5px;
    }
  }

  &__slide-img {
    width: 100%;
    border-radius: 8px;
    aspect-ratio: 293 / 279;

    @include small-tablet {
      max-height: 350px;
      aspect-ratio: 720 / 157;
    }

    @include tablet {
      border-radius: 20px;
    }
  }

  :deep(.swiper-button-prev) {
    background-color: color(white-light);
    border-radius: 50%;
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
    width: 40px;
    height: 40px;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    left: 17px;
  }

  :deep(.swiper-button-next) {
    background-color: color(white-light);
    border-radius: 50%;
    box-shadow: 4px 0 10px 0 rgba(0, 0, 0, 0.1);
    width: 40px;
    height: 40px;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    right: 19px;
  }

  :deep(.swiper-button-prev),
  :deep(.swiper-button-next) {
    display: none;

    @include tablet {
      display: flex;
    }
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

  .swiper-button-next {
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
  }

  :deep(.home-ad) {
    @include tablet {
      right: 60px;
    }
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
