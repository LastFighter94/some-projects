<template>
  <q-dialog
    :modelValue="props.isModalOpen"
    position="right"
    full-height
    maximized
    @update:model-value="updateModel"
  >
    <div class="filter-panel">
      <div
        class="bg-white text-primary border-b q-px-md text-h6 flex items-center justify-between"
        style="
          height: 72px;
          border-color: #00000011;
          position: absolute;
          width: inherit;
        "
      >
        <div class="col-8">Фильтры</div>
        <div class="text-right">
          <q-btn dense flat icon="close" @click="emit('close')"></q-btn>
        </div>
      </div>

      <div class="filter-panel__content q-mt-xl">
        <!-- type 1 - input with checkboxes - type array -->
        <!-- type 2 - input without checkboxes - type string -->
        <!-- type 3 - checkboxes - type array -->
        <!-- type 4 - radio-buttons - null or boolean -->
        <!-- type 5 - date choice - string or object -->
        <div
          class="column q-mt-md"
          v-for="(filterInfo, index) in filtersInfoArr"
          :key="index"
        >
          <div class="row items-center justify-between q-mb-md">
            <span class="filter-panel__filter-name">{{
              filterInfo.filterName
            }}</span>
            <div
              style="
                display: flex;
                align-items: center;
                gap: 5px;
                cursor: pointer;
              "
            >
              <!-- type 1 - input with checkboxes - type array -->
              <!-- type 3 - checkboxes - type array -->
              <template
                v-if="
                  filterInfo.type === 1 ||
                  filterInfo.type === 3 ||
                  filterInfo.type === 6
                "
              >
                <RefreshfiltersBtn
                  v-if="isArrayAndNotEmpty(filters[filterInfo.filterKey])"
                  @click="filters[filterInfo.filterKey] = []"
                />
              </template>

              <!-- type 2 - input without checkboxes - type string -->
              <template v-if="filterInfo.type === 2">
                <RefreshfiltersBtn
                  v-if="isStringAndNotEmpty(filters[filterInfo.filterKey])"
                  @click="filters[filterInfo.filterKey] = ''"
                />
              </template>

              <!-- type 4 - radio-buttons - null or boolean -->
              <template v-if="filterInfo.type === 4">
                <RefreshfiltersBtn
                  v-if="filters[filterInfo.filterKey] !== null"
                  @click="filters[filterInfo.filterKey] = null"
                />
              </template>

              <!-- type 5 - date choice - string or object -->
              <template v-if="filterInfo.type === 5">
                <RefreshfiltersBtn
                  v-if="checkFilterLen(filters[filterInfo.filterKey])"
                  @click="
                    () => {
                      filters[filterInfo.filterKey] = '';
                      // чтобы красным не светилось
                      const filterInfoTypeFive =
                        filterInfo as FiltersInfoTypeFive;
                      filterInfoTypeFive.dateValue = { from: '', to: '' };
                    }
                  "
                />
              </template>

              <SvgArrowDown
                @click="filterInfo.showState = !filterInfo.showState"
                :class="filterInfo.showState && 'rotate-180-deg'"
              />
            </div>
          </div>

          <!-- type 1 - input with checkboxes - type array -->
          <div v-if="filterInfo.type === 1">
            <template v-if="filterInfo.showState">
              <UserInput
                v-model="filterInfo.searchFilterValue"
                :style="'background-color: #f1f3f6; width: 100%;'"
                :input-container-style="'width: 100%;'"
                search-input
                @input="searchInput(<FiltersInfoTypeOne>filterInfo)"
              />

              <CheckboxesField
                v-model="filters[filterInfo.filterKey] as string[]"
                :values="filterInfo.valuesDuplicate"
                @refresh="filters[filterInfo.filterKey] = []"
              />
            </template>
          </div>

          <!-- type 2 - input without checkboxes - type string -->
          <div v-if="filterInfo.type === 2">
            <template v-if="filterInfo.showState">
              <UserInput
                v-model="filters[filterInfo.filterKey] as string"
                search-input
                :style="'background-color: #f1f3f6; color: #6C869E;'"
              />
            </template>
          </div>

          <!-- type 3 - checkboxes - type array -->
          <div v-if="filterInfo.type === 3">
            <template v-if="filterInfo.showState">
              <CheckboxesField
                v-model="filters[filterInfo.filterKey] as string[]"
                :values="filterInfo.values"
              />
            </template>
          </div>

          <!-- type 4 - radio-buttons - null or boolean -->
          <div v-if="filterInfo.type === 4" class="flex column">
            <template v-if="filterInfo.showState">
              <template
                v-for="(radioInfo, index) in filterInfo.radioInfoArr"
                :key="index"
              >
                <q-radio
                  v-model="filters[filterInfo.filterKey] as boolean | null"
                  :val="radioInfo.value"
                  color="accent"
                  :label="radioInfo.label"
                />
              </template>

              <!--              <q-radio-->
              <!--                :val="false"-->
              <!--                label="Не загружен"-->
              <!--              <q-radio-->
              <!--                :val="true"-->
              <!--                label="Загружен"-->
              <!--              <q-radio-->
              <!--                :val="null"-->
              <!--                label="все"-->
            </template>
          </div>

          <!-- пока без date choice попробуем -->

          <!-- type 5 - date choice - string or object -->
          <div
            @click="filterInfo.showCalendarState = true"
            v-if="filterInfo.type === 5"
          >
            <q-input
              :model-value="filterInfo.dateOutput"
              dense
              outlined
              readonly
              color="accent"
            >
              <template v-slot:append>
                <q-icon name="event" class="cursor-pointer"> </q-icon>
              </template>
            </q-input>

            <div class="row items-center justify-between">
              <q-popup-proxy
                v-model="filterInfo.showCalendarState"
                transition-show="scale"
                transition-hide="scale"
                no-refocus
              >
                <q-date
                  v-model="filterInfo.dateValue"
                  range
                  minimal
                  color="secondary"
                  style="font-size: 10px"
                >
                  <div class="row items-center justify-end">
                    <q-btn
                      label="Закрыть"
                      color="primary"
                      flat
                      @click="filterInfo.showCalendarState = false"
                    />

                    <q-btn
                      label="Сбросить фильтр"
                      color="primary"
                      flat
                      @click="
                        filterInfo.dateValue = {
                          from: '',
                          to: '',
                        }
                      "
                    />
                  </div>
                </q-date>
              </q-popup-proxy>
            </div>
          </div>

          <!-- type 6 - checkboxes - type array -->
          <div v-if="filterInfo.type === 6">
            <template v-if="filterInfo.showState">
              <CheckboxesField
                v-model="filters[filterInfo.filterKey] as string[]"
                :values="filterInfo.values"
              />
            </template>
          </div>

          <!-- type 7 - новая визуальная логика по задаче 617 -->
          <div v-if="filterInfo.type === 7">
            <template v-if="filterInfo.showState">
              <SelectFilterLogic
                v-model="filters[filterInfo.filterKey] as CheckboxesValue[]"
                :all-options="filterInfo.valuesDuplicate"
                :label="filterInfo.filterName"
              />
            </template>
          </div>
        </div>
      </div>

      <div
        class="bg-white border-t q-px-md flex items-center justify-between"
        style="height: 72px; border-color: #00000011; width: inherit"
      >
        <div>
          <RefreshfiltersBtn v-if="filtersCount > 0" @click="resetFilters" />
        </div>
        <div class="text-right">
          <q-btn
            noCaps
            unelevated
            color="accent"
            label="Применить"
            @click="setFilters"
          ></q-btn>
        </div>
      </div>
    </div>
  </q-dialog>
