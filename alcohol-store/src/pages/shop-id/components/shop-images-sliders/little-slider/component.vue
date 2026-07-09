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
        <swiper-slide
          v-for="product in [1, 2, 3, 4, 5, 6, 7, 8]"
          :key="product"
        >
          <img
            :class="b('mock-shop-img')"
            :src="mockImgShopLittle"
            alt="mockMap image"
            @click="emits('openBigSlider')"
          />
        </swiper-slide>
      </swiper>
      <ButtonCircle
        v-show="currentSlideIndex !== 0"
        :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-p`"
        :icon="'bigArrowRight'"
        :rotate-degree="RotateDegrees.Deg180"
      />
      <ButtonCircle
        v-show="(currentSlideIndex === 0 && !isLastSlide) || !isLastSlide"
        :class="`custom-swiper-button-next-${id} custom-swiper-absolute-n`"
        :icon="'bigArrowRight'"
      />
    </div>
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
import mockImgShopLittle from '@/assets/images/shopinfo/shop-info-little-image.png';

const emits = defineEmits(['openBigSlider']);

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
  totalSlides: 8,
  slidesPerBreakpoint: {
    little: 4,
    medium: 4,
    big: 4,
  },
  slidesPerView: 4,
});

const { b } = useStyle('shop-images-little-slider');
</script>

<style scoped lang="scss">
$block: 'shop-images-little-slider';

.#{$block} {
  font-family: Manrope, serif;
  height: auto;
  display: flex;
  flex-direction: column;

  @include desktop {
    flex-direction: row;
  }

  &__slides {
    height: auto;
    width: 100%;
    position: relative;
    flex-grow: 1; // занимает всё доступное пространство (остаток)
    align-items: stretch;
  }

  &__mock-shop-img {
    border-radius: 16px;
    margin-right: 8px;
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
      /* Слайды сами регулируют высоту под содержимое */
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      height: 100% !important;

      color: color('text-pr');
      overflow: visible !important;
      position: relative;
      will-change: transform;
    }
  }
}

.custom-swiper-absolute-p,
.custom-swiper-absolute-n {
  position: absolute;
  top: 25%;
}

.custom-swiper-absolute-p {
  left: -5%;
  z-index: 999;
}

.custom-swiper-absolute-n {
  right: -2%;
  z-index: 999;
}
</style>
