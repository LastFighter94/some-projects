<template>
  <div :class="b()">
    <uiIcon
      name="delete"
      :class="b('delete')"
      @click="onClickDelete"
    />

    <uiIcon
      name="pencil"
      :class="b('edit')"
      @click="onClickEdit"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { PaymentServicesEvents } from './model';
import { RegionDto } from '@/api/generated/locale';
import { uiIcon } from '@/components/ui/icon';
import { useStyle } from '@/utils/style';

const emit = defineEmits(Object.values(PaymentServicesEvents));

const { b } = useStyle('payment-services-actions');

const props = defineProps({
  row: {
    type: Object as PropType<RegionDto>,
    default: () => ({}),
  },
});

function onClickDelete() {
  emit(PaymentServicesEvents.updateRow, {
    eventName: 'delete',
    row: props.row,
  });
}

function onClickEdit() {
  emit(PaymentServicesEvents.updateRow, {
    eventName: 'edit',
    row: props.row,
  });
}
</script>

<style scoped lang="scss">
.payment-services-actions {
  width: 100%;
  color: color('primary-blue');
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  align-items: center;

  &__edit {
    border: 1px solid color('primary-blue');
    border-radius: 8px;
    padding: 6px;
    cursor: pointer;
  }

  &__delete {
    padding: 6px;
    cursor: pointer;
  }
}
</style>
