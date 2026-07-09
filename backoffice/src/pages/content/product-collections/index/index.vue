<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    can-delete-rows
    can-select-row
    :delete-title="$t('page.product-collections.deleteTitle')"
    :mass-delete-title="$t('page.product-collections.massDeleteTitle')"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/pages/content/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { type ProductCollection } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.ten,
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.product-collections.id'), field: 'id' },
  { label: translate('page.product-collections.name'), field: 'name' },
  { label: translate('page.product-collections.code'), field: 'code' },
  { label: translate('page.product-collections.locale'), field: 'locales', renderField: (row: ProductCollection) => row.locales.map((item) => `${item.countryId} - ${item.baseStoreId}`).join(', ') },
  { label: translate('page.product-collections.activity'), field: 'active', fieldType: UiTableFieldType.chip },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.productCollection.searchProductCollections(
    {
      page: activePage,
      size: filter.size,
      q: filter.search,
    },
    {
      cancelToken,
    },
  );
}

async function deleteRows(rows: ProductCollection | ProductCollection[]) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];
  // eslint-disable-next-line
  return api.cms.productCollection.deleteProductCollections(ids as string[]);
}

function getRoutePath(row?: ProductCollection) {
  return {
    name: RouterNames.contentProductCollectionsItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>
