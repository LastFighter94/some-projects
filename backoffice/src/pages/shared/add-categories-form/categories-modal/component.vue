<template>
  <modalDialog
    max-width="808px"
    min-height="calc(50vh)"
    max-height="calc(100vh - 330px)"
    :title="title"
    :visible="visible"
    @update:visible="onUpdateVisible"
  >
    <template #header>
      <formInput
        v-model:value="search"
        icon="search"
        :class="b('search')"
      />
    </template>

    <uiTabs
      v-model:value="activeTreeId"
      :tabs="treeTabs"
      :class="b('tabs')"
      @update:value="onChangeRootCategory"
    />

    <div :class="b('inner')">
      <blockCoverLoader :visible="isLoading" :class="b('loader')" />

      <catalogEmptyBlock
        v-if="!filteredTableRows.length && !isLoading"
        :is-not-found="Boolean(search)"
      />

      <uiTree
        v-else-if="!isLoading"
        :items="filteredTableRows"
        :key="`tree-${activeTreeId}`"
        key-field="id"
        parent-field="parentId"
        :view="UiTreeViews.primary"
        :gaps="UtilityTreeGaps.medium"
        :loading="isLoading"
        :opened-on-initial="true"
        @row-click="onRowClicked"
      >
        <template #before-folder="{ item }">
          <formCheckbox
            :class="b('tree-checkbox')"
            :value="isSelected(item)"
            :size="FormCheckboxSizes.small"
            @update:value="onUpdateValue(item)"
          />
        </template>
        <template #content="{ item, level }">
          <div :class="b('row-item')">
            <div :class="b('row-info')">
              <div :class="b('row-name', { level, selected: isSelected(item) })">
                {{ item.name }}
              </div>
            </div>
          </div>
        </template>
      </uiTree>
    </div>

    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="onUpdateVisible(false)"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :gaps="FormButtonGaps.medium"
          @click="onClickAdd"
        >
          Сохранить
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, onMounted, PropType, ref } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { formCheckbox } from '@/components/form/checkbox';
import { useStyle } from '@/utils/style.ts';
import { AddCategoriesModalFormEvents, TreeItem } from './model';
import api from '@/api';
import { uiTree } from '@/components/ui/tree';
import { uiTabs } from '@/components/ui/tabs';
import { TabItem } from '@/components/ui/tabs/model.ts';
import { catalogEmptyBlock } from '@/pages/catalog/shared/empty-block';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { UiTreeViews } from '@/components/ui/tree/model.ts';
import { UtilityTreeGaps } from '@/components/utility/tree/model.ts';
import { FormCheckboxSizes } from '@/components/form/checkbox/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';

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
    type: Array as PropType<Array<TreeItem>>,
    default: () => [],
  },

  /**
     * можно выбрать только одну категорию
     */
  singleChoose: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: 'Укажите категорию, в которой будет находиться товар:',
  },
});

const emit = defineEmits(Object.values(AddCategoriesModalFormEvents));
const { b } = useStyle('add-categories-modal');

const search = ref('');
const activeTreeId = ref<string | null>(null);
const isLoading = ref(false);
const tableRows = ref<Array<TreeItem>>([]);
const treeTabs = ref<Array<TabItem>>([]);
const selectedCategories = ref<Record<string, TreeItem>>({});

selectedCategories.value = props.values.reduce((acc, item) => {
  acc[item.id as string] = item;

  return acc;
}, {} as Record<string, TreeItem>);

function onUpdateVisible(event: boolean) {
  emit(AddCategoriesModalFormEvents.updateVisible, event);
}

const filteredTableRows = computed<Array<TreeItem>>(() => {
  if (!search.value) {
    return tableRows.value;
  }

  const searchValue = String(search.value).toLowerCase();

  return tableRows.value.filter((item) => {
    const name = item.name?.toLowerCase();

    return name?.includes(searchValue);
  });
});

onMounted(async () => {
  await fetchRootCategories();

  if (treeTabs.value.length) {
    activeTreeId.value = treeTabs.value[0].value as string;

    await fetchTableData();
  }
});

async function fetchTableData() {
  try {
    isLoading.value = true;

    const res = await api.category.categorySearch.getFlatTree(activeTreeId.value as string);

    // @ts-ignore
    tableRows.value = res.data.items?.filter((item) => item.id !== activeTreeId.value);
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }
}

async function fetchRootCategories() {
  try {
    const { data: { items } } = await api.category.categorySearch.getAllRoots();

    treeTabs.value = (items || []).map((item) => ({
      label: item.name as string,
      value: item.id as string,
    }));
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}

function onChangeRootCategory(value: string) {
  activeTreeId.value = value;

  fetchTableData();
}

function onClickAdd() {
  emit(AddCategoriesModalFormEvents.updateValues, Object.values(selectedCategories.value));

  onUpdateVisible(false);
}

function onUpdateValue(value: TreeItem) {
  if (props.singleChoose) {
    selectedCategories.value = {};

    selectedCategories.value[value.id as string] = value;
  } else if (isSelected(value)) {
    delete selectedCategories.value[value.id as string];
  } else {
    selectedCategories.value[value.id as string] = value;
  }

  // const items = getAllChildrens(value);
  //
  // if (isSelected(value)) {
  //   items.forEach((item) => {
  //     delete selectedCategories.value[item.id as string];
  //   });
  // } else {
  //   items.forEach((item) => {
  //     selectedCategories.value[item.id as string] = item;
  //   });
  // }
}

function isSelected(value: TreeItem) {
  return Boolean(selectedCategories.value[value.id as string]);
}

// function getAllChildrens(value: TreeItem) {
//   const array: TreeItem[] = [];
//
//   if (!value.children.length) {
//     return [value];
//   }
//
//   array.push(value);
//   // eslint-disable-next-line no-plusplus
//   for (let i = 0; i < value.children.length; i++) {
//     const childrens = getAllChildrens(value.children[i]);
//
//     array.push(...childrens);
//   }
//
//   return array;
// }

function onRowClicked(row: TreeItem) {
  onUpdateValue(row);
}
</script>

<style scoped lang="scss">
.add-categories-modal {
  display: block;

  &__inner {
    position: relative;
    min-height: 300px;
  }

  &__loader {
    position: absolute;
  }

  &__search {
    margin: 32px 0 24px;
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
  }

  &__tabs {
    margin-bottom: 20px;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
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
    &--selected {
      color: color(primary-blue);
      font-weight: 600;
    }
  }

  &__tree-checkbox {
    margin-right: 6px;
  }
}
</style>
