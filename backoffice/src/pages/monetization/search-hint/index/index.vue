<template>
  <monetizationTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    v-model:sort="filter.sort"
    :table-columns="tableColumns"
    :filter="filter"
    can-select-row
    can-customize
    :delete-title="$t('page.search-hint.deleteTitle')"
    :mass-delete-title="$t('page.search-hint.massDeleteTitle')"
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
import { SearchHint, SearchRequestDto } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date.ts';

const filter = ref({
  size: UiTablePaginations.forty,
  sort: {},
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.search-hint.hint'), field: 'hint', sortKey: 'hint' },
  { label: translate('page.search-hint.url'), field: 'url', sortKey: 'url' },
  { label: translate('page.search-hint.period'), field: 'period', sortKey: 'createdAt', renderField: (row: SearchHint) => `${formatDate(row.startDate as string, 'DD.MM.YYYY')} - ${formatDate(row.endDate as string, 'DD.MM.YYYY')}` },
  { label: translate('page.search-hint.activity'), field: 'isActive', fieldType: UiTableFieldType.chip, sortKey: 'isActive' },
  { label: translate('page.search-hint.locale'), field: 'locales', sortKey: 'locales', renderField: (row: SearchHint) => row.locales?.map((item) => `${item.baseStoreId} - ${item.countryId}`).join(', ') },
  { label: translate('page.search-hint.sortIndex'), field: 'sortIndex', sortKey: 'sortIndex' },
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

  return api.cms.searchHint.searchSearchHints(searchParams, {
    cancelToken,
  });
}

async function deleteRows(rows: SearchHint[] | SearchHint) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  return api.cms.searchHint.bulkDeleteSearchHints(ids as string[]);
}

function getRoutePath(row?: SearchHint) {
  return {
    name: RouterNames.monetizationSearchHintItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
