<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.name"
    v-model:page-size="filter.size"
    table-row-key="cityId"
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
        :placeholder="$t('page.i13n-cities.activity')"
        :options="activityOptions"
      />
    </template>
  </i13nTemplateListAndEditPage>
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { activityOptions } from '@/helpers/shared-data.ts';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { CityDto } from '@/api/generated/locale';
import { formatDate } from '@/helpers/date.ts';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';

const filter = reactive({
  size: UiTablePaginations.forty,
  name: undefined,
  activity: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-cities.cityCode'), field: 'cityId' },
  { label: translate('page.i13n-cities.cityName'), field: 'name', width: 'minmax(240px, 1fr)' },
  { label: translate('page.i13n-cities.regionCode'), field: 'regionId' },
  { label: translate('page.i13n-cities.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  { label: translate('page.i13n-cities.latitude'), field: 'latitude' },
  { label: translate('page.i13n-cities.longitude'), field: 'longitude' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: CityDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: CityDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.city.getCities(activePage, filter.size, filter.name, filter.activity, {
    cancelToken,
  });
}

async function deleteRow(row: CityDto) {
  return api.locale.city.deleteCity(row.cityId);
}

async function loadExcel(file: File) {
  return api.locale.city.citiesImportXls(file);
}
</script>
