<template>
  <div :class="b()">
    <div
      v-if="withImage"
      :class="
        b(dirtyHackId === 1 ? 'slide-main-image' : 'slide-main-image-two')
      "
    >
      <!--      <span v-if="id === 3">Мы собрали эксклюзивный алкоголь, который можно купить только у нас-->
      <!--      </span>-->

      <!--      <span v-if="id === 6">Наши эксперты продегустировали и по достоинству оценили эти товары-->
      <!--      </span>-->

      <span
        v-text="
          dirtyHackId === 1
            ? 'Мы собрали эксклюзивный алкоголь, который можно купить только у нас'
            : 'Наши эксперты продегустировали и по достоинству оценили эти товары'
        "
      />

      <img :src="goodvalue" alt="goodvalue" />

      <SvgIcon
        :name="'svgBilliard'"
        :class="
          b('icon-billiard', {
            positionOne: dirtyHackId === 1,
            positionTwo: dirtyHackId !== 1,
          })
        "
      />
    </div>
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
        <swiper-slide v-for="(product, index) in products" :key="product.id">
          <ProductCardGrid :product="product" :index="index" :icon-ring="iconRing"/>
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
import { ProductCardGrid } from '~/features/product-card-grid';
import goodvalue from '@/assets/images/main/goodvalue.png';
import { useSwiper } from '~/features/composables/useSwiper.ts';
import type { ProductSearchDto } from '~/entities/product/model/server-model.ts';
import { SvgIcon } from '~/shared/ui/svg';

const props = defineProps<{
  products: ProductSearchDto[];
  id: number;
  withImage?: boolean;
  dirtyHackId?: number;
  iconRing?: boolean;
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
  totalSlides: props.products.length,
  slidesPerBreakpoint: {
    little: 2,
    medium: 2,
    big: props.withImage ? 3 : 4,
  },
  slidesPerView: props.withImage ? 3 : 4,
});

const { b } = useStyle('main-product-slider');
</script>

<style scoped lang="scss">
$block: 'main-product-slider';
.#{$block} {
  font-family: Manrope, serif;
  height: auto;
  display: flex;
  flex-direction: column;

  @include desktop {
    flex-direction: row;
  }

  &__slide-main-image,
  &__slide-main-image-two {
    position: relative;
    display: flex;
    padding-left: 16px;
    justify-content: flex-end;
    align-items: center;
    width: 100%; // фиксированная ширина
    background: color('snow-violet');
    border-radius: 12px;
    height: 55px;
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 18.2px */

    @include tablet {
      height: 55px;
    }

    > span {
      padding: 10px;
      display: block;

      @include tablet {
        padding: 20px 20px 20px 0;
      }
    }

    > img {
      display: block;
      height: 55px;
      border-radius: 12px;

      @include tablet {
        height: 55px;
      }

      @include desktop {
        display: none;
      }
    }
  }

  &__slide-main-image {
    @include desktop {
      align-items: baseline;
      flex-shrink: 0; // запрет сжатия (чтобы не уменьшался)
      height: auto;
      background-size: cover;
      border-radius: 16px;
      margin-right: 20px;
      color: color('white');
      font-size: 20px;
      background-position: center;
      background-image: url('@/assets/images/main/alco-img-big.png');
      width: 25%; // фиксированная ширина
    }
  }

  &__slide-main-image-two {
    align-items: end;

    @include desktop {
      flex-shrink: 0; // запрет сжатия (чтобы не уменьшался)
      height: auto;
      background-size: cover;
      border-radius: 16px;
      margin-right: 20px;
      color: color('shadow-plum');
      font-size: 20px;
      background: color('white-tab')
        url('@/assets/images/main/goofvaluebig.png') no-repeat top right;
      background-size: 55%;
      width: 25%; // фиксированная ширина
    }
  }

  &__slide-main-image {
    display: flex;
    //padding-top: 20px;
  }

  &__slide-main-image-two {
    display: flex;
    //padding-bottom: 20px;
  }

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
      padding: 8px;
    }
  }

  &__pagination-wrapper {
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
  }

  &__icon-billiard {
    position: absolute;
    display: none;

    &--positionOne {
      top: 140px;
    }

    &--positionTwo {
      top: 240px;
    }

    @include desktop {
      display: flex;
    }
  }
}
</style>
