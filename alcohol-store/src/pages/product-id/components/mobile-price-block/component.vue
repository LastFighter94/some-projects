<template>
  <div :class="b()">
    <template v-if="count > 0">
      <ButtonCount
        v-model="count"
        :class="b('counter')"
        :min="0"
        :max="10"
        @increase="onIncrease"
        @decrease="onDecrease"
      />
      <UiButton
        :class="b('button-with-counter')"
        name="В корзине"
        :size="BtnSizes.VerySlim"
      />
    </template>
    <template v-else>
      <p v-if="productStore.getProductData?.prices" :class="b('price')">
        от {{ productStore.getProductData?.prices[0]?.price ?? 0 }} ₽
      </p>
      <UiButton
        :class="b('button')"
        :size="BtnSizes.VerySlim"
        name="В корзину"
        @click="handleAddToCart"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';
import { useProductStore } from '~/entities/product/store';
import { useCartStore } from '~/entities/cart/store';
import { OrderItemType } from '~/entities/checkout/model/server-model';

const productStore = useProductStore();
const cartStore = useCartStore();

const count = computed(() => {
  const productId = productStore.getProductData?.id?.toString();
  if (!productId) return 0;
  const item = cartStore.getItemById(productId);
  return item?.quantity || 0;
});

function handleAddToCart() {
  const productId = productStore.getProductData?.id?.toString();
  if (productId) {
    cartStore.changeCount(productId, 1, OrderItemType.PRODUCT);
  }
}

function onIncrease() {
  const productId = productStore.getProductData?.id?.toString();
  if (productId) {
    cartStore.changeCount(productId, 1, OrderItemType.PRODUCT);
  }
}

function onDecrease() {
  const productId = productStore.getProductData?.id?.toString();
  if (productId) {
    cartStore.changeCount(productId, -1, OrderItemType.PRODUCT);
  }
}

const { b } = useStyle('mobile-price-block');
</script>

<style scoped lang="scss">
$block: 'mobile-price-block';

.#{$block} {
  padding: 8px 16px;
  position: fixed;
  bottom: 53px;
  left: 0;
  z-index: 1000;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: color(white);

  @include small-desktop {
    display: none;
  }

  &__price {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;
  }

  &__counter {
    min-width: 167.5px;
    height: 40px;
  }

  &__button-with-counter {
    min-width: 167.5px;
    height: 40px;
  }
}
</style>
