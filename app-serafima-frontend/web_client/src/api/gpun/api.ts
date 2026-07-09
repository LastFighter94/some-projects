/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';
import { ChartInfo } from 'src/api/dashboard/models';
import {
  GeologValuesNew,
  ExpenseStructureNew,
  RelativeStructureNew,
  CapexStructureNew,
  CapexYearsNew,
  DiscountFlowNew,
  CashFlowNew,
} from './models';

export type SimpleRecord = Record<
  string,
  string | number | undefined | boolean
>;

export async function fetchGpunGeologValuesNew(
  params: SimpleRecord = {},
): Promise<{
  data: GeologValuesNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/geolog_values/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGpunExpenseStructureNew(
  params: SimpleRecord = {},
): Promise<{
  data: ExpenseStructureNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/expense_structure/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGpunExpenseRelativeNew(
  params: SimpleRecord = {},
): Promise<{
  data: RelativeStructureNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/expense_relative/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGpunCapexStructureNew(
  params: SimpleRecord = {},
): Promise<{
  data: CapexStructureNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/capex_structure/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGpunCapexYearsNew(params: SimpleRecord): Promise<{
  data: CapexYearsNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/capex_years/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGpunDiscountFlowNew(
  params: SimpleRecord = {},
): Promise<{
  data: DiscountFlowNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/discount_flow/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchGpunCashFlowNew(params: SimpleRecord = {}): Promise<{
  data: CashFlowNew[];
  info: ChartInfo;
}> {
  const fullURL = buildURL('/gpun/cash_flow/', params);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}
