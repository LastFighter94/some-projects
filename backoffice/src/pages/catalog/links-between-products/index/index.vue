<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
    table-row-key="id"
    can-customize
  >
    <template #header="{ deleteTableRows, onAddClicked }">
      <templatePageHeader
        v-model:search="filter.search"
        :search-placeholder="translate('page.links-between-products.searchCodeOrNameProduct')"
        @add="onAddClicked"
        @delete="deleteTableRows"
      />
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { LinkFullDto } from '@/api/generated/link';
import { CatalogTemplatePageRouteObject } from '@/pages/catalog/shared/template-page/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.links-between-products.id'), field: 'id', visible: false },
  { label: translate('page.links-between-products.codeAndNameMainProduct'), field: 'productId', width: '300px' },
  { label: translate('page.links-between-products.codeAndNameLinkedProduct'), field: 'linkedProductId', width: '300px' },
  { label: translate('page.links-between-products.linkName'), field: 'name', renderField: (row: LinkFullDto) => (row.name) },
  { label: translate('page.links-between-products.sortIndex'), field: 'sortIndex' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.link.link.findByName(filter.search || '', activePage, filter.size, undefined, undefined, {
    cancelToken,
  });
}

async function deleteRows(rows: LinkFullDto[] | LinkFullDto) {
  const isArray = Array.isArray(rows);

  const ids: Array<string> = isArray ? rows.map((item) => item.id as string) : [rows.id as string];

  return api.link.link.deleteList(ids);
}

function getRoutePath(row?: LinkFullDto): CatalogTemplatePageRouteObject {
  return {
    name: RouterNames.linksBetweenProductsItem,
    params: {
      id: row ? row.id as string : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
