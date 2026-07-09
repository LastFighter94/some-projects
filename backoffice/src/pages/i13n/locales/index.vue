<template>
  <i13nTemplateListAndEditPage
    v-model:search="filter.name"
    v-model:page-size="filter.size"
    table-row-key="locale"
    :table-columns="tableColumns"
    :filter="filter"
    :load-file="loadExcel"
    :show-search-input="false"
    :load-table="loadTable"
    :edit-modal-component="i13nEditModal"
    :table-context-menu="tableContextMenu"
  >
    <template #filters>
      <formSelect
        v-model:value="filter.activity"
        :placeholder="$t('page.i13n-languages.activity')"
        :options="activityOptions"
      />
    </template>
  </i13nTemplateListAndEditPage>
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { LocaleResponseDto } from '@/api/generated/locale';
import { i13nTemplateListAndEditPage } from '@/pages/i13n/shared/template-list-and-edit-page';
import { i13nEditModal } from './edit-modal';
import { UiTableContextMenuProps } from '@/components/ui/table/context-menu/model.ts';
import { formatDate } from '@/helpers/date.ts';
import { activityOptions } from '@/helpers/shared-data.ts';

const tableContextMenu: UiTableContextMenuProps = {
  canEdit: true,
  canDelete: false,
};

const filter = reactive({
  size: UiTablePaginations.forty,
  baseStoreId: undefined,
  countryId: undefined,
  name: undefined,
  activity: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-locales.baseStoreCode'), field: 'baseStoreId' },
  { label: translate('page.i13n-locales.country'), field: 'countryId' },
  { label: translate('page.i13n-locales.regions'), field: 'regionsIds', renderField: (row: LocaleResponseDto) => row.regionsIds?.map((item) => item).join(', ') },
  { label: translate('page.i13n-locales.locale'), field: 'locale' },
  { label: translate('page.i13n-countries.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: LocaleResponseDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: LocaleResponseDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.locale.getLocales(activePage, filter.size, undefined, filter.baseStoreId, filter.countryId, filter.activity, {
    cancelToken,
  });
}

async function loadExcel(file: File) {
  return api.locale.locale.localesImportXls(file);
}
</script>
