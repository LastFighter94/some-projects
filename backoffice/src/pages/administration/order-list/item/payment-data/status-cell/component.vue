<template>
  <span :class="b()" :style="`color: rgb(var(${color}))`">
    <uiIcon :size="18" name="clock" />
    Ожидает оплаты
  </span>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { IHistoryPayment } from '@/pages/administration/order-list/item/payment-data/model.ts';

defineProps({
  row: {
    type: Object as PropType<IHistoryPayment>,
    default: null,
  },
});

const color = computed(() => {
  /* TODO switch по props.row.status , когда появятся виды статусов */

  return '--color-accent-yellow';
});

const { b } = useStyle('payment-data-status-cell');
</script>

<style scoped lang="scss">
$block: payment-data-status-cell;

.#{$block} {
  @include fontSemi14;
  line-height: 18px;
  display: flex;
  gap: 4px;
}
</style>
