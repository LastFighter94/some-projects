<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <templatePageHeader
      :add-button-name="$t('page.catalog-categories.addCategory')"
      :has-selected-rows="Boolean(selectedRows.length)"
      :can-delete-rows="false"
      :can-search="false"
      data-selenium-id="add-category-btn"
      :is-disabled-add-button="!activeTreeId"
      @add="openCreatePage"
    >
      <template #actions>
        <uiTabs
          :class="b('view-tabs')"
          v-model:value="activeViewTab"
          :tabs="viewTabs"
          data-selenium-id="view-switcher"
          :view="TabViews.secondary"
          @update:value="onChangeRootCategory"
        />
      </template>
    </templatePageHeader>

    <div :class="b('tree-tabs-block')">
      <uiTabs
        v-if="treeTabs.length"
        v-model:value="activeTreeId"
        :tabs="treeTabs"
        data-selenium-id="category-roots"
        :padding-right="220"
        :view="TabViews.tertiary"
        @update:value="onChangeRootCategory"
      />

      <uiIcon
        :class="b('create-tree-btn')"
        name="plus-circle"
        data-selenium-id="create-tree-btn"
        @click="isOpenCreateTreeModalModal = true"
      />

      <uiIcon
        :class="b('update-tree-btn')"
        data-selenium-id="update-tree-btn"
        name="pencil"
        @click="isOpenChangeSortModal = true"
      />
    </div>

    <div :class="b('wrapper')">
      <formInput
        icon="search"
        data-selenium-id="search-input"
        :placeholder="translate('page.catalog-shared-template-page.search')"
        :class="b('search')"
        v-model:value="search"
      />

      <component
        v-if="activeTreeId"
        :key="activeTreeId"
        :is="activeViewTabComponent"
        :active-tree-id="activeTreeId"
        :active-tree-name="activeTreeName"
        :search="search"
        v-model:selected-rows="selectedRows"
        @delete="showConfirmDialog"
      />
    </div>

    <createTreeModal
      v-if="isOpenCreateTreeModalModal"
      v-model:visible="isOpenCreateTreeModalModal"
      @created="fetchRoot"
    />

    <modalConfirm
      v-if="isVisibleConfirmDialog"
      v-model:visible="isVisibleConfirmDialog"
      :title="$t('page.catalog-categories.deleteTree')"
      :action-button-color="FormButtonColors.red"
      :action-button-name="$t('modal.confirm.delete')"
      :loader-status="deleteLoaderStatus"
      @confirm="onConfirmDelete"
    />

    <changeSortModal
      v-if="isOpenChangeSortModal"
      v-model:visible="isOpenChangeSortModal"
      :items="treeTabs"
      @updated="onUpdateSort"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { templatePageHeader } from '@/components/templates/template-page-header';
import { uiTabs } from '@/components/ui/tabs';
import { uiIcon } from '@/components/ui/icon';
import { formInput } from '@/components/form/input';
import { TabItem, TabViews } from '@/components/ui/tabs/model.ts';
import { CallbackAfterDelete, CatalogCategoryTabs } from '@/pages/catalog/categories/index/model.ts';
import { translate } from '@/utils/i18n.ts';
import { categoryTreeView } from '@/pages/catalog/categories/index/tree-view';
import { categoryTableView } from '@/pages/catalog/categories/index/table-view';
import { FormButtonColors } from '@/components/form/button/model.ts';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { createTreeModal } from '@/pages/catalog/categories/index/create-tree-modal';
import { fetchRootCategories } from '@/pages/catalog/categories/shared/data.ts';
import { modalConfirm } from '@/components/modal/confirm';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { CategoryShortDto } from '@/api/generated/category';
import api from '@/api';
import { changeSortModal } from '../index/change-sort-modal';

const { b } = useStyle('catalog-categories-page');

const router = useRouter();
const route = useRoute();

const search = ref('');
const isLoading = ref(false);
const isVisibleConfirmDialog = ref(false);
const isOpenChangeSortModal = ref(false);
const activeViewTab = ref(CatalogCategoryTabs.tree);
const activeTreeId = ref<string | null>(null);
const isOpenCreateTreeModalModal = ref(false);
const selectedRows = ref<Array<CategoryShortDto>>([]);
const treeTabs = ref<Array<TabItem>>([]);
const deleteLoaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const deleteItem = ref<CategoryShortDto | null>(null);

const viewTabs: Array<TabItem> = [
  { label: translate('page.catalog-categories.tree'), value: CatalogCategoryTabs.tree },
  { label: translate('page.catalog-categories.table'), value: CatalogCategoryTabs.table },
];

const activeViewTabComponent = computed(() => {
  switch (activeViewTab.value) {
    case CatalogCategoryTabs.tree:
      return categoryTreeView;
    case CatalogCategoryTabs.table:
    default:
      return categoryTableView;
  }
});

const activeTreeName = computed(() => {
  if (!activeTreeId.value) {
    return '';
  }

  const item = treeTabs.value.find((item) => item.value === activeTreeId.value);

  return item ? item.label : '';
});

onMounted(() => {
  if (route.query.tab) {
    activeViewTab.value = route.query.tab as CatalogCategoryTabs;
  }

  fetchRoot();
});

function openCreatePage() {
  router.push({
    name: RouterNames.catalogCategoriesItem,
    params: {
      id: CREATE_MODE,
    },
    query: {
      rootId: activeTreeId.value,
    },
  });
}

function onChangeRootCategory() {
  const query: {rootId?: string, tab?: string} = {};

  if (activeTreeId.value) {
    query.rootId = activeTreeId.value;
  }

  if (activeViewTab.value) {
    query.tab = activeViewTab.value;
  }

  router.push({
    name: RouterNames.catalogCategories,
    query,
  });
}

async function fetchRoot() {
  isLoading.value = true;
  treeTabs.value = await fetchRootCategories() as Array<TabItem>;
  isLoading.value = false;

  if (!activeTreeId.value && treeTabs.value.length) {
    if (route.query.rootId) {
      activeTreeId.value = route.query.rootId as string;
    } else {
      activeTreeId.value = treeTabs.value[0].value as string;
    }
  }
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
    await api.category.category._delete(deleteItem.value?.id as string);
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

async function onUpdateSort() {
  await fetchRoot();

  const isExists = treeTabs.value.find((item) => item.value === route.query.rootId);

  if (!isExists) {
    activeTreeId.value = treeTabs.value[0].value as string;

    onChangeRootCategory();
  }
}
</script>

<style scoped lang="scss">
.catalog-categories-page {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__view-tabs {
    margin-right: 12px;
  }

  &__tree-tabs-block {
    margin-top: 16px;
    position: relative;
    display: flex;

    & > :deep(.ui-tabs) {
      display: inline-block;
    }
  }

  &__wrapper {
    background-color: color('white');
    border-radius: 12px;
    border-top-left-radius: 0;
  }

  &__search {
    margin: 24px 20px;
    width: 400px;
  }

  &__create-tree-btn, &__update-tree-btn {
    cursor: pointer;
    color: color('primary-blue');
    background-color: #f4f4f8;
    padding: 12px;

    @include hover {
      color: color('tertiary-hover');
    }
  }

  &__create-tree-btn {
    padding-right: 8px;
  }

  &__update-tree-btn {
    padding-left: 8px;
  }
}
</style>
@/pages/catalog/shared/template-page/template-page-header
