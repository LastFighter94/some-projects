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
        <swiper-slide v-for="(brand, index) in brands" :key="index">
          <img :src="brand.imageUrl" alt="test alt" />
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
import Brand from '~/assets/images/main/popular-brands/logo-ararat.png';

const id = 1;

const brands = [
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
];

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
  {
    id,
  },
  {
    totalSlides: brands.length,
    slidesPerBreakpoint: {
      little: 1,
      medium: 2,
      big: 6,
    },
    slidesPerView: 3,
  },
);

const { b } = useStyle('brands-slider');
</script>

<style scoped lang="scss">
$block: 'brands-slider';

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
      max-height: 444px;
      height: auto;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;

      @include hover {
        background: color('lite-violet-low');
      }
    }
  }

  &__pagination-wrapper {
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
    margin-top: 40px;
  }

  .custom-swiper-absolute-prev {
    top: 30%;
  }

  .custom-swiper-absolute-next {
    top: 30%;
  }
}
</style>
