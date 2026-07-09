<template>
  <DashboardBox title="Движение запасов по месяцам, НГЗ, млн. т">
    <div class="chart-container bg-inverted border">
      <GridLoader v-if="isLoading" />
      <ErrorData v-if="!isLoading && error" :error="error" />

      <template v-if="!isLoading && !error">
        <InfoTooltip v-if="info" :info="info" />
        <OsmChart :labels :dataByPlan />
      </template>
    </div>

    <template #afterTitle>
      <q-btn
        v-if="isShowTable"
        dense
        flat
        no-caps
        icon="arrow_back"
        color="tertiary"
        label="назад к графику"
        @click="isShowTable = false"
      ></q-btn>

      <q-btn
        v-for="osmCategory in osmCategoriesArr"
        :key="osmCategory.name"
        :class="osmCategory.value === chosenOsmCategory && 'bg-grey-2'"
        :label="osmCategory.label"
        color="secondary"
        dense
        flat
        no-caps
        @click="chosenOsmCategory = osmCategory.value"
      ></q-btn>
    </template>
  </DashboardBox>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { fetchOsm } from 'src/api/dashboard/api';
import { useMainStore } from 'src/stores/mainStore';
import { DashboardFilters } from 'src/components/dashboards/models';
import {
  DataByPlan,
  OsmCategoryLabel,
  OsmCategoryValue,
} from 'components/dashboards/charts/OsmChart/models';
import { ChartInfo, OsmChartRow } from 'src/api/dashboard/models';
import dayjs from 'dayjs';
import 'dayjs/locale/ru'; // Import Russian locale

const mainStore = useMainStore();

const isLoading = ref(false);
const error = ref<null | unknown>(null);
const isShowTable = ref(false);
const chosenOsmCategory = ref<OsmCategoryValue>('oil');
const labels = ref<string[]>([]);
const dataByPlan = ref<DataByPlan>({
  p1: [],
  p2: [],
  p3: [],
  p4: [],
  p1Two: [],
  p2Two: [],
  p3Two: [],
  p4Two: [],
});
const info = ref<ChartInfo | null>(null);

const osmCategoriesArr: {
  label: OsmCategoryLabel;
  name: string;
  value: OsmCategoryValue;
}[] = [
  { label: 'Нефть', name: 'Нефть', value: 'oil' },
  { label: 'ПНГ', name: 'Попутный нефтяной газ', value: 'rg' },
  { label: 'ГГШ', name: 'Газ газовых шапок', value: 'gg' },
];

const investProjectId = computed(() => mainStore.investmentProjectId);

const filters = computed(
  () =>
    ({
      monitoring: mainStore.filters.monitoring ?? [],
      period: mainStore.filters.period ?? {},
      investmentProjectId: mainStore.investmentProjectId,
    }) as DashboardFilters,
);

async function fetchData() {
  if (!filters.value.period) return;
  if (filters.value.investmentProjectId < 0) return;
  isLoading.value = true;

  try {
    // по всем проектам
    const request = await fetchOsm({
      ...filters.value.period,
      category: chosenOsmCategory.value,
      investment_project_id: filters.value.investmentProjectId,
    });
    // const request = await fetchOsmById(investProjectId.value);

    request.osm_data = request.osm_data.filter(
      (i) => i.investment_project.id === investProjectId.value,
    );

    info.value = request.info;

    dataByPlan.value = {
      p1: [],
      p2: [],
      p3: [],
      p4: [],
      p1Two: [],
      p2Two: [],
      p3Two: [],
      p4Two: [],
    };

    labels.value = [];

    type OsmDataObj = {
      [key: string]: {
        Факт: OsmChartRow | null;
        План: OsmChartRow | null;
      };
    };

    const uniqueDateStringsPlanFactArr: string[] = [];
    const osmNeededDataObj: OsmDataObj = {};

    request.osm_data.forEach((i) => {
      const uniqueStr = (data: OsmChartRow, fact: boolean) => {
        if (fact) return `${String(data.total)}Факт${String(data.date)}`;
        return `${String(data.total)}План${String(data.date)}`;
      };

      if (
        (uniqueDateStringsPlanFactArr.includes(uniqueStr(i, false)) &&
          i.product_type !== 'Факт') ||
        (uniqueDateStringsPlanFactArr.includes(uniqueStr(i, true)) &&
          i.product_type !== 'План')
      ) {
        return;
      }

      if (!osmNeededDataObj[i.date]) {
        osmNeededDataObj[i.date] = {
          Факт: null,
          План: null,
        };
      }

      if (i.product_type === 'План') {
        uniqueDateStringsPlanFactArr.push(uniqueStr(i, false));
        osmNeededDataObj[i.date]['План'] = i;
      }

      if (i.product_type === 'Факт') {
        uniqueDateStringsPlanFactArr.push(uniqueStr(i, true));
        osmNeededDataObj[i.date]['Факт'] = i;
      }
    });

    Object.keys(osmNeededDataObj).forEach((i) => {
      const yearDateStr = osmNeededDataObj[i]['План']?.date
        .split('-')
        .splice(0, 2)
        .join('-');

      if (yearDateStr) {
        if (!labels.value.includes(yearDateStr)) {
          labels.value.push(yearDateStr);
        }
      }
      dataByPlan.value.p1.push(osmNeededDataObj[i]['План']?.p1 ?? 0);
      dataByPlan.value.p2.push(osmNeededDataObj[i]['План']?.p2 ?? 0);
      dataByPlan.value.p3.push(osmNeededDataObj[i]['План']?.p3 ?? 0);
      dataByPlan.value.p4.push(osmNeededDataObj[i]['План']?.p4 ?? 0);

      dataByPlan.value.p1Two.push(osmNeededDataObj[i]['Факт']?.p1 ?? 0);
      dataByPlan.value.p2Two.push(osmNeededDataObj[i]['Факт']?.p2 ?? 0);
      dataByPlan.value.p3Two.push(osmNeededDataObj[i]['Факт']?.p3 ?? 0);
      dataByPlan.value.p4Two.push(osmNeededDataObj[i]['Факт']?.p4 ?? 0);
    });

    labels.value = [...labels.value].map((i, index) => {
      if (index === 0 || (i.toLowerCase().includes('01') && index !== 0)) {
        const fullFormat = dayjs(i).format('YYYY MMMM'); // "2024 июль"
        const [year, month] = fullFormat.split(' ');
        return `${year} ${month.slice(0, 3)}`; // "2024 июл"
      }
      if (index !== 0) {
        return dayjs(i).format('MMMM').slice(0, 3);
      }
      return i;
    });
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

watch(filters, fetchData, { immediate: true });
watch(chosenOsmCategory, fetchData, { immediate: true });
</script>

<style scoped lang="scss">
.chart-container {
  position: relative;
  width: 100%;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.osm-chart-info {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;

  .icon {
    position: absolute;
    right: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }

  .panel {
    display: none;
    padding: 12px;
    min-width: 150px;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 12px;
    justify-content: center;
    flex-direction: column;
    color: $white;
    font-size: 12px;
    font-weight: 600;
  }

  &:hover .panel {
    display: flex;
  }

  &:hover .icon .q-icon {
    color: white !important;
  }
}
</style>
