<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    can-select-row
    can-customize
    :delete-title="$t('page.i13n-storehouse-brand.deleteTitle')"
    :mass-delete-title="$t('page.i13n-storehouse-brand.massDeleteTitle')"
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
import api from '@/api';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { StorehouseBrand } from '@/api/generated/locale';
import { BrandLogo } from './brand-logo';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-storehouse-brand.name'), field: 'name' },
  { label: translate('page.i13n-storehouse-brand.code'), field: 'code' },
  { label: translate('page.i13n-storehouse-brand.logoUrl'), field: 'logoUrl', renderComponent: BrandLogo, width: '40px' },
  { label: translate('page.i13n-storehouse-brand.markerColor'), field: 'markerColor' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.storehouseBrand.getAllBrands({
    cancelToken,
  });
}

async function deleteRows(rows: StorehouseBrand[] | StorehouseBrand) {
  const isArray = Array.isArray(rows);

  // const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  const id = isArray ? rows[0].id : rows.id;

  return api.locale.storehouseBrand.deleteBrand(id as number);
}

function getRoutePath(row?: StorehouseBrand) {
  return {
    name: RouterNames.i13nStorehouseBrandItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
