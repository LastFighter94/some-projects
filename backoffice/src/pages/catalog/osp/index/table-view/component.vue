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
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :total-pages="totalPages"
      :loading="isLoadingTable && !isLoading"
      row-key="id"
      show-context-menu
      @update:page="onUpdateTablePage"
      @edit="editCategory"
      @delete="deleteCategory"
    />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { onMounted, reactive, ref, watch } from 'vue';
import throttle from 'lodash/throttle';
import { CancelTokenSource } from 'axios';
import { useStyle } from '@/utils/style.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import api from '@/api';
import { UnionProductDto } from '@/api/generated/product';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { uiTable } from '@/components/ui/table';
import { catalogEmptyBlock } from '@/pages/catalog/shared/empty-block';
import { RouterNames } from '@/router/model.ts';
import { CategoryOspTableViewEvents } from '@/pages/catalog/osp/index/table-view/model.ts';

const emit = defineEmits(Object.values(CategoryOspTableViewEvents));

const props = defineProps({
  /**
   * Поиск
   */
  search: {
    type: String,
    default: '',
  },
});

const router = useRouter();

const { b } = useStyle('catalog-osp-table-view');
const isLoading = ref(false);
const isLoadingTable = ref(false);
const tableRows = ref<Array<UnionProductDto>>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.osp.id'), field: 'id' },
  { label: translate('page.osp.name'), field: 'name' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: UnionProductDto) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: UnionProductDto) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

const filter = reactive({
  size: 10,
});

const totalPages = ref(0);
const activePage = ref(1);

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

    const res = await api.product.union.findAll({
      page: activePage.value,
      size: filter.size,
      q: props.search,
    }, {
      cancelToken: (ajaxRequest as CancelTokenSource).token,
    });

    const items = res.data.items || [];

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

function editCategory(item: UnionProductDto) {
  router.push({
    name: RouterNames.catalogOspItem,
    params: {
      id: item.id,
    },
  });
}

function deleteCategory(item: UnionProductDto) {
  emit(CategoryOspTableViewEvents.delete, item, () => {
    fetchTableData();
  });
}
</script>

<style scoped lang="scss">
.catalog-osp-table-view {
  display: flex;
  flex-direction: column;
  height: 100%;
}
</style>
