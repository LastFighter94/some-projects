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
        <swiper-slide v-for="(item, index) in items" :key="index">
          <div :class="b('other-slide')">
            <div
              :class="b('other-image-block')"
              :style="{ backgroundImage: `url(${item.bgImage})` }"
            />
            <span>{{ item.text }}</span>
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
import { type IOtherSlideData } from '~/features/slider/other-slider/model';

const props = defineProps<{
  id: number;
  items: IOtherSlideData[];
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
} = useSwiper(
  { id: props.id },
  {
    totalSlides: props.items.length,
    slidesPerBreakpoint: {
      little: 1,
      medium: 3,
      big: 3,
    },
    slidesPerView: 4,
  },
);

const { b } = useStyle('others-slider');
</script>

<style scoped lang="scss">
$block: 'others-slider';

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

  &__swiper {
    border-radius: 20px;
    .swiper-wrapper {
      display: flex;
    }
    .swiper-slide {
      padding: 8px;
    }
  }

  &__other-slide {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 12px;

    > span {
      color: color('text-pr');
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 22.4px */
    }
  }

  &__other-image-block {
    height: 250px;
    border-radius: 16px;
    padding: 10px;
    background-size: cover;
  }

  &__pagination-wrapper {
    margin-top: 10px;
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
    display: block;
  }
}
</style>
