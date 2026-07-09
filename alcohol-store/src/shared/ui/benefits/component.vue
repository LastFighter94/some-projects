<template>
  <div :class="b()">
    <div v-for="(benefit, i) in list" :key="i" :class="b('item')">
      <component :is="benefit.svgComponent" :class="b('icon')" />
      <div :class="b('content')">
        <p :class="b('title')">{{ benefit.title }}</p>
        <p :class="b('text')">
          {{ benefit.text }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import type { BenefitItemData } from './model.ts';

defineProps<{ list: BenefitItemData[] }>();

const { b } = useStyle('ui-benefits');
</script>

<style scoped lang="scss">
$block: ui-benefits;

.#{$block} {
  display: grid;
  gap: 14px;
  padding: 20px;
  background-color: color(light-grey);
  border-radius: 12px;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    background-color: color(white);
    padding: 0;
    border-radius: 0;
  }

  @include desktop {
    grid-template-columns: repeat(4, 1fr);
  }

  &__item {
    display: flex;
    column-gap: 12px;
    border-radius: 16px;
    background-color: color(light-grey);

    @include tablet {
      flex-direction: column;
      row-gap: 16px;
      padding: 24px;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 4px;

    @include tablet {
      gap: 6px;
    }
  }

  &__icon {
    flex-shrink: 0;
    color: color(grey-tab);
    width: 32px;
    height: 32px;

    @include tablet {
      width: 50px;
      height: 50px;
    }
  }

  &__title {
    @include font(h5);
  }

  &__text {
    color: color(dark-grey);

    @include font(body);
  }
}
</style>
