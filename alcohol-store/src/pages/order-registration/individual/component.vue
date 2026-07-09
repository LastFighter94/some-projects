<template>
  <div :class="b()">
    <OrderRegisterMapSection
      v-if="orderRegistrationStore.getActiveIndividualOrderStep === 1"
    />

    <OrderRegisterFillingClientData
      v-if="orderRegistrationStore.getActiveIndividualOrderStep === 2"
    />

    <OrderRegisterDataChecking
      v-if="orderRegistrationStore.getActiveIndividualOrderStep === 3"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { OrderRegisterMapSection } from '~/pages/order-registration/map-section';
import { OrderRegisterFillingClientData } from '~/pages/order-registration/filling-client-data';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';
import { OrderRegisterDataChecking } from '~/pages/order-registration/data-checking';

const { b } = useStyle('order-registration-individual');

const orderRegistrationStore = useOrderRegistrationStore();
</script>

<style scoped lang="scss">
$block: 'order-registration-individual';

.#{$block} {
}
</style>
