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
          <div :class="b('row-item')">
            <div :class="b('row-info')">
              <div :class="b('row-name', { level })">
                {{ item.name }}
              </div>
            </div>
            <uiIcon name="plus" :size="20" :class="b('action-icon')" @click.stop="createCategory(item)" />
            <uiIcon name="pencil" :size="20" :class="b('action-icon')" @click.stop="editCategory(item)" />
            <uiIcon name="delete" :size="20" :class="b('action-icon', { disabled: hasChildren(item) })" @click.stop="deleteCategory(item)" />
          </div>
        </template>
      </uiDraggableTree>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { onMounted, ref, watch } from 'vue';
import throttle from 'lodash/throttle';
import { useStatusToastStore } from '@/features/base/status-toast';
import { useStyle } from '@/utils/style.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { catalogEmptyBlock } from '@/pages/catalog/shared/empty-block';
import api from '@/api';
import { uiDraggableTree } from '@/components/ui/draggable-tree';
import { UnionProductTreeDto } from '@/api/generated/product';
import { UiDraggableTreeAlign } from '@/components/ui/draggable-tree/model.ts';
import { uiIcon } from '@/components/ui/icon';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { CategoryTreeViewSortParams } from '@/pages/catalog/categories/index/tree-view/model.ts';
import { translate } from '@/utils/i18n.ts';
import { CategoryOspTreeViewEvents } from '@/pages/catalog/osp/index/tree-view/model.ts';

const emit = defineEmits(Object.values(CategoryOspTreeViewEvents));

const props = defineProps({
  /**
   * Поиск
   */
  search: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('catalog-osp-tree-view');

const router = useRouter();
const isLoading = ref(false);
const isLoadingTable = ref(false);
const tableRows = ref<Array<UnionProductTreeDto>>([]);
const toastStore = useStatusToastStore();

watch(() => props.search, throttle(() => {
  fetchTableData();
}, 500, { leading: true }));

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

    const res = await api.product.union.getTree((props.search ? props.search : undefined));

    tableRows.value = res.data as Array<UnionProductTreeDto> || [];
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoadingTable.value = false;
  }
}

function createCategory(item: UnionProductTreeDto) {
  router.push({
    name: RouterNames.catalogOspItem,
    params: {
      id: CREATE_MODE,
    },
    query: {
      parentId: item.id,
    },
  });
}

function editCategory(item: UnionProductTreeDto) {
  router.push({
    name: RouterNames.catalogOspItem,
    params: {
      id: item.id,
    },
  });
}

function deleteCategory(item: UnionProductTreeDto) {
  emit(CategoryOspTreeViewEvents.delete, item, () => {
    fetchTableData();
  });
}

async function onUpdateSort({ node, parentNode, sortIndex }: CategoryTreeViewSortParams) {
  try {
    await api.product.union.move(node.id as string, {
      parentId: parentNode?.id as string || '',
      sortOrder: sortIndex,
    });

    // success
    toastStore.addToast({ title: translate('page.osp.categoryMoved') });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function hasChildren(item: UnionProductTreeDto) {
  return false; // Boolean(item.children?.length);
}
</script>

<style scoped lang="scss">
.catalog-osp-tree-view {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__tree-block {
    position: relative;
    background-color: color('white');
    border-radius: 12px;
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
