<template>
  <div :class="b()">
    <div :class="b('actions')">
      <formInput
        v-model:value="filter.filters.number"
        :placeholder="$t('page.order-list.serchPlaceholder')"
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

        <div :class="b('filter-name')">{{ $t('page.order-list.filters') }}</div>
      </div>
    </div>

    <formButton
      icon="export"
      :view="FormButtonViews.secondary"
      :is-loading="isExportLoading"
      @click="onClickExport"
    >
      {{ $t('page.order-list.export') }}
    </formButton>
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
      <formInput
        v-if="isVisible('id')"
        v-model:value="filter.filters.cartId"
        :label="$t('page.order-list.id')"
      />

      <formInput
        v-if="isVisible('customer')"
        v-model:value="filter.filters.customerFio"
        :label="$t('page.order-list.customer')"
      />

      <formSelect
        v-if="isVisible('orderType')"
        v-model:value="filter.filters.type"
        :label="$t('page.order-list.orderType')"
        is-multiple
        :options="typeOptions"
      />

      <formInput
        v-if="isVisible('phoneFilter')"
        v-model:value="filter.filters.customerPhone"
        :label="$t('page.order-list.phoneFilter')"
      />

      <formSelect
        v-if="isVisible('status')"
        v-model:value="filter.filters.status"
        :label="$t('page.order-list.status')"
        is-multiple
        :options="statusOptions"
      />

      <div
        v-if="isVisible('createdAt')"
        :class="b('column-two-items')"
      >
        <formDatepicker
          :label="$t('page.order-list.createdAt')"
          v-model:value="filter.filters.createdAt.from"
          :placeholder="$t('page.order-list.fromPlaceholder')"
        />

        <formDatepicker
          v-model:value="filter.filters.createdAt.to"
          :placeholder="$t('page.order-list.toPlaceholder')"
        />
      </div>

      <formSelect
        v-if="isVisible('locale')"
        :label="$t('page.order-list.locale')"
        v-model:value="localLocaleFilters"
        is-multiple
        :placeholder="$t('page.order-list.locale')"
        :async-options-composable="useLocaleOptions"
        :async-composable-params="composableParams"
        @select="onSelectedLocale"
      />

      <div
        v-if="isVisible('priceFilter')"
        :class="b('column-two-items')"
      >
        <formInput
          :label="$t('page.order-list.priceFilter')"
          v-model:value="filter.filters.price.from"
          :placeholder="$t('page.order-list.fromPlaceholder')"
        />

        <formInput
          v-model:value="filter.filters.price.to"
          :placeholder="$t('page.order-list.toPlaceholder')"
        />
      </div>

      <formSelect
        v-if="isVisible('clientPlatform')"
        v-model:value="filter.filters.clientPlatform"
        is-multiple
        :label="$t('page.order-list.clientPlatform')"
        :options="clientPlatformOptions"
      />

      <formSelect
        v-if="isVisible('warehouseId')"
        :label="$t('page.order-list.storeId')"
        v-model:value="filter.filters.warehouseId"
        is-multiple
        :placeholder="$t('page.order-list.storeId')"
        :async-options-composable="useStoreOptions"
      />

      <formSelect
        v-if="isVisible('oneClick')"
        :label="$t('page.order-list.oneClick')"
        v-model:value="filter.filters.oneClick"
        :options="booleanOptions"
        :placeholder="$t('page.order-list.oneClick')"
      />

      <formSelect
        v-if="isVisible('paymentStatus')"
        :label="$t('page.order-list.paymentStatus')"
        is-multiple
        :options="paymentStatuses"
        v-model:value="filter.filters.paymentStatus"
        :placeholder="$t('page.order-list.paymentStatus')"
      />

      <formSelect
        v-if="isVisible('region')"
        :label="$t('page.order-list.region')"
        is-multiple
        v-model:value="filter.filters.region"
        :async-options-composable="useRegionOptions"
        :placeholder="$t('page.order-list.region')"
      />

      <formSelect
        v-if="isVisible('cancelReasonCode')"
        :label="$t('page.order-list.cancelReasonCode')"
        is-multiple
        :options="cancelReasonOptions"
        :is-loading="isLoadingCancelReason"
        v-model:value="filter.filters.cancelReasonCode"
        :placeholder="$t('page.order-list.cancelReasonCode')"
      />
    </div>

    <div :class="b('filter-actions')">
      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.secondary"
        :class="b('accept')"
        @click="onClickAccept"
      >{{ $t('page.order-list.accept') }}</formButton>

      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.tertiary"
        @click="onClickClear"
      >{{ $t('page.order-list.clear') }}</formButton>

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
    :title="$t('page.order-list.rightPanelTitle')"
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
import { onMounted, ref, watch } from 'vue';
import { cloneDeep } from 'lodash';
import { useStyle } from '@/utils/style.ts';
import { formCheckbox } from '@/components/form/checkbox';
import { formSortable } from '@/components/form/sortable';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonSizes } from '@/components/form/button/model';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { uiIcon } from '@/components/ui/icon';
import { HeaderEvents, columns } from './model';
import { modalRightPanel } from '@/components/modal/right-panel';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { useStoreOptions } from '@/composables/async-data-options/useStoreOptions';
import { composableParams } from '@/pages/administration/order-settings/model';
import { uiTooltip } from '@/components/ui/tooltip';
import { FormSelectOption, FormSelectOptionType } from '@/components/form/select/model.ts';
import { LocaleDto } from '@/api/generated/locale';
import {
  OrderSearchRequestFiltersClientPlatformEnum,
  OrderSearchRequestFiltersStatusEnum,
  OrderSearchRequestFiltersTypeEnum,
} from '@/api/generated/oms';
import { orderStatuses, paymentStatuses } from '@/pages/administration/order-list/model';
import { filterEmptyState } from '@/pages/administration/order-list/index/model';
import { statusTypeOptionsByKeys } from '@/pages/administration/model.ts';
import { formDatepicker } from '@/components/form/datepicker';
import { useRegionOptions } from '@/composables/async-data-options/useRegionOptions.ts';
import { useCancelReasonOptions } from '@/composables/sync-data-options/useCancelReasonOptions';

