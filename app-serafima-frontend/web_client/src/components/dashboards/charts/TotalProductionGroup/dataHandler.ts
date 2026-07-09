import {
  TotalProductionNewData,
  OilProductionPlan,
} from 'src/api/dashboard/models';

export type {
  TotalProductionNewData,
  OilProductionPlan,
} from 'src/api/dashboard/models';
import {
  fetchTotalProductionNewData,
  fetchOilProductionPlan,
} from 'src/api/dashboard/api';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';
import { useDashboardUrl } from 'src/modules/dashboard';

type ProductType =
  | 'gas_production'
  | 'gas_injection'
  | 'gas_utilization'
  | 'water_injection'
  | 'Intra-bush_water_injection'
  | 'oil_production';

type PlanProductType =
  | 'gas_production'
  | 'gas_injection'
  | 'water_injection'
  | 'water_production'
  | 'oil_production';

export type ChartData = TotalProductionNewData & {
  nameMonitoring0?: string;
  nameMonitoring1?: string;
  monitoring0?: number;
  monitoring1?: number;
};

export function useTotalProduction(
  product: ProductType,
  planProduct: PlanProductType = 'oil_production',
) {
  const { filters } = useDashboardsChart();
  const { isCluster, clusterID } = useDashboardUrl();

  async function fetchTableData() {
    let chartDataDetail: TotalProductionNewData[] = [];
    const query = isCluster.value
      ? {
          cluster_id: clusterID.value,
        }
      : {
          investment_project_id: filters.value.investmentProjectId,
        };
    try {
      const responseTable = await fetchTotalProductionNewData({
        product,
        ...query,
        ...filters.value.period,
        report_detail: 'day',
      });
      chartDataDetail = responseTable?.data ?? [];
    } catch (e) {
      console.error('ошибка получения табличной части', e);
      chartDataDetail = [];
    }

    return chartDataDetail;
  }

  function groupBarData(data: TotalProductionNewData[]) {
    const grouped = data.reduce(
      (acc, item) => {
        const key = `${item.investment_project_id}_${item.report_date}`;

        if (!acc[key]) {
          acc[key] = {
            investment_project_id: item.investment_project_id,
            investment_project_name: item.investment_project_name,
            accum_plan: 0,
            plan: 0,
            fact: 0,
            deviation: 0,
            deviation_day: 0,
            report_date: item.report_date,
            object_id: null,
            comments: null,
          };
        }

        acc[key].accum_plan += parseFloat(String(item.accum_plan)) || 0;
        acc[key].plan += parseFloat(String(item.plan)) || 0;
        acc[key].fact += parseFloat(String(item.fact)) || 0;
        acc[key].deviation += parseFloat(String(item.deviation)) || 0;
        acc[key].deviation_day += parseFloat(String(item.deviation_day)) || 0;

        return acc;
      },
      {} as Record<string, TotalProductionNewData>,
    );

    return Object.values(grouped);
  }

  async function fetchBarData() {
    let chartData: TotalProductionNewData[] = [];
    const query = isCluster.value
      ? {
          cluster_id: clusterID.value,
        }
      : {
          investment_project_id: filters.value.investmentProjectId,
        };
    try {
      const responseData = await fetchTotalProductionNewData({
        product,
        ...query,
        ...filters.value.period,
        order: 'asc',
      });
      const rawData = responseData?.data ?? [];
      chartData = groupBarData(rawData) as TotalProductionNewData[];
    } catch (e) {
      console.error('ошибка получения табличной части', e);
      chartData = [];
    }

    return chartData;
  }

  async function fetchLineData(monitoring: string) {
    let chartData: OilProductionPlan[] = [];
    // try {
    const query = isCluster.value
      ? {
          cluster_id: clusterID.value,
        }
      : {
          investment_project_id: filters.value.investmentProjectId,
        };
    const responseData = await fetchOilProductionPlan({
      ...query,
      ...filters.value.period,
      monitoring,
      product: planProduct,
    });
    chartData = responseData?.data ?? [];
    // } catch (e) {
    //   console.error('ошибка получения табличной части', e);
    //   chartData = [];
    // }

    return chartData;
  }

  function addedLineDataToChart(
    chartData: ChartData[],
    lineData: OilProductionPlan[],
    index: number,
  ) {
    const dateSet = new Set(chartData.map((el) => el.report_date));
    lineData.map((item) => dateSet.add(item.report_month));
    const dateSetArr = Array.from(dateSet);

    return dateSetArr
      ?.map((currentDate) => {
        const lineItem = lineData.find((el) => el.report_month === currentDate);

        const chartItem = chartData.find(
          (el) => el.report_date === currentDate,
        );

        const lineProps = lineItem
          ? {
              report_date: lineItem.report_month,
              [`monitoring${index}`]: lineItem.total_value,
              [`nameMonitoring${index}`]: lineItem.monitoring,
            }
          : {};

        return {
          ...chartItem,
          ...lineProps,
        } as ChartData;
      })
      ?.sort((a, b) => (a.report_date < b.report_date ? -1 : 1));
  }

  return {
    fetchTableData,
    fetchBarData,

    fetchLineData,
    addedLineDataToChart,
  };
}