</template>

<script setup lang="ts">
import { onMounted, computed, watch, ref } from 'vue';
import {
  CheckboxesValue,
  FiltersInfo,
  FiltersInfoTypeFive,
  FiltersInfoTypeOne,
  FiltersStateType,
  FilterValue,
} from 'components/common/filter/models';
import cloneDeep from 'lodash.clonedeep';
import { formatDateString } from 'src/common/formatDate';

const isArrayAndNotEmpty = (value: FilterValue) =>
  Array.isArray(value) && value.length > 0;

const isStringAndNotEmpty = (value: FilterValue) =>
  typeof value === 'string' && value.length > 0;

function formatRange(value: { from: string; to: string } | string): string {
  if (typeof value !== 'string') {
    if (value?.from && value?.to) {
      const from = formatDateString(value.from);
      const to = formatDateString(value.to);
      return from ? `${from} - ${to}` : '';
    }
  }
  if (typeof value === 'string') {
    return value.replaceAll('/', '.');
  }
  return 'Фильтр даты';
}

const props = defineProps<{
  isModalOpen: boolean;
  resetFiltersWatcherNum: number;
  filtersInfoArr: FiltersInfo;
  filtersState: FiltersStateType;
}>();

const filters = ref(cloneDeep(props.filtersState));
const firstFiltersState = ref(cloneDeep(props.filtersState));
const filtersInfoArr = ref<FiltersInfo>(cloneDeep(props.filtersInfoArr));

