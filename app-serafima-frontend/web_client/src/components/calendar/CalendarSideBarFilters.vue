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
        <div class="column q-mt-md">
          <div class="row items-center justify-between q-mb-md">
            <span class="filter-panel__filter-name">Источник</span>
            <div
              style="
                display: flex;
                align-items: center;
                gap: 5px;
                cursor: pointer;
              "
            >
              <RefreshfiltersBtn
                v-if="filters.sourcesFilterArr.length > 0"
                @click="filters.sourcesFilterArr = []"
              />
              <SvgArrowDown
                @click="showFullFirstFilters = !showFullFirstFilters"
                :class="showFullFirstFilters && 'rotate-180-deg'"
              />
            </div>
          </div>
          <transition
            enter-active-class="opacity-transition-fade-enter-active"
            leave-active-class="opacity-transition-fade-leave-active"
            enter-from-class="opacity-transition-fade-enter-from"
            leave-to-class="opacity-transition-fade-leave-to"
          >
            <div v-if="showFullFirstFilters">
              <div class="checkbox-options">
                <q-checkbox
                  v-for="(sourceFilter, index) in sourceTypesInfo"
                  v-model:model-value="filters.sourcesFilterArr"
                  :key="index"
                  :val="sourceFilter.key"
                  color="accent"
                  class="filter-checkbox w-full"
                >
                  <div class="q-pa-sm flex justify-between items-center w-full">
                    {{ sourceFilter.title }}
                    <div
                      :style="`background-color: ${sourceFilter.color};`"
                      class="calendar-circle"
                    ></div>
                  </div>
                </q-checkbox>
              </div>
            </div>
          </transition>
        </div>

        <div class="column q-mt-md">
          <div class="row items-center justify-between q-mb-md">
            <span class="filter-panel__filter-name">ФИО исполнителя</span>
            <div
              style="
                display: flex;
                align-items: center;
                gap: 5px;
                cursor: pointer;
              "
            >
              <RefreshfiltersBtn
                v-if="filters.fioFilterArr.length > 0"
                @click="filters.fioFilterArr = []"
              />
              <SvgArrowDown
                @click="showFullSecondFilters = !showFullSecondFilters"
                :class="showFullSecondFilters && 'rotate-180-deg'"
              />
            </div>
          </div>
          <transition
            enter-active-class="opacity-transition-fade-enter-active"
            leave-active-class="opacity-transition-fade-leave-active"
            enter-from-class="opacity-transition-fade-enter-from"
            leave-to-class="opacity-transition-fade-leave-to"
          >
            <div v-if="showFullSecondFilters">
              <UserInput
                v-model="searchSecondFilterValue"
                :style="'background-color: #f1f3f6; width: 100%;'"
                :input-container-style="'width: 100%;'"
                search-input
                @input="fioSearchInput"
              />

              <CheckboxesField
                v-model="filters.fioFilterArr"
                :values="fioValuesDuplicate"
                @refresh="filters.fioFilterArr = []"
              />
            </div>
          </transition>
        </div>

        <div class="column q-mt-md">
          <div class="row items-center justify-between q-mb-md">
            <span class="filter-panel__filter-name">Описание</span>
            <div
              style="
                display: flex;
                align-items: center;
                gap: 5px;
                cursor: pointer;
              "
            >
              <RefreshfiltersBtn
                v-if="filters.descriptionsArr.length > 0"
                @click="filters.descriptionsArr = []"
              />
              <SvgArrowDown
                @click="showFullThirdFilters = !showFullThirdFilters"
                :class="showFullThirdFilters && 'rotate-180-deg'"
              />
            </div>
          </div>
          <transition
            enter-active-class="opacity-transition-fade-enter-active"
            leave-active-class="opacity-transition-fade-leave-active"
            enter-from-class="opacity-transition-fade-enter-from"
            leave-to-class="opacity-transition-fade-leave-to"
          >
            <div v-if="showFullThirdFilters">
              <UserInput
                v-model="searchThirdFilterValue"
                :style="'background-color: #f1f3f6; width: 100%;'"
                :input-container-style="'width: 100%;'"
                search-input
                @input="descriptionSearchInput"
              />

              <CheckboxesField
                v-model="filters.descriptionsArr"
                :values="descriptionsValuesDuplicate"
                @refresh="filters.descriptionsArr = []"
              />
            </div>
          </transition>
        </div>
      </div>

      <div
        class="bg-white border-t q-px-md flex items-center justify-between"
        style="height: 72px; border-color: #00000011; width: inherit"
      >
        <div>
          <RefreshfiltersBtn
            v-if="filtersCount > 0"
            @click="
              () => {
                resetFilters();
                setFilters();
              }
            "
          />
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
import { computed, onMounted, ref, watch } from 'vue';
import {
  CalendarDay,
  FilterCalendarProps,
  sourceTypesInfo,
} from 'components/calendar/models';
import cloneDeep from 'lodash.clonedeep';

const emit = defineEmits([
  'close',
  'change-filters',
  'open',
  'update:model-value',
  'change-filters-count',
]);

const searchSecondFilterValue = ref('');
const searchThirdFilterValue = ref('');

const showFullFirstFilters = ref(true);
const showFullSecondFilters = ref(true);
const showFullThirdFilters = ref(true);

// fioValuesDuplicate - для поиска по фильтрам
const fioValuesDuplicate = ref<{ label: string; value: string }[]>([]);
const fioValues = ref<{ label: string; value: string }[]>([]);

