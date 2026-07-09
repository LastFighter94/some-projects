<template>
  <div :class="b()">
    <div :class="b('actions')">
      <formInput
        v-model:value="filter.filters.q"
        :placeholder="$t('page.order-settings-number.serchPlaceholder')"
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

        <div :class="b('filter-name')">{{ $t('page.order-settings-number.filters') }}</div>
      </div>
    </div>

    <formButton
      :view="FormButtonViews.secondary"
      @click="onClickAdd"
    >{{ $t('ui.table.add') }}</formButton>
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
        v-if="isVisible('locale')"
        :label="$t('page.order-settings-number.locale')"
        v-model:value="localLocaleFilters"
        is-multiple
        :placeholder="$t('page.order-settings-number.locale')"
        :async-options-composable="useLocaleOptions"
        :async-composable-params="composableParams"
        @select="onSelectedLocale"
      />

      <formSelect
        v-if="isVisible('type')"
        v-model:value="filter.filters.type"
        :options="Object.values(typeOptions)"
        is-multiple
        :label="$t('page.order-settings-number.type')"
      />

      <formSelect
        v-if="isVisible('deliveryService')"
        v-model:value="filter.filters.deliveryService"
        :options="Object.values(deliveryServiceOptions)"
        is-multiple
        :label="$t('page.order-settings-number.deliveryService')"
      />

      <formSelect
        v-if="isVisible('method')"
        v-model:value="filter.filters.method"
        :label="$t('page.order-settings-number.method')"
        is-multiple
        :options="Object.values(methodOptions)"
      />

      <formSelect
        v-if="isVisible('platform')"
        v-model:value="filter.filters.platform"
        :label="$t('page.order-settings-number.platform')"
        is-multiple
        :options="Object.values(platformOptions)"
      />
    </div>

    <div :class="b('filter-actions')">
      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.secondary"
        :class="b('accept')"
        @click="onClickAccept"
      >{{ $t('page.order-settings-number.accept') }}</formButton>

      <formButton
        :size="FormButtonSizes.small"
        :view="FormButtonViews.tertiary"
        @click="onClickClear"
      >{{ $t('page.order-settings-number.clear') }}</formButton>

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
    :title="$t('page.order-settings-number.rightPanelTitle')"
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
import { ref } from 'vue';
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
import { composableParams, methodOptions, typeOptions, deliveryServiceOptions, platformOptions } from '@/pages/administration/order-settings/model';
import { uiTooltip } from '@/components/ui/tooltip';
import router from '@/router';
import { CREATE_MODE, RouterNames } from '@/router/model';
import { FormSelectOptionType } from '@/components/form/select/model.ts';
import { LocaleDto } from '@/api/generated/locale';

const props = defineProps({
  value: {
    type: Object,
    default: () => {},
  },
});

const emit = defineEmits(Object.values(HeaderEvents));

const { b } = useStyle('header');

const refModal = ref<InstanceType<typeof modalRightPanel> | null>(null);
const isSelectAll = ref(true);
const columnItems = ref(Object.values(columns));
const tempColumnItems = ref(cloneDeep(columnItems.value));
const localLocaleFilters = ref([]);

const isFilterOpen = ref(false);
const isRightPanelOpen = ref(false);

const filter = ref({
  filters: {
    q: undefined,
    deliveryService: [],
    locale: [] as Array<LocaleDto>,
    method: [],
    platform: [],
    type: [],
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
  filter.value = {
    filters: {
      q: undefined,
      deliveryService: [],
      locale: [],
      method: [],
      platform: [],
      type: [],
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

function onClickAdd() {
  router.push({
    name: RouterNames.administrationOrderSettingsNumberItem,
    params: {
      id: CREATE_MODE,
    },
  });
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
      locale: [...data] as Array<LocaleDto>,
    },
  };
}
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
