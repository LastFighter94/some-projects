<template>
  <div :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">{{ $t('thanksForOrder.thanksText') }}</p>
    </div>

    <div :class="b('content', { 'secondary-content': moreOneOrder })">
      <div :class="b('left', { secondary: moreOneOrder })">
        <div v-if="false" :class="b('install-app')">
          <div :class="b('qr-code')">
            <img
              :class="b('qr-code-image')"
              :src="QrCode"
              alt=""
              loading="lazy"
            />
          </div>
          <p :class="b('install-text')">{{ $t('thanksForOrder.qrText') }}</p>
        </div>

        <OrderDescription
          v-if="firstOrder?.receivingMethod === CheckoutReceivingMethod.PICKUP"
          :is-more-than-one-order="moreOneOrder"
          :first-order="firstOrder"
          :pharmacy="pharmacy"
        />

        <DeliveryDescription
          v-if="
            firstOrder?.receivingMethod === CheckoutReceivingMethod.DELIVERY
          "
          :first-order="firstOrder"
          :pharmacy="pharmacy"
        />
      </div>

      <div v-if="!moreOneOrder && pharmacy" :class="b('right')">
        <OrderAddress :pharmacy="pharmacy" :shipping-time="shippingTime" />
      </div>

      <div :class="b('split-reason-container', { 'more-one-order': true })">
        <div
          v-if="isSplitByMaxProducts && moreOneOrder"
          :class="b('split-reason-text')"
        >
          {{ $t('thanksForOrder.splitReasonMaxProducts1') }}
          {{ orders[0].maxProductsPerShippingGroup }}
          {{ $t('thanksForOrder.splitReasonMaxProducts2') }}
        </div>
      </div>

      <div v-if="moreOneOrder" :class="b('orders')">
        <OrderGz v-for="(order, index) in orders" :key="index" :order="order" />
      </div>
    </div>

    <div
      v-if="
        !moreOneOrder && productsForOneOrder && productsForOneOrder.items.length
      "
      :class="b('products')"
    >
      <p :class="b('product-title')">
        Вы заказали {{ productsForOneOrder.items.length }}
        {{
          declensionOfNum(productsForOneOrder.items.length, [
            'наименование',
            'наименования',
            'наименований',
          ])
        }}
        на сумму
        {{ formatCurrency(productsForOneOrder.totals?.totalPrice || 0) }}
      </p>

      <div :class="b('split-reason-container')">
        <div v-if="isSplitByMaxProducts" :class="b('split-reason-text')">
          {{ $t('thanksForOrder.splitReasonMaxProducts1') }}
          {{ orders[0].maxProductsPerShippingGroup }}
          {{ $t('thanksForOrder.splitReasonMaxProducts2') }}
        </div>
      </div>

      <OrderProductGz
        v-for="(product, index) in productsForOneOrder.items"
        :key="index"
        :order-detail="product"
        secondary-view
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  splitReasons,
  ThanksForOrderPharmacy,
} from '@/pages/thanks-for-order/components/model';
import { OrderProductGz } from '@/pages/thanks-for-order/components/gz/product';
import { OrderGz } from '@/pages/thanks-for-order/components/gz/order';
import { OrderAddress } from '@/pages/thanks-for-order/components/gz/order-address';
import { OrderDescription } from '@/pages/thanks-for-order/components/gz/order-information/order-description';
import { DeliveryDescription } from '@/pages/thanks-for-order/components/gz/order-information/delivery-description';
import { useStyle } from '@/shared/lib/style';
import {
  CheckoutOrderActualDetail,
  CheckoutReceivingMethod,
  PickupPharmacyPoint,
  ServerCheckoutOrder,
  OrderReceivingType,
} from '@/entities/checkout';
import { formatCurrency } from '@/shared/lib/formatter';
import { MapMarker } from '@/shared/ui/map/model';
import QrCode from '@/public/footer/gz/gz-app-qr-footer.jpg';
import { ISchedule } from '@/entities/stores/model';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';

const { t } = useI18n();

const props = defineProps({
  orders: {
    type: Array as PropType<ServerCheckoutOrder[]>,
    default: () => [],
  },
});

const moreOneOrder = computed(() => {
  return props.orders.length > 1;
});

const firstOrder = computed<ServerCheckoutOrder | null>(() => {
  return props.orders.length ? props.orders[0] : null;
});

const productsForOneOrder = computed<
  CheckoutOrderActualDetail | null | undefined
>(() =>
  !moreOneOrder.value && firstOrder.value
    ? firstOrder.value.details.find((item) => item.actual)
    : null,
);

