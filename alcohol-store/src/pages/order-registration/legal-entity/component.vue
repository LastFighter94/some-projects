<template>
  <div :class="b()">
    <OrderRegisterLegalEntityDelivery
      v-if="orderRegistrationStore.getActiveLegalEntityOrderStep === 1"
    />

    <OrderRegisterFillingLegalEntityData
      v-if="orderRegistrationStore.getActiveLegalEntityOrderStep === 2"
    />

    <OrderRegisterPaymentType
      v-if="orderRegistrationStore.getActiveLegalEntityOrderStep === 3"
    />

    <OrderRegisterDataChecking
      v-if="orderRegistrationStore.getActiveLegalEntityOrderStep === 4"
      :is-legal-entity="true"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';
import { OrderRegisterLegalEntityDelivery } from '~/pages/order-registration/legal-entity-delivery';
import { OrderRegisterDataChecking } from '~/pages/order-registration/data-checking';
import { OrderRegisterPaymentType } from '~/pages/order-registration/payment-type';
import { OrderRegisterFillingLegalEntityData } from '~/pages/order-registration/filling-legal-entity-data';

const { b } = useStyle('order-registration-legal-entity');

const orderRegistrationStore = useOrderRegistrationStore();
</script>

<style scoped lang="scss">
$block: 'order-registration-legal-entity';

.#{$block} {
}
</style>
