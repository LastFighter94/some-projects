<template>
  <div :class="b(true)">
    <swiper
      :modules="swiperOptions.modules"
      :space-between="swiperOptions.spaceBetween"
      :breakpoints="{
        320: {
          slidesPerView: 3,
        },
        560: {
          slidesPerView: 4,
        },
        720: {
          slidesPerView: 6,
        },
        900: {
          slidesPerView: 8,
        },
        1000: {
          slidesPerView: 10,
        },
        1100: {
          slidesPerView: 11,
        },
        1320: {
          slidesPerView: 14,
        },
        1600: {
          slidesPerView: 17,
        },
      }"
      :class="b('swiper')"
      navigation
      @init="onInit"
    >
      <swiper-slide
        v-for="(slide, index) in diopters.values"
        :key="index"
        :class="b('diopter-slide')"
      >
        <NuxtLink
          :class="b('link')"
          :to="
            routerPath.categoryId({
              id: 'kontaktnye-linzi',
              query: { 'opticheskaya-sila': slide.name },
            })
          "
        >
          <div :class="b('diopter')">D {{ slide.name }}</div>
        </NuxtLink>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script lang="ts" setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { PropType, ref } from 'vue';
import { Swiper as SwiperClass } from 'swiper/types';
import { useStyle } from '@/shared/lib/style';
import { Attribute } from '@/entities/catalog';
import { routerPath } from '@/router';
import 'swiper/css';
import 'swiper/css/navigation';

defineProps({
  diopters: {
    type: Object as PropType<Attribute>,
    default: null,
  },
});

const swiperRef = ref<SwiperClass | null>(null);

const swiperOptions = {
  modules: [Navigation],
  slidesPerView: 'auto',
  spaceBetween: 8,
  centeredSlides: true,
};

function onInit(swiper: SwiperClass) {
  swiperRef.value = swiper;
}

const { b } = useStyle('diopters-swiper');
</script>

<style scoped lang="scss">
$block: diopters-swiper;

.#{$block} {
  &__link {
    text-decoration: none;
  }

  &__diopter {
    @include fontBold18;
    height: 40px;
    width: 80px;
    border: 1px solid #e4eceb;
    background: linear-gradient(47.26deg, #ffffff 65.43%, #00997b 131.16%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: color(primary);
    border-radius: 8px;
  }

  :deep(.swiper-button-prev) {
    background-color: color(white-light);
    border-radius: 50%;
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  :deep(.swiper-button-next) {
    background-color: color(white-light);
    border-radius: 50%;
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  :deep(.swiper-button-next::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-prev::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper.swiper-initialized) {
    padding: 0 65px;
  }
}
</style>
