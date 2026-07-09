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
import { Article } from '@/api/generated/cms';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { formatDate } from '@/helpers/date';

const filter = reactive({
  size: UiTablePaginations.ten,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.articles.id'), field: 'id' },
  { label: translate('page.articles.header'), field: 'title' },
  { label: translate('page.articles.seo'), field: 'seoCode' },
  { label: translate('page.articles.locale'), field: 'locales', renderField: (row: Article) => row.locales.map((item) => `${item.countryId} - ${item.baseStoreId}`).join(', ') },
  { label: translate('page.articles.activity'), field: 'active', fieldType: UiTableFieldType.chip },
  { label: translate('page.articles.sortIndex'), field: 'sortIndex' },
  { label: translate('page.articles.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.cms.articles.searchArticles(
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

async function deleteRows(rows: Article | Article[]) {
  const isArray = Array.isArray(rows);

  const id = isArray ? rows[0].id : rows.id;
  // eslint-disable-next-line
  return api.cms.articles.deleteArticle(String(id));
}

function getRoutePath(row?: Article) {
  return {
    name: RouterNames.contentArticlesItem,
    params: {
      id: row ? String(row.id) : CREATE_MODE,
    },
  };
}
</script>