// descriptionsValuesDuplicate - для поиска по фильтрам
const descriptionsValuesDuplicate = ref<{ label: string; value: string }[]>([]);
const descriptionsValues = ref<{ label: string; value: string }[]>([]);

const props = defineProps<{
  isModalOpen: boolean;
  currentFilters: FilterCalendarProps;
  days: CalendarDay[];
  resetFiltersWatcherNum: number;
}>();

const mountFilters = {
  fioFilterArr: [],
  sourcesFilterArr: [],
  descriptionsArr: [],
} as FilterCalendarProps;

const filters = ref<FilterCalendarProps>(cloneDeep(mountFilters));

function countFilters() {
  return Object.keys(filters.value).filter(
    (key) => filters.value[key as keyof FilterCalendarProps].length > 0,
  ).length;
}

const filtersCount = computed(() => countFilters());

function setFilters() {
  emit('change-filters', cloneDeep(filters.value));
  emit('close');
  emit('change-filters-count', filtersCount.value);
}

function resetFilters() {
  filters.value = {
    fioFilterArr: [],
    sourcesFilterArr: [],
    descriptionsArr: [],
  };
}

function fioSearchInput(): void {
  if (searchSecondFilterValue.value === '') {
    fioValuesDuplicate.value = [...fioValues.value];
  } else {
    fioValuesDuplicate.value = fioValues.value.filter((item) =>
      item.label
        .toLowerCase()
        .includes(searchSecondFilterValue.value.toLowerCase()),
    );
  }
}

function descriptionSearchInput(): void {
  if (searchThirdFilterValue.value === '') {
    descriptionsValuesDuplicate.value = [...descriptionsValues.value];
  } else {
    descriptionsValuesDuplicate.value = descriptionsValues.value.filter(
      (item) =>
        item.label
          .toLowerCase()
          .includes(searchThirdFilterValue.value.toLowerCase()),
    );
  }
}

function fillFiltersValues(): void {
  fioValues.value = [];

  props.days.forEach((i) => {
    i.df_catalogs?.forEach((dfCatalog) => {
      if (dfCatalog.responsible_users) {
        dfCatalog.responsible_users.forEach((rU) => {
          fioValues.value.push({
            label: rU.name,
            value: rU.name,
          });
        });
      }
    });

    i.df_plan_catalogs?.forEach((dfPlanCatalog) => {
      if (dfPlanCatalog.responsible_users) {
        dfPlanCatalog.responsible_users.forEach((rU) => {
          fioValues.value.push({
            label: rU.name,
            value: rU.name,
          });
        });
      }

      if (dfPlanCatalog.description !== '') {
        descriptionsValues.value.push({
          label: dfPlanCatalog.description,
          value: dfPlanCatalog.description,
        });
      }
    });

    i.camunda_reports?.forEach((camundaFact) => {
      if (camundaFact.plan_responsible_users) {
        camundaFact.plan_responsible_users.forEach((rU) => {
          fioValues.value.push({
            label: rU.name,
            value: rU.name,
          });
        });
      }

      if (camundaFact?.plan_document) {
        if (camundaFact?.plan_document?.description !== '') {
          descriptionsValues.value.push({
            label: camundaFact?.plan_document?.description,
            value: camundaFact?.plan_document?.description,
          });
        }
      }
    });

    i.plan_reports?.forEach((camundaPlan) => {
      if (camundaPlan.responsible_users) {
        camundaPlan.responsible_users.forEach((rU) => {
          fioValues.value.push({
            label: rU.name,
            value: rU.name,
          });
        });
      }

      if (camundaPlan.description !== '') {
        descriptionsValues.value.push({
          label: camundaPlan.description,
          value: camundaPlan.description,
        });
      }
    });
  });

  // new Map - для уникальности значений в массиве фильтров - потом обратно в Arr
  // с set схемка не прокатывает, потому что не массив примитивов
  fioValues.value = Array.from(
    new Map(fioValues.value.map((item) => [item.value, item])).values(),
  );

  fioValuesDuplicate.value = [...fioValues.value];

  descriptionsValues.value = Array.from(
    new Map(
      descriptionsValues.value.map((item) => [item.value, item]),
    ).values(),
  );
  descriptionsValuesDuplicate.value = [...descriptionsValues.value];

  filters.value = cloneDeep(props.currentFilters);
}

watch(
  () => props.days,
  () => {
    fillFiltersValues();
  },
  { deep: true },
);

onMounted(async () => {
  fillFiltersValues();
});

function updateModel(value: boolean) {
  emit(value ? 'open' : 'close');
  emit('update:model-value', value);
}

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

watch(
  () => props.currentFilters,
  (newVal) => {
    filters.value = newVal;
  },
  { deep: true },
);
</script>

<style lang="scss" scoped>
@import 'src/css/transitions';

.opacity-transition {
  @include opacity-transition(0.5s);
}
//

.checkbox-options {
  max-height: 260px;
  overflow: auto;
  display: flex;
  flex-direction: column;
}

.filter-checkbox {
  .q-checkbox__inner {
    width: 20px;
    min-width: 20px;
    height: 20px;
  }

  .q-checkbox__bg {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
}
</style>

<style lang="scss">
.checkbox-options .q-checkbox__label.q-anchor--skip {
  width: 100%;
}
</style>
