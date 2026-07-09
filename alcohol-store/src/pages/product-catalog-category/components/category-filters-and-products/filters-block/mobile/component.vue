<template>
  <div :class="b('mobile-filters-wrapper', { withFilters })">
    <div v-if="watchAllFilterOptions">
      <div :class="b('head-filters')">
        <h3>Фильтры</h3>
        <SvgIcon
          :name="'remove'"
          @click="catalogFiltersStore.setIsDisplayMobileFilters(false)"
        />
      </div>

      <CategorySelectedFilters
        v-if="catalogFiltersStore.getSelectedFilterChipArrValue.length"
      />

      <div :class="b('filter-options')">
        <div :class="b('filter-option')">
          <div :class="b('filter-option-name')">
            <h4>Категории</h4>
          </div>
          <section>
            <div
              v-for="(category, cInd) in useBreadCrumbsStore()
                .categoryBreadCrumbs"
              :key="cInd"
              :class="
                b('category', {
                  lastCategory:
                    cInd ===
                    useBreadCrumbsStore().categoryBreadCrumbs.length - 1,
                })
              "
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

        <div
          v-for="(filter, index) in props.catalogCategoryFilters"
          :key="index"
          :class="b('filter-option')"
        >
          <div
            v-if="filter.filterType !== filterTypes.toggle"
            :class="b('filter-option-name', { open: filter.showState })"
          >
            <h4>
              {{ filter.filterName }}
            </h4>

            <SvgIcon
              :name="'arrowRight'"
              :class="true ? b('open-filter-option') : b('close-filter-option')"
            />
          </div>

          <section v-if="filter.filterType === filterTypes.price">
            <div :class="b('price-from-to-inputs-block')">
              <UiInput
                v-model.number="priceFrom"
                autocomplete="on"
                :input-type="'number'"
                :label="''"
                :width="'100%'"
                @update:model-value="(val) => onPriceChange(val, priceTo)"
              />

              -

              <UiInput
                v-model.number="priceTo"
                autocomplete="on"
                :input-type="'number'"
                :label="''"
                :width="'100%'"
                @update:model-value="(val) => onPriceChange(priceFrom, val)"
              />
            </div>

            <UiRangeSlider
              v-model:model-value-from="priceFrom"
              v-model:model-value-to="priceTo"
              :min="filter.minValue"
              :max="filter.maxValue"
              :step="1"
              @update:model-value-from="(val) => onPriceChange(val, priceTo)"
              @update:model-value-to="(val) => onPriceChange(priceFrom, val)"
            />

            <!--            <div :class="b('chips-options')">-->
            <!--              <UiFilter-->
            <!--                v-for="(item, priceInd) in filter.values"-->
            <!--                :key="priceInd"-->
            <!--                :label="'label'"-->
            <!--                :clear="index % 2 === 0 && true"-->
            <!--                :count="String(item.count)"-->
            <!--              />-->
            <!--            </div>-->
          </section>

          <section v-if="filter.filterType === filterTypes.toggle">
            <div
              v-for="(item, toggleInd) in filter.values"
              :key="toggleInd"
              :class="
                b('toggles-block', {
                  lastToggle: toggleInd === filter.values.length - 1,
                })
              "
            >
              {{ item.label }}
              <Switch
                :toggle="isActiveToggle"
                :label="''"
                @change-toggle="onChange"
              />
            </div>
          </section>

          <section v-if="filter.filterType === filterTypes.STRING">
            <div :class="b('chips-options')">
              <UiFilter
                v-for="(item, checkboxInd) in filter.values.length > 5
                  ? filter.values.slice(0, 5)
                  : filter.values"
                :key="checkboxInd"
                :label="item.label"
                :count="String(item.count)"
                :clear="
                  catalogFiltersStore.getSelectedFacets?.[filter.filterType]?.[
                    filter.code
                  ]?.includes(item.label) || false
                "
                @click="
                  () => {
                    watchAllFilterOptions = false;
                    currentStringFilter = filter as FiltersInfoTypeCheckboxes;
                  }
                "
              />
            </div>

            <div v-if="filter.values.length > 5" :class="b('filter-actions')">
              <span
                v-if="filter.values.length > 5"
                :class="b('watch-all-option')"
                v-text="'Смотреть все'"
              />
            </div>
          </section>

          <section v-if="filter.filterType === filterTypes.checkboxesTree">
            <div :class="b('chips-options')">
              <UiFilter
                v-for="(item, checkboxInd) in filter.values.length > 5
                  ? filter.values.slice(0, 5)
                  : filter.values"
                :key="checkboxInd"
                :label="item.label"
                :clear="index % 2 === 0 && true"
                :count="String(item.count)"
              />
            </div>
          </section>
        </div>
      </div>
    </div>

    <div v-if="currentStringFilter && !watchAllFilterOptions">
      <div
        :class="b('head-watch-all-filter-options')"
        @click="watchAllFilterOptions = true"
      >
        <SvgIcon
          :name="'bigArrowRight'"
          :class="b('head-watch-all-filter-options-icon')"
        />
        <div>
          <h3>
            {{ currentStringFilter?.filterName }}
          </h3>
          <span v-if="selectedStringFacetsLength">
            {{ selectedStringFacetsLength }}
          </span>
        </div>
      </div>

      <div>
        <UiSearch
          v-if="withSearch"
          :is-thin="true"
          :class="b('search-input')"
          :model-value="inputValue"
          placeholder="Быстрый поиск"
        />

        <div :class="b('checkbox-options-wrapper')">
          <div
            v-for="(
              item, checkboxInd
            ) in currentStringFilter?.values as CheckBoxFilterValue[]"
            :key="checkboxInd"
          >
            <div :class="b('checkbox-option')">
              <FormCheckbox
                :label="item.label"
                :value="
                  catalogFiltersStore.getSelectedFacets?.[
                    currentStringFilter!.filterType
                  ]?.[currentStringFilter!.code]?.includes(item.label) || false
                "
                @update:value="
                  (checked: boolean) =>
                    catalogFiltersStore.setSelectedFacets(
                      currentStringFilter!.filterType,
                      item,
                      checked,
                      currentStringFilter!.code,
                    )
                "
              />

              <span> &nbsp; ({{ item.count }}) </span>
            </div>

            <div v-if="isCheckboxesTree" :class="b({ paddingLeft: true })">
              <div
                v-for="(subItem, subCheckboxInd) in Array(5).fill({
                  value: 'mock',
                  label: 'mock',
                  count: 10,
                })"
                :key="subCheckboxInd"
                :class="b('checkbox-option')"
              >
                <!--                item.subItems-->
                <FormCheckbox
                  :label="subItem.label"
                  :value="selectedValuesMockOne.includes(subItem.value)"
                  @update:value="() => mockFn()"
                />

                <!--                <span> ({{ item.count }}) </span>-->
                <span> (5) </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div :class="b('watch-all-filters')">
      <UiButton
        :name="!withFilters ? 'Смотреть все' : 'Показать 458 товаров'"
        :size="BtnSizes.Expends"
        :color="BtnColors.AmethystPurple"
      />

      <span v-if="withFilters">Сбросить фильтры</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '~/shared/lib/style';
