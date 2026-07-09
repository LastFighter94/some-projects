<template>
  <div :class="b()">
    <BuyCheaper
      v-if="priceCheaper"
      :class="b('cheaper')"
      :is-line="true"
      :amount="priceCheaper"
    />
    <UiPrice
      :class="b('price')"
      :label="$t('product.card.price')"
      :price="price"
      :discount-price="discountedPrice"
    >
      <ProductChip
        v-if="discountPercent"
        :label="percent"
        :type="ProductChipType.DISCOUNT"
      />
    </UiPrice>
    <AddToBasket
      :is-quick-purchase-allowed="isQuickPurchaseAllowed"
      :class="b('basket')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import {
  ProductCardFooterProps,
  ProductCardDefaultThemeGzProps,
} from '../../model.ts';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { AddToBasket } from '@/features/product/add-to-basket';
import { UiPrice } from '@/shared/ui/price';
import { BuyCheaper } from '@/features/product/buy-cheaper';

const { b } = useStyle('product-card-footer');

const props = defineProps<
  Omit<ProductCardFooterProps, 'label'> &
    Pick<ProductCardDefaultThemeGzProps, 'priceCheaper'>
>();

const percent = computed(() =>
  props.discountPercent ? `-${props.discountPercent}%` : '',
);
</script>

<style scoped lang="scss">
.product-card-footer {
  &__cheaper {
    margin-bottom: 8px;
  }
  &__price {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  &__basket {
    margin-top: 12px;
  }
}
</style>
