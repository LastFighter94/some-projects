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
import { LabelDto } from '@/api/generated/locale';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.labels.id'), field: 'id' },
  { label: translate('page.labels.name'), field: 'name' },
  { label: translate('page.labels.code'), field: 'code' },
  { label: translate('page.labels.type'), field: 'type' },
  { label: translate('page.labels.activityStart'), field: 'activeFrom', renderField: (row) => formatDate(row.activeFrom as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('page.labels.activityEnd'), field: 'activeTo', renderField: (row) => formatDate(row.activeTo as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.label.findAll3({
    page: activePage,
    size: filter.size,
    filters: {
      q: filter.search,
    },
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: LabelDto[] | LabelDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((row) => row.id) : [rows.id];

  return api.locale.label.delete6(ids as unknown as Set<number>);
}

function getRoutePath(row?: LabelDto) {
  return {
    name: RouterNames.labelsItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
