<template>
  <div :class="b('mobile-filters-wrapper')">
    <template
      v-if="
        watchAllFilterOptions &&
        !catalogWidgetStore.mobileFilterDetailPopup &&
        !currentFacet
      "
    >
      <div :class="b('header')">
        <div :class="b('head-filters')">
          <h3>Фильтры</h3>
          <SvgIcon :name="'remove'" @click="closePopup()" />
        </div>

        <SelectedFiltersMobile />
      </div>

      <div :class="b('body')">
        <div :class="b('filter-options')">
          <div
            v-if="catalogWidgetStore.categories.length"
            :class="b('filter-option')"
          >
            <div :class="b('filter-option-name')">
              <h4>Категории</h4>
            </div>
            <section>
              <div
                v-for="(
                  category, categoryIndex
                ) in catalogWidgetStore.categories"
                :key="categoryIndex"
                :class="b('category')"
              >
                {{ category.name }}

                <FormRadio
                  v-model:value="value"
                  :model-value="category.url"
                  @click="goToCategory(category.url)"
                />
              </div>
            </section>
          </div>

          <template
            v-for="(filterGroupByType, groupIndex) in catalogWidgetStore.facets"
            :key="groupIndex"
          >
            <template
              v-for="(filter, filterIndex) in filterGroupByType.attributes"
              :key="filterIndex"
            >
              <FilterItemSpoiler
                v-if="filterGroupByType.type === FacetDtoTypeEnum.Number"
                :name="filter.name"
                :default-open="true"
                gap="12"
              >
                <FilterItemRange v-bind="filter" />
              </FilterItemSpoiler>

              <FilterItemSpoiler
                v-if="filterGroupByType.type === FacetDtoTypeEnum.String"
                :name="filter.name"
                :default-open="filterIndex < 5"
                gap="12"
              >
                <FilterItemChipMobile
                  v-bind="filter"
                  :attribute-index="filterIndex"
                  @watch-all="openFilterDetailPage(groupIndex, filterIndex)"
                />
              </FilterItemSpoiler>
            </template>
          </template>
        </div>
      </div>
    </template>

    <template v-if="catalogWidgetStore.mobileFilterDetailPopup && currentFacet">
      <div
        :class="b('head-watch-all-filter-options')"
        @click="closeFilterDetailPage()"
      >
        <SvgIcon
          :name="'bigArrowRight'"
          :class="b('head-watch-all-filter-options-icon')"
        />
        <div>
          <h3>
            {{ currentFacet.name }}
          </h3>
          <span v-if="selectedStringFacetsLength">
            {{ selectedStringFacetsLength }}
          </span>
        </div>
      </div>

      <FilterItemCheckbox
        v-bind="currentFacet"
        :attribute-index="
          catalogWidgetStore.mobileFilterDetailPopup.attributeIndex
        "
        :show-actions="false"
        :class="b('body')"
      />
    </template>

    <div :class="b('watch-all-filters')">
      <UiButton
        :name="submitButtonText"
        :size="BtnSizes.Expends"
        :color="BtnColors.AmethystPurple"
        @click="closePopup()"
      />

      <div
        v-if="hasActiveFilters"
        :class="b('reset-all-filters')"
        @click="clearAll()"
      >
        Сбросить фильтры
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { FormRadio } from '~/shared/ui/ui-form/radio';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import { routerName } from '~/router';
import { FacetDtoTypeEnum } from '~/entities/catalog/model';
import FilterItemSpoiler from '../filter-item-spoiler/component.vue';
import FilterItemRange from '../filter-item-range/component.vue';
import FilterItemCheckbox from '../filter-item-checkbox/component.vue';
import SelectedFiltersMobile from '../selected-filters-mobile/component.vue';
import FilterItemChipMobile from '../filter-item-chip-mobile/component.vue';
import declensionOfNum from '~/shared/lib/declension-of-num.ts';
import { TOTAL_PRODUCT_LOCALE } from '~/shared/config/locale.ts';

const { b } = useStyle('category-filters-block-mobile');

const router = useRouter();
const route = useRoute();

function goToCategory(categoryUrl: string) {
  router.push({
    name: routerName.CATALOG_BY_CATEGORY,
    params: { id: categoryUrl },
  });
}

const catalogWidgetStore = useCatalogWidgetStore();
const watchAllFilterOptions = ref<boolean>(true);

// watchAllFilterOptions - показываем все фильтра
// если в состоянии false - значит показываем какой-то конкретный фильтр

const currentFacet = computed(() => {
  const { facetIndex, attributeIndex } =
    catalogWidgetStore.mobileFilterDetailPopup || {};
  const { facets } = catalogWidgetStore;

  return facetIndex != null && attributeIndex != null
    ? facets?.[facetIndex]?.attributes?.[attributeIndex]
    : null;
});

