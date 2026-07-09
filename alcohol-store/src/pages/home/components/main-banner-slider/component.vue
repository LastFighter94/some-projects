<template>
  <div :class="b()">
    <div :class="b('left-block')">
      <div :class="b('slides')">
        <swiper
          ref="mainBannerSliderRef"
          :modules="modules"
          :slides-per-view="1"
          :slides-per-group="1"
          :navigation="navigationOptions"
          :pagination="paginationOptions"
          :class="b('swiper')"
          :autoplay="{ delay: 300000, disableOnInteraction: false }"
        >
          <swiper-slide v-for="(slide, index) in mainSlider" :key="index">
            <BannerSlide
              :images="slide"
              :position="index"
              :is-lazy-loading="index !== 0"
            />
          </swiper-slide>
        </swiper>

        <!-- Пагинация -->
        <div :class="b('pagination-wrapper')">
          <div class="swiper-pagination-1 swiper-pagination--primary-1" />
        </div>
      </div>
      <!-- Кнопки вне Swiper -->
      <MainBannerSliderBottom>
        <template #top>
          <UiButton
            :size="BtnSizes.ExpendsWithHeight"
            name="Смотреть все акции"
            :color="BtnColors.GhostLavender"
          />
        </template>

        <template #buttons>
          <ButtonCircle
            class="mainBannerSliderRef-prev"
            :icon="'bigArrowRight'"
            :rotate-degree="RotateDegrees.Deg180"
          />
          <ButtonCircle
            class="mainBannerSliderRef-next"
            :icon="'bigArrowRight'"
          />
        </template>
      </MainBannerSliderBottom>
    </div>

    <div :class="b('right-block')">
      <NuxtLink
        :to="{ name: routerName.CLUB_PROGRAM }"
        :class="b('banner-two')"
      >
        <h1>Клубная программа</h1>
        <p>Получите скидку до 10% с клубной программой Wine Street</p>
      </NuxtLink>
      <div :class="b('banner-three')"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';

import type {
  NavigationOptions,
  PaginationOptions,
  Swiper as SwiperClass,
} from 'swiper/types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '~/assets/css/swiper-pagination.scss';

import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { routerName } from '~/router';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { MainBannerSliderBottom } from '~/pages/home/components/main-banner-slider/slider-bottom';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { BannerSlide } from '~/pages/home/components/banner-slide';
import { type BannerSection } from '~/entities/banner/model';

defineProps<{
  mainSlider: BannerSection[];
}>();

const modules = [Navigation, Pagination, Autoplay];

const mainBannerSliderRef = ref<SwiperClass | null>(null);

const navigationOptions: NavigationOptions = {
  nextEl: '.mainBannerSliderRef-next',
  prevEl: '.mainBannerSliderRef-prev',
};

const paginationOptions: PaginationOptions = {
  clickable: true,
  el: '.swiper-pagination--primary-1',
};

const { b } = useStyle('main-banner-slider-desktop');
</script>

<style scoped lang="scss">
$block: 'main-banner-slider-desktop';

:deep(.main-banner-slider-bottom) {
  margin-top: 12px;
}

/* Блок banner-slider */
.#{$block} {
  margin: 20px 0;
  font-family: Manrope, serif;
  display: flex;
  flex-direction: row;
  gap: 16px;
  max-width: 100%;
  flex-wrap: nowrap;
  align-items: stretch;

  &__left-block {
    width: 100%; /* Чтобы адаптировался */
    flex-shrink: 1; /* Позволяет сжиматься */

    @include small-desktop {
      max-width: 560px;
    }

    @include desktop {
      max-width: 700px;
    }

    @include over-desktop {
      max-width: 900px;
    }
  }

  &__slides {
    position: relative;
    max-height: 444px;
    height: auto;
    width: 100%;
  }

  &__right-block {
    flex: 1 1 auto; /* flex-grow:1, flex-shrink:1, flex-basis:auto */
    flex-direction: column;
    gap: 12px;
    overflow: auto; /* если контент больше, появится прокрутка */
    /* Если нужно, чтобы право блок растягивался на всю высоту родителя */
    align-items: stretch;
    display: none;

    @include small-desktop {
      display: flex;
    }
  }

  &__banner-two,
  &__banner-three {
    font-family: Manrope, serif;
    background-color: color('dark-grey');
    height: 50%;
    border-radius: 20px;
    background-size: cover;
    padding: 10px;
    text-decoration: none;
    @include desktop {
      padding: 32px;
    }

    > h1 {
      font-size: 12px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */

      @include small-desktop {
        font-size: 18px;
      }

      @include desktop {
        font-size: 24px;
      }
    }

    > p {
      font-size: 10px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
      display: block;
      margin-top: 12px;

      @include small-desktop {
        font-size: 14px;
      }
    }
  }

  &__banner-two {
    background-image: url('@/assets/images/main/rightImage1.png');
    color: color('dark-violet');

    > h1,
    p {
      color: color('dark-violet');
    }

    > p {
      max-width: 246px;
    }
  }

  &__banner-three {
    background-color: color(white);
  }

  &__swiper {
    border-radius: 20px;
    .swiper-wrapper {
      display: flex;
      align-items: center;
    }
    .swiper-slide {
      aspect-ratio: 2 / 1;
      max-height: 444px;
      height: auto;
      color: color('white');
    }
  }

  //&__banner {
  //  background-image: url('@/assets/images/main/banner.png');
  //  width: 100%;
  //  height: 100%;
  //  background-size: cover;
  //  padding: 20px;
  //
  //  @include desktop {
  //    padding: 32px;
  //  }
  //
  //  > h1 {
  //    font-size: 20px;
  //    font-style: normal;
  //    font-weight: 700;
  //    line-height: 130%; /* 52px */
  //    margin-bottom: 12px;
  //
  //    @include small-tablet {
  //      font-size: 30px;
  //    }
  //
  //    @include tablet {
  //      font-size: 34px;
  //    }
  //
  //    @include desktop {
  //      font-size: 40px;
  //    }
  //  }
  //
  //  > p {
  //    display: block;
  //    max-width: 502px;
  //    font-size: 12px;
  //    font-style: normal;
  //    font-weight: 500;
  //    line-height: 140%;
  //
  //    @include small-tablet {
  //      font-size: 18px;
  //    }
  //
  //    @include tablet {
  //      font-size: 20px;
  //    }
  //
  //    @include desktop {
  //      font-size: 22px;
  //    }
  //  }
  //}

  &__pagination-wrapper {
    position: absolute;
    bottom: 10px;
    left: 0; // added to align left edge to container
    width: 150px; // full width to cover slider horizontally
    height: 20px;
    z-index: 20; // larger than buttons (which have z-index: 30) to ensure it overlays
    pointer-events: auto; // ensure pagination is clickable if needed
  }
}

.mainBannerSliderRef-prev,
.mainBannerSliderRef-next {
  height: 50px;
}
</style>
