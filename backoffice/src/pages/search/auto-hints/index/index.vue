<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    v-model:sort="filter.sort"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
    :delete-title="$t('page.auto-hints.deleteAutoHint')"
    :mass-delete-title="$t('page.auto-hints.deleteAutoHints')"
    table-row-key="id"
    can-customize
  >
    <template #header="{ deleteTableRows, onAddClicked, selectedRows }">
      <templatePageHeader
        :has-selected-rows="Boolean(selectedRows.length)"
        v-model:search="filter.search"
        :search-placeholder="translate('page.auto-hints.searchAutoHintsOrId')"
        @add="onAddClicked"
        @delete="deleteTableRows"
      />
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableSortDirection } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { LinkFullDto } from '@/api/generated/link';
import { CatalogTemplatePageRouteObject } from '@/pages/catalog/shared/template-page/model';
import { GetAll1SortDirectionEnum } from '@/api/generated/productSearch';

const filter = ref({
  size: UiTablePaginations.ten,
  search: undefined,
  sort: {
    key: undefined,
    direction: UiTableSortDirection.desc,
  },
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.auto-hints.autoHints'), field: 'suggestion', width: '70%', sortKey: 'suggestion' },
  { label: translate('page.auto-hints.sortIndex'), field: 'rating', sortKey: 'rating' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  const direction: GetAll1SortDirectionEnum | undefined = filter.value.sort.key ? filter.value.sort.direction.toUpperCase() as GetAll1SortDirectionEnum : undefined;

  return api.productSearch.suggestion.getAll1(activePage, filter.value.size, filter.value.search, filter.value.sort.key, direction, {
    cancelToken,
  });
}

async function deleteRows(rows: LinkFullDto[] | LinkFullDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id as string) : rows.id as string;

  // eslint-disable-next-line
  return isArray ? api.productSearch.suggestion.deleteAll1(ids as Array<string>) : api.productSearch.suggestion.delete1(String(ids));
}

function getRoutePath(row?: LinkFullDto): CatalogTemplatePageRouteObject {
  return {
    name: RouterNames.autoHintsItem,
    params: {
      id: row ? row.id as string : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