import {
  type CheckBoxFilterValue,
  // type CheckBoxFilterValueTree,
  type FiltersInfo,
  type FiltersInfoTypeCheckboxes,
  filterTypes,
} from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/models.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { UiRangeSlider } from '~/shared/ui/range-slider';
import { Switch } from '~/shared/ui/ui-form/switch';
import { UiInput } from '~/shared/ui/ui-input/input';
import { UiFilter } from '~/shared/ui/filter';
import { FormRadio } from '~/shared/ui/ui-form/radio';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import { CategorySelectedFilters } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/components/selected-filters/index.ts';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';
import { usePriceFilter } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/usePriceFilter.ts';

const router = useRouter();
const route = useRoute();

const goToCategory = (categoryUrl: string) => {
  router.push({ name: 'category', params: { id: categoryUrl } });
};

const props = defineProps<{
  catalogCategoryFilters: FiltersInfo[];
}>();

const catalogFiltersStore = useCatalogFiltersStore();

const currentStringFilter = ref<FiltersInfoTypeCheckboxes>();

const selectedStringFacetsLength = computed(() => {
  const facets = catalogFiltersStore.getSelectedFacets;
  const filter = currentStringFilter.value;

  if (!filter) return 0; // если фильтр ещё не выбран — возвращаем 0

  return facets?.[filter.filterType]?.[filter.code]?.length ?? 0;
});

const { priceFrom, priceTo, onPriceChange } = usePriceFilter(props);

const isActiveToggle = ref<boolean>(false);
const watchAllFilterOptions = ref<boolean>(true);

// watchAllFilterOptions - показываем все фильтра
// если в состоянии false - значит показываем какой-то конкретный фильтр

const withSearch = false;
const isCheckboxesTree = false;

const mockFn = () => {
  // eslint-disable-next-line no-console
  console.log('mockFn');
};

const inputValue = ref('');
const selectedValuesMockOne = ref<(number | string)[]>([]);

const onChange = () => {
  isActiveToggle.value = !isActiveToggle.value;
};

const withFilters = false;

const value = ref<string>('');

value.value = route.params.id as string;

const { b } = useStyle('category-filters-block-mobile');
</script>

<style scoped lang="scss">
$block: 'category-filters-block-mobile';

.#{$block} {
  font-family: Manrope, serif;

  &__mobile-filters-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 4000000;
    padding: 0 16px;
    background-color: color('white');
    overflow-y: auto;
    overflow-x: hidden;
    max-height: calc(100vh - 117px);

    &--withFilters {
      max-height: calc(100vh - 155px);
    }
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
    padding-bottom: 1px; /* или любая мелкая величина */
    overflow: hidden; /* или overflow: auto */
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

    &--lastCategory {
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
    position: fixed;
    bottom: 0;
    width: 100%;
    left: 0;
    padding: 24px 24px 48px;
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
    padding: 16px;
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
    left: 0;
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
}
</style>
