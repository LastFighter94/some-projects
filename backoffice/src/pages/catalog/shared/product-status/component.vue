<template>
  <uiChip
    v-if="productStatus"
    :label="label"
    :color="textColor"
    :bg-color="bgColor"
  />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { ProductDto } from '@/api/generated/product';
import { uiChip } from '@/components/ui/chip';
import { ProductStatuses } from '@/pages/catalog/shared/status-select/model';

const props = defineProps({
  row: {
    type: Object as PropType<ProductDto>,
    default: null,
  },
});

const productStatus = computed(() => {
  return ProductStatuses[props.row.status] || null;
});

const label = computed(() => {
  return productStatus.value ? productStatus.value.label : undefined;
});

const textColor = computed(() => {
  return productStatus.value ? productStatus.value.textColor : undefined;
});

const bgColor = computed(() => {
  return productStatus.value ? productStatus.value.bgColor : undefined;
});
</script>
