<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :title="$t('menu.regions')"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/pages/catalog/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { StoreTypeDto } from '@/api/generated/locale';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.main-product-attributes.id'), field: 'typeId' },
  { label: translate('page.main-product-attributes.code'), field: 'description' },
  { label: translate('page.main-product-attributes.name'), field: 'description' },
  { label: translate('page.main-product-attributes.type'), field: 'typeId' },
  { label: translate('page.main-product-attributes.required'), field: 'activity' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.storeType.getStoreTypes(activePage, filter.size, filter.search, {
    cancelToken,
  });
}

async function deleteRows(rows: StoreTypeDto[] | StoreTypeDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.typeId).join(',') : rows.typeId;

  return api.locale.storeType.deleteStoreType(ids);
}

function getRoutePath(row?: StoreTypeDto) {
  return {
    name: RouterNames.catalogMainProductAttributesItem,
    params: {
      id: row ? row.typeId : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
