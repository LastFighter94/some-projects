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
import { CREATE_MODE, RouterNames } from '@/router/model';
import { LinkTypeDto } from '@/api/generated/link';
import { CatalogTemplatePageRouteObject } from '@/pages/catalog/shared/template-page/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.names-links-between-products.id'), field: 'id' },
  { label: translate('page.names-links-between-products.name'), field: 'name' },
  // { label: translate('page.names-links-between-products.linkedProduct'), field: 'linkedProductId' },
  // { label: translate('page.names-links-between-products.linkName'), field: 'name', renderField: (row: LinkTypeDto) => (row.name) },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.link.type.findByName1(filter.search, activePage, filter.size, {
    cancelToken,
  });
}

async function deleteRows(rows: LinkTypeDto[] | LinkTypeDto) {
  const isArray = Array.isArray(rows);

  const ids: Array<string> = isArray ? rows.map((item) => item.id as string) : [rows.id as string];

  return api.link.type.deleteList1(ids);
}

function getRoutePath(row?: LinkTypeDto): CatalogTemplatePageRouteObject {
  return {
    name: RouterNames.namesLinksBetweenProductsItem,
    params: {
      id: row ? row.id as string : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
