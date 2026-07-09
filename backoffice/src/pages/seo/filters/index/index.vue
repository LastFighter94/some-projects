<template>
  <seoTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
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
import { seoTemplatePage } from '@/pages/seo/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { SeoFacetDto } from '@/api/generated/product';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.filters.id'), field: 'id' },
  { label: translate('page.filters.attribute'), field: 'attribute', renderField: (row) => row.attribute.name as string },
  { label: translate('page.filters.attributeValue'), field: 'attributeValue', renderField: (row) => row.value.value as string },
  { label: translate('page.filters.seoFilterValue'), field: 'seoFacet' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.product.seoFacet.findAll3(filter.search, undefined, {
    cancelToken,
  });
}

async function deleteRows(rows: SeoFacetDto[] | SeoFacetDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  // @ts-ignore
  return api.product.seoFacet.delete3(ids);
}

function getRoutePath(row?: SeoFacetDto) {
  return {
    name: RouterNames.seoFiltersItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
