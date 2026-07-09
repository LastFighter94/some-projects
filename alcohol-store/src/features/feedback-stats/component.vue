<template>
  <div :class="b()">
    <div :class="b('rating')">
      <div :class="b('stars')">
        <SvgIcon
          v-for="(val, index) in maxRating"
          :key="index"
          name="star20"
          width="20"
          height="20"
          :class="[b('icon-star'), { [b('icon-star--active')]: val <= rating }]"
        />
      </div>
      <p :class="b('rating-value')">4/5</p>
    </div>
    <p :class="b('text')">По оценке 150 покупателей</p>

    <div :class="b('rectangle')">
      <div
        v-for="item in rectangle"
        :key="item.value"
        :class="b('rectangle-left')"
      >
        <p :class="b('rectangle-text')">{{ item.value }}</p>
        <SvgIcon :class="b('star-icon')" name="star20" />
        <div :class="b('percentage')">
          <div :style="{ width: `${item.percent}%` }" :class="b('hidden')" />
        </div>
        <p :class="b('rectangle-text')">{{ item.count }}</p>
      </div>

      <UiButton
        :class="b('button')"
        name="Оставить отзыв"
        :size="BtnSizes.Expends"
        @click="makeFeedback"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';

const { b } = useStyle('feedback-stats');

// defineProps<{
//   id: number;
// }>();

const emits = defineEmits(['makeFeedback']);

const makeFeedback = () => {
  emits('makeFeedback');
};

const rectangle = [
  { value: 5, count: 15, percent: 70 },
  { value: 4, count: 8, percent: 55 },
  { value: 3, count: 4, percent: 40 },
  { value: 2, count: 2, percent: 25 },
  { value: 1, count: 1, percent: 20 },
];

const maxRating = 5;
const rating = 4;
</script>

<style lang="scss">
$block: 'feedback-stats';

.#{$block} {
  width: 100%;
  background: color(light-grey);
  padding: 20px;
  border-radius: 20px;
  height: max-content;

  @include tablet {
    max-width: 440px;
    padding: 24px;
    margin-top: unset;
  }

  &__rating {
    display: flex;
    justify-content: space-between;
    width: 100%;
    gap: 12px;
  }

  &__rating-value {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
    }
  }

  &__stars {
    display: flex;
    justify-content: space-between;
    gap: 4px;
  }

  &__icon-star {
    color: color(low-violet);
  }
  &__icon-star--active {
    color: color(amethyst-purple);
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    margin-top: 7px;

    @include tablet {
      margin-top: 8px;
    }
  }

  &__rectangle {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;

    @include tablet {
      margin-top: 16px;
      gap: 8px;
    }
  }

  &__rectangle-text {
    margin-right: 1px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-right: 4px;
    }
  }

  &__star-icon {
    color: color(amethyst-purple);
  }

  &__rectangle-left {
    display: flex;
    align-items: center;
  }

  &__percentage {
    position: relative;
    min-width: 171px;
    height: 4px;
    background-color: color(whisper-gray);
    border-radius: 2px;
    width: 100%;
    margin: 0 12px;

    @include tablet {
      max-width: 367px;
      width: 100%;
    }
  }

  &__hidden {
    position: absolute;
    height: 4px;
    background-color: color(amethyst-purple);
    border-radius: 2px;
  }

  &__button {
    margin-top: 12px;

    @include tablet {
      margin-top: 16px;
    }
  }
}
</style>
