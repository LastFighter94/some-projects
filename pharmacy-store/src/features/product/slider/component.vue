<template>
  <div :class="b(true, { border })">
    <swiper
      :class="b('slider')"
      :slides-per-view="slidesPerView"
      :navigation="navigationProps"
      :modules="modules"
      :prevent-interaction-on-transition="true"
      :breakpoints="breakpoints"
      @swiper="onSwiper"
    >
      <swiper-slide
        v-for="(slide, i) in slides"
        :key="slide.title + i"
        :class="b('slide')"
      >
        <ProductCardSmallTile
          :hidden-chips="hiddenChips"
          :class="b('card')"
          v-bind="{
            ...slide,
            isCheckoutRecommended: false,
          }"
        />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup lang="ts">
import { onDeactivated, onMounted, PropType, reactive, ref, watch } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import {
  NavigationOptions,
  Swiper as SwiperClass,
  SwiperModule,
  type SwiperOptions,
} from 'swiper/types';
import 'swiper/scss';
import { ProductCardSmallTile, ProductCardData } from '@/features/product/card';
import { useStyle } from '@/shared/lib/style.ts';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const props = defineProps({
  slides: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
  showNavigation: {
    type: Boolean,
    default: false,
  },
  controlNext: {
    type: Object as PropType<HTMLDivElement | null>,
    default: () => null,
  },
  controlLast: {
    type: Object as PropType<HTMLDivElement | null>,
    default: () => null,
  },
  border: {
    type: Boolean,
    default: false,
  },
  hiddenChips: {
    type: Boolean,
    default: false,
  },
});

const mySwiper = ref<SwiperClass | null>(null);
const screens = {
  mobile: '520',
  tablet: '800',
  smallDesktop: '1060',
  bigDesktop: '1400',
};
const slidesPerView = isDefaultTheme ? 2.3 : 1.4;
const breakpoints: SwiperOptions['breakpoints'] = isDefaultTheme
  ? {
      [screens.tablet]: {
        slidesPerView: 4.5,
        spaceBetween: 0,
      },
      [screens.smallDesktop]: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
      [screens.bigDesktop]: {
        slidesPerView: 6,
        spaceBetween: 24,
      },
    }
  : {
      [screens.mobile]: {
        slidesPerView: 2,
      },
      [screens.tablet]: {
        slidesPerView: 3,
      },
      [screens.smallDesktop]: {
        slidesPerView: 4,
      },
      [screens.bigDesktop]: {
        slidesPerView: 5,
      },
    };
const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});
const modules: SwiperModule[] = [];

if (props.showNavigation) {
  modules.push(Navigation);
}

const isNeedToBlockSlider = !isDefaultTheme;
const desktopWidthMediaQuery: MediaQueryList | null =
  process.client && isNeedToBlockSlider
    ? window.matchMedia(`(max-width: ${screens.bigDesktop}px)`)
    : null;
const blockSwiper = (isDesktop?: boolean | null) => {
  if (mySwiper.value && isNeedToBlockSlider) {
    if (isDesktop) {
      mySwiper.value.disable();
    } else {
      mySwiper.value.enable();
    }
  }
};
const onSwiper = (swiper: SwiperClass) => {
  mySwiper.value = swiper;

  blockSwiper(desktopWidthMediaQuery && !desktopWidthMediaQuery.matches);
};
const onSwiperChange = (event: MediaQueryListEvent) => {
  blockSwiper(event && !event.matches);
};

const unwatchControlLast = watch(
  () => props.controlLast,
  (value) => {
    if (value && props.showNavigation) {
      navigationProps.prevEl = value;
      unwatchControlLast();
    }
  },
);
const unwatchControlNext = watch(
  () => props.controlNext,
  (value) => {
    if (value && props.showNavigation) {
      navigationProps.nextEl = value;
      unwatchControlNext();
    }
  },
);

onMounted(() => {
  if (desktopWidthMediaQuery) {
    desktopWidthMediaQuery.addEventListener('change', onSwiperChange);
  }
});
onDeactivated(() => {
  if (desktopWidthMediaQuery) {
    desktopWidthMediaQuery.removeEventListener('change', onSwiperChange);
  }
});

const { b } = useStyle('product-slider');
</script>

<style scoped lang="scss">
$block: 'product-slider';

.#{$block} {
  position: relative;

  &__slider {
    align-items: stretch;
  }
  &__slide {
    height: auto;
  }
}
.#{$block}--theme--366 {
  .#{$block} {
    &__card {
      height: 100%;
      border: 1px solid color(grey-whisper);

      @include small-desktop {
        border: none;
      }
    }
  }
}
.#{$block}--theme--gz {
  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    height: 100%;
    width: 1px;
    background-color: color(white-light);
    z-index: 1;
  }

  .#{$block} {
    &__slider {
      @include tablet {
        padding-bottom: 32px;
      }
    }
    &__card {
      height: 100%;
      border-right: 1px solid color(grey-whisper);
      transition: 0.3s ease;

      @include hover {
        box-shadow: 0 14px 25px 0 color(black-dark, 0.16);
      }
    }
  }
}
.#{$block}--border {
  &::after {
    content: none;
  }
  .#{$block} {
    &__card {
      border-bottom: 1px solid color(grey-whisper);
    }
    &__slide:first-child {
      border-left: 1px solid color(grey-whisper);
    }
  }
}
</style>
