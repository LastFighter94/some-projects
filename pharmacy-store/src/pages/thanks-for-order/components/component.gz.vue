<template>
  <UiContainer>
    <OrderInformation :orders="orders" />
  </UiContainer>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { OrderInformation } from './gz/order-information';
import { ServerCheckoutOrder } from '@/entities/checkout';

defineProps({
  orders: {
    type: Array as PropType<ServerCheckoutOrder[]>,
    default: () => [],
  },
});
</script>
