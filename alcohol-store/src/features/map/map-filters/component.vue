<template>
  <div :class="b()">
    <div :class="b('filters')">
      <div
        :class="b('filters-item', { active: isTakeToday })"
        @click="updateIsTakeToday"
      >
        Забрать сегодня
      </div>

      <div
        :class="b('filters-item', { active: isTakeLater })"
        @click="updateIisTakeLater"
      >
        Забрать позже
      </div>

      <div
        :class="b('filters-item', { active: isAllInStock })"
        @click="updateIsAllInStock"
      >
        Все в наличии
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { CheckoutMapFiltersEvents } from '~/features/map/map-filters/model';

const emit = defineEmits(Object.values(CheckoutMapFiltersEvents));

const props = defineProps({
  isTakeToday: {
    type: Boolean,
    default: false,
  },
  isTakeLater: {
    type: Boolean,
    default: false,
  },
  isAllInStock: {
    type: Boolean,
    default: false,
  },
});

function updateIsTakeToday() {
  emit(CheckoutMapFiltersEvents.updateIsTakeToday, !props.isTakeToday);
}

function updateIisTakeLater() {
  emit(CheckoutMapFiltersEvents.updateIisTakeLater, !props.isTakeLater);
}

function updateIsAllInStock() {
  emit(CheckoutMapFiltersEvents.updateIsAllInStock, !props.isAllInStock);
}

const { b } = useStyle('checkout-map-filters');
</script>

<style scoped lang="scss">
$block: 'checkout-map-filters';

.#{$block} {
  &__filters {
    display: flex;
    gap: 8px;
  }

  &__filters-item {
    padding: 8px 12px;
    border-radius: 8px;
    background: color(white);
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    cursor: pointer;
    transition: all 0.2s ease;

    &--active {
      background: color(amethyst-purple);
      color: color(white);
    }
  }
}
</style>
