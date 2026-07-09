<template>
  <div :class="b(true, { secondary: footerSecondary })">
    <UiPrice
      :class="b('price', { 'price-secondary': footerSecondary })"
      :label="label"
      :price="price"
      :discount-price="discountedPrice"
      :price-class="b('price-line')"
      :price-value-class="
        b('price-line-value', {
          'checkout-recommended-price': !!isCheckoutRecommended,
        })
      "
      :is-checkout-recommended="isCheckoutRecommended"
    >
      <ProductChip
        v-if="discountPercent"
        :label="percent"
        :type="ProductChipType.DISCOUNT"
      />
    </UiPrice>
    <AddToBasket
      v-if="price"
      :id="id"
      :price="price"
      :price-type="priceType"
      :item-type="itemType"
      :is-quick-purchase-allowed="isQuickPurchaseAllowed"
      :data-for-analytics="dataForAnalytics"
      :class="b('basket')"
      :is-checkout-recommended="isCheckoutRecommended"
    />
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRuntimeConfig } from 'nuxt/app';
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardFooterProps } from '../../model.ts';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { AddToBasket } from '@/features/product/add-to-basket';
import { UiPrice } from '@/shared/ui/price';
import { routerName } from '@/router';

const route = useRoute();

const { b } = useStyle('product-card-footer');

const props = defineProps<ProductCardFooterProps>();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const footerSecondary = computed(() => {
  return route.name === routerName.INDEX && !isDefaultTheme;
});

const percent = computed(() =>
  props.discountPercent ? `-${props.discountPercent}%` : '',
);
</script>

<style scoped lang="scss">
$block: 'product-card-footer';

:global(.#{$block}--theme--366 .#{$block}__price-line) {
  order: 2;
}
:global(.#{$block}--theme--366 .#{$block}__price-line-value) {
  @include fontBoldRegular;
}

:global(.#{$block}__price-line-value--checkout-recommended-price) {
  font-size: 16px !important;
  font-weight: 500 !important;
  line-height: 16px !important;
  @include tablet {
    line-height: 24px !important;
  }
}
.#{$block} {
  display: flex;
  flex-direction: column;
  flex-grow: 1;

  &--secondary {
    justify-content: unset !important;
  }
}

.#{$block}--theme--366 {
  margin-top: 24px;
  justify-content: flex-end;

  .#{$block} {
    &__price {
      display: flex;
      flex-direction: column;

      .ui-price__price-line {
        order: 2;
      }

      .product-chip {
        display: none;
      }
    }
    &__basket {
      grid-column: 2;
      margin-top: 16px;
    }
  }
}
.#{$block}--theme--gz {
  justify-content: space-between;

  .#{$block} {
    &__price {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;

      &--price-secondary {
        flex-wrap: unset !important;
        gap: 0;
      }
    }
    &__basket {
      margin-top: 12px;
      flex-direction: row;
      flex-wrap: wrap;

      @include tablet {
        display: flex;
      }
      @include small-desktop {
        max-width: 145px;
      }
    }
  }
}
.#{$block}--theme--lot {
  .#{$block}__basket :deep(.form-button--style-type--filled) {
    background-color: color(primary-second);
  }
}
</style>
