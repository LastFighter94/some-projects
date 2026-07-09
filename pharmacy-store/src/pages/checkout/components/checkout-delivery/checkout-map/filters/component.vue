<template>
  <div :class="b(true)">
    <div :class="b('filters')">
      <div
        :class="b('filters-item', { active: isAllProductsInPharmacy })"
        @click="updateIsAllProductsInPharmacy"
      >
        Все товары в одной аптеке
      </div>
      <div
        :class="b('filters-item', { active: isTakeToday })"
        @click="updateIsTakeToday"
      >
        Забрать сегодня
      </div>
      <div
        :class="b('filters-item', { active: isPharmacyOpened })"
        @click="updateIsPharmacyOpened"
      >
        Аптека работает сейчас
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { CheckoutMapFiltersEvents } from '@/pages/checkout/components/checkout-delivery/checkout-map/filters/model.ts';

const emit = defineEmits(Object.values(CheckoutMapFiltersEvents));

const props = defineProps({
  isTakeToday: {
    type: Boolean,
    default: false,
  },
  isAllProductsInPharmacy: {
    type: Boolean,
    default: false,
  },
  isPharmacyOpened: {
    type: Boolean,
    default: false,
  },
});

function updateIsTakeToday() {
  emit(CheckoutMapFiltersEvents.updateIsTakeToday, !props.isTakeToday);
}

function updateIsAllProductsInPharmacy() {
  emit(
    CheckoutMapFiltersEvents.updateIsAllProductsInPharmacy,
    !props.isAllProductsInPharmacy,
  );
}

function updateIsPharmacyOpened() {
  emit(
    CheckoutMapFiltersEvents.updateIsPharmacyOpened,
    !props.isPharmacyOpened,
  );
}

const { b } = useStyle('checkout-map-filters');
</script>

<style scoped lang="scss">
$block: 'checkout-map-filters';

.#{$block} {
  &__filters {
    position: absolute;
    display: flex;
    gap: 8px;
    top: 5px;
    left: 16px;
    z-index: 2;
    @include small-desktop {
      top: 24px;
      left: 40px;
      gap: 10px;
    }
  }

  &__filters-item {
    background-color: color(white-light);
    border-radius: 4px;
    padding: 12px 16px;
    box-shadow: 4px 4px 9px 0 rgba(0, 0, 0, 0.1);
    @include fontCapture();
    user-select: none;
    font-size: 13px;

    @include tablet {
      font-size: 14px;
    }

    @include hover {
      background-color: color(grey-concrete);
    }

    &--active {
      background-color: color(primary);
      color: color(white-light);

      @include hover {
        background-color: color(primary-hover);
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
