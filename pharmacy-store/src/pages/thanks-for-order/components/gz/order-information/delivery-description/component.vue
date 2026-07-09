<template>
  <div v-if="firstOrder" :class="b()">
    <p :class="b('order-number')">Заказ № {{ firstOrder.number }}</p>

    <div :class="b('subtitle')">1. Доставка:</div>

    <div :class="b('description')">
      <span :class="b('warning')">Внимание!</span> Перед доставкой Вам поступит
      звонок от курьера с подтверждением возможности получения заказа.
    </div>

    <div :class="b('detail')">
      <div :class="b('detail-title')">Адрес доставки:</div>
      <div :class="b('detail-data')">
        {{ firstOrder.deliveryDetails?.address }}
      </div>
    </div>

    <div :class="b('detail')">
      <div :class="b('detail-title')">Заказ доставим:</div>
      <div :class="b('detail-data')">
        {{ deliveryInterval }}
      </div>
    </div>

    <div v-if="false" :class="b('detail')">
      <div :class="b('detail-title')">Заказ доставим:</div>
      <div :class="b('detail-data')">
        [MOCK] г Москва, ул Академика Королева, д 999 к 999
      </div>
    </div>

    <div v-if="firstOrder.paymentInfo?.method" :class="b('detail')">
      <div :class="b('detail-title')">Способ оплаты:</div>
      <div :class="b('detail-data')">
        {{ paymentMethods[firstOrder.paymentInfo?.method] }} -
        {{ firstOrder.status.description || firstOrder.status.code }}
      </div>
    </div>

    <div :class="b('detail')">
      <div :class="b('detail-title')">Стоимость доставки:</div>
      <div :class="b('detail-data')">
        {{ firstOrder.deliveryDetails?.price }} ₽
      </div>
    </div>
    <div :class="b('subtitle')">2. Состав заказа:</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ServerCheckoutOrder } from '@/entities/checkout';
import { paymentMethods } from '@/entities/orders/model';
import { useStyle } from '@/shared/lib/style';
import { getTimeslotLabel } from '@/entities/checkout/helpers/convert-time-slots.ts';

const props = defineProps({
  firstOrder: {
    type: Object as PropType<ServerCheckoutOrder | null>,
    default: () => null,
  },
});

const { b } = useStyle('delivery-description');

const deliveryInterval = computed(() => {
  const { start, end } = props.firstOrder?.deliveryDetails || {};

  const { dateLabel, timeLabel } = getTimeslotLabel(start || '', end || '');

  return `${dateLabel} ${timeLabel}`;
});
</script>

<style scoped lang="scss">
$block: 'delivery-description';

.#{$block} {
  &__order-number {
    @include fontMedRegular;

    @include small-desktop {
      @include fontMedH3Little;
    }
  }

  &__subtitle {
    @include fontBoldH4;

    margin-top: 20px;
  }

  &__description {
    margin-top: 20px;
    margin-bottom: 12px;
  }

  &__warning {
    color: color(orange-main);
  }

  &__detail {
    margin-bottom: 12px;

    @include small-desktop {
      display: flex;
      gap: 8px;
    }
  }

  &__detail-title {
    @include fontBoldCapture;

    @include small-desktop {
      @include fontSemiBoldRegular;
    }
  }

  &__detail-data {
    @include fontCapture;

    color: grey;

    @include small-desktop {
      @include fontRegular;
    }
  }
}
</style>
