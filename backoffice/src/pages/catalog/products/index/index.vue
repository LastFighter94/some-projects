<template>
  <div :class="b()">
    <catalogTemplatePage
      v-model:search="filter.search"
      v-model:page-size="filter.size"
      v-model:sort="filter.sort"
      v-model:active-page="activePage"
      table-row-key="id"
      :table-columns="tableColumns"
      :filter="filter"
      :route-path="getRoutePath"
      :load-table="loadTable"
      :delete-rows="deleteRows"
      :can-add-rows="false"
      :can-delete-rows="false"
      :can-customize="true"
      :search-placeholder="translate('page.catalog-products.searchPlaceholder')"
    >
      <template #header="{ onAddClicked, selectedRows }">
        <productsHeader
          v-model:value="filter"
          :has-selected-rows="Boolean(selectedRows.length)"
          @add="onAddClicked"
        />
      </template>
    </catalogTemplatePage>
  </div>
</template>

<script setup lang="ts">
import { ref, h } from 'vue';
import { CancelToken } from 'axios';
import { useStyle } from '@/utils/style.ts';
import { translate } from '@/utils/i18n.ts';
import { UiTableColumn, UiTableSort, UiTableSortDirection } from '@/components/ui/table/model';
import { formatDate } from '@/helpers/date.ts';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { catalogTemplatePage } from '@/components/templates/template-page';
import { ProductDto, ProductFilterSearchRequest } from '@/api/generated/product';
import { productStatus } from '@/pages/catalog/shared/product-status';
import { ProductPhoto } from '@/pages/catalog/shared/product-photo';
import { nl2Br } from '@/components/utility/nl2br';
import api from '@/api';
import { productsHeader } from './header';
import { filterEmptyState } from './model';

const { b } = useStyle('page-catalog-products');

const activePage = ref(1);
const filter = ref({
  size: UiTablePaginations.forty,
  search: '',
  sort: {},
  filters: {
    ...filterEmptyState,
  },
});

const tableColumns:Array<UiTableColumn> = [
  { label: '1C', field: '1c', renderComponent: create1cComponent },
  { label: 'SAP', field: 'sap', renderComponent: createSapComponent },
  { label: translate('page.catalog-products.barcode'), field: 'barcode', renderComponent: createBarcodeComponent },
  { label: translate('page.product-modal.photo'), field: 'photo', renderComponent: ProductPhoto, width: '60px' },
  { label: translate('page.catalog-products.id'), field: 'id', visible: false },
  { label: translate('page.catalog-products.name'), field: 'name', sortKey: 'name' },
  { label: translate('page.catalog-products.status'), field: 'status', sortKey: 'status', renderComponent: productStatus },
  { label: translate('ui.table.created'), field: 'createdAt', sortKey: 'createdAt', renderField: (row: any) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', sortKey: 'modifiedAt', renderField: (row: any) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  const searchParams:ProductFilterSearchRequest = {
    page: activePage,
    size: filter.value.size,
    q: filter.value.search ? filter.value.search : undefined,
    filters: filter.value.filters,
  };

  if ((filter.value.sort as UiTableSort)?.key) {
    searchParams.sort = (filter.value.sort as UiTableSort)?.key;
  }

  if ((filter.value.sort as UiTableSort)?.key && (filter.value.sort as UiTableSort).direction === UiTableSortDirection.desc) {
    searchParams.desc = true;
  }

  return api.product.product.findAll1(searchParams, {
    cancelToken,
  });
}

async function deleteRows(rows: ProductDto | ProductDto[]) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.id).join(',') : rows.id;

  // eslint-disable-next-line no-underscore-dangle
  return api.product.product._delete(ids);
}

function getRoutePath(row?: ProductDto) {
  return {
    name: RouterNames.catalogProductsItem,
    params: {
      id: row ? row.id : CREATE_MODE,
    },
  };
}

function createBarcodeComponent({ row }: { row: ProductDto }) {
  return h(nl2Br, () => row.barcodes?.join('\n') ?? '');
}

function create1cComponent({ row }: { row: ProductDto }) {
  return h(nl2Br, () => pickProductExternalCode(row, '1c-sklad').join('\n'));
}

function createSapComponent({ row }: { row: ProductDto }) {
  return h(nl2Br, () => pickProductExternalCode(row, 'sap-commerce').join('\n'));
}

function pickProductExternalCode(
  product: ProductDto,
  lookupCodeVal: '1c-sklad' | 'sap-commerce' | 'pharmid+',
): string[] {
  return (product.externalCodes || [])
    .filter((ext) => ext.nsi?.code === lookupCodeVal)
    .map((ext) => ext.code)
    .filter((code): code is string => typeof code === 'string');
}
</script>

<style scoped lang="scss">
.page-catalog-products {
  &__header {
    display: flex;
    justify-content: space-between;
  }

  &__search {
    @include font14;
    width: 362px;
  }

  &__select {
    width: 185px;
  }

  &__buttons {
    display: flex;

    & > * {
      margin-left: 12px;
    }
  }

  &__table {
    margin-top: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
}
</style>
