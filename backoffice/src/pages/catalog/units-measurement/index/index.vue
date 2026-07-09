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
import { NsiValueDto } from '@/api/generated/locale';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.catalog-units-measurement.id'), field: 'id' },
  { label: translate('page.catalog-units-measurement-add.text'), field: 'value' },
  { label: translate('page.catalog-units-measurement-add.url'), field: 'url' },
  { label: translate('page.catalog-units-measurement-add.code'), field: 'code' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.unitMeasure.findAll({
    page: activePage,
    size: filter.size,
    filters: {
      q: filter.search,
    },
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: NsiValueDto[] | NsiValueDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((row) => row.id) : [rows.id];

  // eslint-disable-next-line no-underscore-dangle
  return api.locale.unitMeasure._delete(ids as unknown as Set<number>);
}

function getRoutePath(row?: NsiValueDto) {
  return {
    name: RouterNames.catalogUnitsMeasurementItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
