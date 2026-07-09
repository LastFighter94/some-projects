<template>
  <uiChip
    v-if="row"
    :label="row.status || '-'"
    :color="styles.color"
    :bg-color="styles.bgColor"
  />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { uiChip } from '@/components/ui/chip';
import { communicationsStatuses, ICommunication } from '@/pages/administration/order-list/item/communications-data/model';

const props = defineProps({
  row: {
    type: Object as PropType<ICommunication>,
    default: null,
  },
});

const styles = computed(() => {
  let color = '--color-primary-black';
  let bgColor = '--color-secondary-gray-1';

  switch (props.row?.status) {
    case communicationsStatuses.delivered:
    case communicationsStatuses.shipped:
      color = '--color-secondary-green';
      bgColor = '--color-tertiary-green';
      break;
    case communicationsStatuses.notSent:
      color = '--color-primary-black';
      bgColor = '--color-secondary-gray-1';
      break;
    default:
      break;
  }

  return {
    color,
    bgColor,
  };
});
</script>

<style scoped lang="scss">

</style>
