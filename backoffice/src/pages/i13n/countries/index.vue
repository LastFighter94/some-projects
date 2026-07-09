<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.name"
    v-model:page-size="filter.size"
    table-row-key="countryId"
    :table-columns="tableColumns"
    :filter="filter"
    :load-file="loadExcel"
    :load-table="loadTable"
    :delete-row="deleteRow"
    :edit-modal-component="i13nEditModal"
  >
    <template #filters>
      <formSelect
        v-model:value="filter.activity"
        :placeholder="$t('page.i13n-countries.activity')"
        :options="activityOptions"
      />

      <formSelect
        v-if="false"
        v-model:value="metros"
        placeholder="Супер Метро - ТЕСТ"
        :async-options-composable="useMetroOptions"
      />
    </template>
  </i13nTemplateListAndEditPage>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { CancelToken } from 'axios';
import { activityOptions } from '@/helpers/shared-data.ts';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { CountryDto } from '@/api/generated/locale';
import { formatDate } from '@/helpers/date.ts';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';
import { useMetroOptions } from '@/pages/i13n/shared/composables/useMetroOptions.ts';

const filter = reactive({
  size: UiTablePaginations.forty,
  name: undefined,
  activity: undefined,
  cityId: undefined,
});

const metros = ref('');

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-countries.countryCode'), field: 'countryId' },
  { label: translate('page.i13n-countries.country'), field: 'name' },
  { label: translate('page.i13n-countries.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: CountryDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: CountryDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.countries.getCountries(activePage, filter.size, filter.name, filter.activity, {
    cancelToken,
  });
}

async function deleteRow(row: CountryDto) {
  return api.locale.countries.deleteCountry(row.countryId);
}

async function loadExcel(file: File) {
  return api.locale.countries.countriesImportXls(file);
}
</script>
