<template>
  <modalDialog
    max-width="1200px"
    min-height="calc(100vh - 250px)"
    :title="$t('page.administration-shared-stores.stores')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <template #header>
      <div :class="b('head')">
        <formInput
          v-model:value="filter.search"
          icon="search"
          :placeholder="$t('page.administration-shared-stores.searchLabel')"
        />

        <div :class="b('action-container')">
          <div>
            {{ $t('page.administration-shared-stores.selected')}}: {{ selectedRows.length }}
          </div>
          <formButton
            :view="FormButtonViews.secondary"
            :gaps="FormButtonGaps.medium"
            @click="selectedRows = []"
          >
            {{ $t('page.administration-shared-stores.clear')}}
          </formButton>
          <formButton :gaps="FormButtonGaps.medium" @click="emitValues">
            {{ $t('page.administration-shared-stores.save')}}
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
      :rows="tableRows"
      row-key="storeId"
      :total-pages="totalPages"
      :loading="isLoadingTable"
      :can-select-row="true"
      :need-sync-selected-rows="false"
      :show-load-more-button="false"
      @update:page="onUpdateTablePage"
    />
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, reactive, ref, watch } from 'vue';
import { CancelTokenSource } from 'axios';
import throttle from 'lodash/throttle';
import { modalDialog } from '@/components/modal/dialog';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { AddStoresModalFormEvents } from './model';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { StoreDto } from '@/api/generated/locale';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn, UiTableRow, UiTableRowWithId, UiTableFieldType } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';

const emit = defineEmits(Object.values(AddStoresModalFormEvents));

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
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
});

const { b } = useStyle('add-stores-modal');

const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const isLoadingTable = ref(false);
const tableRows = ref<Array<StoreDto>>([]);
const selectedRows = ref<Array<UiTableRowWithId | UiTableRow>>([]);

selectedRows.value = props.values.reduce((acc, id) => {
  acc.push({
    id,
  });

  return acc;
}, [] as Array<UiTableRow>);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.administration-shared-stores.code'), field: 'storeId' },
  { label: translate('page.administration-shared-stores.name'), field: 'name' },
  // { label: translate('page.administration-shared-stores.brand'), field: 'name' },
  { label: translate('page.administration-shared-stores.codeType'), field: 'typeId' },
  { label: translate('page.administration-shared-stores.activity'), field: 'activity', fieldType: UiTableFieldType.chip },
  // { label: translate('page.administration-shared-stores.codeRegion'), field: 'name' },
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
  fetchStores();
}, 500, { leading: true }));

onMounted(async () => {
  loaderStatus.value = BlockLoaderStatuses.loading;
  await fetchStores();
  loaderStatus.value = BlockLoaderStatuses.default;
});

let ajaxRequest: CancelTokenSource | null = null;

function onUpdateTablePage(page: number, loadMore: boolean) {
  fetchStores(loadMore);
}

async function fetchStores(loadMore = false) {
  isLoadingTable.value = true;

  if (ajaxRequest) {
    ajaxRequest.cancel();
  }

  ajaxRequest = api.getCancelToken();

  try {
    const res = await api.locale.store.getStorehouses(activePage.value, filter.size, filter.search, undefined, true, undefined, {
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

    totalPages.value = Math.ceil(res.data.pageable?.totalPages as number / filter.size);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingTable.value = false;
  }
}

function emitVisibleDialog(value: boolean) {
  emit(AddStoresModalFormEvents.updateVisible, value);
}

function emitValues() {
  const items = selectedRows.value.map((item) => item.storeId as string);

  emit(AddStoresModalFormEvents.updateValues, items);

  localVisible.value = false;
}
</script>

<style scoped lang="scss">
.add-stores-modal {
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
