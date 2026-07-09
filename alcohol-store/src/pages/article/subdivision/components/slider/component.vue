<template>
  <div :class="b()">
    <client-only>
      <swiper
        ref="swiperRef"
        :modules="swiperModules"
        :slides-per-view="1"
        :space-between="8"
        :navigation="navigationOptions"
        :auto-height="true"
        :autoplay="{ delay: 4000, disableOnInteraction: false }"
        :class="b('swiper')"
        @swiper="onSwiper"
        @slide-change="onSlideChange"
        @init="onInit"
      >
        <swiper-slide v-for="item in gallery" :key="item.id">
          <div :class="b('current-image-block')">
            <img :class="b('main-image')" :src="item.imageUrl" alt="" />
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
        v-show="currentSlideIndex !== gallery.length - 1"
        :class="`custom-swiper-button-next-${id} custom-swiper-absolute-next`"
        :icon="'bigArrowRight'"
      />
    </client-only>

    <div :class="b('gallery')">
      <img
        v-for="(item, index) in gallery"
        :key="item.id"
        :class="
          b('gallery-image', { 'is-active': index === currentSlideIndex })
        "
        :src="item.imageUrl"
        alt=""
        @click="onThumbClick(index)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Swiper as SwiperInstance } from 'swiper';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { useStyle } from '~/shared/lib/style';
import { useSwiper } from '~/features/composables/useSwiper.ts';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model';

interface IGalleryData {
  id: number;
  imageUrl: string;
}

const props = defineProps<{
  gallery: IGalleryData[];
  autoplay?: boolean;
  autoplayDelay?: number;
  id: number;
}>();

const swiperInst = ref<SwiperInstance | null>(null);

function onSwiper(instance: SwiperInstance) {
  swiperInst.value = instance;
}

const {
  swiperRef,
  currentSlideIndex,
  onSlideChange,
  onInit,
  modules: swiperModules,
  navigationOptions,
} = useSwiper(props, {
  totalSlides: props.gallery.length,
  slidesPerBreakpoint: {
    little: 1,
    medium: 3,
    big: 4,
  },
  slidesPerView: 1,
});

const onThumbClick = (index: number) => {
  swiperInst.value?.slideTo(index);
};

const { b } = useStyle('subdivision-slider');
</script>

<style scoped lang="scss">
$block: 'subdivision-slider';

.#{$block} {
  position: relative;
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  @include small-desktop {
    margin-top: 50px;
    gap: 12px;
  }

  &__current-image-block {
    max-width: 343px;
    height: 200px;
    cursor: pointer;

    &:active {
      cursor: grabbing;
    }

    @include small-desktop {
      max-width: 805px;
      height: 460px;
    }
  }

  &__main-image {
    width: 100%;
    height: 100%;
  }

  &__gallery {
    display: flex;
    gap: 4px;

    @include small-desktop {
      gap: 7.5px;
    }
  }

  &__gallery-image {
    width: 66px;
    height: 66px;
    border-radius: 16px;
    border: 1px solid color(grey-line);
    cursor: pointer;

    @include small-desktop {
      width: 155px;
      height: 90px;
    }

    &--is-active {
      border: 1px solid color(amethyst-purple);
    }
  }

  :deep(.swiper-wrapper) {
    max-width: 343px;
    border-radius: 16px;

    @include small-desktop {
      max-width: 805px;
    }
  }

  .custom-swiper-absolute-prev,
  .custom-swiper-absolute-next {
    display: none;

    @include small-desktop {
      display: inherit;
      top: 40%;
      transform: translate(-50%, -50%);
      z-index: 31;
    }
  }

  .custom-swiper-absolute-next {
    right: -6.5%;
  }
}
</style>
