<template>
  <div class="row q-gutter-lg">
    <ser-select
      v-model="period"
      label="Интервал"
      dense
      emit-value
      map-options
      style="min-width: 150px"
      :options="periodOptions"
    />
    <ser-select
      :model-value="monitoringValues"
      label="Мониторинг"
      dense
      multiple
      style="min-width: 200px"
      :options="monitoringOptions"
      :disabled="isMonitoringDisabled"
      @add="handleAddMonitoring"
      @remove="handleRemoveMonitoring"
    />
    <ser-select
      v-model="businessPlanValues"
      label="Бизнес план"
      dense
      multiple
      style="min-width: 200px"
      :options="businessPlanOptions"
      :disabled="isBusinessPlanDisabled"
      @add="handleAddBusinessPlan"
      @remove="handleRemoveMonitoring"
    />
    <q-btn to="/calendar" no-caps dense flat size="md" color="tertiary">
      <div
        style="
          line-height: 1.2;
          font-weight: 400;
          font-size: 13px;
          padding: 0px 8px;
        "
      >
        <div>Движение</div>
        <div>документов</div>
      </div>
    </q-btn>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
// import { fetchOilProductionMonitoring } from 'src/api/dashboard/api';
import { fetchOilCategory } from 'src/api/dashboard/api';
import { useMainStore } from 'src/stores/mainStore';
import dayjs from 'dayjs';
// import { findMaxElements, monitoringSort } from 'src/common/monitoring';

const tmRegexp = /\sТМ/;
const mRegexp = /\sМ/;
const sdRegexp = /\sСД/;

const mainStore = useMainStore();

const monitoringOptions = ref<string[]>([]);
const businessPlanOptions = ref<string[]>([]);

const monitoring = ref<string[]>([]);

const monitoringValues = computed(() =>
  monitoring.value.filter((str: string) =>
    monitoringOptions.value.includes(str),
  ),
);

const businessPlanValues = computed(() =>
  monitoring.value.filter((str: string) =>
    businessPlanOptions.value.includes(str),
  ),
);

const monitoringsSelected = computed(() => {
  const tm = monitoring.value.find((str: string) => tmRegexp.test(str));
  const m = monitoring.value.find((str: string) => mRegexp.test(str));
  const sd = monitoring.value.find((str: string) => sdRegexp.test(str));

  return {
    tm,
    m,
    sd,
  };
});

const isMonitoringDisabled = computed(
  () =>
    monitoring.value.length === 2 &&
    monitoring.value.every((val) => mRegexp.test(val)),
);

const isBusinessPlanDisabled = computed(
  () => monitoringValues.value.length === 2,
);

const handleAddMonitoring = ({ value }: { value: string }) => {
  const { tm, m, sd } = monitoringsSelected.value;

  if (monitoring.value.length < 2) {
    monitoring.value = [value, ...monitoring.value];

    return;
  }

  if (m && sd && value) {
    monitoring.value = [value, m];

    return;
  }

  if (tm && m && value) {
    monitoring.value = [value, m];

    return;
  }

  if (tm && sd && value) {
    monitoring.value = [value, sd];
  }
};

const handleAddBusinessPlan = ({ value }: { value: string }) => {
  const { tm, m, sd } = monitoringsSelected.value;

  if (monitoring.value.length < 2) {
    monitoring.value = [...monitoring.value, value];

    return;
  }

  if (tm && (m || sd)) {
    monitoring.value = [tm, value];
  }
};

const handleRemoveMonitoring = ({ value }: { value: string }) => {
  monitoring.value = monitoring.value.filter((val) => val !== value);
};

function fillPeriodOptions() {
  const options: Array<{ value: object; label: string }> = [];

  const isFirstHalfYear = dayjs().month() < 6;
  const year = dayjs().format('YYYY');

  // 5 лет
  options.push({
    value: {
      start_date: `01-${year}`,
      end_date: dayjs(`${year}-01-01`).add(5, 'year').format('MM-YYYY'),
    },
    label: '5 лет',
  });

  // 2 года
  options.push({
    value: {
      start_date: `01-${year}`,
      end_date: dayjs(`${year}-01-01`).add(2, 'year').format('MM-YYYY'),
    },
    label: '2 года',
  });

  // 1 год
  options.push({
    value: {
      start_date: `01-${year}`,
      end_date: dayjs(`${year}-01-01`).add(1, 'year').format('MM-YYYY'),
    },
    label: '1 год',
  });

  // Полгода
  const startDate = isFirstHalfYear ? `01-${year}` : `06-${year}`;
  const endDate = isFirstHalfYear
    ? `06-${year}`
    : dayjs(`${year}-01-01`).add(1, 'year').format('MM-YYYY');

  options.push({
    value: {
      start_date: startDate,
      end_date: endDate,
    },
    label: 'Полгода',
  });

  return options;
}
const periodOptions: Array<{ value: object; label: string }> =
  fillPeriodOptions();

const period = ref<object>(periodOptions[1].value);

async function fetchCategories() {
  try {
    const responseBusinessPlan = await fetchOilCategory('business_plan');
    const responseMonitoringPlan = await fetchOilCategory('monitoring');
    monitoringOptions.value = [...responseMonitoringPlan.data].map(
      (i) => i.full_name,
    );
    businessPlanOptions.value = [...responseBusinessPlan.data].map(
      (i) => i.full_name,
    );

    const monitoringValue = monitoringOptions.value[0];
    const buisnessPlanValue = businessPlanOptions.value[0];

    monitoring.value = monitoringValue ? [monitoringValue] : [];
    monitoring.value = buisnessPlanValue
      ? [...monitoring.value, buisnessPlanValue]
      : [...monitoring.value];
  } catch (errorFetch) {
    console.error(errorFetch);
  }
}

const chartFiltersChanged = computed(() => ({
  investmentProjectId: mainStore.investmentProjectId,
  monitoring: [...monitoring.value],
  period: period.value,
}));

onMounted(async () => {
  await fetchCategories();
  // await fetchMonitoring();
  await mainStore.loadInvestmentList();
});

watch(
  chartFiltersChanged,
  () => {
    mainStore.filters = chartFiltersChanged.value;
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
