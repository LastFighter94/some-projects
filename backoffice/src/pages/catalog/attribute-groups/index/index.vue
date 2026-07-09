<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    table-row-key="id"
    :table-columns="tableColumns"
    :filter="filter"
    :load-table="loadTable"
    :route-path="getRoutePath"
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
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { AttributeGroupDto } from '@/api/generated/product';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.attribute-groups.id'), field: 'id' },
  { label: translate('page.attribute-groups.code'), field: 'code' },
  { label: translate('page.attribute-groups.name'), field: 'name' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.product.attributeGroup.search1({
    page: activePage,
    size: filter.size,
    q: filter.search,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: AttributeGroupDto | AttributeGroupDto[]) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows[0].id as string : rows.id;

  return api.product.attributeGroup.deleteAttributeGroup(ids as string);
}

function getRoutePath(row?: AttributeGroupDto) {
  return {
    name: RouterNames.catalogAttributeGroupsItem,
    params: {
      id: row ? row.id as string : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
