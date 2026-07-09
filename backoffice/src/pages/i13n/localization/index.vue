<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.value"
    v-model:page-size="filter.size"
    table-row-key=""
    :table-columns="tableColumns"
    :filter="filter"
    :load-file="loadExcel"
    :load-table="loadTable"
    :delete-row="deleteRow"
    :edit-modal-component="i13nEditModal"
  >
    <template #filters>
      <formSelect
        v-model:value="filter.languageIds"
        :placeholder="$t('page.i13n-localization.languageCode')"
        :options="languageOptions"
        :is-multiple="true"
        :is-loading="isLoadingLanguageOptions"
      />
    </template>
  </i13nTemplateListAndEditPage>
</template>

<script lang="ts" setup>
import { onMounted, reactive } from 'vue';
import { CancelToken } from 'axios';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { LocalizationResponseDto } from '@/api/generated/locale';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';
import { fetchLanguages, isLoadingLanguageOptions, languageOptions } from '@/pages/i13n/shared/select-options-value';
import { formatDate } from '@/helpers/date.ts';

const filter = reactive({
  size: UiTablePaginations.forty,
  languageIds: [],
  value: undefined,
  description: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-localization.languageCode'), field: 'languageId', width: '140px' },
  { label: translate('page.i13n-localization.language'), field: 'language' },
  { label: translate('page.i13n-localization.locale'), field: 'locale' },
  { label: translate('page.i13n-localization.description'), field: 'description' },
  { label: translate('page.i13n-localization.tokenKey'), field: 'tokenKey' },
  { label: translate('page.i13n-localization.value'), field: 'value' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: LocalizationResponseDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: LocalizationResponseDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

onMounted(() => {
  fetchLanguages();
});

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.localization.getLocalizations(activePage, filter.size, filter.languageIds, filter.value, {
    cancelToken,
  });
}

async function deleteRow(row: LocalizationResponseDto) {
  return api.locale.localization.deleteLocalization(row.locale, row.languageId, row.tokenKey);
}

async function loadExcel(file: File) {
  return api.locale.localization.localizationsImportXls(file);
}
</script>
