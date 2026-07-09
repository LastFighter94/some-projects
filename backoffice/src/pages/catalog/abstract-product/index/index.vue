<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  >
    <template #actions>
      <formButton icon="export" :view="FormButtonViews.secondary">{{ $t('page.abstract-product.exportExcel') }}</formButton>
      <formButton icon="download" :view="FormButtonViews.secondary">{{ $t('page.abstract-product.importExcel') }}</formButton>
    </template>
  </catalogTemplatePage>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/pages/catalog/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { AbstractProductDto } from '@/api/generated/product';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { productStatus } from '@/pages/catalog/shared/product-status';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.abstract-product.id'), field: 'id' },
  { label: translate('page.abstract-product.name'), field: 'name' },
  { label: translate('page.abstract-product.status'), field: 'status', renderComponent: productStatus },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.product.abstractProduct.findAll2({
    page: activePage,
    size: filter.size,
    q: filter.search,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: AbstractProductDto[] | AbstractProductDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id).join(',') : rows.id;

  return api.product.abstractProduct.delete3(ids);
}

function getRoutePath(row?: AbstractProductDto) {
  return {
    name: RouterNames.catalogAbstractProductsItem,
    params: {
      id: row ? row.id : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
