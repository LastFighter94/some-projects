<template>
  <div
    v-if="row"
    :style="styles"
    :class="b()"
  >
    <uiIcon
      :name="icon"
    />

    {{ label }}
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { StatusDtoCodeEnum, OrderSearchDto } from '@/api/generated/oms';
import { uiIcon } from '@/components/ui/icon';
import { orderStatuses } from '@/pages/administration/order-list/model';
import { useStyle } from '@/utils/style';

const { b } = useStyle('order-status');

const props = defineProps({
  row: {
    type: Object as PropType<OrderSearchDto>,
    default: null,
  },
});

const orderStatus = computed(() => {
  const enumStatus = orderStatuses[props.row.status?.code as StatusDtoCodeEnum] || {};

  if (props.row.status) {
    if (props.row.status.description) {
      enumStatus.label = props.row.status.description;
    }

    if (props.row.status.icon) {
      enumStatus.icon = props.row.status.icon;
    }

    if (props.row.status.fontColor) {
      enumStatus.fontColor = props.row.status.fontColor;
    }

    if (props.row.status.backgroundColor) {
      enumStatus.backgroundColor = props.row.status.backgroundColor;
    }
  }

  return orderStatuses[props.row.status?.code as StatusDtoCodeEnum] || null;
});

const label = computed(() => {
  return orderStatus.value ? orderStatus.value.label : undefined;
});

const styles = computed(() => {
  let color = '';
  let backgroundColor = '';

  if (orderStatus.value?.fontColor) {
    color = orderStatus.value.fontColor;
  } else if (orderStatus.value?.textColor) {
    color = `rgb(var(${orderStatus.value.textColor}))`;
  }

  if (orderStatus.value?.backgroundColor) {
    backgroundColor = orderStatus.value.backgroundColor;
  } else if (orderStatus.value?.bgColor) {
    backgroundColor = `rgb(var(${orderStatus.value.bgColor}))`;
  }

  return {
    color,
    backgroundColor,
  };
});

const icon = computed(() => {
  return orderStatus.value ? orderStatus.value.icon : '';
});
</script>

<style lang="scss" scoped>
.order-status {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 7px 30px 7px 12px;
  border-radius: 4px;
}
</style>
