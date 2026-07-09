<template>
  <modalDialog
    max-width="1200px"
    min-height="calc(100vh - 250px)"
    :title="$t('page.attribute-groups-modal.attributes')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <template #header>
      <div :class="b('head')">
        <formInput
          v-model:value="filter.search"
          icon="search"
          data-selenium-id="search-attributes"
          :placeholder="$t('page.attribute-groups-modal.searchLabel')"
        />

        <div :class="b('action-container')">
          <div>
            {{ $t('page.attribute-groups-modal.selected')}}: {{ selectedRows.length }}
          </div>

          <formButton
            :view="FormButtonViews.secondary"
            :gaps="FormButtonGaps.medium"
            data-selenium-id="clear-button"
            @click="selectedRows = []"
          >
            {{ $t('page.attribute-groups-modal.clear')}}
          </formButton>

          <formButton
            :gaps="FormButtonGaps.medium"
            data-selenium-id="save-button"
            @click="onClickSave"
          >
            {{ $t('page.attribute-groups-modal.save')}}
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
      row-key="id"
      :rows="tableRows"
      :total-pages="totalPages"
      :loading="isLoadingTable"
      :can-select-row="true"
      :need-sync-selected-rows="false"
      @update:page="onUpdateTablePage"
    />
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch, PropType } from 'vue';
import { CancelTokenSource } from 'axios';
import throttle from 'lodash/throttle';
import { modalDialog } from '@/components/modal/dialog';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { AddAttributesModalFormEvents } from './model';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { AttributePageSearchRequest, BaseAttributeDto } from '@/api/generated/product';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';

const emit = defineEmits(Object.values(AddAttributesModalFormEvents));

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
    type: Array as PropType<Array<BaseAttributeDto>>,
    default: () => [],
  },
  /**
   * Параметры запроса
   */
  requestParams: {
    type: Object as PropType<Partial<AttributePageSearchRequest>>,
    default: () => ({}),
  },
});

const { b } = useStyle('add-attributes-modal');

const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const isLoadingTable = ref(false);
const tableRows = ref<Array<BaseAttributeDto>>([]);
const selectedRows = ref<Array<BaseAttributeDto>>([]);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.attribute-groups-item.id'), field: 'id' },
  { label: translate('page.attribute-groups-item.code'), field: 'code' },
  { label: translate('page.attribute-groups-item.name'), field: 'name' },
  { label: translate('page.attribute-groups-item.type'), field: 'type' },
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
  selectedRows.value.push(...props.values);

  loaderStatus.value = BlockLoaderStatuses.loading;
  await fetchProducts();
  loaderStatus.value = BlockLoaderStatuses.default;
});

let ajaxRequest: CancelTokenSource | null = null;

function onUpdateTablePage(page: number, loadMore: boolean) {
  fetchProducts(loadMore);
}

async function fetchProducts(loadMore = false) {
  isLoadingTable.value = true;

  if (ajaxRequest) {
    ajaxRequest.cancel();
  }

  ajaxRequest = api.getCancelToken();

  try {
    const res = await api.product.attribute.search({
      ...(props.requestParams || {}),
      page: activePage.value,
      size: filter.size,
      q: filter.search,
    }, {
      cancelToken: (ajaxRequest as CancelTokenSource).token,
    });

    // нажали кнопку загрузить еще - данные докинем в таблицу
    if (loadMore) {
      tableRows.value = [...tableRows.value, ...res.data.items];
    } else {
      tableRows.value = res.data.items;
    }

    totalPages.value = Math.ceil(res.data.total / filter.size);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingTable.value = false;
  }
}

function onClickSave() {
  localVisible.value = false;

  emit(AddAttributesModalFormEvents.updateValues, selectedRows.value);
}

function emitVisibleDialog(value: boolean) {
  emit(AddAttributesModalFormEvents.updateVisible, value);
}
</script>

<style scoped lang="scss">
.add-attributes-modal {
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
