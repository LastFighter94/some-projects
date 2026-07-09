<template>
  <div :class="b()">
    <div :class="b('head')">
      <p :class="b('order-number')">
        {{ $t('thanksForOrder.orderNumber') }} {{ order.number }}
      </p>
      <UiIcon
        :name="IconName.ARROW_RIGHT_SMALL"
        :class="b('icon-open', { closed: !openedOrder })"
        width="24"
        height="24"
        @click="closeOrder"
      />
    </div>

    <div v-if="openedOrder" :class="b('content')">
      <p style="display: none" :class="b('bonus')">
        [MOCK] За этот заказ вы получите 99999 бонусов
      </p>

      <div :class="b('pharmacy-details')">
        <div :class="b('available')">
          <p>Доступно {{ shippingTime }}</p>
        </div>
        <div :class="b('description')">
          <UiIcon
            :name="IconName.BOX"
            width="24"
            height="24"
            :class="b('description-icon')"
          />
          <p>Срок хранения: 5 дней</p>
        </div>
      </div>

      <div v-if="products && products.items.length" :class="b('products')">
        <p :class="b('products-title')">
          Вы заказали {{ products.items.length }}
          {{
            declensionOfNum(products.items.length, [
              'наименование',
              'наименования',
              'наименований',
            ])
          }}
          на сумму
          {{ formatCurrency(products.total) }}
        </p>
        <OrderProductGz
          v-for="(product, index) in products.items"
          :key="index"
          :order-detail="product"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { OrderProductGz } from '@/pages/thanks-for-order/components/gz/product';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import {
  CheckoutOrderActualDetail,
  ServerCheckoutOrder,
} from '@/entities/checkout';
import { formatCurrency } from '@/shared/lib/formatter';
import declensionOfNum from '../../../../../shared/lib/declension-of-num.ts';

const props = defineProps({
  order: {
    type: Object as PropType<ServerCheckoutOrder>,
    required: true,
  },
});

const openedOrder = ref(true);

const products = computed<CheckoutOrderActualDetail | null | undefined>(() =>
  props.order ? props.order?.details?.find((item) => item.actual) : null,
);

const shippingTime = computed<string>(() => {
  const time = props.order.shippingTime || '';

  return time.includes('мин') || time.includes('час') ? `через ${time}` : time;
});

function closeOrder() {
  openedOrder.value = !openedOrder.value;
}

const { b } = useStyle('order');
</script>

<style scoped lang="scss">
$block: 'order';

.#{$block} {
  width: 100%;

  &__head {
    background: #e8f5f2;
    padding: 7px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 12px;
    border: 1px solid color(grey-concrete);
    padding: 16px;
  }

  &__order-number {
    @include fontH4;
  }

  &__icon-open {
    display: block;
    transform: rotate(270deg);
    transition: 0.3s;
    @include hover;

    &--closed {
      transform: rotate(90deg);
    }
  }

  &__pharmacy {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__pharmacy-name {
    @include fontMedRegular;
  }

  &__show-map {
    width: max-content;
    color: color(primary);
    @include hover {
      color: color(primary-hover);
    }

    @include small-desktop {
      border-bottom: 1px solid color(primary);
    }
  }

  &__bonus {
    @include fontCapture();

    @include small-desktop {
      @include fontMedRegular;
      margin: 12px 0 0 0;
    }
  }

  &__available {
    @include fontMedCapture();
    color: color(grey-dim);
  }

  &__description {
    @include fontCapture();
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(grey-nobel);
  }

  &__description-icon {
    color: color(grey-nobel);
  }

  &__pharmacy-details {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__products {
    border-top: 1px solid color(grey-concrete);
    padding-top: 20px;
  }

  &__products-title {
    @include fontMedRegular;

    border-bottom: 1px solid color(grey-concrete);
  }
}
</style>
