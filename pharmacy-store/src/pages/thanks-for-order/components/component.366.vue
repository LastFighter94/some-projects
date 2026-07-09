<template>
  <UiContainer>
    <div v-if="orders.length" :class="b()">
      <div :class="b('thanks-for-order')">
        <RemainingProducts />
        <AppPromo :customer="customer" />
        <OrderInfo v-if="firstOrder" :order="firstOrder" />

        <div v-if="isSplitByMaxProducts" :class="b('split-reason-text')">
          {{ $t('thanksForOrder.splitReasonMaxProducts1') }}
          {{ orders[0].maxProductsPerShippingGroup }}
          {{ $t('thanksForOrder.splitReasonMaxProducts2') }}
        </div>

        <div :class="b('orders')">
          <Order366
            v-for="(order, index) in orders"
            :key="index"
            :order="order"
          />
        </div>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Order366 } from '@/pages/thanks-for-order/components/366/order';
import { OrderInfo } from '@/pages/thanks-for-order/components/366/order-info';
import { AppPromo } from '@/pages/thanks-for-order/components/366/app-promo';
import { UiContainer } from '@/shared/ui/blocks/container';
import { RemainingProducts } from '@/pages/thanks-for-order/components/366/remaining-products';
import { useStyle } from '@/shared/lib/style';
import { ServerCheckoutOrder } from '@/entities/checkout';
import { splitReasons } from '@/pages/thanks-for-order/components/model.ts';

const props = defineProps({
  orders: {
    type: Array as PropType<ServerCheckoutOrder[]>,
    default: () => [],
  },
});

const firstOrder = computed(() =>
  props.orders.length ? props.orders[0] : null,
);

const customer = computed(() =>
  firstOrder.value && firstOrder.value.customer
    ? firstOrder.value.customer
    : null,
);

const isSplitByMaxProducts = computed(() => {
  if (
    props.orders[0].splitReason &&
    props.orders[0].maxProductsPerShippingGroup
  ) {
    return (
      props.orders[0].splitReason ===
      splitReasons.SPLIT_BY_MAX_PRODUCTS_PER_SHIPPING_GROUP
    );
  }
  return false;
});

const { b } = useStyle('thanks-for-order');
</script>

<style scoped lang="scss">
$block: 'thanks-for-order';

.#{$block} {
  @include tablet {
    margin: 0 -20px;
    display: flex;
    justify-content: center;
    background: color(grey-wild-sand);
  }

  @include small-desktop {
    margin: 0 -40px;
  }
  &__thanks-for-order {
    padding: 16px 16px 0 16px;

    @include tablet {
      padding: 0;
      max-width: 660px;
      width: 100%;
      margin-top: 40px;
      margin-bottom: 60px;
    }
  }

  &__orders {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  &__split-reason-text {
    @include fontBoldRegular;
    line-height: 24px;
    padding: 8px 12px;
    border-radius: 4px;
    background: color(pink-light);
    margin-bottom: 32px;
  }
}
</style>
