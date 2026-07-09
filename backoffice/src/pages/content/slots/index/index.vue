<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    can-delete-rows
    can-select-row
    :delete-title="$t('page.slots.deleteTitle')"
    :mass-delete-title="$t('page.slots.massDeleteTitle')"
    :load-table="loadTable"
    :route-path="getRoutePath"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/pages/content/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model';
import { translate } from '@/utils/i18n';
import { CREATE_MODE, RouterNames } from '@/router/model';
import api from '@/api';
import { BannerSlot } from '@/api/generated/cms';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.slots.id'), field: 'id' },
  { label: translate('page.slots.name'), field: 'name' },
  { label: translate('page.slots.code'), field: 'code' },
  { label: translate('page.slots.sizes'), field: 'sizes', renderField: (row: BannerSlot) => `${row.width}px / ${row.height}px` },
  { label: translate('page.slots.local'), field: 'locales', renderField: (row: BannerSlot) => row.locales?.map((item) => `${item.countryId} - ${item.baseStoreId}`).join(', ') },
  { label: translate('page.slots.activity'), field: 'active', fieldType: UiTableFieldType.chip },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.bannerSlots.searchBannerSlots(
    {
      page: activePage,
      size: filter.size,
      q: filter.search,
    },
    {
      cancelToken,
    },
  );
}

function getRoutePath(row?: BannerSlot) {
  return {
    name: RouterNames.contentSlotsItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}

async function deleteRows(rows: BannerSlot[] | BannerSlot) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id) : [rows.id];

  // @ts-ignore
  return api.cms.bannerSlots.deleteBannerSlots(ids);
}

</script>

<style scoped lang="scss">

</style>
