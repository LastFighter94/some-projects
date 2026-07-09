<template>
  <div :class="[b(), `waiting-list-toolbar--${variant}`]">
    <div :class="b('top')">
      <UiSearch
        :class="b('search')"
        :model-value="search"
        placeholder="Название товара"
      />

      <div
        v-if="variant === 'primary' && !isPseudoMobile()"
        :class="b('delete-favorites')"
        @click="onDelete"
      >
        <SvgIcon :class="b('delete-icon')" name="delete" />
        <p :class="b('text')">Очистить избранное</p>
      </div>
    </div>

    <div :class="b('bottom')">
      <UiTabs
        v-model:active-tab-index="selectedTab"
        :class="b('tab')"
        :usual-text="false"
        :tabs="TABS"
      />
      <div :class="b('filters')">
        <ButtonSort
          class="mobile"
          :class="b('sort-mobile')"
          @click="
            () => {
              catalogFiltersStore.setIsShowMobilePopupOptions(true);
              catalogFiltersStore.setMobilePopupOptions(options);
              catalogFiltersStore.setMobilePopupOptionsName(
                'Сортировка по дате',
              );
            }
          "
        />
        <ButtonFilter
          v-if="variant === 'primary'"
          name="Категории"
          is-active
          @click="isFilterModalOpened = true"
        />
      </div>
      <UiSelect
        v-model="selectedValue"
        width="270px"
        :class="b('select')"
        class="desktop"
        :options="selectOptions"
      />
    </div>

    <ModalDialog
      v-model:show="isFilterModalOpened"
      max-width="500px"
      :view="ModalDialogViews.SECONDARY"
    >
      <template #content>
        <div :class="b('modal')">
          <p :class="b('modal-title')">Категории</p>
          <div :class="b('modal-filters')">
            <UiTabFilter
              v-for="item in modalFilters"
              :key="item.id"
              :text="item.text"
              :selected="item.selected"
              @update:selected="onSelectFilter(item.id)"
            />
          </div>
        </div>
      </template>
    </ModalDialog>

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
import { computed, ref } from 'vue';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { ButtonSort } from '~/shared/ui/ui-button/button-sort';
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonFilter } from '~/shared/ui/ui-button/button-filter';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { UiTabFilter } from '~/shared/ui/tab-filter';
import { modalFilters } from '~/pages/profile/waiting-list/components/toolbar/model';
import { isPseudoMobile } from '~/shared/lib/browser';
import type { toolbarTypes } from '~/pages/profile/waiting-list/components/toolbar/model';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { useStyle } from '~/shared/lib/style';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';

type TabIndex = 0 | 1;
const TABS = ['fourSquares', 'twoRectangles'] as const;

const props = withDefaults(
  defineProps<{
    tabIndex?: TabIndex;
    variant?: toolbarTypes;
  }>(),
  {
    tabIndex: 0,
    variant: 'default',
  },
);

const selectedValue = ref('');

const isFilterModalOpened = ref(false);
const search = ref('');
const catalogFiltersStore = useCatalogFiltersStore();
const withBorder = false;
const withCheckmark = true;

const options = [
  { label: 'Новые', value: '1' },
  { label: 'Старые', value: '2' },
];

const emit = defineEmits<{
  (event: 'update:tabIndex', value: TabIndex): void;
  (event: 'delete'): void;
}>();

const selectOptions = [
  { label: 'Сначала новые', value: '1' },
  { label: 'Сначала старые', value: '2' },
];

const selectedTab = computed<TabIndex>({
  get: () => props.tabIndex,
  set: (v) => emit('update:tabIndex', v),
});

function onDelete() {
  emit('delete');
}

function onSelectFilter(id: number) {
  modalFilters.value = modalFilters.value.map((item) => ({
    ...item,
    selected: item.id === id,
  }));
}

const { b } = useStyle('waiting-list-toolbar');
</script>

<style scoped lang="scss">
$block: 'waiting-list-toolbar';

.#{$block} {
  margin-top: 14px;
  margin-bottom: 40px;

  @include small-desktop {
    margin-top: 32px;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__search {
    @include small-desktop {
      min-width: 440px;
    }
  }

  &__bottom {
    margin-top: 24px;
    width: 140px;
    display: flex;
    align-items: center;
    gap: 8px;

    @include small-desktop {
      margin-top: 0;
      @include small-desktop {
        width: max-content;
      }
    }
  }
  &__tab {
    @include small-desktop {
      max-width: 120px;
      order: 1;
    }
  }

  &__modal {
    width: 100%;

    &-title {
      color: color(dark-violet);
      font-size: 18px;
      font-weight: 600;
      line-height: 120%;
    }

    &-filters {
      margin-top: 16px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 8px;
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

.#{$block}--primary {
  margin-bottom: 20px;
  @include small-desktop {
    margin-bottom: 28px;
  }

  .#{$block}__top {
    @include small-desktop {
      display: flex;
      gap: 12px;
    }
  }

  .#{$block}__search {
    min-width: unset;
    @include small-desktop {
      min-width: 343px;
    }
  }

  .#{$block}__delete-favorites {
    display: none;

    @include small-desktop {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(amethyst-purple);
      font-size: 16px;
      font-weight: 600;
      line-height: 140%;
      white-space: nowrap;
      cursor: pointer;
      transition: color 0.3s;

      @include hover {
        color: color(bluebell);
      }
    }
  }

  .#{$block}__filters {
    display: flex;
    align-items: center;
    gap: 6px;

    @include small-desktop {
      display: none;
    }
  }

  .#{$block}__bottom {
    width: 100%;
    display: flex;
    justify-content: space-between;

    @include small-desktop {
      justify-content: end;
    }
  }

  .#{$block}__tab {
    max-width: 74px;

    @include small-desktop {
      max-width: 120px;
    }
  }
}
</style>
