<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    can-delete-rows
    can-select-row
    :delete-title="$t('page.banners.deleteTitle')"
    :mass-delete-title="$t('page.banners.massDeleteTitle')"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  >
    <template #header="{ deleteTableRows, onAddClicked, selectedRows }">
      <bannersHeader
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
import { Banner } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date.ts';
import { BannerPhoto } from '@/pages/content/banners/index/banner-photo';
import { bannersHeader } from './header';

const filter = ref({
  search: undefined,
  size: UiTablePaginations.ten,
  filters: {
    slot: undefined,
    activeFrom: undefined,
    activeTo: undefined,
    sortIndex: undefined,
    isActive: undefined,
    locales: undefined,
  },
});

const tableColumns:Array<UiTableColumn> = [
  { label: 'Фото', field: 'photo', renderComponent: BannerPhoto, width: '260px' },
  // { label: translate('page.banners.id'), field: 'id' },
  { label: translate('page.banners.header'), field: 'name' },
  { label: translate('page.banners.slot'), field: 'slots', renderField: (row: Banner) => row.slots?.map((item) => item).join(', ') },
  { label: translate('page.banners.locale'), field: 'locales', renderField: (row: Banner) => row.locales?.map((item) => `${item.countryId} - ${item.baseStoreId}`).join(', ') },
  { label: translate('page.banners.activity'), field: 'active', fieldType: UiTableFieldType.chip },
  { label: translate('page.promotions.dateActivity'), field: 'dateActivity', renderField: (row: Banner) => `${formatDate(row.activeFrom as string, 'DD.MM.YYYY')} - ${formatDate(row.activeTo as string, 'DD.MM.YYYY')}` },
  { label: translate('page.promotions.index'), field: 'sortIndex' },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.banners.searchBanners(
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

async function deleteRows(rows: Banner | Banner[]) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  // @ts-ignore
  return api.cms.banners.deleteBanners(ids);
}

function getRoutePath(row?: Banner) {
  return {
    name: RouterNames.contentBannersItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>