const isSplitByMaxProducts = computed(() => {
  if (
    firstOrder.value &&
    firstOrder.value.splitReason &&
    firstOrder.value.maxProductsPerShippingGroup
  ) {
    return (
      firstOrder.value.splitReason ===
      splitReasons.SPLIT_BY_MAX_PRODUCTS_PER_SHIPPING_GROUP
    );
  }
  return false;
});

function getPickupDetails(): PickupPharmacyPoint | null {
  return firstOrder.value &&
    firstOrder.value.receivingMethod === CheckoutReceivingMethod.PICKUP &&
    firstOrder.value.pickupDetails
    ? firstOrder.value.pickupDetails
    : null;
}

function getPayment(): string {
  const isPaymentOnReceipt = !!(
    firstOrder.value &&
    firstOrder.value.receivingMethod === CheckoutReceivingMethod.PICKUP
  );

  return isPaymentOnReceipt
    ? t('thanksForOrder.paymentOnReceipt')
    : t('thanksForOrder.paymentOnline');
}
function getCity(pickupDetails: PickupPharmacyPoint) {
  const address = pickupDetails.address.split(', ') || [];
  const cityCode = 'г.';

  return (
    address.find((item) => item.includes(cityCode))?.replace(cityCode, '') || ''
  );
}
function getMapMarker(pickupDetails: PickupPharmacyPoint): MapMarker | null {
  return pickupDetails.locationId &&
    pickupDetails.latitude &&
    pickupDetails.longitude
    ? {
        id: pickupDetails.locationId,
        latitude: pickupDetails.latitude,
        longitude: pickupDetails.longitude,
      }
    : null;
}

const pharmacy = computed<ThanksForOrderPharmacy | null>(() => {
  const pickupDetails = getPickupDetails();
  const {
    receivingType,
    pickupDetails: checkoutPickupDetails,
    deliveryDetails,
  } = firstOrder.value || {};
  let address = '';

  if (receivingType === OrderReceivingType.BOOKING) {
    address = `${checkoutPickupDetails?.store?.name} ${checkoutPickupDetails?.store?.address}`;
  } else if (receivingType === OrderReceivingType.SHIP_TO_STORE) {
    address = `${checkoutPickupDetails?.store?.name} ${checkoutPickupDetails?.address}`;
  } else if (receivingType === OrderReceivingType.SHIP_FROM_STORE) {
    address = `${deliveryDetails?.storeName} ${deliveryDetails?.address}`;
  }

  return pickupDetails
    ? {
        address,
        city: getCity(pickupDetails),
        workTime: pickupDetails?.workTime || '',
        payment: getPayment(),
        mapMarker: getMapMarker(pickupDetails),
        subway: {
          name: pickupDetails?.subwayName || '',
          color: pickupDetails?.subwayColor || '',
        },
        phone: firstOrder.value?.store.phone || '',
        schedule: pickupDetails.store.schedule as ISchedule,
      }
    : null;
});

const shippingTime = computed<string>(() => {
  const time = firstOrder.value?.shippingTime || '';

  return time.includes('мин') || time.includes('час') ? `через ${time}` : time;
});

const { b } = useStyle('order-information');
</script>

<style scoped lang="scss">
$block: 'order-information';

.#{$block} {
  padding: 0 16px;
  margin-bottom: 16px;
  border: 1px solid color(grey-concrete);

  &__head {
    @include small-desktop {
      margin-bottom: unset;
    }
  }

  &__title {
    @include fontH4;
    padding: 15px 0;

    @include tablet {
      padding: 20px 0;
      border-bottom: none;
      @include fontMedH1Little;
    }
  }

  &__install-app {
    background: color(blue-gray-fon);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px;
    border-radius: 12px;
    margin-bottom: 20px;

    & p {
      text-align: center;
      @include fontCapture(1.6);
      max-width: 275px;
    }
  }

  &__qr-code {
    padding: 8px;
    background: color(white-light);
    border-radius: 12px;

    &-image {
      width: 72px;
      height: 72px;
    }
  }

  &__content {
    margin-bottom: 10px;
    @include small-desktop {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    &--secondary-content {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
  }

  &__left {
    margin-bottom: 20px;
    &--secondary {
      @include small-desktop {
        width: 50%;
      }
    }
  }

  &__orders {
    @include small-desktop {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5vw;
    }
  }

  &__products {
    margin: 0 -16px;
  }

  &__product-title {
    padding: 16px;
    border-top: 1px solid color(grey-concrete);
    @include fontMedH3Little;
  }

  &__split-reason-container {
    padding: 0 16px;

    &--more-one-order {
      padding: 0;
    }
  }

  &__split-reason-text {
    @include fontBoldRegular;
    line-height: 24px;
    padding: 8px 12px;
    border-radius: 4px;
    background: color(pink-light);
    margin-bottom: 32px;
    width: fit-content;
  }
}
</style>
