<template>
  <div :class="b({ desktop: !!isDesktop }, true)">
    <FavoriteButton
      :url="url"
      :data-for-analytics="dataForAnalytics"
      :class="b('favorite', true)"
    />

    <ClientOnly>
      <AiSummary
        v-if="aiSummary"
        :id="id"
        :title="title"
        :ai-summary="aiSummary"
        :price="price"
        :discount-price="discountedPrice"
        :discount-percent="String(discountPercent)"
        :percent="percent"
        :price-type="priceType"
        :data-for-analytics="dataForAnalytics"
        :has-in-stock="hasInStock"
        :ship-to-stores-count="shipToStoresCount"
        :pickup-stores-count="pickupStoresCount"
        :with-receipt="withReceipt"
        :item-type="itemType"
        :hidden-title="!isDefaultTheme"
        :class="b('ai-summary', { 'is-grid': !!isGrid }, true)"
      />
    </ClientOnly>

    <slot name="gz" />
    <!-- нет цены и остатков -->
    <ProductOutOfStock
      v-if="isOutOfStock"
      :class="b('out-of-stock-block')"
      :product-article="extId"
      :is-small-button="true"
    />
    <!-- Есть остатки и цена -->
    <template v-else>
      <UiPrice
        :class="b('price', true)"
        :label="label"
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
        v-if="
          price &&
          hasInStock &&
          priceType === ProductExpirationDateType.CUSTOMER
        "
        :id="id"
        :price="price"
        :price-type="priceType"
        :item-type="itemType"
        :is-quick-purchase-allowed="isQuickPurchaseAllowed"
        :data-for-analytics="dataForAnalytics"
        :class="b('basket', true)"
        full
      />
      <FormButton
        v-else-if="price && hasInStock"
        :class="b('button')"
        @click="openProductClicked"
      >
        Купить в 1 клик
      </FormButton>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue';
import { navigateTo, useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardFooterProps } from '../../model.ts';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { AddToBasket } from '@/features/product/add-to-basket';
import { UiPrice } from '@/shared/ui/price';
import { FavoriteButton } from '@/features/product/favorite-button';
import { FormButton } from '@/shared/ui/form/button';
import { ProductExpirationDateType } from '@/entities/product';
import { ProductOutOfStock } from '@/features/product/out-of-stock';

const AiSummary = defineAsyncComponent(
  () => import('@/features/product/ai-summary/component.vue'),
);

const { b } = useStyle('product-card-footer');

const props = defineProps<ProductCardFooterProps>();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const percent = computed(() =>
  props.discountPercent ? `-${props.discountPercent}%` : '',
);

const url = computed(() => {
  return props.url?.params?.id as string;
});

const isOutOfStock = computed(() => {
  return !props.price && !props.hasInStock;
});

function openProductClicked() {
  navigateTo(props.link);
}
</script>

<style scoped lang="scss">
@import '../desktop';

$block: 'product-card-footer';

.#{$block} {
  &--desktop {
    @include small-desktop {
      @include desktop-footer('product-card-footer');
    }
  }

  &--theme--366 {
    display: block;
    grid-template-columns: 1fr minmax(80px, 15%);
    column-gap: 24px;
    grid-column: span 3 / span 3;

    @include small-desktop {
      display: grid;
    }
  }

  &--theme--gz {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    flex-grow: 1;
  }

  &__favorite {
    &--theme--366 {
      position: absolute;
      top: 20px;
      right: 16px;
      justify-content: normal;
    }
    &--theme--gz {
      position: absolute;
      top: 35px;
      right: 16px;
    }
  }

  &__ai-summary {
    &--theme--366 {
      position: absolute;
      top: 50px;
      right: 18px;

      @include small-desktop {
        position: relative;
        top: auto;
        right: auto;
        margin-top: 8px;
      }
    }

    &--theme--gz {
      position: absolute;
      top: 68px;
      right: 16px;

      @include tablet {
        top: 35px;
        right: 0;
      }
    }

    &--is-grid {
      top: 68px;
      right: 16px;
    }
  }

  &__price {
    &--theme--366 {
      grid-column: 2;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    &--theme--gz {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 6px;
    }
  }

  &__basket {
    &--theme--366 {
      grid-column: 2;
      margin-top: 16px;
    }

    &--theme--gz {
      margin-top: 12px;
      flex-direction: row;
      flex-wrap: wrap;

      @include tablet {
        display: flex;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__button {
      margin-top: 6px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__button {
      width: 100%;
      white-space: nowrap;
      margin-top: 10px;
      grid-column: 2;
    }
  }
}
</style>
