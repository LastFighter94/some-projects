<template>
  <uiIcon name="delete" :class="b()" @click="onClick" />
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { uiIcon } from '@/components/ui/icon';
import { StoreResponseDto } from '@/api/generated/locale';
import { useStyle } from '@/utils/style';
import { DeleteItemEvents } from './model';

const emit = defineEmits(Object.values(DeleteItemEvents));

const props = defineProps({
  row: {
    type: Object as PropType<StoreResponseDto>,
    default: () => ({}),
  },
});

const { b } = useStyle('delete-item');

function onClick() {
  emit(DeleteItemEvents.updateRow, {
    eventName: 'delete',
    row: props.row.storeId,
  });
}
</script>

<style scoped lang="scss">
.delete-item {
  color: color('primary-blue');
  cursor: pointer;
}
</style>
