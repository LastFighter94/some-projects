<template>
  <div :class="b()">
    <div :class="b('info')">
      <div :class="b('number')">
        <p :class="b('number-title')">{{ $t('thanksForOrder.orderNumber') }}</p>
        <p :class="b('number-id')">№ {{ order.number }}</p>
      </div>
      <div v-if="order.shippingTime" :class="b('available')">
        <p :class="b('info-title')">{{ $t('checkout.available') }}</p>
        <p :class="b('info-description')">{{ order.shippingTime }}</p>
      </div>
      <div v-if="isPickup" :class="b('save-time')">
        <p :class="b('info-title')">
          {{ $t('thanksForOrder.keepingInPharmacy') }}
        </p>
        <p :class="b('info-description')">5 дней</p>
      </div>
    </div>
    <div v-if="products && products.items.length" :class="b('products')">
      <OrderProduct366
        v-for="(product, index) in products.items"
        :key="index"
        :order="product"
      />
      <div v-if="isDelivery" :class="b('delivery')">
        <span>
          {{
            isExpressDelivery
              ? $t('thanksForOrder.expressDelivery')
              : $t('thanksForOrder.delivery')
          }}
        </span>
        <span :class="b('delivery-price')">
          {{ formatCurrency(order.deliveryDetails?.price || 0) }}
        </span>
      </div>
      <div :class="b('total')">
        <p>{{ $t('checkout.total') }}</p>
        <p>{{ formatCurrency(products.total) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { OrderProduct366 } from '@/pages/thanks-for-order/components/366/product';
import { useStyle } from '@/shared/lib/style';
import {
  CheckoutOrderActualDetail,
  CheckoutReceivingMethod,
  ServerCheckoutOrder,
} from '@/entities/checkout';
import { formatCurrency } from '@/shared/lib/formatter';

const props = defineProps({
  order: {
    type: Object as PropType<ServerCheckoutOrder>,
    required: true,
  },
});

const products = computed<CheckoutOrderActualDetail | undefined>(() =>
  props.order?.details.find((item) => item.actual),
);
const isPickup = computed(
  () => props.order?.receivingMethod === CheckoutReceivingMethod.PICKUP,
);
const isDelivery = computed(
  () => props.order?.receivingMethod === CheckoutReceivingMethod.DELIVERY,
);
const isExpressDelivery = computed(
  () =>
    isDelivery.value &&
    props.order?.deliveryDetails &&
    props.order.deliveryDetails.carrier === 'Yandex',
);

const { b } = useStyle('order');
</script>

<style scoped lang="scss">
$block: 'order';

.#{$block} {
  margin: 0 -16px;

  @include tablet {
    margin: 0;
    background: color(white-light);
    border-radius: 16px;
    padding: 32px;
  }

  &__info {
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    background: color(grey-concrete);

    @include tablet {
      padding: 0;
      background: color(white-light);
      gap: 8px;
    }
  }

  &__number {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__number-title {
    @include fontBoldRegular;

    @include tablet {
      @include fontH4;
      font-weight: 700;
    }
  }

  &__number-id {
    @include fontCapture();
    color: color(shakespeare);
  }

  &__info-title {
    @include fontBoldCapture;

    @include tablet {
      @include fontBoldRegular;
    }
  }

  &__info-description {
    @include fontCapture();

    @include tablet {
      @include fontRegular;
    }
  }

  &__products {
    padding: 0 16px;
    background: color(white-light);

    @include tablet {
      padding: 16px 0;
    }
  }

  &__total {
    margin: 0 -16px;
    padding: 8px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: color(white-light);
    @include fontBoldRegular;
  }

  &__delivery {
    @include fontCapture;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid color(grey-whisper);

    @include tablet {
      padding: 15px 0 15px 80px;
    }
  }

  &__delivery-price {
    @include fontBoldRegular;
  }
}
</style>
