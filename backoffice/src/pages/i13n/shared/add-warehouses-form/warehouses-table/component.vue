<template>
  <blockLoader
    :status="loaderStatus"
  >
    <div :class="b()">
      <uiTable
        :columns="tableColumns"
        :class="b('table')"
        :rows="tableRows"
        row-key="storeId"
        :can-select-row="false"
        :show-load-more-button="false"
        @update:row="onUpdate"
      />
    </div>
  </blockLoader>
</template>

<script setup lang="ts">
import { PropType, ref, watch } from 'vue';
import { useStyle } from '@/utils/style';
import api from '@/api';
import { AddProductsModalFormTableEvents } from './model';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model';
import { blockLoader } from '@/components/blocks/loader';
import { UiTableColumn } from '@/components/ui/table/model';
import { uiTable } from '@/components/ui/table';
import { translate } from '@/utils/i18n';
import { StoreDto, StoreResponseDto } from '@/api/generated/locale';
import { deleteItem } from './delete-item';

const emit = defineEmits(Object.values(AddProductsModalFormTableEvents));

const props = defineProps({
  /**
   * v-model:values
   */
  values: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
});

const { b } = useStyle('add-products-table');

const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const tableRows = ref<Array<StoreDto>>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.add-warehouses-form.code'), field: 'storeId' },
  { label: translate('page.add-warehouses-form.name'), field: 'name' },
  { label: translate('page.add-warehouses-form.district'), field: 'storeInfo', renderField: (row: StoreResponseDto) => row.storeInfo?.region?.map((item) => item.name).join(', ') },
  { label: translate('page.add-warehouses-form.subway'), field: 'typeId' },
  { label: '', field: '', renderComponent: deleteItem, width: '44px' },
];

async function fetchStores() {
  loaderStatus.value = BlockLoaderStatuses.loading;

  try {
    // @ts-ignore
    const res = await api.locale.store.getStoresByIds(props.values);
    // @ts-ignore
    tableRows.value = res.data;
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}

function onUpdate({ row }: { row: string }) {
  const items = props.values.filter((item) => item !== row);

  emit(AddProductsModalFormTableEvents.updateValues, items);
}

watch(() => props.values, () => {
  fetchStores();
}, {
  immediate: true,
});

</script>

<style scoped lang="scss">

</style>
