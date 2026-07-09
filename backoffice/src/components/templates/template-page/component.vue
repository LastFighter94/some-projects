<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <slot
      name="header"
      :selected-rows="selectedRows"
      :delete-table-rows="showConfirmDeleteModal"
      :on-add-clicked="onAddClicked"
    />

    <catalogEmptyBlock
      v-if="!tableRows.length && !isLoadingTable"
      :class="b('empty-block')"
      :is-not-found="Boolean(search)"
    />

    <uiTable
      v-else
      ref="tableRef"
      :page-size="pageSize"
      v-model:page="activePage"
      :sort="sort || {}"
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :total-pages="totalPages"
      :loading="isLoadingTable && !isLoading"
      :row-key="tableRowKey"
      :context-menu="tableContextMenu"
      :can-customize="canCustomize"
      show-context-menu
      :can-select-row="canSelectRow"
      @delete="showConfirmDeleteModal"
      @edit="onEdit"
      @custom-context-menu-event="onCustomContextMenu"
      @update:page="onUpdateTablePage"
      @update:page-size="emitUpdatePageSize"
      @update:selected-rows="onUpdateSelectedRows"
      @update:sort="onUpdateSort"
      @show-context-menu="onShowContextMenu"
    />

    <modalConfirm
      v-if="isShowDeleteConfirm"
      v-model:visible="isShowDeleteConfirm"
      :title="currentDeleteTitle"
      :action-button-name="$t('modal.confirm.delete')"
      :loading-text="$t('block.loader.delete')"
      :action-button-color="FormButtonColors.red"
      :loader-status="deleteLoaderStatus"
      @confirm="deleteTableRows"
    />
  </div>
</template>

<script setup lang="ts" generic="T extends FilterType, K extends Record<string, any>">
import { onMounted, ref, watch, UnwrapRef, toRefs, computed } from 'vue';
import throttle from 'lodash/throttle';
import axios, { CancelTokenSource } from 'axios';
import { useRouter, useRoute } from 'vue-router';
import { encode, decode } from 'js-base64';
import { omit } from 'lodash';
import { uiTable } from '@/components/ui/table';
import { useStyle } from '@/utils/style.ts';
import { modalConfirm } from '@/components/modal/confirm';
import { FormButtonColors } from '@/components/form/button/model.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { FilterType, TemplatePageEvents, Props } from './model';
import api from '@/api';
import { UiTableContextMenuTrue } from '@/components/ui/table/context-menu/model.ts';
import { catalogEmptyBlock } from '@/pages/catalog/shared/empty-block';
import { UiTableSort, UiTableSortEmpty } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n';

const emit = defineEmits(Object.values(TemplatePageEvents));

const props = withDefaults(defineProps<Props<K, T>>(), {
  tableRowKey: 'id',
  search: '',
  dataSeleniumId: 'create-button',
  canAddRows: true,
  canDeleteRows: true,
  canSelectRow: true,
  deleteTitle: translate('block.loader.delete'),
  sort: () => ({}),
  tableColumns: () => [],
  tableContextMenu: () => UiTableContextMenuTrue,
});

const router = useRouter();
const route = useRoute();

const { b } = useStyle('catalog-template-page');

const tableRows = ref<Array<K>>([]);

const activePage = ref(props.activePage || 1);
const totalPages = ref(1);

const isLoading = ref(false);
const isLoadingTable = ref(false);
const isFirstLoading = ref(false);
const isShowDeleteConfirm = ref(false);
const deleteLoaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const deleteItem = ref<K | null>(null);
const isOneRowDelete = ref(false);
const selectedRows = ref<K[]>([]);
const tableRef = ref<InstanceType<typeof uiTable> | null>(null);
const { filter } = toRefs(props);

onMounted(async () => {
  isLoading.value = true;

  if (!Object.keys(route.query).length) {
    await setDefaultQueries();
  } else {
    activePage.value = Number(route.query.page);
  }

  emitActiveQueries();

  await fetchTableData();

  isLoading.value = false;

  isFirstLoading.value = true;
});

watch(filter, throttle(async () => {
  if (!isFirstLoading.value) {
    return;
  }

  await setFilterQueries(filter.value);

  activePage.value = 1;

  onUpdateTablePage(1, false);
}, 500, { leading: true }), { deep: true });

watch(() => props.activePage, (page) => {
  activePage.value = page as number;
});

const currentDeleteTitle = computed(() => {
  return selectedRows.value.length && !isOneRowDelete.value ? `${props.massDeleteTitle} (${selectedRows.value.length})` : props.deleteTitle;
});

