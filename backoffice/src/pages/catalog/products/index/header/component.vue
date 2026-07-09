<template>
  <div :class="b()">
    <div :class="b('actions')">
      <formInput
        v-model:value="filter.search"
        :placeholder="$t('page.catalog-products.searchPlaceholder')"
        :class="b('search')"
        @update:value="onClickAccept"
      />
      <div
        :class="b('filter-button', {
          'is-open': isFilterOpen,
        })"
        @click="isFilterOpen = !isFilterOpen"
      >
        <uiIcon
          name="adjustments"
        />

        <div :class="b('filter-name')">{{ $t('page.catalog-products.filters') }}</div>
      </div>
    </div>

    <div :class="b('actions')">
      <formButton
        icon="plus"
        @click="emitAdd"
      >
        {{ $t('page.catalog-products.addProduct') }}
      </formButton>

      <formSelect
        :placeholder="$t('page.catalog-products.actions')"
        :class="b('select')"
        :options="actionOptions"
        :disabled="!hasSelectedRows"
        :dropdown-width="270"
      />

      <formButton icon="export" :view="FormButtonViews.secondary">{{ $t('page.catalog-products.exportExcel') }}</formButton>
      <formButton icon="download" :view="FormButtonViews.secondary">{{ $t('page.catalog-products.importExcel') }}</formButton>
    </div>
  </div>

  <div v-if="isFilterOpen" :class="b('filters')">
    <uiTooltip
      text="Свернуть фильтры"
      width="142px"
      :class="b('arrow')"
      placement="bottom"
    >
      <template #icon>
        <uiIcon
          :size="16"
          name="chevron-up"
          @click="isFilterOpen = false"
        />
      </template>
    </uiTooltip>

    <div :class="b('columns')">
      <div
        v-if="isVisible('categoryIds')"
      >
        <formLabel
          :label="$t('page.catalog-products.category')"
        />

        <addCategoriesForm
          v-model:values="categoryTreeItems"
          add-button-text="Выбрать категории"
          add-button-full-width
          without-label
          @update:values="onUpdateCategory"
        />

      </div>

      <formSelect
        v-if="isVisible('statuses')"
        :label="$t('page.catalog-products.status')"
        v-model:value="filter.filters.statuses"
        :options="Object.values(ProductStatuses)"
        is-multiple
      />
      <formSelect
        v-if="isVisible('labelIds')"
        :label="$t('page.catalog-products.label')"
        v-model:value="filter.filters.labelIds"
        :options="labelOptions"
        :is-loading="isLoadingLabels"
        is-multiple
      />

      <formSelect
        v-if="isVisible('hasAbstractBinding')"
        :label="$t('page.catalog-products.hasAbstractBinding')"
        v-model:value="filter.filters.hasAbstractBinding"
        :options="booleanOptions"
      />
      <formSelect
        v-if="isVisible('hasCertificate')"
        :label="$t('page.catalog-products.hasCertificate')"
        v-model:value="filter.filters.hasCertificate"
        :options="booleanOptions"
      />
      <formSelect
        v-if="isVisible('hasImage')"
        :label="$t('page.catalog-products.hasImage')"
        v-model:value="filter.filters.hasImage"
        :options="booleanOptions"
      />
    </div>

    <div :class="b('filter-actions')">
      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.secondary"
        :class="b('accept')"
        @click="onClickAccept"
      >{{ $t('page.catalog-products.accept') }}</formButton>

      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.tertiary"
        @click="onClickClear"
      >{{ $t('page.catalog-products.clear') }}</formButton>

      <uiTooltip
        text="Настройки фильтров"
        width="155px"
        placement="bottom"
        :class="b('settings')"
      >
        <template #icon>
          <uiIcon
            name="cog"
            @click="isRightPanelOpen = true"
          />
        </template>
      </uiTooltip>
    </div>
  </div>

  <modalRightPanel
    v-model:visible="isRightPanelOpen"
    :title="$t('page.catalog-products.rightPanelTitle')"
    ref="refModal"
  >
    <div :class="b('check-container', { 'is-all-checkbox': true })">
      <formCheckbox
        :value="isSelectAll"
        @update:value="toggleSelectAll"
      >
        <div :class="b('name')">
          {{ $t('ui.table.selectAll') }}
        </div>
      </formCheckbox>
    </div>

    <formSortable
      v-model:value="columnItems"
      :can-dag-on-all-row="true"
    >
      <template #body="{ row }">
        <div :class="b('check-container')">
          <formCheckbox
            :value="row.visible"
            @update:value="toggleVisible(row)"
          >
            <div :class="b('name')">
              {{ row.label }}
            </div>
          </formCheckbox>
        </div>
      </template>
    </formSortable>

    <div :class="b('buttons')">
      <formButton
        block
        :view="FormButtonViews.secondary"
        @click="close"
      >
        {{ $t('ui.table.cancel') }}
      </formButton>
      <formButton
        block
        @click="onSave"
      >
        {{ $t('ui.table.save') }}
      </formButton>
    </div>
  </modalRightPanel>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { cloneDeep } from 'lodash';
