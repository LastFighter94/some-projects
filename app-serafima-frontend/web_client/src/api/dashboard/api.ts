/* eslint-disable camelcase */
import { baseFetch, buildURL, baseURL } from 'src/api/coreApi';
import { OsmCategoryValue } from 'components/dashboards/charts/OsmChart/models';

import dayjs from 'dayjs';
import {
  OilProductionPlan,
  OilProductionFact,
  KPRValueOperations,
  PeriodVariant,
  OsmChart,
  TotalProductionNewData,
  ChartInfo,
  GRRItem,
  DataCompositionItem,
} from './models';

const start_date = dayjs().startOf('year').format('MM-YYYY');

export async function fetchOilProductionPlan(query: {
  investment_project_id?: number | string;
  cluster_id?: number | string;
  start_date?: string;
  end_date?: string;
  period?: PeriodVariant;
  monitoring?: string;
  product?:
    | 'gas_production'
    | 'gas_injection'
    | 'water_injection'
    | 'water_production'
    | 'oil_production';
}): Promise<{ data: OilProductionPlan[] }> {
  const fullURL = buildURL('/oil_production/plan', {
    start_date,
    period: 'custom',
    ...query,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchOilProductionFact(query: {
  investment_project_id: number | string;
  start_date?: string;
  end_date?: string;
  period?: PeriodVariant;
}): Promise<{ data: OilProductionFact[] }> {
  const fullURL = buildURL('/oil_production/fact', {
    start_date,
    period: 'custom',
    ...query,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchOilCategory(categoryString: string): Promise<{
  data: { id: number; full_name: string }[];
}> {
  const fullURL = buildURL(`/monitoring_catalog?category=${categoryString}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchOilProductionMonitoring(): Promise<{
  data: string[];
}> {
  const fullURL = buildURL('/oil_production/plan/monitoring');

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchKPRValueOperations(query: {
  investment_project_id: number | string;
}): Promise<{ data: KPRValueOperations[] }> {
  const fullURL = buildURL('/oil_production/kpr_value_operations', {
    ...query,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchOsm(query: {
  start_date?: string;
  end_date?: string;
  category: OsmCategoryValue;
  investment_project_id: number | string;
}): Promise<{ osm_data: OsmChart[]; info: ChartInfo }> {
  const fullURL = buildURL('/osm/', {
    start_date,
    ...query,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchOsmById(investProjectId: number): Promise<OsmChart> {
  const fullURL = buildURL(`/osm/${investProjectId}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchTotalProductionNewData(query: {
  investment_project_id?: number | string;
  cluster_id?: number | string;
  product?:
    | 'oil_production'
    | 'uvs_gc_ink_production'
    | 'condensate_production'
    | 'Intra-bush_water_injection'
    | 'fluid_production'
    | 'gas_production'
    | 'gas_utilization'
    | 'water_injection'
    | 'gas_injection';
  start_date?: string;
  end_date?: string;
  report_detail?: 'day' | 'month' | 'year';
  order?: 'asc' | 'desc';
}): Promise<{ data: TotalProductionNewData[] }> {
  const fullURL = buildURL('/oil_production/total_production_new_data', {
    start_date,
    report_detail: 'month',
    ...query,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGRR(
  query:
    | {
        investment_project_id: number | string;
        monitoring_name?: string;
      }
    | {
        cluster_id: number | string;
        monitoring_name?: string;
      },
): Promise<{ data: GRRItem[] }> {
  const fullURL = buildURL('/grr/investmentProject', query);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchConKgisLink(payload: {
  subsoil_area: string;
  season: string;
  work_amt: string;
}): Promise<{ message: string; status: string }> {
  const fullURL = new URL(`${baseURL}/grr/con_kgis`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function fetchDataComposition(query?: {
  cluster_id?: number;
  monitoring_version?: string;
}): Promise<{ data: DataCompositionItem[] }> {
  const fullURL = buildURL('/master_reports/data_composition', query);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function updateDataCompositionById(
  dataBody: {
    link: string;
    value: string;
  },
  id: number,
): Promise<string> {
  const fullURL = buildURL(`/master_reports/data_composition/${id}`);

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}
