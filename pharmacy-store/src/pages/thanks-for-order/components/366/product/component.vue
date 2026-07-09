<template>
  <div
    v-if="order && order.product"
    :class="b(true, { secondary: secondaryView })"
  >
    <NuxtLink :to="routerPath.productId(order.product.url)">
      <ProductImage
        :poster="order.product.mainImage"
        :size="ProductImageSizes.XS"
        :class="b('product-img', { 'secondary-product-img': secondaryView })"
      />
    </NuxtLink>
    <div :class="b('content', { 'secondary-content': secondaryView })">
      <div :class="b('info', { 'secondary-info': secondaryView })">
        <NuxtLink
          :class="b('name')"
          :to="routerPath.productId(order.product.url)"
        >
          {{ order.product.name }}
        </NuxtLink>

        <template v-if="!secondaryView">
          <p :class="b('count')">
            {{ order.quantity }} {{ $t('common.count') }}.
          </p>
          <p :class="b('expiration')">{{ expirationDate }}</p>
        </template>
      </div>

      <div v-if="!secondaryView" :class="b('price')">
        <p :class="b('count-price')">
          {{ formatCurrency(order.price) }}/{{ $t('common.count') }}.
        </p>
        <div :class="b('price-line')">
          <UiDiscount :value="totalDiscount" :class="b('discount')" />
          <p :class="b('total-price')">{{ formatCurrency(totalAmount) }}</p>
        </div>
      </div>

      <div v-if="secondaryView" :class="b('price-secondary')">
        <span :class="b('total-price-secondary')">{{
          formatCurrency(totalAmount)
        }}</span>
        <span :class="b('count-price-secondary')">
          {{ order.quantity }} Х {{ formatCurrency(order.price) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { CheckoutOrderDetail } from '@/entities/checkout';
import { routerPath } from '@/router';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import { ProductExpirationDateForCheckout } from '@/entities/product';
import { formatCurrency } from '@/shared/lib/formatter';
import { UiDiscount } from '@/shared/ui/discount';

const props = defineProps({
  order: {
    type: Object as PropType<CheckoutOrderDetail>,
    default: () => {},
  },
  secondaryView: {
    type: Boolean,
    default: false,
  },
});

const totalAmount = computed<number>(
  () => props.order.price * props.order.quantity,
);
const totalDiscount = computed<number>(
  () => props.order.priceNoDiscount * props.order.quantity,
);
const expirationDate = computed(
  () => ProductExpirationDateForCheckout[props.order.priceType],
);

const { b } = useStyle('product');
</script>

<style scoped lang="scss">
$block: 'product';

.#{$block} {
  padding: 16px 0;
  display: flex;
  gap: 16px;
  border-bottom: 1px solid color(grey-whisper);

  &--secondary {
    border-bottom: none;
    border-top: 1px solid color(grey-whisper) !important;
  }

  &__content {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 9px;

    &--secondary-content {
      gap: 4px;
      @include tablet {
        flex-direction: row;
        justify-content: space-between;
      }
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 8px;

    &--secondary-info {
      gap: 4px;
    }
  }

  &__count {
    @include fontCapture();
    color: color(green-txt);
  }

  &__price {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__count-price {
    @include fontCapture(1);
    color: color(grey-dim);
  }

  &__total-price {
    @include fontBoldCapture(1);
  }

  &__price-secondary {
    display: flex;
    align-items: center;
    gap: 8px;

    @include tablet {
      flex-direction: column;
      gap: 0;
      justify-content: center;
    }
  }

  &__total-price-secondary {
    @include fontBoldRegular;
  }

  &__count-price-secondary {
    color: color(grey-nobel);
    @include fontCapture();
  }

  &__company {
    color: color(grey-dim);
    @include fontCapture();
  }

  &__name {
    @include fontCapture();
    color: color(main-shaft);
    text-decoration: none;
  }

  &__product-img {
    width: 64px;
    height: 64px;
  }

  &__expiration {
    @include fontCapture();
    color: color(grey-dim);
  }

  &__price-line {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__discount {
    @include fontCapture(1);
  }
}
</style>
