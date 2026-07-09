<template>
  <div :class="b()">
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
        <swiper-slide v-for="(slide, index) in slides" :key="index">
          <div :class="b('slide')">
            <div :class="b('preview')">
              <img :src="slide.img" :alt="slide.title" :class="b('img')" />
            </div>
            <span :class="b('title')">{{ slide.title }}</span>
          </div>
        </swiper-slide>
      </swiper>
      <ButtonCircle
        v-show="currentSlideIndex !== 0"
        :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-prev`"
        :icon="'bigArrowRight'"
        :rotate-degree="RotateDegrees.Deg180"
      />
      <ButtonCircle
        v-show="!isLastSlide"
        :class="`custom-swiper-button-next-${id} custom-swiper-absolute-next`"
        :icon="'bigArrowRight'"
      />
    </div>
  </div>

  <div :class="b('pagination-wrapper')">
    <div :class="`swiper-pagination-${id} swiper-pagination--primary-${id}`" />
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '~/assets/css/swiper-pagination.scss';
import { useStyle } from '~/shared/lib/style.ts';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { useSwiper } from '~/features/composables/useSwiper.ts';
import type { CompanySliderData } from './model.ts';

const props = defineProps<{ id: number; slides: CompanySliderData[] }>();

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
} = useSwiper(
  { id: props.id },
  {
    totalSlides: props.slides.length,
    slidesPerBreakpoint: {
      little: 2,
      medium: 3,
      big: 5,
    },
    slidesPerView: 4,
  },
);

const { b } = useStyle('company-slider');
</script>

<style scoped lang="scss">
$block: company-slider;

.#{$block} {
  font-family: Manrope, serif;
  height: auto;
  display: flex;
  flex-direction: column;

  &__slides {
    height: auto;
    width: 100%;
    position: relative;
    flex-grow: 1; // занимает всё доступное пространство (остаток)
    align-items: stretch;
    overflow: hidden;
  }

  &__pagination-wrapper {
    margin-top: 10px;
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
    display: block;
  }

  &__slide {
    display: flex;
    flex-direction: column;
    row-gap: 12px;
    padding: 0 6px;

    @include tablet {
      padding: 0 10px;
    }
  }

  &__preview {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 115px;
    overflow: hidden;

    @include tablet {
      height: 140px;
    }
  }

  &__img {
    max-width: 100%;
  }

  &__title {
    text-align: center;

    @include font(h5SemiBold);
  }
}
</style>
