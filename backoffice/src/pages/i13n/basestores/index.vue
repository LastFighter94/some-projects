<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <blockPageHeader
      v-model:search="filter.name"
      :show-import-button="false"
      @create="showCreateModal"
      @import="isShowImportModal = true"
    >
      <template #filters>
        <formSelect
          v-model:value="filter.activity"
          :placeholder="$t('page.i13n-basestores.activity')"
          :options="activityOptions"
        />
      </template>
    </blockPageHeader>

    <div :class="b('tree-block')">
      <uiTree
        :items="tableRows"
        key-field="baseStoreId"
        parent-field="parentId"
        :view="UiTreeViews.secondary"
        :hover-effect="UtilityTreeHoverEffects.border"
        :gaps="UtilityTreeGaps.medium"
      >
        <template #content="{ item }">
          <div :class="b('row-item')">
            <div :class="b('row-info')">
              <div :class="b('row-name-container')">
                <div :class="b('row-name', { gray: !item.activity })">
                  {{ item.name }}
                </div>

                <uiChip
                  :label="item.activity ? $t('ui.table.active') : $t('ui.table.unActive')"
                  :color="item.activity ? '--color-secondary-green' : '--color-secondary-gray-4'"
                  :bg-color="item.activity ? '--color-tertiary-green' : '--color-secondary-gray-1'"
                  :size="UiChipSizes.small"
                  :min-width="0"
                />
              </div>

              <div :class="b('store-code', { gray: !item.activity })">
                {{ $t('page.i13n-basestores.storeCode') }}: {{ item.baseStoreId }}
              </div>
            </div>
            <div :class="b('row-dates')">
              <div>
                {{ $t('page.i13n-basestores.created') }}: {{ formDate(item.createdAt) }}
              </div>
              <div>
                {{ $t('page.i13n-basestores.updated') }}: {{ formDate(item.modifiedAt) }}
              </div>
            </div>
            <uiIcon name="plus" :size="20" :class="b('action-icon', { disabled: !item.activity })" @click.stop="showCreateModal(item)" />
            <uiIcon name="pencil" :size="20" :class="b('action-icon')" @click.stop="showEditModal(item)" />
          </div>
        </template>
      </uiTree>
    </div>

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

    <i13nEditModal
      v-if="isShowEditModal"
      v-model:visible="isShowEditModal"
      :item="editItem"
      :initial-parent-id="initialParentId"
      @saved="fetchTableData"
    />

    <featureImportExcel
      v-if="isShowImportModal"
      v-model:visible="isShowImportModal"
      :load-file="loadExcel"
      @imported="fetchTableData"
    />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref, watch } from 'vue';
import { CancelTokenSource } from 'axios';
import throttle from 'lodash/throttle';
import cloneDeep from 'lodash/cloneDeep';
import { activityOptions } from '@/helpers/shared-data.ts';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { BaseStoreDto } from '@/api/generated/locale';
import { i13nEditModal } from './edit-modal';
import { useStyle } from '@/utils/style.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { blockPageHeader } from '@/components/blocks/page-header';
import { FormButtonColors } from '@/components/form/button/model.ts';
import { modalConfirm } from '@/components/modal/confirm';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { featureImportExcel } from '@/features/dictionary/import-excel';
import { uiTree } from '@/components/ui/tree';
import { UiTreeViews } from '@/components/ui/tree/model.ts';
import { UtilityTreeGaps, UtilityTreeHoverEffects } from '@/components/utility/tree/model.ts';
import { uiChip } from '@/components/ui/chip';
import { UiChipSizes } from '@/components/ui/chip/model.ts';
import { formatDate } from '@/helpers/date.ts';
import { uiIcon } from '@/components/ui/icon';

const { b } = useStyle('page-i13n-basestores');

const isLoading = ref(false);

const filter = reactive({
  size: 10000,
  name: undefined,
  activity: undefined,
});

const tableRows = ref<Array<BaseStoreDto>>([]);
const activePage = ref(1);
const totalPages = ref(1);
const editItem = ref<BaseStoreDto | null>(null);
const isShowEditModal = ref(false);
const isShowImportModal = ref(false);
const isShowDeleteConfirm = ref(false);
const isLoadingTable = ref(false);
const initialParentId = ref('');
const deleteLoaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

onMounted(async () => {
  isLoading.value = true;
  await fetchTableData();
  isLoading.value = false;
});

watch(filter, throttle(() => {
  activePage.value = 1;
  fetchTableData();
}, 500, { leading: true }));

function showCreateModal(row?: BaseStoreDto) {
  initialParentId.value = row && row.baseStoreId ? row.baseStoreId : '';
  editItem.value = null;
  isShowEditModal.value = true;
}

function showEditModal(row: BaseStoreDto) {
  editItem.value = cloneDeep(row);
  isShowEditModal.value = true;
}

async function deleteTableRow() {
  deleteLoaderStatus.value = BlockLoaderStatuses.loading;

  try {
    await deleteRow(editItem.value as BaseStoreDto);

    deleteLoaderStatus.value = BlockLoaderStatuses.success;

    fetchTableData(true);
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

    const res = await api.locale.baseStore.getBaseStores(activePage.value, filter.size, filter.name, filter.activity, {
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

async function deleteRow(row: BaseStoreDto) {
  return api.locale.baseStore.deleteBaseStore(row.baseStoreId);
}

async function loadExcel(file: File) {
  return api.locale.baseStore.baseStoresImportXls(file);
}

function formDate(date: string) {
  if (!date) {
    return '';
  }

  return formatDate(date, 'DD.MM.YYYY HH:mm');
}
</script>

<style lang="scss" scoped>
.page-i13n-basestores {
  display: block;

  &__tree-block {
    margin-top: 20px;
    background-color: color('white');
    border-radius: 12px;
    box-shadow: 0px 0px 16px 0px color('black', 0.07);
  }

  &__row-item {
    display: flex;
    flex-direction: row;
    flex: 1;
  }

  &__row-info {
    flex: 1;
  }

  &__row-name-container {
    display: flex;
    flex-direction: row;
    grid-column-gap: 16px;
  }

  &__row-name {
    &--gray {
      color: color(secondary-gray-3);
    }
  }

  &__store-code {
    @include font10;
    margin-top: 4px;
    color: color(secondary-gray-4);

    &--gray {
      color: color(secondary-gray-3);
    }
  }

  &__row-dates {
    @include font10;

    min-width: 180px;
    color: color(secondary-gray-4);

    & > div:not(:first-child) {
      margin-top: 4px;
    }
  }

  &__action-icon {
    padding: 6px;
    color: color(primary-blue);
    transition: color 0.25s;

    & + & {
      margin-left: 4px;
    }

    &--disabled {
      pointer-events: none;
      color: color(secondary-gray-3);
    }

    @include hover {
      color: color(primary-black);
    }
  }
}
</style>
