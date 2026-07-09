<template>
  <div :class="b('slides')">
    <swiper
      ref="swiperRef"
      :modules="modules"
      :slides-per-view="slidesPerView"
      :slides-per-group="slidesPerGroup"
      :navigation="navigationOptions"
      :pagination="paginationOptions"
      :class="b('swiper')"
      :autoplay="{ delay: 10000, disableOnInteraction: false }"
      :auto-height="false"
      @slide-change="onSlideChange"
      @init="onInit"
    >
      <swiper-slide v-for="item in 5" :key="item">
        <slot name="content" />
      </swiper-slide>
    </swiper>
    <ButtonCircle
      v-show="currentSlideIndex !== 0"
      :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-prev`"
      :icon="'bigArrowRight'"
      :rotate-degree="RotateDegrees.Deg180"
    />
    <ButtonCircle
      v-show="(currentSlideIndex === 0 && !isLastSlide) || !isLastSlide"
      :class="`custom-swiper-button-next-${id} custom-swiper-absolute-next `"
      :icon="'bigArrowRight'"
    />
  </div>

  <div :class="b('pagination-wrapper')">
    <div :class="`swiper-pagination-${id} swiper-pagination--primary-${id}`" />
  </div>
</template>

<script lang="ts" setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '~/assets/css/swiper-pagination.scss';
import { useStyle } from '~/shared/lib/style';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { useSwiper } from '~/features/composables/useSwiper';

const props = defineProps<{
  id: number;
}>();

const {
  swiperRef,
  currentSlideIndex,
  slidesPerView,
  slidesPerGroup,
  onSlideChange,
  isLastSlide,
  onInit,
  modules,
  navigationOptions,
  paginationOptions,
} = useSwiper(props, {
  totalSlides: 5,
  slidesPerBreakpoint: {
    little: 1,
    medium: 2,
    big: 3,
  },
  slidesPerView: 3,
});

const { b } = useStyle('profile-card-slider');
</script>

<style scoped lang="scss">
$block: 'profile-card-slider';

.#{$block} {
  &__slides {
    height: auto;
    width: 100%;
    position: relative;
    flex-grow: 1;
    align-items: stretch;
    overflow: hidden;
  }

  &__swiper {
    border-radius: 20px;
    height: auto;

    .swiper-wrapper {
      display: flex;
      align-items: flex-start;
      overflow: visible;
      height: auto;
    }

    .swiper-slide {
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      height: 100% !important;

      color: color('text-pr');
      overflow: visible !important;
      position: relative;
      will-change: transform;

      @include tablet {
        padding: 0 6px;
      }
    }
  }

  &__pagination-wrapper {
    margin-top: 16px;
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
  }
}

.custom-swiper-absolute-prev,
.custom-swiper-absolute-next {
  top: 30px;
}
</style>