const emit = defineEmits([
  'update:model-value',
  'close',
  'open',
  'change-filters',
  'change-filters-count',
]);

const checkFilterLen = (value: FilterValue) => {
  if (typeof value === 'string') {
    return value.length > 0;
  }
  if (value && typeof value === 'object' && 'from' in value && 'to' in value) {
    return value.from.length > 0 || value.to.length > 0;
  }
  if (Array.isArray(value)) {
    return value.length !== 0;
  }
  return typeof value === 'boolean';
};

function countFilters() {
  return Object.keys(filters.value).filter((key) => {
    const value = filters.value[key];

    return checkFilterLen(value);
  }).length;
}

const filtersCount = computed(() => countFilters());

function searchInput(filterInfo: FiltersInfoTypeOne): void {
  if (filterInfo.searchFilterValue === '') {
    filterInfo.valuesDuplicate = [...filterInfo.values];
  } else {
    filterInfo.valuesDuplicate = filterInfo.values.filter((item) =>
      item.label
        .toLowerCase()
        .includes(filterInfo.searchFilterValue.toString().toLowerCase()),
    );
  }
}

function setFilters() {
  emit('change-filters', cloneDeep(filters.value));
  emit('close');
  emit('change-filters-count', filtersCount.value);
}

function resetFilters() {
  filters.value = cloneDeep(firstFiltersState.value);

  const dateFiltersInfoNew = filtersInfoArr.value.filter(
    (i) => i.type === 5,
  ) as FiltersInfoTypeFive[];

  dateFiltersInfoNew.forEach((i) => {
    i.dateValue = { from: '', to: '' };
  });

  setFilters();
}

function updateModel(value: boolean) {
  emit(value ? 'open' : 'close');
  emit('update:model-value', value);
}

// для мгновенного изменения по фильтрам
// watch(
//   filters,
//   (newFiltersValue: FilterProps) => {
//     emit('change-filters', newFiltersValue);
//   },
//   { deep: true },
// );

watch(
  filtersInfoArr.value,
  (newVal: FiltersInfo, oldValue: FiltersInfo) => {
    const dateFiltersInfoNew = newVal.filter(
      (i) => i.type === 5,
    ) as FiltersInfoTypeFive[];
    const dateFiltersInfoOld = oldValue.filter(
      (i) => i.type === 5,
    ) as FiltersInfoTypeFive[];

    if (!dateFiltersInfoNew || !dateFiltersInfoOld) return;

    dateFiltersInfoNew.forEach((nI) => {
      dateFiltersInfoOld.forEach((oI) => {
        if (nI.dateValue !== oI.dateValue) {
          nI.dateOutput = formatRange(nI.dateValue);
          filters.value[nI.filterKey] = nI.dateValue;
        }
      });
    });
  },
  { deep: true },
);
//
watch(
  filtersCount,
  (newFiltersCount: number) => {
    emit('change-filters-count', newFiltersCount);
  },
  { deep: true },
);

watch(
  () => props.resetFiltersWatcherNum,
  (newVal) => {
    if (newVal > 0) {
      resetFilters();
    }
  },
);

onMounted(() => {
  // console.log('some logic');
});
</script>

<style scoped lang="scss">
@import 'src/css/transitions';

.opacity-transition {
  @include opacity-transition(0.5s);
}
</style>
