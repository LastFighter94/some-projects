<template>
  <div :class="b()">
    <div :class="b('feedback-slide')">
      <div :class="b('feedback-slide-header')">
        <div>
          <span :class="b('feedback-slide-client-name')">{{
            feedbackData.username
          }}</span>

          <div :class="b('feedback-slide-rating')">
            <div>
              <SvgIcon v-for="n in feedbackData.rate" :key="n" name="star20" />
              <div :class="b('feedback-slide-rating', { grey: true })">
                <SvgIcon
                  v-for="n in 5 - feedbackData.rate"
                  :key="n"
                  name="star20"
                />
              </div>
            </div>
            <div>{{ feedbackData.rate }}/5</div>
          </div>
        </div>

        <div :class="b('feedback-slide-text')">
          {{ feedbackData.text }}
        </div>
      </div>

      <div :class="b('feedback-slide-bottom')">
        <span>{{ feedbackData.date }}</span>
        <span>{{ feedbackData.info }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type IFeedbackData } from '~/features/feedback-item/model';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  feedbackData: IFeedbackData;
}>();

const { b } = useStyle('feedback-item');
</script>

<style scoped lang="scss">
$block: 'feedback-item';

.#{$block} {
  &__feedback-slide {
    display: flex;
    height: 270px;
    padding: 24px;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    border-radius: 16px;
    background: color('light-grey');

    @include hover {
      background-color: color('lite-violet-low');
    }
  }

  &__feedback-slide-header {
    display: flex;
    flex-direction: column;
    font-family: Manrope, serif;

    > div:first-child {
      margin-bottom: 16px;
      display: flex;
      align-items: baseline;
      gap: 12px;
      align-self: stretch;
      justify-content: space-between;
    }
  }

  &__feedback-slide-client-name {
    font-size: 18px;
    font-style: normal;
    color: color('text-pr');
    font-weight: 600;
    line-height: 140%; /* 25.2px */
  }

  &__feedback-slide-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  &__feedback-slide-rating {
    display: flex;
    align-items: center;
    gap: 8px;
    align-self: stretch;

    > div {
      display: flex;
    }

    &--grey {
      color: grey;
    }
  }

  &__feedback-slide-bottom,
  &__feedback-slide-text {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    color: color('dark-grey');
  }
}
</style>
