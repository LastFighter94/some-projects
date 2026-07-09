<template>
  <uiIcon name="delete" :class="b()" @click="onClick" />
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { uiIcon } from '@/components/ui/icon';
import { useStyle } from '@/utils/style';
import { DeleteItemEvents } from './model';
import { ProductDto } from '@/api/generated/product';

const emit = defineEmits(Object.values(DeleteItemEvents));

const props = defineProps({
  row: {
    type: Object as PropType<ProductDto>,
    default: () => ({}),
  },
});

const { b } = useStyle('delete-item');

function onClick() {
  emit(DeleteItemEvents.updateRow, {
    eventName: 'delete',
    row: props.row.id,
  });
}
</script>

<style scoped lang="scss">
.delete-item {
  color: color('primary-blue');
  cursor: pointer;
}
</style>
