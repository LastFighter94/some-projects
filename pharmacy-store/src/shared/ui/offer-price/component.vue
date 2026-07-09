<template>
  <div
    :class="b('', { selected: isSelected }, true)"
    class="analytic-offer-price"
  >
    <UiPrice class="analytic-offer-price" label="Цена" :price="offer.price" />
    <div class="analytic-offer-price" :class="b('row')">
      Годен {{ offer.shelfLife }}
    </div>
    <div class="analytic-offer-price" :class="b('row')">
      В {{ offer.storesQty }}
      {{
        declensionOfNum(Number(offer.storesQty), [
          'аптеке',
          'аптеках',
          'аптеках',
        ])
      }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiPrice } from '@/shared/ui/price';
import { ProductOffer } from '@/pages/product-id/model';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';

defineProps<{ offer: ProductOffer; isSelected: boolean }>();

const { b } = useStyle('ui-offer-price');
</script>

<style lang="scss" scoped>
$block: ui-offer-price;
.#{$block} {
  min-width: 121px;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: border-color 0.3s;

  @include small-desktop {
    min-width: 156px;
  }

  &--selected {
    &.#{$block}--theme--366 {
      border-color: color(raiden-blue);
      color: color(primary);
    }

    &.#{$block}--theme--gz {
      border-color: color(primary);
    }
  }

  &__row {
    font-size: 12px;
    line-height: 16px;
    color: color(grey-nobel);
  }
}

.#{$block}--theme--366 {
  border: 1px solid #ccc;
  &.#{$block} {
    @include small-desktop {
      min-width: 132px;
    }
  }
}

.#{$block}--theme--gz {
  border: 2px solid #ccc;
}
</style>
