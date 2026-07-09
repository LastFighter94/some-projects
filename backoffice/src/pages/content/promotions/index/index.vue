<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  >
    <template #header="{ deleteTableRows, onAddClicked, selectedRows }">
      <promotionsHeader
        :has-selected-rows="Boolean(selectedRows.length)"
        v-model:value="filter"
        @add="onAddClicked"
        @delete="deleteTableRows"
      />
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { Promotion } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date';
import { promotionsHeader } from './header';

const filter = ref({
  size: UiTablePaginations.ten,
  search: undefined,
  filters: {
    showOnMainPage: undefined,
    activeFrom: undefined,
    activeTo: undefined,
    isActive: undefined,
    locales: undefined,
  },
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.promotions.id'), field: 'id' },
  { label: translate('page.promotions.header'), field: 'title' },
  { label: translate('page.promotions.seo'), field: 'seoCode' },
  { label: translate('page.promotions.dateActivity'), field: 'dateActivity', renderField: (row: Promotion) => `${formatDate(row.startDate as string, 'DD.MM.YYYY')} - ${formatDate(row.endDate as string, 'DD.MM.YYYY')}` },
  { label: translate('page.promotions.locale'), field: 'locales', renderField: (row: Promotion) => row.locales?.map((item) => `${item.countryId} - ${item.baseStoreId}`).join(', ') },
  { label: translate('page.promotions.activity'), field: 'active', fieldType: UiTableFieldType.chip },
  { label: translate('page.promotions.index'), field: 'sortIndex' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.promotions.searchPromotions(
    {
      page: activePage,
      size: filter.value.size,
      q: filter.value.search,
      filters: filter.value.filters,
    },
    {
      cancelToken,
    },
  );
}

async function deleteRows(rows: Promotion | Promotion[]) {
  const isArray = Array.isArray(rows);

  const id = isArray ? rows[0].id : rows.id;
  // eslint-disable-next-lin   e
  return api.cms.promotions.deletePromotion(String(id));
}

function getRoutePath(row?: Promotion) {
  return {
    name: RouterNames.contentPromotionsItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>
