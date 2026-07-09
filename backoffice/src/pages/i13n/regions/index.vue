<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.name"
    v-model:page-size="filter.size"
    table-row-key="regionId"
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
        :placeholder="$t('page.i13n-regions.activity')"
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
import { RegionDto } from '@/api/generated/locale';
import { formatDate } from '@/helpers/date.ts';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';
import { i13nRegionCountCitiesField } from '@/pages/i13n/regions/count-cities-field';

const filter = reactive({
  size: UiTablePaginations.forty,
  name: undefined,
  activity: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-regions.regionCode'), field: 'regionId' },
  { label: translate('page.i13n-regions.regionName'), field: 'name', width: 'minmax(240px, 1fr)' },
  { label: translate('page.i13n-regions.cities'), field: 'cities', renderComponent: i13nRegionCountCitiesField },
  { label: translate('page.i13n-regions.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  { label: translate('page.i13n-regions.latitude'), field: 'latitude' },
  { label: translate('page.i13n-regions.longitude'), field: 'longitude' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: RegionDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: RegionDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.region.getRegions(activePage, filter.size, filter.name, undefined, filter.activity, {
    cancelToken,
  });
}

async function deleteRow(row: RegionDto) {
  return api.locale.region.deleteRegion(row.regionId);
}

async function loadExcel(file: File) {
  return api.locale.region.regionImportXls(file);
}
</script>
