<template>
  <div :class="b()">
    <div :class="b('header')">
      <h2 :class="b('title')">{{ title || '' }}</h2>
      <div v-if="showNavigation" :class="b('control')">
        <ClientOnly>
          <div
            :id="navigationId.last"
            :class="b('control-btn', { type: 'last' })"
          >
            <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
          </div>
          <div
            :id="navigationId.next"
            :class="b('control-btn', { type: 'next' })"
          >
            <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
          </div>
        </ClientOnly>
      </div>
    </div>
    <swiper
      :slides-per-view="slidesPerView"
      :space-between="spaceBetween"
      :navigation="navigationProps"
      :modules="modules"
      :breakpoints="breakpoints"
      @swiper="onSwiper"
    >
      <swiper-slide
        v-for="(slide, index) in slides"
        :key="slide.name ? slide.name + index : index"
        @click="onSlideClick({ slide, index })"
      >
        <MediaImage
          :file="slide"
          :class="b('slide')"
          :size="size"
          :item-prop="index === 0 ? firstSlideItemProp : ''"
        />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, PropType, reactive, ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import {
  NavigationOptions,
  Swiper as SwiperClass,
  type SwiperOptions,
} from 'swiper/types';
import 'swiper/scss';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FileFromServer, ProductImageSizes } from '@/entities/product';
import { MediaImage } from '@/features/media/image';
import {
  MediaImageCarouselEventNames,
  MediaImageCarouselEvents,
  MediaImageCarouselSlideClickEvent,
} from './model.ts';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  slides: {
    type: Array as PropType<FileFromServer[]>,
    default: () => [],
  },
  size: {
    type: String as PropType<ProductImageSizes>,
    default: ProductImageSizes.ORIGINAL,
  },
  breakpoints: {
    type: Object as PropType<SwiperOptions['breakpoints']>,
    default: () => ({
      '480': {
        slidesPerView: 3,
        spaceBetween: 40,
      },
      '640': {
        slidesPerView: 4,
        spaceBetween: 40,
      },
      '1024': {
        slidesPerView: 5,
        spaceBetween: 40,
      },
    }),
  },
  slidesPerView: {
    type: [Number, String] as PropType<SwiperOptions['slidesPerView']>,
    default: 2,
  },
  spaceBetween: {
    type: [Number, String] as PropType<SwiperOptions['spaceBetween']>,
    default: 20,
  },
  firstSlideItemProp: {
    type: String,
    default: '',
  },
});
const emit = defineEmits<MediaImageCarouselEvents>();

const carouselId = initNewCarouselId();
const navigationId = reactive({
  next: `next_${carouselId}`,
  last: `last_${carouselId}`,
});
const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});
const showNavigation = ref<boolean>(true);
onMounted(() => {
  updateNavigationId();

  nextTick(() => {
    navigationProps.nextEl = document.getElementById(navigationId.next);
    navigationProps.prevEl = document.getElementById(navigationId.last);
  });
});
const modules = [Navigation];

const { b } = useStyle('ui-carousel');

function onSwiper({ params: { slidesPerView } }: SwiperClass) {
  if (slidesPerView && typeof slidesPerView === 'number') {
    showNavigation.value = props.slides.length > slidesPerView;
  }
}
function onSlideClick(data: MediaImageCarouselSlideClickEvent) {
  emit(MediaImageCarouselEventNames.SLIDE_CLICK, data);
}
function initNewCarouselId() {
  return (Math.random() * 1000).toFixed();
}
function updateNavigationId() {
  const carouselId = initNewCarouselId();

  navigationId.last = `last_${carouselId}`;
  navigationId.next = `next_${carouselId}`;
}
</script>

<style scoped lang="scss">
$block: 'ui-carousel';

.#{$block} {
  &__header {
    @include fontRegH2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 22px;
  }

  &__title {
    @include fontMedH3;
    line-height: normal;
  }

  &__control {
    display: none;
    align-items: center;
    gap: 8px;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;

    @include small-desktop {
      display: flex;
    }
  }

  &__control-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: color(grey-nobel);
    border: 1px solid color(grey-nobel);
    border-radius: 50%;
    cursor: pointer;
    transition: 0.3s ease;

    &:hover:not(.swiper-button-disabled) {
      color: color(black-dark);
      background-color: color(grey-concrete);
      border-color: color(grey-concrete);
    }

    &--type--last {
      transform: rotate(180deg);
    }

    &.swiper-button-disabled {
      color: color(grey-whisper);
      border-color: color(grey-whisper);
      cursor: not-allowed;
    }
  }

  &__slide {
    cursor: pointer;
  }

  .swiper-slide {
    display: flex;
    height: auto;
  }
}
</style>
