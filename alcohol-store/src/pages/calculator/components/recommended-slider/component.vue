<template>
  <div :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">{{ title }}</p>
      <div :class="b('description')">
        <div :class="b('row')">
          <p :class="b('row-text')">{{ recommendedCapacity }} —</p>
          <p :class="b('bold')">{{ capacity }}</p>
        </div>
        <div :class="b('row')">
          <p :class="b('row-text')">{{ countBottles }} —</p>
          <p :class="b('bold')">{{ count }} шт</p>
        </div>
        <div :class="b('row')">
          <p :class="b('row-text')">{{ budget }} —</p>
          <p :class="b('bold')">от {{ priceFrom }} ₽ до {{ priceTo }} ₽</p>
        </div>
      </div>
    </div>

    <ProductsBlock :id="id + 1" name="" :products="products" />
  </div>
</template>

<script setup lang="ts">
import { ProductsBlock } from '~/features//products-block';
import type { Product } from '~/features/model';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  id: number;
  title: string;
  recommendedCapacity: string;
  capacity: string;
  countBottles: string;
  count: string;
  budget: string;
  priceFrom: string;
  priceTo: string;
  products: Product[];
}>();

const { b } = useStyle('calculator-recommended-slider');
</script>

<style scoped lang="scss">
$block: 'calculator-recommended-slider';

.#{$block} {
  &__head {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 16px 20px;
    border-radius: 16px;
    background-color: color(ghost-lavender);

    @include small-desktop {
      padding: 20px 24px;
      flex-direction: row;
      justify-content: space-between;
      gap: 0;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__row-text,
  &__bold {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__bold {
    color: color(graphite);
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-weight: 600;
      line-height: 140%;
    }
  }
}
</style>
