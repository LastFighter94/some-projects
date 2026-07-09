<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <catalogEmptyBlock
      v-if="!tableRows.length && !isLoadingTable"
      :is-not-found="Boolean(search)"
    />

    <uiTable
      v-else
      v-model:page-size="filter.size"
      v-model:page="activePage"
      :selected-rows="selectedRows"
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :total-pages="totalPages"
      :loading="isLoadingTable && !isLoading"
      row-key="baseStoreId"
      show-context-menu
      @update:page="onUpdateTablePage"
      @update:selected-rows="emitUpdateSelectedRows"
      @edit="editCategory"
      @delete="deleteCategory"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch, PropType } from 'vue';
import { CancelTokenSource } from 'axios';
import throttle from 'lodash/throttle';
import { useRouter } from 'vue-router';
import { catalogEmptyBlock } from '@/pages/catalog/shared/empty-block';
import { useStyle } from '@/utils/style.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { CategoryTableViewEvents } from '@/pages/catalog/categories/index/table-view/model.ts';
import { CategoryShortDto } from '@/api/generated/category';
import { RouterNames } from '@/router/model.ts';

const emit = defineEmits(Object.values(CategoryTableViewEvents));

const props = defineProps({
  /**
   * Поиск
   */
  search: {
    type: String,
    default: '',
  },
  /**
   * Выбранные строки
   */
  selectedRows: {
    type: Array as PropType<Array<CategoryShortDto>>,
    default: () => [],
  },
  /**
   * Id Выбранной root категории
   */
  activeTreeId: {
    type: String,
    default: '',
  },
  /**
   * Name Выбранной root категории
   */
  activeTreeName: {
    type: String,
    default: '',
  },
});

const router = useRouter();

const { b } = useStyle('catalog-table-view');
const isLoading = ref(false);
const isLoadingTable = ref(false);
const tableRows = ref<Array<CategoryShortDto>>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.catalog-categories.categoryId'), field: 'id' },
  { label: translate('page.catalog-categories.categoryName'), field: 'name' },
  { label: translate('page.catalog-categories.categoryTree'), renderField: () => props.activeTreeName },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: CategoryShortDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: CategoryShortDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

const filter = reactive({
  size: 10,
});

const totalPages = ref(0);
const activePage = ref(1);

watch(() => props.activeTreeId, () => {
  fetchTableData();
});

watch(filter, throttle(() => {
  activePage.value = 1;
  fetchTableData();
}, 500, { leading: true }));

watch(() => props.search, throttle(() => {
  activePage.value = 1;
  fetchTableData();
}, 500, { leading: true }));

onMounted(async () => {
  isLoading.value = true;
  await fetchTableData();
  isLoading.value = false;
});

let ajaxRequest: CancelTokenSource | null = null;

async function fetchTableData(isAfterDelete = false, loadMore = false) {
  try {
    isLoadingTable.value = true;

    if (ajaxRequest) {
      ajaxRequest.cancel();
    }

    ajaxRequest = api.getCancelToken();

    const res = await api.category.categorySearch.findAll(props.activeTreeId, activePage.value, filter.size, undefined, undefined, props.search, {
      cancelToken: (ajaxRequest as CancelTokenSource).token,
    });

    const items = res.data.items?.filter((item) => item.id !== props.activeTreeId);

    // нажали кнопку загрузить еще - данные докинем в таблицу
    if (loadMore) {
      // @ts-ignore
      tableRows.value = [...tableRows.value, ...items];
    } else {
      // @ts-ignore
      tableRows.value = items;
    }

    totalPages.value = Math.ceil(res.data.total as number / filter.size);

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

function onUpdateTablePage(page: number, loadMore: boolean) {
  fetchTableData(false, loadMore);
}

function emitUpdateSelectedRows(rows: Array<CategoryShortDto>) {
  emit(CategoryTableViewEvents.updateSelectedRows, rows);
}

function editCategory(item: CategoryShortDto) {
  router.push({
    name: RouterNames.catalogCategoriesItem,
    params: {
      id: item.id,
    },
  });
}

function deleteCategory(item: CategoryShortDto) {
  emit(CategoryTableViewEvents.delete, item, () => {
    fetchTableData();
  });
}
</script>

<style scoped lang="scss">
.catalog-table-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0 20px 20px;
}
</style>
