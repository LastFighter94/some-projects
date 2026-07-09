<template>
  <div :class="b()">
    <div v-for="(step, i) in list" :key="i" :class="b('item')">
      <div :class="b('preview')">
        <div :class="[b('label'), `${b('label')}--${labelVariant}`]">
          Шаг&nbsp;{{ step.number }}
        </div>
        <img
          :src="step.img"
          :alt="step.title"
          draggable="false"
          :class="b('img')"
        />
      </div>
      <div :class="b('content')">
        <p :class="b('title')">{{ step.title }}</p>
        <p :class="b('text')">{{ step.text }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { type StepItemData, StepLabelColors } from './model.ts';

withDefaults(
  defineProps<{ list: StepItemData[]; labelVariant?: StepLabelColors }>(),
  {
    labelVariant: StepLabelColors.AmethystPurple,
  },
);

const { b } = useStyle('steps');
</script>

<style scoped lang="scss">
$block: steps;

.#{$block} {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @include small-tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include small-desktop {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  &__item {
    display: flex;
    flex-direction: column;
    row-gap: 10px;

    @include tablet {
      row-gap: 16px;
    }
  }

  &__preview {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
  }

  &__img {
    width: 100%;
    user-select: none;
  }

  &__label {
    position: absolute;
    padding: 4px 8px;
    border-radius: 17px;
  }

  &__label--amethyst-purple {
    top: 17px;
    left: 24px;
    background-color: color(amethyst-purple);
    color: color(white);

    @include font(bodySemiBold);
  }

  &__label--soft-amethyst {
    top: 16px;
    left: 16px;
    background-color: color(soft-amethyst);
    color: color(white);
    border-radius: 13px;

    @include fontMobileToDesktop(captureMed, bodySemiBold);

    @include tablet {
      top: 24px;
      left: 24px;
      border-radius: 17px;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    row-gap: 8px;
    padding: 0 12px;

    @include tablet {
      padding: 0 24px;
    }
  }

  &__title {
    @include font(h4);
  }

  &__text {
    color: color(dark-grey);

    @include font(bodyMed);
  }
}
</style>
