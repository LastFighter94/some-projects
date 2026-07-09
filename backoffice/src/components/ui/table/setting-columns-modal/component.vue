<template>
  <modalRightPanel
    ref="refModal"
    :visible="visible"
    :title="$t('ui.table.settingTable')"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('check-container', { 'is-all-checkbox': true })">
      <formCheckbox
        :value="isSelectAll"
        @update:value="toggleSelectAll"
      >
        <div :class="b('name')">
          {{ $t('ui.table.selectAll') }}
        </div>
      </formCheckbox>
    </div>

    <formSortable v-model:value="localColumns" :can-dag-on-all-row="true">
      <template #body="{ row }">
        <div :class="b('check-container')">
          <formCheckbox
            :value="row.visible"
            @update:value="toggleVisible(row)"
          >
            <div :class="b('name')">
              {{ row.label }}
            </div>
          </formCheckbox>
        </div>
      </template>
    </formSortable>

    <div :class="b('buttons')">
      <formButton
        block
        :view="FormButtonViews.secondary"
        @click="close"
      >
        {{ $t('ui.table.cancel') }}
      </formButton>
      <formButton
        block
        :disabled="!canSave"
        @click="emitUpdateValue"
      >
        {{ $t('ui.table.save') }}
      </formButton>
    </div>
  </modalRightPanel>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { modalRightPanel } from '@/components/modal/right-panel';
import { UiTableSettingColumnsModal } from '@/components/ui/table/setting-columns-modal/model.ts';
import { UiTableCustomizedColumn } from '@/components/ui/table/model.ts';
import { formSortable } from '@/components/form/sortable';
import { formCheckbox } from '@/components/form/checkbox';
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';

const emit = defineEmits(Object.values(UiTableSettingColumnsModal));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  columns: {
    type: Array as PropType<Array<UiTableCustomizedColumn>>,
    default: () => [],
  },
});

const { b } = useStyle('table-setting-columns-modal');

const localColumns = ref<Array<UiTableCustomizedColumn>>(JSON.parse(JSON.stringify(props.columns)));
const isSelectAll = ref(!props.columns.find((column) => !column.visible));
const refModal = ref<InstanceType<typeof modalRightPanel> | null>(null);

const canSave = computed(() => {
  const countVisible = localColumns.value.reduce((acc, item) => {
    if (item.visible) {
      acc += 1;
    }

    return acc;
  }, 0);

  return countVisible >= 2;
});

function emitVisibleDialog(value: boolean) {
  emit(UiTableSettingColumnsModal.updateVisible, value);
}

function emitUpdateValue() {
  emit(UiTableSettingColumnsModal.updateColumns, localColumns.value);
  close();
}

function close() {
  if (refModal.value) {
    refModal.value.closeModal();
  }
}

function toggleSelectAll() {
  isSelectAll.value = !isSelectAll.value;

  localColumns.value.forEach((column) => {
    column.visible = isSelectAll.value;
  });
}

function toggleVisible(column: UiTableCustomizedColumn) {
  const localColumn = localColumns.value.find((col) => col.field === column.field);

  if (localColumn) {
    localColumn.visible = !localColumn.visible;
    isSelectAll.value = !props.columns.find((column) => !column.visible);
  }
}
</script>

<style scoped lang="scss">
.table-setting-columns-modal {
  &__check-container {
    &--is-all-checkbox {
      padding-bottom: 12px;
      margin-bottom: 12px;
      border-bottom: 1px solid #E0E2E7;
    }
  }

  &__name {
    @include font16
  }

  &__buttons {
    margin-top: 24px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 16px;
  }
}
</style>
