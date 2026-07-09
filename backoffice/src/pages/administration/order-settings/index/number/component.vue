<template>
  <catalogTemplatePage
    v-model:search="filter.filters.q"
    v-model:page-size="filter.size"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  >
    <template #header>
      <orderSettingsNumberHeader
        v-model:value="filter"
      />
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { NumberSettingsDto } from '@/api/generated/oms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { orderSettingsNumberHeader } from './header';

const filter = ref({
  size: UiTablePaginations.forty,
  filters: {
    q: '',
    deliveryService: undefined,
    locale: undefined,
    method: undefined,
    platform: undefined,
    type: undefined,
  },
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-settings-number.id'), field: 'id' },
  { label: translate('page.order-settings-number.prefix'), field: 'prefix' },
  { label: translate('page.order-settings-number.name'), field: 'name' },
  { label: translate('page.order-settings-number.locale'), field: 'locale', renderField: (row) => `${row.locale.countryId}-${row.locale.baseStoreId}` },
  { label: translate('page.order-settings-number.method'), field: 'method' },
  { label: translate('page.order-settings-number.type'), field: 'type' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.administration.number.findPage2({
    page: activePage,
    size: filter.value.size,
    filters: filter.value.filters,
  }, { cancelToken });
}

function getRoutePath(row?: NumberSettingsDto) {
  return {
    name: RouterNames.administrationOrderSettingsNumberItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}

async function deleteRows(rows: NumberSettingsDto | NumberSettingsDto[]) {
  // const isArray = Array.isArray(rows);

  // const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  // TODO: поправить api с бека что бы принимал массив id
  // @ts-ignore
  return api.administration.number.delete2(rows.id as number);
}
</script>
