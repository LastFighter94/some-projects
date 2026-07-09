<template>
  <div :class="b()">
    <SliderWrapper :name="name">
      <FeedbacksSlider :id="id" :feedback-data="mockFeedbacks" />
    </SliderWrapper>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SliderWrapper } from '~/features/slider/slider-wrapper';
import { FeedbacksSlider } from '~/features/slider/feedbacks-slider';
import { mockFeedbacks } from '~/pages/home/components/feedback-block/model';

const { b } = useStyle('feedback-block');

defineProps<{
  name: string;
  id: number;
}>();
</script>

<style lang="scss">
$block: 'feedback-block';

.#{$block} {
}
</style>
