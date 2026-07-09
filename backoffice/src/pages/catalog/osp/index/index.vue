<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <templatePageHeader
      v-model:search="search"
      :add-button-name="$t('page.osp.addButton')"
      :can-delete-rows="false"
      @add="openCreatePage"
    >
      <template #actions>
        <uiTabs
          :class="b('view-tabs')"
          v-model:value="activeViewTab"
          :tabs="viewTabs"
          :view="TabViews.secondary"
          @update:value="onChangeRootCategory"
        />
      </template>
    </templatePageHeader>

    <div :class="b('wrapper')">
      <component
        :key="activeViewTab"
        :is="activeViewTabComponent"
        :search="search"
        @delete="showConfirmDialog"
      />
    </div>
  </div>

  <modalConfirm
    v-if="isVisibleConfirmDialog"
    v-model:visible="isVisibleConfirmDialog"
    :title="$t('page.osp.deleteTree')"
    :action-button-color="FormButtonColors.red"
    :action-button-name="$t('modal.confirm.delete')"
    :loader-status="deleteLoaderStatus"
    @confirm="onConfirmDelete"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { TabItem, TabViews } from '@/components/ui/tabs/model.ts';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { uiTabs } from '@/components/ui/tabs';
import { CatalogOSPTabs, CallbackAfterDelete } from '@/pages/catalog/osp/index/model.ts';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { categoryOspTableView } from '@/pages/catalog/osp/index/table-view';
import { categoryOspTreeView } from '@/pages/catalog/osp/index/tree-view';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model';
import { FormButtonColors } from '@/components/form/button/model.ts';
import { UnionProductDto } from '@/api/generated/product';
import api from '@/api';
import { modalConfirm } from '@/components/modal/confirm';

const { b } = useStyle('catalog-osp-page');

const router = useRouter();
const route = useRoute();

const isLoading = ref(false);
const activeViewTab = ref(CatalogOSPTabs.tree);
const search = ref('');
const isVisibleConfirmDialog = ref(false);
const deleteLoaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const deleteItem = ref<UnionProductDto | null>(null);

const viewTabs: Array<TabItem> = [
  { label: translate('page.catalog-categories.tree'), value: CatalogOSPTabs.tree },
  { label: translate('page.catalog-categories.table'), value: CatalogOSPTabs.table },
];

onMounted(() => {
  if (route.query.tab) {
    activeViewTab.value = route.query.tab as CatalogOSPTabs;
  }
});

const activeViewTabComponent = computed(() => {
  switch (activeViewTab.value) {
    case CatalogOSPTabs.tree:
      return categoryOspTreeView;
    case CatalogOSPTabs.table:
    default:
      return categoryOspTableView;
  }
});

function openCreatePage() {
  router.push({
    name: RouterNames.catalogOspItem,
    params: {
      id: CREATE_MODE,
    },
  });
}

let callbackAfterDelete: null | CallbackAfterDelete = null;
// @ts-ignore
function showConfirmDialog(item, callback) {
  deleteLoaderStatus.value = BlockLoaderStatuses.default;
  isVisibleConfirmDialog.value = true;
  deleteItem.value = item;
  callbackAfterDelete = callback;
}

async function onConfirmDelete() {
  try {
    deleteLoaderStatus.value = BlockLoaderStatuses.loading;

    // eslint-disable-next-line no-underscore-dangle
    await api.product.union.delete1(deleteItem.value?.id as string);
    deleteLoaderStatus.value = BlockLoaderStatuses.success;

    if (typeof callbackAfterDelete === 'function') {
      callbackAfterDelete();
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    deleteLoaderStatus.value = BlockLoaderStatuses.default;
  }
}

function onChangeRootCategory() {
  const query: {tab?: string} = {};

  if (activeViewTab.value) {
    query.tab = activeViewTab.value;
  }

  router.push({
    name: RouterNames.catalogOsp,
    query,
  });
}
</script>

<style scoped lang="scss">
.catalog-osp-page {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__wrapper {
    margin-top: 24px;
  }
}
</style>
