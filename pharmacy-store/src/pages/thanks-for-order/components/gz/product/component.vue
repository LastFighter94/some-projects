<template>
  <div
    v-if="orderDetail && orderDetail.product"
    :class="b({ secondary: secondaryView })"
  >
    <div :class="b('content')">
      <NuxtLink :to="routerPath.productId(orderDetail.product.url)">
        <ProductImage
          :poster="orderDetail.product.mainImage"
          :size="ProductImageSizes.S"
          :class="b('product-img', { 'product-img-secondary': secondaryView })"
        />
      </NuxtLink>
      <div :class="b('information')">
        <NuxtLink
          :class="b('name')"
          :to="routerPath.productId(orderDetail.product.url)"
        >
          {{ orderDetail.product.name }}
        </NuxtLink>

        <p v-if="orderDetail.product.country" :class="b('description')">
          {{ orderDetail.product.country }}
        </p>
        <p v-if="orderDetail.product.manufacturer" :class="b('description')">
          {{ orderDetail.product.manufacturer }}
        </p>

        <p v-if="!secondaryView" :class="b('total')">
          Количество:
          <span>
            {{ orderDetail.quantity }} {{ $t('common.count') }}
          </span>
        </p>

        <p v-if="!secondaryView && orderDetail.quantity > 1" :class="b('total')">
          Цена за единицу:
          <span>
            {{ formatCurrency(orderDetail.price) }}
          </span>
        </p>

        <p v-if="!secondaryView" :class="b('total')">
          Сумма:
          <span>
            {{ formatCurrency(orderDetail.quantity * orderDetail.price) }}
          </span>
        </p>
      </div>
    </div>
    <div v-if="secondaryView" :class="b('secondary-total')">
      <div :class="b('price-secondary')">
        <span :class="b('price-secondary-summary')">{{
          formatCurrency(orderDetail.price * orderDetail.quantity)
        }}</span>
        <span :class="b('price-secondary-total')">
          {{ orderDetail.quantity }} x
          {{ formatCurrency(orderDetail.price) }}
        </span>
      </div>
      <div :class="b('description')">
        <p>{{ expirationDate }}</p>
        <p v-if="!secondaryView">{{ getPriceText }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { CheckoutOrderDetail } from '@/entities/checkout';
import { routerPath } from '@/router';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import { ProductExpirationDateForCheckout } from '@/entities/product';
import { formatCurrency } from '@/shared/lib/formatter';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';

const props = defineProps({
  orderDetail: {
    type: Object as PropType<CheckoutOrderDetail>,
    default: () => {},
  },
  secondaryView: {
    type: Boolean,
    default: false,
  },
});

onMounted(() => {
  console.log(props.orderDetail);
});

const expirationDate = computed(
  () => ProductExpirationDateForCheckout[props.orderDetail.priceType],
);

const getPriceText = computed(() => {
  return `Вы заказали ${props.orderDetail?.quantity} ${declensionOfNum(props.orderDetail?.quantity, ['наименование', 'наименования', 'наименований'])} по цене ${formatCurrency(props.orderDetail?.price)}`;
});

const { b } = useStyle('product');
</script>

<style scoped lang="scss">
$block: 'product';

.#{$block} {
  padding: 14px 0;
  border-bottom: 2px solid color(grey-concrete);

  &--secondary {
    padding: 14px;
    border: 1px solid color(grey-concrete);

    @include small-desktop {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }

  &__content {
    display: flex;
    gap: 8px;
  }

  &__product-img {
    width: 32px;
    height: 32px;

    &--product-img-secondary {
      width: 54px;
      height: 54px;

      @include small-desktop {
        width: 96px;
        height: 96px;
      }
    }
  }

  &__information {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include fontMedCapture;
  }

  &__description {
    @include fontMedCapture;
    color: color(grey-nobel);

    @include small-desktop {
      @include fontRegular17;
      color: unset;
      font-weight: unset;
    }
  }

  &__total {
    @include fontMedCapture;
    color: color(grey-nobel);

    & span {
      color: color(mine-shaft);
    }
  }

  &__secondary-description {
    @include fontSmall();
    color: color(grey-nobel);
  }

  &__secondary-total {
    margin-top: 7px;
    @include fontCapture();

    @include small-desktop {
      @include fontRegular;
      background: color(white-light);
      display: flex;
      gap: 50px;
    }
  }

  &__price-secondary {
    & span {
      @include small-desktop {
        display: block;
        width: 100%;
      }
    }
  }

  &__expiration-secondary {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__definition {
    @include fontMedCapture;
    color: color(grey-nobel);

    @include small-desktop {
      display: none;
    }
  }

  &__name {
    color: color(mine-shaft);
    text-decoration: none;
  }

  &__price-secondary-total {
    @include fontSmall;
    color: color(raiden-blue);
  }

  &__price-secondary-summary {
    @include fontBold17;
    margin-right: 6px;

    @include small-desktop {
      margin-right: 0;
    }
  }

  &__description {
    @include fontCapture;
    color: color('grey-nobel');
  }
}
</style>