import { useStyle } from '@/utils/style.ts';
import { formCheckbox } from '@/components/form/checkbox';
import { formSortable } from '@/components/form/sortable';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonSizes } from '@/components/form/button/model';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { uiIcon } from '@/components/ui/icon';
import { HeaderEvents, columns, Filter } from './model';
import { modalRightPanel } from '@/components/modal/right-panel';
import { uiTooltip } from '@/components/ui/tooltip';
import { filterEmptyState } from '@/pages/catalog/products/index/model';
import { useLabelOptions } from '@/composables/sync-data-options/useLabelOptions.ts';
import { ProductStatuses } from '@/pages/catalog/shared/status-select/model';
import { addCategoriesForm } from '@/pages/shared/add-categories-form';
import { TreeItem } from '@/pages/shared/add-categories-form/categories-modal/model';
import { formLabel } from '@/components/form/label';

const props = defineProps({
  /**
   * выбранные поля таблиц
   */
  hasSelectedRows: {
    type: Boolean,
    default: false,
  },

  value: {
    type: Object,
    default: () => {},
  },
});

const emit = defineEmits(Object.values(HeaderEvents));

const { b } = useStyle('header');

const refModal = ref<InstanceType<typeof modalRightPanel> | null>(null);
const isSelectAll = ref(false);
const columnItems = ref(Object.values(columns));
const tempColumnItems = ref(cloneDeep(columnItems.value));

const isFilterOpen = ref(false);
const isRightPanelOpen = ref(false);
const categoryTreeItems = ref<TreeItem[]>([]);

const { isLoadingLabels, labelOptions, fetchLabelOptions } = useLabelOptions();

const filter = ref<Filter>({
  search: undefined,
  filters: {
    ...filterEmptyState,
  },
});

const actionOptions = reactive([
  { label: 'Обновить данные из источника', value: 1 },
  { label: 'Изменить состояние товара', value: 2 },
  { label: 'Опубликовать', value: 3 },
  { label: 'Убрать из опубликованных', value: 4 },
]);

const booleanOptions = [
  { label: 'Да', value: true },
  { label: 'Нет', value: false },
];

function onClickAccept() {
  const filters = cloneDeep({
    ...props.value,
    ...filter.value,
  });

  emit(HeaderEvents.updateValue, filters);
}

function onClickClear() {
  filter.value = {
    search: undefined,
    filters: {
      ...filterEmptyState,
    },
  };

  onClickAccept();
}

function toggleSelectAll() {
  isSelectAll.value = !isSelectAll.value;

  columnItems.value.forEach((column) => {
    column.visible = isSelectAll.value;
  });
}

function onSave() {
  tempColumnItems.value = cloneDeep(columnItems.value);

  if (refModal.value) {
    refModal.value.closeModal();
  }
}

function isVisible(id: string) {
  return tempColumnItems.value.find((item) => item.id === id)?.visible;
}

function close() {
  columnItems.value = cloneDeep(tempColumnItems.value);

  if (refModal.value) {
    refModal.value.closeModal();
  }
}

function toggleVisible({ currentIndex }: { currentIndex: number }) {
  columnItems.value[currentIndex].visible = !columnItems.value[currentIndex].visible;
}

function onUpdateCategory(items: TreeItem[]) {
  // @ts-ignore
  filter.value.filters.categoryIds = items.map((item) => item.id);
}

function emitAdd() {
  emit(HeaderEvents.add);
}

onMounted(() => {
  fetchLabelOptions();
});
</script>

<style scoped lang="scss">
.header {
  display: flex;
  justify-content: space-between;

  &__actions {
    gap: 12px;
    display: flex;
  }

  &__filter-button {
    cursor: pointer;
    align-items: center;
    display: flex;
    padding: 8px;
    cursor: pointer;
    transition: .2s ease all;

    &--is-open {
      color: color('primary-blue');
      background: color('white');
      border-radius: 8px;
    }
  }

  &__filter-name {
    @include fontSemi14;

    margin-left: 5px;
  }

  &__search {
    width: 400px;
  }

  &__filters {
    margin-top: 24px;
    padding: 24px;
    border-radius: 12px;
    background-color: color('white');
    position: relative;
  }

  &__arrow {
    position: absolute;
    top: -10px;
    background-color: color('white');
    border-radius: 100px;
    padding: 4px;
    left: calc(50% - 10px);
    cursor: pointer;
  }

  &__accept {
    margin-right: 16px;
  }

  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 24px 48px;
  }

  &__column-two-items {
    display: flex;
    align-items: flex-end;
    gap: 8px;
  }

  &__filter-actions {
    margin-top: 34px;
    display: flex;
    align-items: center
  }

  &__settings {
    margin-left: 12px;
    color: color('primary-blue');
    cursor: pointer;
  }

  &__check-container {
    &--is-all-checkbox {
      padding-bottom: 12px;
      margin-bottom: 12px;
      border-bottom: 1px solid #E0E2E7;
    }
  }

  &__name {
    @include font16
  }

  &__buttons {
    margin-top: 24px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 16px;
  }

  &__activity {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
}
</style>
