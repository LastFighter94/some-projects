<template>
  <modalDialog
    max-width="1200px"
    min-height="calc(100vh - 250px)"
    :title="$t('page.catalog-shared-products.products')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <template #header>
      <div :class="b('head')">
        <formInput
          v-model:value="filter.search"
          icon="search"
          :placeholder="$t('page.catalog-shared-products.searchLabel')"
        />

        <div :class="b('action-container')">
          <div>
            {{ $t('page.catalog-shared-products.selected')}}: {{ selectedRows.length }}
          </div>
          <formButton
            :view="FormButtonViews.secondary"
            :gaps="FormButtonGaps.medium"
            @click="selectedRows = []"
          >
            {{ $t('page.catalog-shared-products.clear')}}
          </formButton>
          <formButton :gaps="FormButtonGaps.medium" @click="emitValues">
            {{ $t('page.catalog-shared-products.save')}}
          </formButton>
        </div>
      </div>
    </template>

    <uiTable
      :columns="tableColumns"
      v-model:page-size="filter.size"
      v-model:page="activePage"
      v-model:selected-rows="selectedRows"
      :class="b('table')"
      :rows="formedTableRows"
      :row-key="productKey"
      :total-pages="totalPages"
      :loading="isLoadingTable"
      :can-select-row="true"
      :need-sync-selected-rows="false"
      :show-load-more-button="false"
      :single-choose="singleChoose"
      @update:page="onUpdateTablePage"
    />
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, reactive, ref, watch, computed } from 'vue';
import { CancelTokenSource } from 'axios';
import throttle from 'lodash/throttle';
import { modalDialog } from '@/components/modal/dialog';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { AddProductsModalFormEvents } from '@/pages/shared/add-products-form/products-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { ProductSearchDto, ProductSearchDtoStatusEnum } from '@/api/generated/product';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn, UiTableRow, UiTableRowWithId } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { productStatus } from '@/pages/catalog/shared/product-status';
import { ProductPhoto } from '@/pages/catalog/shared/product-photo';

const emit = defineEmits(Object.values(AddProductsModalFormEvents));

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * можно выбрать только один товар
   */
  singleChoose: {
    type: Boolean,
    default: false,
  },
  /**
   * v-model:values
   */
  values: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
  /**
   * Какие ключи передавать в emit(update:value)
   */
  productKey: {
    type: String,
    default: 'id',
    validator: (val: FormButtonViews) => ['id', 'rootId'].includes(val),
  },
});

const { b } = useStyle('add-products-modal');

const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const isLoadingTable = ref(false);
const tableRows = ref<Array<ProductSearchDto>>([]);
const selectedRows = ref<Array<UiTableRowWithId | UiTableRow>>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.product-modal.photo'), field: 'typeId', renderComponent: ProductPhoto, width: '60px' },
  { label: translate('page.product-modal.id'), field: 'id' },
  { label: translate('page.product-modal.name'), field: 'name' },
  { label: translate('page.catalog-products.status'), field: 'status', renderComponent: productStatus },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

const activePage = ref(1);
const totalPages = ref(1);
const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

watch(filter, throttle(() => {
  activePage.value = 1;
  fetchProducts();
}, 500, { leading: true }));

onMounted(async () => {
  loaderStatus.value = BlockLoaderStatuses.loading;
  await fetchProducts();
  await fetchSelectedProducts();
  loaderStatus.value = BlockLoaderStatuses.default;
});

let ajaxRequest: CancelTokenSource | null = null;

const formedTableRows = computed(() => {
  return (tableRows.value || []).map((item: ProductSearchDto) => {
    return {
      ...item,
      disabledTableRow: item.status === ProductSearchDtoStatusEnum.Checking,
    };
  });
});

function onUpdateTablePage(page: number, loadMore: boolean) {
  fetchProducts(loadMore);
}

async function fetchSelectedProducts() {
  const { data } = await api.product.product.getByIds(props.values);

  selectedRows.value = props.values.reduce((acc, productKeyValue) => {
    const product = data.find((item) => item.id === productKeyValue);

    if (product) {
      acc.push(product);
    }

    return acc;
  }, [] as Array<UiTableRow>);
}

async function fetchProducts(loadMore = false) {
  isLoadingTable.value = true;

  if (ajaxRequest) {
    ajaxRequest.cancel();
  }

  ajaxRequest = api.getCancelToken();

  try {
    const res = await api.product.product.findAll1({
      page: activePage.value,
      size: filter.size,
      q: filter.search ? filter.search : undefined,
    }, {
      cancelToken: (ajaxRequest as CancelTokenSource).token,
    });

    // нажали кнопку загрузить еще - данные докинем в таблицу
    if (loadMore) {
      // @ts-ignore
      tableRows.value = [...tableRows.value, ...res.data.items];
    } else {
      // @ts-ignore
      tableRows.value = res.data.items;
    }

    totalPages.value = Math.ceil(res.data.total as number / filter.size);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingTable.value = false;
  }
}

function emitVisibleDialog(value: boolean) {
  emit(AddProductsModalFormEvents.updateVisible, value);
}

function emitValues() {
  const productIds = selectedRows.value.map((item) => item[props.productKey] as string);

  emit(AddProductsModalFormEvents.updateValues, productIds);
  emit(AddProductsModalFormEvents.updateProductValues, selectedRows.value);

  localVisible.value = false;
}
</script>

<style scoped lang="scss">
.add-products-modal {
  display: block;

  &__head {
    margin-top: 24px;
    display: grid;
    grid-template-columns: 400px auto;
    justify-content: space-between;
  }

  &__action-container {
    display: flex;
    flex-direction: row;
    grid-column-gap: 24px;
    align-items: center;
  }
}
</style>
