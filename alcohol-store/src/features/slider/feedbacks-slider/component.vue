<template>
  <div :class="b()">
    <div :class="b('slides')">
      <swiper
        ref="swiperRef"
        :modules="modules"
        :slides-per-view="slidesPerView"
        :slides-per-group="slidesPerGroup"
        :pagination="paginationOptions"
        :class="b('swiper')"
        :autoplay="{ delay: 10000, disableOnInteraction: false }"
        :auto-height="false"
        @slide-change="onSlideChange"
        @init="onInit"
      >
        <swiper-slide v-for="(feedback, index) in feedbackData" :key="index">
          <FeedbackItem :feedback-data="feedback" />
        </swiper-slide>
      </swiper>
      <ButtonCircle
        v-show="currentSlideIndex !== 0 && isButtonCircle"
        :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-prev`"
        :icon="'bigArrowRight'"
        :rotate-degree="RotateDegrees.Deg180"
      />
      <ButtonCircle
        v-show="
          ((currentSlideIndex === 0 && !isLastSlide) || !isLastSlide) &&
          isButtonCircle
        "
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
import { FeedbackItem } from '~/features/feedback-item';
import { type IFeedbackData } from '~/features/feedback-item/model';
import { useSwiper } from '~/features/composables/useSwiper.ts';

const props = withDefaults(
  defineProps<{
    id: number;
    isButtonCircle?: boolean;
    feedbackData?: IFeedbackData[];
  }>(),
  { isButtonCircle: true, feedbackData: undefined },
);

const {
  swiperRef,
  currentSlideIndex,
  slidesPerView,
  slidesPerGroup,
  onSlideChange,
  isLastSlide,
  onInit,
  modules,
  paginationOptions,
} = useSwiper(props, {
  totalSlides: props.feedbackData!.length,
  slidesPerBreakpoint: {
    little: 1,
    medium: 2,
    big: 3,
  },
  slidesPerView: 3,
});

const { b } = useStyle('home-feedbacks-slider');
</script>

<style scoped lang="scss">
$block: 'home-feedbacks-slider';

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
    }
  }

  &__pagination-wrapper {
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
  }
}
</style>
