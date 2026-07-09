<template>
  <div :class="b()">
    <Poster :chips="chips" :recipe="recipe" :poster="poster" :bonus="bonus" />
    <Body :title="title" :list="list" :delivery-type="deliveryType" />
    <Footer
      :price-cheaper="priceCheaper"
      :is-quick-purchase-allowed="isQuickPurchaseAllowed"
      :discount-percent="discountPercent"
      :discounted-price="discountedPrice"
      :price="price"
      :price-type="priceType"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardTileProps } from '../model.ts';
import Poster from './components/poster.vue';
import Body from './components/body.vue';
import Footer from './components/footer.vue';

const { b } = useStyle('product-card-tile');

defineProps<ProductCardTileProps>();
</script>

<style scoped lang="scss">
$block: 'product-card-tile';

.#{$block} {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 36px 16px 24px;
  max-width: 292px;

  &__item {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  &__label {
    color: color(grey-dim);
  }
  &__footer-dark {
    position: relative;

    &--theme--gz {
      padding-left: 8px;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        margin: auto;
        width: 3px;
        height: 3px;
        border-radius: 50%;
      }
    }

    &::before {
      background-color: color(mine-shaft);
    }
  }
}
</style>
