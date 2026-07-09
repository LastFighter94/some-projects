<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <catalogEmptyBlock
      v-if="!tableRows.length && !isLoadingTable"
      :is-draw-shadow="false"
      :is-not-found="Boolean(search)"
    />

    <div v-else :class="b('tree-block')">
      <blockCoverLoader :visible="isLoadingTable" />
      <uiDraggableTree
        :items="tableRows"
        :align="UiDraggableTreeAlign.center"
        min-item-height="64px"
        @double-click="editCategory"
        @update-sort="onUpdateSort"
      >
        <template #content="{ item, level }">
          <div :class="b('row-item')" :data-selenium-id="`category-${item.id}`">
            <div :class="b('row-info')">
              <div :class="b('row-name', { level })">
                {{ item.name }}
              </div>
            </div>
            <uiIcon
              name="plus"
              :size="20"
              data-selenium-id="add-cat-btn"
              :class="b('action-icon')"
              @click.stop="createCategory(item)"
            />
            <uiIcon
              name="pencil"
              :size="20"
              data-selenium-id="edit-cat-btn"
              :class="b('action-icon')"
              @click.stop="editCategory(item)"
            />
            <uiIcon
              name="delete"
              :size="20"
              data-selenium-id="delete-cat-btn"
              :class="b('action-icon', { disabled: hasChildren(item) })"
              @click.stop="deleteCategory(item)"
            />
          </div>
        </template>
      </uiDraggableTree>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import throttle from 'lodash/throttle';
import { useStyle } from '@/utils/style.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { catalogEmptyBlock } from '@/pages/catalog/shared/empty-block';
import api from '@/api';
import { CategoryShortDto, CategoryTreeDto } from '@/api/generated/category';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { CategoryTreeViewEvents, CategoryTreeViewSortParams } from '@/pages/catalog/categories/index/tree-view/model.ts';
import { uiDraggableTree } from '@/components/ui/draggable-tree';
import { uiIcon } from '@/components/ui/icon';
import { UiDraggableTreeAlign } from '@/components/ui/draggable-tree/model.ts';
import { useStatusToastStore } from '@/features/base/status-toast';
import { translate } from '@/utils/i18n.ts';

const emit = defineEmits(Object.values(CategoryTreeViewEvents));

const props = defineProps({
  /**
   * Поиск
   */
  search: {
    type: String,
    default: '',
  },
  /**
   * Выбранная root категория
   */
  activeTreeId: {
    type: String,
    required: true,
  },
});

const { b } = useStyle('catalog-tree-view');

const router = useRouter();
const isLoading = ref(false);
const isLoadingTable = ref(false);
const tableRows = ref<Array<CategoryTreeDto>>([]);
const toastStore = useStatusToastStore();

watch(() => props.search, throttle(() => {
  fetchTableData();
}, 500, { leading: true }));

watch(() => props.activeTreeId, () => {
  fetchTableData();
});

onMounted(async () => {
  isLoading.value = true;
  await fetchTableData(false);
  isLoading.value = false;
});

async function fetchTableData(showLoader = true) {
  try {
    if (showLoader) {
      isLoadingTable.value = true;
    }

    const res = await api.category.categorySearch.getTree(props.activeTreeId, (props.search ? props.search : undefined));

    tableRows.value = res.data.children as Array<CategoryTreeDto> || [];
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingTable.value = false;
  }
}

function createCategory(item: CategoryShortDto) {
  router.push({
    name: RouterNames.catalogCategoriesItem,
    params: {
      id: CREATE_MODE,
    },
    query: {
      rootId: props.activeTreeId,
      parentId: item.id,
    },
  });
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
  emit(CategoryTreeViewEvents.delete, item, () => {
    fetchTableData();
  });
}

function hasChildren(item: CategoryTreeDto) {
  return Boolean(item.children?.length);
}

async function onUpdateSort({ node, parentNode, sortIndex }: CategoryTreeViewSortParams) {
  try {
    await api.category.category.move(node.id as string, {
      parentId: parentNode?.id as string || props.activeTreeId,
      sortOrder: sortIndex,
    });

    // success
    toastStore.addToast({ title: translate('page.catalog-categories.categoryMoved') });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}
</script>

<style scoped lang="scss">
.catalog-tree-view {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__tree-block {
    position: relative;
    background-color: color('white');
  }

  &__row-item {
    display: flex;
    flex-direction: row;
    flex: 1;
    align-items: center;
  }

  &__row-info {
    flex: 1;
  }

  &__row-name {
    max-width: 400px;

    &--level--1 {
      @include fontSemi16;
    }
  }

  &__action-icon {
    padding: 6px;
    color: color(primary-blue);
    transition: color 0.25s;
    align-self: center;
    cursor: pointer;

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
