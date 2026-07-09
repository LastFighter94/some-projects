<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :title="$t('menu.regions')"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    data-selenium-id="add-attribute-button"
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
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { GetAttributeById200Response } from '@/api/model/product.ts';
import { CatalogTemplatePageRouteObject } from '@/pages/catalog/shared/template-page/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.main-product-attributes.id'), field: 'id' },
  { label: translate('page.main-product-attributes.code'), field: 'code' },
  { label: translate('page.main-product-attributes.name'), field: 'name' },
  { label: translate('page.main-product-attributes.type'), field: 'type' },
  {
    label: translate('page.main-product-attributes.required'),
    field: 'mandatory',
    fieldType: UiTableFieldType.chip,
    renderField: (row: GetAttributeById200Response) => (row.mandatory ? 'Да' : 'Нет'),
    props: (row: GetAttributeById200Response) => (row.mandatory ? { minWidth: 60 } : { minWidth: 60, bgColor: '--color-secondary-gray-1', color: '--color-primary-black' }),
  },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.product.attribute.search({
    page: activePage,
    size: filter.size,
    q: filter.search,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: GetAttributeById200Response[] | GetAttributeById200Response) {
  const ids: Array<string> = Array.isArray(rows) ? rows.map((item) => item.id as string) : [rows.id as string];

  return api.product.attribute.deleteMultipleAttributes(ids);
}

function getRoutePath(row?: GetAttributeById200Response): CatalogTemplatePageRouteObject {
  return {
    name: RouterNames.catalogCategoryAttributesItem,
    params: {
      id: row ? (row.id as string) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