const selectedStringFacetsLength = computed(() => {
  const facets = catalogWidgetStore.selectedFacetsToDisplay;
  const filter = currentFacet.value;

  if (!filter) return 0; // если фильтр ещё не выбран — возвращаем 0

  return (
    facets
      .find((v) => v.code === filter.code)
      ?.values.filter((v) => !!v.selected).length ?? 0
  );
});

const hasActiveFilters = computed<boolean>(
  () => !!catalogWidgetStore.selectedFacetsToDisplay.length,
);
const submitButtonText = computed(() => {
  const productCount = catalogWidgetStore.products.length;

  return hasActiveFilters
    ? `Показать ${productCount} ${declensionOfNum(productCount, TOTAL_PRODUCT_LOCALE)}`
    : 'Смотреть все';
});

const value = ref<string>('');

value.value = route.params.id as string;

function openFilterDetailPage(facetIndex: number, attributeIndex: number) {
  catalogWidgetStore.setShowMobileFilterDetailPopup({
    show: true,
    params: { facetIndex, attributeIndex },
  });
  watchAllFilterOptions.value = false;
}

function closeFilterDetailPage() {
  catalogWidgetStore.setShowMobileFilterDetailPopup({ show: false });
  watchAllFilterOptions.value = true;
}

function clearAll() {
  return catalogWidgetStore.resetAllSelectedFacets(router);
}

function closePopup() {
  catalogWidgetStore.setShowMobileFilterPopup(false);
}
</script>

<style scoped lang="scss">
$block: 'category-filters-block-mobile';

.#{$block} {
  &__mobile-filters-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 4000000;
    background-color: color('white');
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__header {
    padding: 0 16px;
  }

  &__body {
    padding: 0 16px;
    flex: 1 1 auto;
    overflow-y: auto;
  }

  &__content-padding {
    padding-bottom: 10px;
  }

  &__head-filters {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 16px 0 32px 0;

    > h3 {
      font-size: 22px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 26.4px */
    }
  }

  &__filter-options {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding-bottom: 16px;
  }

  &__filter-option {
    display: flex;
    flex-direction: column;
    margin: 0 !important;
    padding: 0 !important;
    //border: 1px solid red; /* для визуализации */
  }

  &__filter-option-name {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;

    &--open {
      margin-bottom: 16px;
    }

    > h4 {
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 120%; /* 19.2px */
      color: color('text-pr');
    }
  }

  &__open-filter-option {
    transform: rotate(-90deg);
  }

  &__close-filter-option {
    transform: rotate(90deg);
  }

  &__bread-crumb-arrow {
    transform: rotate(180deg);
  }

  &__price-from-to-inputs-block {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  &__toggles-block {
    display: flex;
    align-items: center;
    font-size: 14px;
    justify-content: space-between;
    margin-bottom: 10px;

    &--lastToggle {
      margin-bottom: 0;
    }
  }

  &__category {
    font-style: normal;
    letter-spacing: 0.16px;
    padding: 8px 0;
    align-items: center;
    display: flex;
    justify-content: space-between;
    gap: 4px;
    font-size: 14px;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    border-bottom: 1px solid color('low-grey');

    &:last-child {
      border-bottom: 0;
    }
  }

  &__chips-options {
    display: flex;
    align-items: flex-start;
    align-content: flex-start;
    gap: 6px;
    align-self: stretch;
    flex-wrap: wrap;
  }

  &__filter-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 16px;
  }

  &__watch-all-option {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    color: color('amethyst-purple');
  }

  &__watch-all-filters {
    width: 100%;
    padding: 24px 40px 48px;
    background: color('white');
    border-top: 1px solid color('low-grey');
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 16px;

    > span {
      color: color('amethyst-purple');
    }
  }

  &__head-watch-all-filter-options {
    display: flex;
    padding: 16px 32px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    position: relative;

    > div {
      display: flex;
      gap: 8px;
      align-items: self-start;

      > h3 {
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 120%; /* 21.6px */
      }

      > span {
        display: flex;
        min-width: 20px;
        padding: 2px 3px 3px 3px;
        justify-content: center;
        align-items: center;
        gap: 10px;
        border-radius: 4px;
        background: color('amethyst-purple');
        text-align: center;
        font-size: 12px;
        font-style: normal;
        font-weight: 600;
        line-height: 130%; /* 15.6px */
        color: color('white');
      }
    }
  }

  &__head-watch-all-filter-options-icon {
    rotate: 180deg;
    position: absolute;
    left: 16px;
    color: black;
  }

  &__checkbox-options-wrapper {
    scrollbar-color: color('amethyst-purple') color('white');
    scrollbar-width: thin;
  }

  &__checkbox-option {
    display: flex;
    align-items: center;
    font-size: 16px;
    margin-top: 12px;

    > span {
      color: color('dark-grey');
    }
  }

  &--paddingLeft {
    padding-left: 14px;
  }

  &__reset-all-filters {
    width: 100%;
    text-align: center;
  }
}
</style>
