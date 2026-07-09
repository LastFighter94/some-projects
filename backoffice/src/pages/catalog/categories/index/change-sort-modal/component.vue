<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.catalog-categories.categoryChangeSortTitle')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b()">
      <formSortable
        grid-template="1fr auto auto"
        v-model:value="localItems"
      >
        <template #body="{ row }">
          <formInput
            :value="localItems[row.currentIndex].name"
            @blur="localItems[row.currentIndex].name = $event;"
          />

          <uiTooltip
            v-if="localItems[row.currentIndex].hasChildren"
            :class="b('tooltip')"
            :text="$t('page.catalog-categories.deleteCategoryTooltip')"
            width=""
            max-width="250px"
          >
            <template #icon>
              <uiIcon
                name="delete"
                :size="20"
                :class="b('icon', { disabled: true })"
              />
            </template>
          </uiTooltip>

          <uiIcon
            v-else
            name="delete"
            :size="20"
            :class="b('icon')"
            @click="onClickDelete(row)"
          />
        </template>
      </formSortable>
    </div>

    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="localVisible = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          @click="onClickSave"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>

  <modalDialog
    max-width="540px"
    v-model:visible="isConfirmOpen"
  >
    <div :class="b('title')">
      {{ $t('page.catalog-categories.deleteCategoryTitle') }} {{ deleteItem?.name}}
    </div>

    <div :class="b('sub-title')">
      {{ $t('page.catalog-categories.deleteCategory') }}
    </div>

    <template #footer>
      <div :class="b('footer-confirm')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="isConfirmOpen = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          :color="FormButtonColors.red"
          @click="onClickConfirmDelete"
        >
          {{ $t('modal.confirm.delete') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { PropType, ref, onMounted } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { useStyle } from '@/utils/style.ts';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { changeSortModal } from './model';
import { formButton } from '@/components/form/button';
import { formInput } from '@/components/form/input';
import { TabItem } from '@/components/ui/tabs/model.ts';
import { formSortable } from '@/components/form/sortable';
import api from '@/api';
import { CategoryRootDto, CategoryCreateRootRequest } from '@/api/generated/category';
import { uiIcon } from '@/components/ui/icon';
import { uiTooltip } from '@/components/ui/tooltip';

const emit = defineEmits(Object.values(changeSortModal));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  items: {
    type: Array as PropType<Array<TabItem>>,
    default: () => [],
  },
});

const { b } = useStyle('change-sort-modal');

const isConfirmOpen = ref(false);
const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const localItems = ref<Array<CategoryRootDto>>([]);
const deleteItem = ref<CategoryRootDto>();

function emitVisibleDialog(value: boolean) {
  emit(changeSortModal.updateVisible, value);
}

function findChangedItems() {
  return props.items.reduce((acc, item) => {
    const sameItem = localItems.value?.find((localItem) => localItem.id === item.value);

    if (sameItem && sameItem?.name !== item.label) {
      acc.push(sameItem);
    }

    return acc;
  }, [] as Array<CategoryRootDto>);
}

async function onClickSave() {
  try {
    loaderStatus.value = BlockLoaderStatuses.loading;

    const sorted = localItems.value?.map((item) => item.id as string) ?? [];
    const changedItems = findChangedItems();

    const changedItemsPromises = changedItems.map((item) => {
      return api.category.category.updateRoot(item.id as string, item as CategoryCreateRootRequest);
    });

    await Promise.all(changedItemsPromises);
    await api.category.category.updateRootsSortOrder(sorted);

    emit(changeSortModal.updated);

    emitVisibleDialog(false);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error);
  } finally {
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}

function onClickDelete(item: CategoryRootDto) {
  deleteItem.value = item;
  isConfirmOpen.value = true;
}

async function onClickConfirmDelete() {
  try {
    loaderStatus.value = BlockLoaderStatuses.loading;

    // eslint-disable-next-line no-underscore-dangle
    await api.category.category._delete(deleteItem.value?.id as string);

    emitVisibleDialog(false);
    emit(changeSortModal.updated);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error);
  } finally {
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}

onMounted(async () => {
  const { data } = await api.category.categorySearch.getAllRoots();

  localItems.value = data.items ?? [];
});
</script>

<style scoped lang="scss">
.change-sort-modal {
  display: block;

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__footer-confirm {
    display: flex;
    justify-content: center;
    grid-column-gap: 32px;
  }

  &__icon {
    padding: 6px;
    color: color('primary-blue');
    cursor: pointer;

    &--disabled {
      cursor: default;
      color: color('secondary-gray-5');
    }
  }

  &__sub-title {
    @include font16;
    margin-bottom: 16px;
    text-align: center;
  }

  &__title {
    @include fontBold20;
    text-align: center;
    margin-top: 24px;
    margin-bottom: 8px;
  }
}
</style>
