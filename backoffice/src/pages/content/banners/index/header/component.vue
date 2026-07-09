<template>
  <div :class="b()">
    <div :class="b('actions')">
      <formInput
        v-model:value="filter.search"
        :placeholder="$t('page.banners.searchPlaceholder')"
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

        <div :class="b('filter-name')">{{ $t('page.banners.filters') }}</div>
      </div>
    </div>

    <div :class="b('actions')">
      <formButton
        icon="plus"
        @click="emitAdd"
      >
        {{ $t('page.catalog-shared-template-page.add') }}
      </formButton>

      <formButton
        :class="b('delete')"
        icon="delete"
        :disabled="!hasSelectedRows"
        :view="FormButtonViews.secondary"
        @click="emitDelete"
      />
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
      <formSelect
        v-if="isVisible('slots')"
        v-model:value="filter.filters.slot"
        :label="$t('page.banners.slots')"
        :is-loading="isLoadingBannerSlot"
        :options="bannerSlotOptions"
      />

      <div
        v-if="isVisible('activity')"
        :class="b('activity')"
      >
        <formLabel :label="$t('page.banners.activity')" />

        <div
          :class="b('column-two-items')"
        >
          <formRadio
            :label="$t('page.banners.activityOn')"
            v-model:value="filter.filters.isActive"
            :model-value="true"
          />

          <formRadio
            :label="$t('page.banners.activityOff')"
            v-model:value="filter.filters.isActive"
            :model-value="false"
          />
        </div>
      </div>

      <formInput
        v-if="isVisible('sortIndex')"
        :label="$t('page.banners.sortIndex')"
        v-model:value="filter.filters.sortIndex"
      />

      <!-- <formSelect
        v-if="isVisible('status')"
        v-model:value="filter.filters.status"
        :label="$t('page.banners.status')"
        is-multiple
        :options="statusOptions"
      /> -->

      <formSelect
        v-if="isVisible('locale')"
        :label="$t('page.banners.locale')"
        v-model:value="localLocaleFilters"
        is-multiple
        :placeholder="$t('page.banners.locale')"
        :async-options-composable="useLocaleOptions"
        :async-composable-params="composableParams"
        @select="onSelectedLocale"
      />

      <div
        v-if="isVisible('activityDate')"
        :class="b('column-two-items')"
      >
        <formDatepicker
          :label="$t('page.banners.activityDate')"
          v-model:value="filter.filters.activeFrom"
          :placeholder="$t('page.banners.fromPlaceholder')"
        />

        <formDatepicker
          v-model:value="filter.filters.activeTo"
          :placeholder="$t('page.banners.toPlaceholder')"
        />
      </div>
    </div>

    <div :class="b('filter-actions')">
      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.secondary"
        :class="b('accept')"
        @click="onClickAccept"
      >{{ $t('page.banners.accept') }}</formButton>

      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.tertiary"
        @click="onClickClear"
      >{{ $t('page.banners.clear') }}</formButton>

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
    :title="$t('page.banners.rightPanelTitle')"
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
import { onMounted, ref } from 'vue';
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
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { composableParams } from '@/pages/administration/order-settings/model';
import { uiTooltip } from '@/components/ui/tooltip';
import { FormSelectOptionType } from '@/components/form/select/model.ts';
import { LocaleDto } from '@/api/generated/locale';
import { useBannerSlotOptions } from '@/composables/sync-data-options/useBannerSlotOptions';
import { formRadio } from '@/components/form/radio';
import { formLabel } from '@/components/form/label';
import { formDatepicker } from '@/components/form/datepicker/index.ts';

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

const { isLoadingBannerSlot, bannerSlotOptions, fetchBannerSlotOptions } = useBannerSlotOptions();

const refModal = ref<InstanceType<typeof modalRightPanel> | null>(null);
const isSelectAll = ref(false);
const columnItems = ref(Object.values(columns));
const tempColumnItems = ref(cloneDeep(columnItems.value));

const isFilterOpen = ref(false);
const isRightPanelOpen = ref(false);
const localLocaleFilters = ref([]);

const filter = ref<Filter>({
  search: undefined,
  filters: {
    slot: undefined,
    activeFrom: undefined,
    activeTo: undefined,
    sortIndex: undefined,
    isActive: undefined,
    locales: undefined,
  },
});

function onClickAccept() {
  const filters = cloneDeep({
    ...props.value,
    ...filter.value,
  });

  emit(HeaderEvents.updateValue, filters);
}

function onClickClear() {
  localLocaleFilters.value = [];

  filter.value = {
    search: undefined,
    filters: {
      slot: undefined,
      activeFrom: undefined,
      activeTo: undefined,
      sortIndex: undefined,
      isActive: undefined,
      locales: undefined,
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

function emitAdd() {
  emit(HeaderEvents.add);
}

function emitDelete() {
  emit(HeaderEvents.delete);
}

function onSelectedLocale(option: FormSelectOptionType) {
  const data: Array<LocaleDto> = [];

  if (Array.isArray(option)) {
    option.forEach((opt) => {
      if (opt.data) {
        data.push({
          baseStoreId: (opt.data as LocaleDto).baseStoreId.toLowerCase(),
          countryId: (opt.data as LocaleDto).countryId.toLowerCase(),
        });
      }
    });
  }

  filter.value = {
    search: filter.value.search,
    filters: {
      ...filter.value.filters,
      locales: [...data] as Array<LocaleDto>,
    },
  };
}

onMounted(() => {
  fetchBannerSlotOptions();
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
