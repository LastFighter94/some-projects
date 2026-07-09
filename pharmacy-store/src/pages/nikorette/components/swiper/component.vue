<template>
  <swiper
    :class="b(true, { initialize: !initializedSwiper })"
    :navigation="withNavigation"
    :modules="swiperOptions.modules"
    :breakpoints="{
      1024: {
        slidesPerView: 4,
      },
      768: {
        slidesPerView: 3,
      },
      465: {
        slidesPerView: 2,
      },
      320: {
        slidesPerView: 1,
      },
    }"
  >
    <swiper-slide
      v-for="(slide, index) in sliderItems()[view]"
      :key="index"
      :class="b('slide', { view })"
    >
      <NuxtLink :to="slide.link" :class="b('link')">
        <img :src="slide.image" alt="" :class="b('slide-image', { view })" />
      </NuxtLink>
    </swiper-slide>
  </swiper>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { ref, PropType } from 'vue';
import { Navigation } from 'swiper/modules';
import { useStyle } from '@/shared/lib/style';
import {
  NikoretteSliderViews,
  sliderItems,
} from '@/pages/nikorette/components/swiper/model';

defineProps({
  view: {
    type: String as PropType<NikoretteSliderViews>,
    default: NikoretteSliderViews.PRODUCTS,
  },
  withNavigation: {
    type: Boolean,
    default: false,
  },
});

const initializedSwiper = ref(false);
const swiperOptions = {
  modules: [Navigation],
};

const { b } = useStyle('nikorette-swiper');
</script>

<style scoped lang="scss">
$block: nikorette-swiper;

.#{$block} {
  &__slide {
    padding: 0 20px;
  }

  &__slide-image {
    object-fit: cover;
    width: 100%;
    height: 100%;
  }

  :deep(.swiper-button-next::after),
  :deep(.swiper-button-prev::after) {
    font-size: 13px;
    color: color(primary-hover);
    font-weight: bold;
  }

  :deep(.swiper-button-next),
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
}

.#{$block}--theme--gz {
  .#{$block} {
    &__slide-image {
      border: 1px solid color(grey-concrete);
      border-radius: 12px;
    }
  }
}
</style>

<style lang="scss">
.nikorette-descrition-link {
  color: color(primary);
  text-decoration: none;

  @include hover {
    color: color(secondary);
  }
}
</style>
