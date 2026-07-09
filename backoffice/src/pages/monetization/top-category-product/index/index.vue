<template>
  <monetizationTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    can-select-row
    can-customize
    :search-placeholder="$t('page.top-category-product.searchPlaceholder')"
    :delete-title="$t('page.top-category-product.deleteTitle')"
    :mass-delete-title="$t('page.top-category-product.massDeleteTitle')"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { monetizationTemplatePage } from '@/pages/monetization/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { TopCategoryProduct } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date.ts';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.top-category-product.id'), field: 'id' },
  { label: translate('page.top-category-product.category'), field: 'category' },
  { label: translate('page.top-category-product.period'), sortKey: 'startDate', field: 'period', renderField: (row: TopCategoryProduct) => `${formatDate(row.startDate as string, 'DD.MM.YYYY')} - ${formatDate(row.endDate as string, 'DD.MM.YYYY')}` },
  { label: translate('page.top-category-product.locale'), sortKey: 'locale', field: 'locales', renderField: (row: TopCategoryProduct) => `${row.locale?.baseStoreId} - ${row.locale?.countryId}` },
  { label: translate('page.top-category-product.activity'), sortKey: 'active', field: 'active', fieldType: UiTableFieldType.chip },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.topCategoryProduct.searchTopCategoryProducts({
    page: activePage,
    size: filter.size,
    q: filter.search,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: TopCategoryProduct[] | TopCategoryProduct) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  // @ts-ignore
  return api.cms.topCategoryProduct.deleteTopCategoryProducts(ids);
}

function getRoutePath(row?: TopCategoryProduct) {
  return {
    name: RouterNames.monetizationTopCategoryProductItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