const props = defineProps({
  value: {
    type: Object,
    default: () => {},
  },
  isExportLoading: {
    type: Boolean,
    default: false,
  },
});

const refModal = ref<InstanceType<typeof modalRightPanel> | null>(null);
const isSelectAll = ref(false);
const columnItems = ref(Object.values(columns));
const tempColumnItems = ref(cloneDeep(columnItems.value));

const isFilterOpen = ref(false);
const isRightPanelOpen = ref(false);
const localLocaleFilters = ref([]);

const { cancelReasonOptions, fetchCancelReasonOptions, isLoadingCancelReason } = useCancelReasonOptions();

const filter = ref({
  // search: undefined,
  filters: {
    ...props.value.filters,
  },
});

const booleanOptions = [
  { label: 'Да', value: true },
  { label: 'Нет', value: false },
];

const statusOptions: FormSelectOption[] = Object.values(OrderSearchRequestFiltersStatusEnum).map((item) => {
  return {
    label: orderStatuses[item].label,
    value: item,
  };
});

const typeOptions: FormSelectOption[] = Object.values(OrderSearchRequestFiltersTypeEnum).map((item) => {
  return {
    label: statusTypeOptionsByKeys[item].label,
    value: item,
  };
});

const clientPlatformOptions: FormSelectOption[] = Object.values(OrderSearchRequestFiltersClientPlatformEnum).map((item) => {
  return {
    label: item,
    value: item,
  };
});

function onClickExport() {
  emit(HeaderEvents.export);
}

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
    filters: structuredClone(filterEmptyState),
  };

  onClickAccept();
}

function toggleSelectAll() {
  const newValue = !isSelectAll.value;
  isSelectAll.value = newValue;

  columnItems.value.forEach((column) => {
    column.visible = newValue;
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

function onSelectedLocale(option: FormSelectOptionType) {
  const data: Array<LocaleDto> = [];

  if (Array.isArray(option)) {
    option.forEach((opt) => {
      if (opt.data) {
        data.push({
          baseStoreId: (opt.data as LocaleDto).baseStoreId,
          countryId: (opt.data as LocaleDto).countryId,
        });
      }
    });
  }

  filter.value = {
    filters: {
      ...filter.value.filters,
      locale: [...data],
    },
  };
}

watch(columnItems, (newValue) => {
  isSelectAll.value = newValue.every((column) => column.visible);
}, { deep: true });

watch(isFilterOpen, (newValue) => {
  if (newValue) {
    isSelectAll.value = columnItems.value.every((column) => column.visible);
  }
});

const emit = defineEmits(Object.values(HeaderEvents));
const { b } = useStyle('header');

onMounted(() => {
  fetchCancelReasonOptions();
});
</script>

<style scoped lang="scss">
.header {
  display: flex;
  justify-content: space-between;

  &__actions {
    display: flex;
  }

  &__filter-button {
    cursor: pointer;
    align-items: center;
    display: flex;
    margin-left: 16px;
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
}
</style>
