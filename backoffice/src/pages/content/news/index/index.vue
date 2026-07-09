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
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/pages/content/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { News } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date';

const filter = reactive({
  size: UiTablePaginations.ten,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.news.id'), field: 'id' },
  { label: translate('page.news.header'), field: 'title' },
  { label: translate('page.news.seo'), field: 'seoCode' },
  { label: translate('page.news.locale'), field: 'locales', renderField: (row: News) => row.locales.map((item) => `${item.countryId} - ${item.baseStoreId}`).join(', ') },
  { label: translate('page.news.region'), field: 'regionIds', renderField: (row: News) => row.regionIds?.join(', ') || translate('page.news.allRegions') },
  { label: translate('page.news.activity'), field: 'active', fieldType: UiTableFieldType.chip },
  { label: translate('page.news.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm'), visible: false },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.news.searchNews(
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

async function deleteRows(rows: News | News[]) {
  const isArray = Array.isArray(rows);

  const id = isArray ? rows[0].id : rows.id;
  // eslint-disable-next-line
  return api.cms.news.deleteNews1(String(id));
}

function getRoutePath(row?: News) {
  return {
    name: RouterNames.contentNewsItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>
