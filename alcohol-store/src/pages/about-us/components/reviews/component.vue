<template>
  <div :class="b()">
    <p :class="b('title')">Более 100 000 довольных покупателей</p>
    <div :class="b('wrapper')">
      <div :class="b('slider-mobile')">
        <FeedbacksSlider
          :id="1"
          :is-button-circle="false"
          :feedback-data="aboutUsFeedbackData"
        />
      </div>
    </div>
    <div :class="b('desktop-grid')">
      <FeedbackItem
        v-for="(item, index) in aboutUsFeedbackData"
        :key="index"
        :class="b('grid-item')"
        :feedback-data="item"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { FeedbackItem } from '~/features/feedback-item';
import { FeedbacksSlider } from '~/features/slider/feedbacks-slider';
import { aboutUsFeedbackData } from '~/pages/about-us/components/reviews/model';

import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-reviews');
</script>

<style scoped lang="scss">
$block: 'about-us-reviews';

.#{$block} {
  margin-top: 40px;

  @include small-desktop {
    margin-top: 80px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      text-align: center;
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__wrapper {
    margin-top: 24px;

    @include small-desktop {
      margin-top: 28px;
    }
  }

  &__slider-mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__desktop-grid {
    display: none;

    @include small-desktop {
      margin-top: 98px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 1fr);
      grid-column-gap: 0px;
      grid-row-gap: 0px;
      grid-gap: 20px;
    }
  }

  &__grid-item:nth-of-type(2),
  &__grid-item:nth-of-type(5) {
    margin-top: -70px;
  }
}
</style>
