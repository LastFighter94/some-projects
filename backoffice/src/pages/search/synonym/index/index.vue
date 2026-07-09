<template>
  <monetizationTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    can-select-row
    can-customize
    :delete-title="$t('page.synonym.deleteTitle')"
    :mass-delete-title="$t('page.synonym.massDeleteTitle')"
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
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { SynonymDto } from '@/api/generated/productSearch';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.synonym.synonymFrom'), field: 'synonymFrom' },
  { label: translate('page.synonym.synonymTo'), field: 'synonymTo' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.productSearch.synonym.getAll(activePage, filter.size, filter.search, undefined, undefined, {
    cancelToken,
  });
}

async function deleteRows(rows: SynonymDto[] | SynonymDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  return api.productSearch.synonym.deleteAll(ids as string[]);
}

function getRoutePath(row?: SynonymDto) {
  return {
    name: RouterNames.synonymItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
