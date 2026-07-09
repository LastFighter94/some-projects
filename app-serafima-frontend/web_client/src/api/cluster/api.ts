import { baseFetch, buildURL } from 'src/api/coreApi';
import { ClusterDonutData, ClusterTableData } from './models';

export async function getClusterDonutChartInfo(
  // eslint-disable-next-line camelcase
  // investment_project_id: number,
  cluster: 'Северный' | 'Центральный' | 'Западный',
): Promise<{ data: ClusterDonutData[] }> {
  const fullURL = buildURL('/opkv/cluster/counts', {
    cluster,
    // eslint-disable-next-line camelcase
    // investment_project_id,
  });

  return await baseFetch(fullURL);
}

// todo - схемку переделать
export async function getClusterFullInfo(
  cluster: 'Северный' | 'Центральный' | 'Западный',
  // eslint-disable-next-line camelcase
  // investment_project_id: number,
  status?: string,
  // eslint-disable-next-line camelcase
  affect_is?: boolean,
): Promise<{ data: ClusterTableData[] }> {
  const fullURL = buildURL('/opkv/cluster', {
    cluster,
    // eslint-disable-next-line camelcase
    // investment_project_id
    status,
    // eslint-disable-next-line camelcase
    affect_is,
  });

  return await baseFetch(fullURL);
}
