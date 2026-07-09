<template>
  <OrderStatusChip v-if="isCustomOrderStatus" :status="status" />
  <UiChip
    v-else-if="defaultOrderStatus"
    :type="defaultOrderStatus.type"
    :status="defaultOrderStatus.status"
  />
</template>

<script setup lang="ts">
import { OrderStatusChip } from '~/features/order-status-chip';
import { ChipStatuses, ChipTypes, UiChip } from '~/shared/ui/chip';
import type { OrderStatus } from '~/entities/orders/model/server-model.ts';

const props = defineProps<{ status: OrderStatus }>();

const isCustomOrderStatus = computed(() => {
  const { status } = props;

  return !!(status.fontColor || status.backgroundColor || status.description);
});
const defaultOrderStatus = computed(() => {
  const statusCode = props.status.code as unknown;

  return Object.keys(ChipTypes).includes(statusCode as string)
    ? {
        type: ChipTypes[statusCode as keyof typeof ChipTypes],
        status: ChipStatuses[statusCode as keyof typeof ChipStatuses],
      }
    : null;
});
</script>

<style scoped lang="scss"></style>
