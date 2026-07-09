<template>
  <div :class="b(true)">
    <CheckoutTotal />
    <CheckoutBonuses />
    <CheckoutDeliveryInfo />
    <div :class="b('order')">
      <!-- кнопка оформить заказ -->
      <CheckoutOrder />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CheckoutDeliveryInfo } from '@/pages/checkout/components/checkout-order-summary/delivery';
import { CheckoutBonuses } from '@/pages/checkout/components/checkout-order-summary/bonuses';
import { CheckoutTotal } from '@/pages/checkout/components/checkout-order-summary/total';
import { useStyle } from '@/shared/lib/style';
import { useUserStore } from '@/entities/user';
import { CheckoutOrder } from '@/pages/checkout/components/checkout-order';

const userStore = useUserStore();

const authorized = computed(() => {
  return userStore.isAuthorized;
});

const { b } = useStyle('checkout-order-summary');
</script>

<style scoped lang="scss">
$block: 'checkout-order-summary';

.#{$block} {
  display: flex;
  flex-direction: column;
  margin-top: 20px;

  @include small-desktop {
    gap: 12px;
    margin-top: 128px;
  }

  &__order {
    order: 3;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0 16px;
    @include fontCapture();

    @include tablet {
      padding: 0;
    }

    @include small-desktop {
      display: none;
    }

    & span {
      color: color(primary);
      @include hover;
    }
  }

  &__note {
    text-align: center;
    color: #ee2c2c;
    @include fontCapture();
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
