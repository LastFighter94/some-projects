<template>
  <div v-if="product" :class="b(true)">
    <div :class="b('top')">
      <ProductImage :poster="product.poster" :size="ProductImageSizes.S" />
      <div v-if="bonuses" :class="b('price')">
        <UiIcon
          :class="b('price-icon')"
          width="24"
          height="24"
          :name="IconName.RUBB_WHITE"
        />
        <p :class="b('price-text')">{{ bonuses }}</p>
      </div>
    </div>
    <p :class="b('warning')">
      {{ $t('product.photoWarning') }}
    </p>
    <div :class="b('info')">
      <p :class="b('info-title')">{{ product.title }}</p>
      <p v-if="attribute && attribute.manufacturer" :class="b('info-country')">
        {{ attribute.manufacturer }},
        <template v-if="attribute.country">
          {{ attribute.country }}
        </template>
      </p>
      <p
        v-if="attribute && attribute.activeSubstance"
        :class="b('info-country')"
      >
        <NuxtLink
          v-if="attribute.activeSubstance?.link"
          :class="b('link')"
          :to="attribute.activeSubstance.link"
        >
          {{ attribute.activeSubstance.value }}
        </NuxtLink>
        <template v-else-if="attribute.activeSubstance?.value">
          {{ attribute.activeSubstance.value }}
        </template>
      </p>
    </div>
    <div :class="b('bottom')">
      <p
        v-if="customerPrice && customerPrice.priceNoDiscount && hasDiscount"
        :class="b('bottom-old-price')"
      >
        {{ formatCurrency(customerPrice.priceNoDiscount) }}
      </p>
      <p
        v-if="product.price"
        :class="b('bottom-new-price', { discount: hasDiscount })"
      >
        {{ formatCurrency(product.price.price) }}
      </p>
      <ProductDetailedCounter
        v-if="count"
        :count="count"
        :is-loading="isLoading"
        :class="b('bottom-button')"
        medium
        @add="add"
        @remove="remove"
      />
      <FormButton
        v-else
        :size="ButtonSize.LARGE"
        :is-loading="isLoading"
        :class="b('bottom-button')"
        @click="add"
      >
        {{ $t('addToBasket.quickButton') }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { ShortProductCard } from '@/pages/product-id/model';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import { formatCurrency } from '@/shared/lib/formatter';
import {
  ProductAttributeId,
  ProductExpirationDateType,
} from '@/entities/product';
import { ProductDetailedCounter } from '@/features/product/detailed-counter';
import { useCartStore } from '@/entities/cart';
import { OrderItemType } from '@/entities/checkout';

const props = defineProps({
  product: {
    type: Object as PropType<ShortProductCard>,
    required: true,
  },
  bonuses: {
    type: Number,
    default: 0,
  },
});
const { product } = props;
const productPrice = product?.price;

const { b } = useStyle('product-description-right');

const cartStore = useCartStore();

const { count, isLoading, add, remove } = cartStore.useButtons({
  id: product.id,
  itemType: OrderItemType.PRODUCT,
});

const customerPrice = computed(() =>
  productPrice && productPrice.type === ProductExpirationDateType.CUSTOMER
    ? productPrice
    : null,
);
const hasDiscount = computed(
  () =>
    !!(
      customerPrice.value &&
      customerPrice.value?.priceNoDiscount &&
      customerPrice.value?.priceNoDiscount !== customerPrice.value?.price
    ),
);
const attribute = computed(() => {
  const attributes = props.product?.attributes;

  if (!attributes) return null;

  const manufacturer = attributes[ProductAttributeId.MANUFACTURER];
  const country = attributes[ProductAttributeId.MANUFACTURER_COUNTRY];
  const activeSubstance = attributes[ProductAttributeId.ACTIVE_SUBSTANCE];

  return {
    manufacturer: manufacturer?.value,
    country: country?.value,
    activeSubstance,
  };
});
</script>

<style scoped lang="scss">
$block: product-description-right;

.#{$block} {
  display: none;

  @include desktop {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 24px 32px;
    border-radius: 16px;
    background: color(white-light);
    height: max-content;
    max-width: 362px;
  }

  @include over-desktop {
    padding: 24px 72px;
  }

  &__top {
    position: relative;
    max-width: 152px;
    width: 100%;
    height: 150px;
    max-height: 152px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__price {
    display: flex;
    align-items: center;
    padding: 2px 4px 1px 2px;
    border-radius: 2px;
    column-gap: 2px;
    background-color: color(raiden-blue);
    width: max-content;
    position: absolute;
    right: -16px;
    bottom: 2px;
  }

  &__price-icon {
    color: color(white-light);
  }

  &__price-text {
    color: color(white-light);
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
  }

  &__info {
    width: 218px;
  }

  &__info-title {
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    margin-bottom: 8px;
  }

  &__info-country {
    color: color(grey-dim);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__bottom {
    margin-top: 8px;
    width: 100%;
  }

  &__bottom-old-price {
    color: color(grey-dim);
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    text-decoration-color: color(secondar);
    text-decoration: line-through;
  }

  &__bottom-new-price {
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;

    &--discount {
      color: color(secondary);
    }
  }

  &__bottom-button {
    margin-top: 16px;
  }

  &__warning {
    @include fontCapture;
    color: color(grey-dim);
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
}
</style>
