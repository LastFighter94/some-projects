<template>
  <div :class="b()">
    <h2>Преимущества</h2>

    <div :class="b('benefits')">
      <swiper
        ref="benefitsSliderRef"
        :modules="modules"
        :slides-per-view="1"
        :slides-per-group="1"
        :pagination="paginationOptions"
        :class="b('swiper')"
        :autoplay="{ delay: 300000, disableOnInteraction: false }"
      >
        <swiper-slide v-for="(benefit, index) in props.benefits" :key="index">
          <div :class="b('benefit')">
            <SvgIcon
              :name="benefit.icon"
              :width="widthAndHeight"
              :height="widthAndHeight"
            />
            <div>
              <p>{{ benefit.text }}</p>
              <span>
                {{ benefit.linkText }}
                <SvgIcon name="arrowRight" />
              </span>
            </div>
          </div>
        </swiper-slide>
      </swiper>

      <!-- Пагинация -->
      <div :class="b('pagination-wrapper')">
        <div
          :class="`swiper-pagination-${props.id} swiper-pagination--primary-${props.id}`"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { PaginationOptions, Swiper as SwiperClass } from 'swiper/types';
import { type RouteLocationRaw } from 'vue-router';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '~/assets/css/swiper-pagination.scss';

import { useStyle } from '~/shared/lib/style.ts';

const widthAndHeight = '30px';

const props = defineProps<{
  id: number;
  benefits: {
    icon: keyof typeof SvgIcons;
    text: string;
    linkText: string;
    link: string | RouteLocationRaw;
  }[];
}>();

const modules = [Navigation, Pagination, Autoplay];

const benefitsSliderRef = ref<SwiperClass | null>(null);

const paginationOptions: PaginationOptions = {
  clickable: true,
  el: `.swiper-pagination--primary-${props.id}`,
};

const { b } = useStyle('benefits-block-mobile');
</script>

<style scoped lang="scss">
$block: 'benefits-block-mobile';

/* Блок banner-slider */
.#{$block} {
  display: flex;
  gap: 12px;
  flex-direction: column;

  > h2 {
    font-family: Manrope, serif;
    color: color('text-pr');
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
  }

  &__benefits {
    position: relative;
    max-height: 444px;
    height: auto;
    width: 100%;
  }

  &__benefit {
    display: flex;
    flex-direction: row;
    padding: 24px;
    border-radius: 16px;
    background: color('light-grey');
    color: color('text-pr');
    align-items: start;

    font-family: Manrope, serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;
    gap: 16px;

    > div {
      display: flex;
      flex-direction: column;
      gap: 16px;

      > span {
        margin-top: auto; /* Прижимает span к низу карточки */
        color: color('amethyst-purple');
        display: flex;
        align-items: center;
        gap: 4px;
        cursor: pointer; /* если нужно дать интерактив */
      }

      p {
        margin: 0;
      }
    }
  }

  &__swiper {
    border-radius: 20px;
    .swiper-wrapper {
      display: flex;
      align-items: center;
    }
    .swiper-slide {
      max-height: 444px;
      height: auto;
      color: color('white');
    }
  }

  &__pagination-wrapper {
    margin-top: 10px;
    display: flex;
    width: 100%; // full width to cover slider horizontally
    height: 20px;
    z-index: 30; // larger than buttons (which have z-index: 30) to ensure it overlays
    pointer-events: auto; // ensure pagination is clickable if needed
  }
}
</style>
