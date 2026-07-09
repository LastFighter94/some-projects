<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key=""
    :table-columns="tableColumns"
    :filter="filter"
    :load-file="loadExcel"
    :load-table="loadTable"
    :delete-row="deleteRow"
    :edit-modal-component="i13nEditModal"
    @saved:item="fetchPriceTypes"
    @deleted:item="fetchPriceTypes"
  >
    <template #filters>
      <formSelect
        v-model:value="filter.type"
        :placeholder="$t('page.i13n-priceTypes.priceType')"
        :options="priceTypeOptions"
        :is-loading="isLoadingPriceTypes"
        is-multiple
      />
      <formSelect
        v-model:value="filter.activity"
        :placeholder="$t('page.i13n-priceTypes.activity')"
        :options="activityOptions"
      />
    </template>
  </i13nTemplateListAndEditPage>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref } from 'vue';
import { CancelToken } from 'axios';
import api from '@/api';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { PriceTypeDto } from '@/api/generated/locale';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';
import { formatDate } from '@/helpers/date.ts';
import { activityOptions } from '@/helpers/shared-data.ts';
import { formSelect } from '@/components/form/select';
import { FormSelectOption } from '@/components/form/select/model.ts';

const filter = reactive({
  size: UiTablePaginations.forty,
  activity: undefined,
  search: undefined,
  type: [],
});

const isLoadingPriceTypes = ref(false);
const priceTypeOptions = ref<Array<FormSelectOption>>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-priceTypes.priceTypeCode'), field: 'priceTypeId' },
  { label: translate('page.i13n-priceTypes.type'), field: 'type' },
  { label: translate('page.i13n-priceTypes.locale'), field: 'locale' },
  { label: translate('page.i13n-priceTypes.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  { label: translate('page.i13n-priceTypes.baseType'), field: 'baseType', renderField: (row: PriceTypeDto) => Number(row.baseType) },
  { label: translate('page.i13n-priceTypes.description'), field: 'description' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: PriceTypeDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: PriceTypeDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

onMounted(() => {
  fetchPriceTypes();
});

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.price.getPriceTypes(activePage, filter.size, filter.search, filter.type, filter.activity, {
    cancelToken,
  });
}

async function deleteRow(row: PriceTypeDto) {
  return api.locale.price.deletePriceType(row.priceTypeId);
}

async function loadExcel(file: File) {
  return api.locale.price.priceTypeImportXls(file);
}

async function fetchPriceTypes() {
  try {
    isLoadingPriceTypes.value = true;

    const { data } = await api.locale.price.getPriceTypes1();

    priceTypeOptions.value = data.map((val) => ({
      label: val,
      value: val,
    }));
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingPriceTypes.value = false;
  }
}
</script>