function emitActiveQueries() {
  const { page, size, sort, filters } = route.query;

  emit(TemplatePageEvents.updateActivePage, Number(page));
  emit(TemplatePageEvents.updatePageSize, Number(size));

  if (sort) {
    const [sortKey, sortDirection] = sort?.toString().split?.('_') ?? [];

    emit(TemplatePageEvents.updateSort, {
      key: sortKey,
      direction: sortDirection,
    });
  }

  if (filters) {
    emit(TemplatePageEvents.updateFilters, {
      ...filter.value,
      ...JSON.parse(decode(filters.toString())),
    });
  }
}

async function setDefaultQueries() {
  await router.replace({
    query: {
      page: activePage.value,
      size: props.pageSize,
    },
  });
}

async function emitUpdatePageSize(size: number) {
  await router.replace({
    query: {
      ...route.query,
      size,
    },
  });

  emit(TemplatePageEvents.updatePageSize, size);
}

async function onShowContextMenu(row: K) {
  emit(TemplatePageEvents.showContextMenu, row);
}

async function onUpdateTablePage(page: number, loadMore: boolean) {
  await router.replace({
    query: {
      ...route.query,
      page,
    },
  });

  fetchTableData(false, loadMore);
  emit(TemplatePageEvents.updateActivePage, page);
}

async function onUpdateSort(sort: UiTableSort | UiTableSortEmpty) {
  if (sort.key) {
    await router.replace({
      query: {
        ...route.query,
        sort: `${sort.key}_${sort.direction}`,
      },
    });
  } else {
    const { sort, ...restQuery } = route.query;

    await router.replace({
      query: {
        ...restQuery,
      },
    });
  }

  emit(TemplatePageEvents.updateSort, sort);
}

async function setFilterQueries(filters: Record<string, any>) {
  const restFilters = omit(filters, ['size', 'sort']);

  await router.replace({
    query: {
      ...route.query,
      filters: encode(JSON.stringify(restFilters)),
    },
  });
}

function onAddClicked() {
  router.push(props.routePath());
}

function onEdit(row: K) {
  if (row.isNewTab) {
    const { href } = router.resolve(props.routePath(row));

    window.open(href, '_blank');
  } else {
    router.push(props.routePath(row));
  }
}

function onCustomContextMenu(payload: K) {
  emit(TemplatePageEvents.customContextMenuEvent, payload);
}

function onUpdateSelectedRows(rows: K[]) {
  // @ts-ignore-next-line
  selectedRows.value = rows;
}

function showConfirmDeleteModal(row: K) {
  if (row) {
    deleteItem.value = row as UnwrapRef<K>;
    isOneRowDelete.value = true;
  } else {
    isOneRowDelete.value = false;
  }

  deleteLoaderStatus.value = BlockLoaderStatuses.default;
  isShowDeleteConfirm.value = true;
}

async function deleteTableRows() {
  deleteLoaderStatus.value = BlockLoaderStatuses.loading;

  try {
    if (props.deleteRows) {
      await props.deleteRows(
        deleteItem.value ? deleteItem.value as K
          : selectedRows.value as K[],
      );

      deleteLoaderStatus.value = BlockLoaderStatuses.success;

      fetchTableData(true);

      emit(TemplatePageEvents.deletedItems);

      deleteItem.value = null;
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    deleteLoaderStatus.value = BlockLoaderStatuses.default;
  }
}

let ajaxRequest: CancelTokenSource | null = null;

async function fetchTableData(isAfterDelete = false, loadMore = false) {
  try {
    isLoadingTable.value = true;

    if (ajaxRequest) {
      ajaxRequest.cancel();
    }

    ajaxRequest = api.getCancelToken();

    const res = await props.loadTable(activePage.value, (ajaxRequest as CancelTokenSource).token);

    // нажали кнопку загрузить еще - данные докинем в таблицу
    if (loadMore) {
      // @ts-ignore
      tableRows.value = [...tableRows.value, ...res.data.items as Array<K>];
    } else if (Array.isArray(res.data)) {
      // @ts-ignore
      tableRows.value = res.data as Array<K>;
    } else {
      // @ts-ignore
      tableRows.value = res.data.items as Array<K>;
    }

    totalPages.value = res.data.pageable?.totalPages as number || Math.ceil(res.data.total as number / props.filter.size);
    // totalPages.value = res.data.pageable?.totalPages as number;
    // activePage.value = res.data.pageable?.pageNumber as number;

    // удалили товар и на странице больше нет данных
    if (isAfterDelete && activePage.value > 1 && !tableRows.value.length) {
      activePage.value -= 1;
      fetchTableData(false);
    }

    isLoadingTable.value = false;
  } catch (e) {
    // Пропускаем запросы, которые были отменены
    if (!axios.isCancel(e)) {
      isLoadingTable.value = false;
      // eslint-disable-next-line
      console.error(e);
    }
  }
}

defineExpose({ fetchTableData });
</script>

<style scoped lang="scss">
.catalog-template-page {
  height: 100%;
  display: flex;
  flex-direction: column;

  &__empty-block {
    margin-top: 16px;
  }

  &__table {
    margin-top: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
}
</style>
