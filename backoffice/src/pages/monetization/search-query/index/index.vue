<template>
  <monetizationTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    v-model:sort="filter.sort"
    :table-columns="tableColumns"
    :filter="filter"
    can-select-row
    can-customize
    :search-placeholder="$t('page.search-query.searchPlaceholder')"
    :delete-title="$t('page.search-query.deleteTitle')"
    :mass-delete-title="$t('page.search-query.massDeleteTitle')"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CancelToken } from 'axios';
import { monetizationTemplatePage } from '@/pages/monetization/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType, UiTableSort, UiTableSortDirection } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { SearchQuery, SearchRequestDto } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date.ts';

const filter = ref({
  size: UiTablePaginations.forty,
  sort: {},
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.search-query.name'), field: 'name', sortKey: 'name' },
  { label: translate('page.search-query.queries'), field: 'queries', sortKey: 'queries', renderField: (row: SearchQuery) => row.queries?.map((item) => item).join(', ') },
  { label: translate('page.search-query.productIds'), field: 'productIds', sortKey: 'products', renderField: (row: SearchQuery) => row.products?.map((item) => item.name).join(', ') },
  { label: translate('page.search-query.period'), field: 'period', sortKey: 'startDate', renderField: (row: SearchQuery) => `${formatDate(row.startDate as string, 'DD.MM.YYYY')} - ${formatDate(row.endDate as string, 'DD.MM.YYYY')}` },
  { label: translate('page.search-query.locales'), field: 'locales', sortKey: 'locales', renderField: (row: SearchQuery) => row.locales?.map((item) => `${item.baseStoreId} - ${item.countryId}`).join(', ') },
  { label: translate('page.search-query.isActive'), field: 'isActive', fieldType: UiTableFieldType.chip, sortKey: 'isActive' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  const searchParams:SearchRequestDto = {
    page: activePage,
    size: filter.value.size,
    q: filter.value.search ? filter.value.search : undefined,
  };

  if ((filter.value.sort as UiTableSort)?.key) {
    searchParams.sort = (filter.value.sort as UiTableSort)?.key;
  }

  if ((filter.value.sort as UiTableSort)?.key && (filter.value.sort as UiTableSort).direction === UiTableSortDirection.desc) {
    searchParams.desc = true;
  }

  return api.cms.searchQuery.searchSearchQueries1(searchParams, {
    cancelToken,
  });
}

async function deleteRows(rows: SearchQuery[] | SearchQuery) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  return api.cms.searchQuery.bulkDeleteSearchQueries(ids as string[]);
}

function getRoutePath(row?: SearchQuery) {
  return {
    name: RouterNames.monetizationSearchQueryItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
