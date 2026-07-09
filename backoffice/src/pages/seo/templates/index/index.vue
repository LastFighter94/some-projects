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
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
// import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { CategorySeoFacetDto } from '@/api/generated/product';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.templates.id'), field: 'id', renderField: (row) => row.category.id },
  { label: translate('page.templates.name'), field: 'name', renderField: (row) => row.category.name },
  { label: translate('page.templates.activity'), field: 'active', fieldType: UiTableFieldType.chip },
  // { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  // { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.product.categorySeoFacet.findAll4(
  //   {
  //   page: activePage,
  //   size: filter.size,
  //   filters: {
  //     q: filter.search,
  //   },
  // },
    {
      cancelToken,
    },
  );
}

async function deleteRows(rows: CategorySeoFacetDto[] | CategorySeoFacetDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.category?.id) : [rows.category?.id];

  // @ts-ignore
  return api.product.categorySeoFacet.delete4(ids);
}

function getRoutePath(row?: CategorySeoFacetDto) {
  return {
    name: RouterNames.seoTemplatesItem,
    params: {
      id: row ? String(row.category?.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
