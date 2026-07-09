<template>
  <catalogTemplatePage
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
import { catalogTemplatePage } from '@/pages/administration/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
// import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { LegalEntityDto } from '@/api/generated/locale';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.courier-companies.id'), field: 'name' },
  { label: translate('page.courier-companies.name'), field: 'inn' },
  { label: translate('page.courier-companies.activity'), field: 'kpp' },
  { label: translate('page.courier-companies.type'), field: 'bic' },
  { label: translate('page.courier-companies.legalEntities'), field: 'ogrn' },
  { label: translate('page.courier-companies.locale'), field: 'street' },
  // { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  // { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.legalEntites.getLegalEntities(activePage, filter.size, filter.search, undefined, {
    cancelToken,
  });
}

async function deleteRows(rows: LegalEntityDto | LegalEntityDto[]) {
  const isArray = Array.isArray(rows);

  const id = isArray ? rows[0].legalEntityId : rows.legalEntityId;

  return api.locale.legalEntites.deleteLegalEntity(id as unknown as string);
}

function getRoutePath(row?: LegalEntityDto) {
  return {
    name: RouterNames.administrationCourierCompaniesItem,
    params: {
      id: row ? String(row.legalEntityId) : CREATE_MODE,
    },
  };
}
</script>
