<template>
  <DashboardBox v-if="component" :title="props.title">
    <div class="chart-container bg-inverted border">
      <Component
        v-if="component"
        :is="component"
        :content="props.content"
        :investmentProjectId="mainStore.investmentProjectId"
      />
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { useMainStore } from 'stores/mainStore';
import { computed } from 'vue';
// component import
import ChartCumulativeKinMain from 'src/components/dashboards/charts/CumulativeKin/ChartCumulativeKinMain.vue';
import ProjectsStatusMain from 'components/dashboards/charts/ProjectsStatus/ProjectsStatusMain.vue';
import ChartExpenseEbitdaMain from 'src/components/dashboards/charts/ExpenseEbitda/ChartExpenseEbitdaMain.vue';
import ChartCapexStructureMain from 'src/components/dashboards/charts/CapexStructure/ChartCapexStructureMain.vue';
import ChartRelativeEbitdaMain from 'src/components/dashboards/charts/RelativeEbitda/ChartRelativeEbitdaMain.vue';
import ChartCapexYears from 'src/components/dashboards/charts/CapexYears/ChartCapexYearsMain.vue';
import ChartDiscountFlowMain from 'src/components/dashboards/charts/DiscountFlow/ChartDiscountFlowMain.vue';
import ChartCashFlowMain from 'src/components/dashboards/charts/CashFlow/ChartCashFlowMain.vue';
import ChartAdditionalOpexMain from 'src/components/dashboards/charts/AdditionalOpex/ChartAdditionalOpexMain.vue';
import ChartGasProductionMain from 'src/components/dashboards/charts/TotalProductionGroup/GasProduction/ChartGasProductionMain.vue';
import ChartGasUtilizationProductionMain from 'src/components/dashboards/charts/TotalProductionGroup/GasUtilization/ChartGasUtilizationProductionMain.vue';
import ChartProductionOilMain from 'src/components/dashboards/charts/TotalProductionGroup/ProductionOil/ChartProductionOilMain.vue';
import ChartGasInjectionMain from 'src/components/dashboards/charts/TotalProductionGroup/GasInjection/ChartGasInjectionMain.vue';
import ChartWaterInjectionMain from 'src/components/dashboards/charts/TotalProductionGroup/WaterInjection/ChartWaterInjectionMain.vue';
import ChartFactForecastMain from 'components/dashboards/charts/FactForecastChart/ChartFactForecastMain.vue';
import ChartFactorAnalysisMain from 'src/components/dashboards/charts/FactorAnalysis/ChartFactorAnalysisMain.vue';
import ChartFactorAnalysisTwoMain from 'components/dashboards/charts/FactorAnalysisTwo/ChartFactorAnalysisTwoMain.vue';
import ChartFactorAnalysisTableMain from 'src/components/dashboards/charts/FactorAnalysisTable/ChartFactorAnalysisTableMain.vue';
import ChartNpvMain from 'src/components/dashboards/charts/NpvFcf/Npv/ChartNpvMain.vue';
import ChartFcfMain from 'src/components/dashboards/charts/NpvFcf/Fcf/ChartFcfMain.vue';

const componentsList = {
  ProjectsStatusMain,
  ChartCumulativeKinMain,
  ChartExpenseEbitdaMain,
  ChartCapexStructureMain,
  ChartRelativeEbitdaMain,
  ChartCapexYears,
  ChartDiscountFlowMain,
  ChartCashFlowMain,
  ChartAdditionalOpexMain,
  ChartGasProductionMain,
  ChartProductionOilMain,
  ChartGasUtilizationProductionMain,
  ChartGasInjectionMain,
  ChartWaterInjectionMain,
  ChartFactForecastMain,
  ChartFactorAnalysisMain,
  ChartFactorAnalysisTwoMain,
  ChartFactorAnalysisTableMain,
  ChartNpvMain,
  ChartFcfMain,
} as const;

const props = defineProps<{
  title: string;
  content?: {
    component: string;
  };
}>();

const mainStore = useMainStore();

const component = computed(() => {
  const name = props.content?.component ?? '';
  if (name && name in componentsList) {
    return componentsList[name as keyof typeof componentsList];
  }
  return null;
});
</script>

<style scoped lang="scss">
.chart-container {
  width: 100%;
  height: 400px;

  position: relative;
}
</style>
