/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';
import { CustomizeChartData } from '../types';

export async function fetchChartData(
  url: string,
  query: {
    investment_project_id: number | string;
    start_date: string;
    end_date: string;
    monitoring_version: string;
  },
): Promise<{ data: CustomizeChartData[] }> {
  const clearUrl = url.replace('/api/v1', '');

  const fullURL = buildURL(clearUrl, query);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}
