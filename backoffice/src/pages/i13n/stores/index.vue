<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.param"
    v-model:page-size="filter.size"
    table-row-key="code"
    :table-columns="tableColumns"
    :filter="filter"
    :load-file="loadExcel"
    :load-table="loadTable"
    :delete-row="deleteRow"
    :edit-modal-component="i13nEditModal"
  >
    <template #filters>
      <formSelect
        v-model:value="filter.activity"
        :placeholder="$t('page.i13n-stores.activity')"
        :options="activityOptions"
      />
    </template>
  </i13nTemplateListAndEditPage>
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { activityOptions } from '@/helpers/shared-data.ts';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { StoreResponseDto, StoreDto } from '@/api/generated/locale';
import { formatDate } from '@/helpers/date.ts';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';

const filter = reactive({
  size: UiTablePaginations.forty,
  code: undefined,
  param: undefined,
  activity: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-stores.code'), field: 'storeId' },
  { label: translate('page.i13n-stores.name'), field: 'name' },
  { label: translate('page.i13n-stores.baseStore'), field: 'baseStoreId', renderField: (row: StoreResponseDto) => row.storeInfo?.baseStore?.baseStoreId as string },
  { label: translate('page.i13n-stores.storeTypeCode'), field: 'typeId' },
  { label: translate('page.i13n-stores.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  { label: translate('page.i13n-stores.region'), field: 'region', renderField: (row: StoreResponseDto) => row.storeInfo?.region?.map((item) => `${item.regionId} - ${item.name}`)?.join(', ') as string },
  { label: translate('page.i13n-stores.metro'), field: 'metro', renderField: (row: StoreResponseDto) => row.storeInfo?.metro?.map((item) => `${item.code} - ${item.name}`).join(', ') as string },
  { label: translate('page.i13n-stores.inn'), field: 'inn', renderField: (row: StoreResponseDto) => (row.storeInfo?.legalEntities || []).map((item) => item.inn).join(', ') },
  { label: translate('page.i13n-stores.address'), field: 'address', renderField: (row: StoreResponseDto) => row.storeInfo?.address as string },
  { label: translate('page.i13n-stores.phone'), field: 'phone', renderField: (row: StoreResponseDto) => row.storeInfo?.phone as string },
  { label: translate('page.i13n-stores.email'), field: 'email', renderField: (row: StoreResponseDto) => row.storeInfo?.email as string },
  { label: translate('page.i13n-stores.workTime'), field: 'workTime' },
  { label: translate('page.i13n-stores.latitude'), field: 'latitude', renderField: (row: StoreResponseDto) => String(row.storeInfo?.latitude || '') },
  { label: translate('page.i13n-stores.longitude'), field: 'longitude', renderField: (row: StoreResponseDto) => String(row.storeInfo?.longitude || '') },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: StoreResponseDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: StoreResponseDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.store.getStorehouses(activePage, filter.size, filter.param, undefined, filter.activity, undefined, {
    cancelToken,
  });
}

async function deleteRow(row: StoreDto) {
  return api.locale.store.deleteStore(row.storeId);
}

async function loadExcel(file: File) {
  return api.locale.store.storesImportXls(file);
}
</script>
