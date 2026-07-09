<template>
  <monetizationTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    can-select-row
    can-customize
    :delete-title="$t('page.product-card-protection.deleteTitle')"
    :mass-delete-title="$t('page.product-card-protection.massDeleteTitle')"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { monetizationTemplatePage } from '@/pages/monetization/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { ProductCardProtection } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date.ts';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: '',
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.product-card-protection.id'), field: 'id' },
  // { label: translate('page.product-card-protection.sap'), field: 'sap' },
  // { label: translate('page.product-card-protection.barcode'), field: 'barcode' },
  // { label: translate('page.product-card-protection.name'), field: 'name' },
  { label: translate('page.product-card-protection.period'), field: 'period', renderField: (row: ProductCardProtection) => `${formatDate(row.dateFrom as string, 'DD.MM.YYYY')} - ${formatDate(row.dateTo as string, 'DD.MM.YYYY')}` },
  { label: translate('page.product-card-protection.locale'), field: 'locales', renderField: (row: ProductCardProtection) => `${row.locale?.baseStoreId} - ${row.locale?.countryId}` },
  { label: translate('page.product-card-protection.activity'), field: 'active', fieldType: UiTableFieldType.chip },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.productCardProtection.searchProtections({
    page: activePage,
    size: filter.size,
    q: filter.search,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: ProductCardProtection[] | ProductCardProtection) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  // @ts-ignore
  return api.cms.productCardProtection.bulkDeleteProtections(ids);
}

function getRoutePath(row?: ProductCardProtection) {
  return {
    name: RouterNames.monetizationProductCardProtectionItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
