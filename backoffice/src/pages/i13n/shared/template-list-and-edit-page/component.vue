<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <blockPageHeader
      v-model:search="localSearch"
      :title="title"
      :show-search-input="showSearchInput"
      @update:search="emitUpdateSearch"
      @create="showCreateModal"
      @import="isShowImportModal = true"
    >
      <template #filters>
        <slot name="filters" />
      </template>
    </blockPageHeader>

    <uiTable
      ref="tableRef"
      :page-size="pageSize"
      v-model:page="activePage"
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :total-pages="totalPages"
      :loading="isLoadingTable && !isLoading"
      :row-key="tableRowKey"
      :context-menu="tableContextMenu"
      show-context-menu
      @delete="showConfirmDeleteModal"
      @edit="showEditModal"
      @update:page="onUpdateTablePage"
      @update:page-size="emitUpdatePageSize"
      @update:row="onItemSaved"
    />

    <modalConfirm
      v-if="isShowDeleteConfirm"
      v-model:visible="isShowDeleteConfirm"
      :title="$t('modal.confirm.deleteRow')"
      :action-button-name="$t('modal.confirm.delete')"
      :loading-text="$t('block.loader.delete')"
      :action-button-color="FormButtonColors.red"
      :loader-status="deleteLoaderStatus"
      @confirm="deleteTableRow"
    />

    <component
      :is="editModalComponent"
      v-if="isShowEditModal"
      v-model:visible="isShowEditModal"
      :item="editItem"
      @saved="onItemSaved"
    />

    <featureImportExcel
      v-if="isShowImportModal"
      v-model:visible="isShowImportModal"
      :load-file="loadFile"
      @imported="fetchTableData"
    />
  </div>
</template>

<script setup lang="ts" generic="T extends FilterType, K extends Record<string, any>">
import type { Component } from 'vue';
import { onMounted, ref, watch, UnwrapRef } from 'vue';
import throttle from 'lodash/throttle';
import { type AxiosPromise, CancelToken, CancelTokenSource } from 'axios';
import cloneDeep from 'lodash/cloneDeep';
import { blockPageHeader } from '@/components/blocks/page-header';
import { uiTable } from '@/components/ui/table';
import { useStyle } from '@/utils/style.ts';
import { UiTableColumn, UiTableRowWithId } from '@/components/ui/table/model.ts';
import { modalConfirm } from '@/components/modal/confirm';
import { FormButtonColors } from '@/components/form/button/model.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { featureImportExcel } from '@/features/dictionary/import-excel';
import { FilterType, I13nSkeletPageEvents } from '@/pages/i13n/shared/template-list-and-edit-page/model';
import api from '@/api';
import { UiTableContextMenuProps, UiTableContextMenuTrue } from '@/components/ui/table/context-menu/model.ts';

interface Props {
  /**
   * Заголовок страницы
   */
  title?: string
  /**
   * Ключ id у rows для таблицы
   */
  tableRowKey?: string
  /**
   * Колонки таблицы
   */
  tableColumns: Array<UiTableColumn>
  /**
   * Фильтра таблицы
   */
  filter: T,
  /**
   * Строка поиска
   */
  search: string | undefined
  /**
   * Сколько строк отображать на странице
   */
  pageSize: number
  /**
   * Отобразить строку поиска
   */
  showSearchInput?: boolean,
  /**
   * Функция-запрос загрузки excel файла
   */
  loadFile: (file: File) => AxiosPromise<File>
  /**
   * Функция-запрос для удаления элемента
   */
  // eslint-disable-next-line vue/require-default-prop
  deleteRow?: (row: K) => AxiosPromise<any>
  /**
   * Функция-запрос данных для таблицы
   */
  loadTable: (activePage: number, cancelToken: CancelToken) => AxiosPromise<any>
  /**
   * Vue компонент модального окна (для редактирования и создания)
   */
  editModalComponent: Component,
  /**
   * Пропсы для контекстного меню у строк
   */
  tableContextMenu?: UiTableContextMenuProps
}

const emit = defineEmits(Object.values(I13nSkeletPageEvents));

const props = withDefaults(defineProps<Props>(), {
  title: '',
  tableRowKey: 'id',
  search: '',
  showSearchInput: true,
  tableColumns: () => [],
  tableContextMenu: () => UiTableContextMenuTrue,
});

const { b } = useStyle('i13n-page');

const tableRows = ref<Array<K>>([]);

const localSearch = ref(props.search);

const activePage = ref(1);
const totalPages = ref(1);

const isLoading = ref(false);
const isLoadingTable = ref(false);
const isShowDeleteConfirm = ref(false);
const isShowEditModal = ref(false);
const isShowImportModal = ref(false);
const deleteLoaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const editItem = ref<K | null>(null);
const tableRef = ref<InstanceType<typeof uiTable> | null>(null);

onMounted(async () => {
  isLoading.value = true;
  await fetchTableData();
  isLoading.value = false;
});

watch(props.filter, throttle(() => {
  activePage.value = 1;
  fetchTableData();
}, 500, { leading: true }));

function emitUpdateSearch(value: string) {
  emit(I13nSkeletPageEvents.updateSearch, value);
}

function emitUpdatePageSize(size: number) {
  emit(I13nSkeletPageEvents.updatePageSize, size);
}

function showCreateModal() {
  editItem.value = null;
  isShowEditModal.value = true;
}

function showEditModal(row: K) {
  editItem.value = cloneDeep(row) as UnwrapRef<K>;
  isShowEditModal.value = true;
}

function showConfirmDeleteModal(row: K) {
  editItem.value = cloneDeep(row) as UnwrapRef<K>;
  deleteLoaderStatus.value = BlockLoaderStatuses.default;
  isShowDeleteConfirm.value = true;
}

async function deleteTableRow() {
  deleteLoaderStatus.value = BlockLoaderStatuses.loading;

  try {
    if (props.deleteRow) {
      await props.deleteRow(editItem.value as K);

      deleteLoaderStatus.value = BlockLoaderStatuses.success;

      fetchTableData(true);

      emit(I13nSkeletPageEvents.deletedItem);
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    deleteLoaderStatus.value = BlockLoaderStatuses.default;
  }
}

function onUpdateTablePage(_page: number, loadMore: boolean) {
  fetchTableData(false, loadMore);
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
    } else {
      // @ts-ignore
      tableRows.value = res.data.items as Array<K>;
    }

    totalPages.value = res.data.pageable?.totalPages as number;
    activePage.value = res.data.pageable?.pageNumber as number;

    // удалили товар и на странице больше нет данных
    if (isAfterDelete && activePage.value > 1 && !tableRows.value.length) {
      activePage.value -= 1;
      fetchTableData(false);
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingTable.value = false;
  }
}

function onItemSaved(item: K & Partial<UiTableRowWithId>) {
  emit(I13nSkeletPageEvents.savedItem);

  // отредактировали
  if (item.clientTableId && tableRef.value) {
    const index = tableRef.value.findIndexByClientTableId(item.clientTableId);

    if (index >= 0) {
      tableRows.value[index] = cloneDeep({ ...item as any });
    }

    return;
  }

  // Перезапросили список
  fetchTableData();
}
</script>

<style scoped lang="scss">
.i13n-page {
  height: 100%;
  display: flex;
  flex-direction: column;

  &__table {
    margin-top: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
}
</style>
