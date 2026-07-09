<template>
  <uiChip
    :label="AbstractProductStatuses[row.status].label"
    :color="AbstractProductStatuses[row.status].textColor"
    :bg-color="AbstractProductStatuses[row.status].bgColor"
  />
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { ProductDto } from '@/api/generated/product';
import { uiChip } from '@/components/ui/chip';
import { AbstractProductStatuses } from '@/pages/catalog/shared/status-select/model';

defineProps({
  row: {
    type: Object as PropType<ProductDto>,
    default: null,
  },
});
</script>
