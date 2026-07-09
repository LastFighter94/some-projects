<template>
  <div :class="b()">
    <UiTabs
      v-model:active-tab-index="activeTabIndexProxy"
      :class="b('tabs')"
      :usual-text="false"
      :tabs="tabs"
      variant="primary"
    />

    <UiSelect
      v-model="selectFilterProxy"
      class="desktop"
      :options="filterOptions"
      variant="primary"
    />

    <ButtonSort class="mobile" variant="primary" @click="openMobileOptions" />

    <MobilePopupOptions v-if="catalogFiltersStore.getIsShowMobilePopupOptions">
      <template #head>
        <h4>{{ catalogFiltersStore.getMobilePopupOptionsName }}</h4>
        <SvgIcon
          :name="'remove'"
          @click="catalogFiltersStore.setIsShowMobilePopupOptions(false)"
        />
      </template>
      <template #options>
        <div
          v-for="(option, index) in catalogFiltersStore.getMobilePopupOptions"
          :key="index"
          :class="
            b('mobile-popup-option', {
              active: option.value === '1',
              withBorder,
            })
          "
        >
          {{ option.label }}
          <SvgIcon
            v-if="option.value === '1' && withCheckmark"
            name="checkmark"
          />
        </div>
      </template>
    </MobilePopupOptions>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { ButtonSort } from '~/shared/ui/ui-button/button-sort';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { SvgIcon } from '~/shared/ui/svg';
import type { ISelectOptionsData } from '~/pages/favorites-id/model';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { useStyle } from '~/shared/lib/style';

const props = defineProps<{
  activeTabIndex: number;
  tabs: readonly string[];
  modelValue: string;
  filterOptions: ISelectOptionsData[];
  selectOptions: ISelectOptionsData[];
}>();

const withBorder = false;
const withCheckmark = true;

const emit = defineEmits<{
  (event: 'update:activeTabIndex', value: number): void;
  (event: 'update:modelValue', value: string): void;
}>();

const activeTabIndexProxy = computed({
  get: () => props.activeTabIndex,
  set: (newIndex: number) => emit('update:activeTabIndex', newIndex),
});

const selectFilterProxy = computed({
  get: () => props.modelValue,
  set: (newValue: string) => emit('update:modelValue', newValue),
});

const catalogFiltersStore = useCatalogFiltersStore();

function openMobileOptions() {
  catalogFiltersStore.setIsShowMobilePopupOptions(true);
  catalogFiltersStore.setMobilePopupOptions(props.selectOptions);
  catalogFiltersStore.setMobilePopupOptionsName('Настройки доступа');
}

const { b } = useStyle('favorites-id-action-bottom');
</script>

<style scoped lang="scss">
$block: 'favorites-id-action-bottom';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 8px;

  @include small-desktop {
    flex-direction: row-reverse;
  }

  &__tabs {
    max-width: 74px;

    @include small-desktop {
      max-width: 84px;
    }
  }

  &__mobile-popup-option {
    display: flex;
    padding: 11px 20px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;

    &--withBorder {
      border-bottom: color('low-grey');
    }

    &--active {
      background-color: color('soft-violet');
      color: color('amethyst-purple');
    }
  }
}

.mobile {
  @include small-desktop {
    display: none;
  }
}

.desktop {
  display: none;

  @include small-desktop {
    display: block;
  }
}
</style>
