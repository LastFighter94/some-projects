<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key="languageId"
    :table-columns="tableColumns"
    :filter="filter"
    :load-file="loadExcel"
    :load-table="loadTable"
    :delete-row="deleteRow"
    :edit-modal-component="i13nEditModal"
  />
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import api from '@/api';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { StoreTypeDto } from '@/api/generated/locale';
import { formatDate } from '@/helpers/date.ts';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-storeTypes.typeId'), field: 'typeId' },
  { label: translate('page.i13n-storeTypes.description'), field: 'description', width: 'minmax(350px, 2.3fr)' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: StoreTypeDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: StoreTypeDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.storeType.getStoreTypes(activePage, filter.size, filter.search, {
    cancelToken,
  });
}

async function deleteRow(row: StoreTypeDto) {
  return api.locale.storeType.deleteStoreType(row.typeId);
}

async function loadExcel(file: File) {
  return api.locale.storeType.storeTypeImportXls(file);
}
</script>
