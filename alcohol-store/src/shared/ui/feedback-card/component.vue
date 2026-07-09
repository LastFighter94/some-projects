<template>
  <div :class="b(true, { withBorderBottom: props.withBorderBottom })">
    <div :class="b('header', { noSpaceBetween: props.noSpaceBetween })">
      <span :class="b('client-name')">Ефремов Иван</span>
      <span :class="b('feedback-date')"> 15 апреля 2024 </span>
    </div>

    <div :class="b('rating')">
      <div>
        <SvgIcon v-for="n in count" :key="n" name="star20" />
      </div>
      <div>{{ count }}/5</div>
    </div>

    <div :class="b('text')">
      Магазин предлагает огромный выбор алкоголя — от известных брендов до
      редких напитков. Качество продукции всегда на высоте, а персонал всегда
      рад помочь с выбором. Очень удобно, что можно заказать алкоголь с
      доставкой.
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

const count = ref(5);

const props = defineProps<{
  withBorderBottom?: boolean;
  noSpaceBetween?: boolean;
}>();

const { b } = useStyle('feedback-card');
</script>

<style scoped lang="scss">
$block: 'feedback-card';

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;

  &--withBorderBottom {
    border-bottom: 1px solid color('grey-line');
    padding-bottom: 16px;
  }

  &__header {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    &--noSpaceBetween {
      justify-content: start;
      gap: 8px;
    }
  }

  &__client-name {
    font-family: Manrope, serif;
    font-size: 18px;
    font-style: normal;
    color: color('text-pr');
    font-weight: 600;
    line-height: 140%; /* 25.2px */
  }

  &__feedback-date {
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    color: color('dark-grey');
  }

  &__rating {
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    align-self: stretch;
  }

  &__text {
    color: color('dark-grey');
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
  }
}
</style>
