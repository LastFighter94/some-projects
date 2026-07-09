<template>
  <div :class="b()">
    <div
      v-for="option in options"
      :key="option.value"
      :class="[b('option'), { active: modelValue === option.value }]"
    >
      <span
        :class="[b('title'), { 'title-active': modelValue === option.value }]"
      >
        {{ option.label }}
      </span>
      <span
        :class="[
          b('subtitle'),
          { 'subtitle-active': modelValue === option.value },
        ]"
      >
        {{ option.subLabel }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { IStockStatusToggle } from '~/features/checkout/checkout-stock-status-toggle/model';

defineProps<{
  modelValue: string;
  options: IStockStatusToggle[];
}>();

defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const { b } = useStyle('ui-stock-status-toggle');
</script>

<style scoped lang="scss">
$block: 'ui-stock-status-toggle';

.#{$block} {
  display: flex;
  gap: 29px;

  &__option {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-width: 240px;
    padding: 7px 24px;
    border-radius: 12px;
    background-color: color(white-tab);
    gap: 2px;

    @include small-desktop {
      padding: 13px 24px;
      gap: 4px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      font-weight: 700;
    }
  }

  &__subtitle {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
    }
  }
}

.active {
  background-color: color(grey-tab);
}

.title-active,
.subtitle-active {
  color: color(white);
}
</style>
