<template>
  <div :class="b()">
    <formButton
      :view="FormButtonViews.secondary"
      @click="isOpenModal = true"
      :class="b('add-button')"
    >
      {{ $t('page.add-warehouses-form.addButton') }}
    </formButton>

    <addWarehousesTable
      v-if="values.length"
      :values="values"
      @update:values="onUpdateValues"
    />

    <addWarehousesModalForm
      v-if="isOpenModal"
      v-model:visible="isOpenModal"
      :values="values"
      @update:values="onUpdateValues"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, PropType } from 'vue';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { addWarehousesModalForm } from './warehouses-modal';
import { addWarehousesTable } from './warehouses-table';
import { AddWarehousesFormEvents } from './model.ts';

const emit = defineEmits(Object.values(AddWarehousesFormEvents));

defineProps({
  /**
   * v-model:values
   */
  values: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
});

const isOpenModal = ref(false);

const { b } = useStyle('add-warehouses-form');

function onUpdateValues(values: Array<string>) {
  emit(AddWarehousesFormEvents.updateValues, values);
}
</script>

<style scoped lang="scss">
.add-warehouses-form {
  &__add-button {
    margin-bottom: 24px;
  }
}
</style>
