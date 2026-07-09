import { baseFetch, baseFetchVoid, buildURL } from 'src/api/coreApi';
import { OpexItem, AdditionalOpex } from 'src/api/opex/models';
import { ChartInfo } from 'src/api/dashboard/models';

export async function fetchOpex(
  monitoring: string,
  // eslint-disable-next-line camelcase
  investment_project_id: number,
): Promise<{ items: Array<OpexItem>; info: ChartInfo }> {
  // eslint-disable-next-line camelcase
  const fullURL = buildURL('/opex', { investment_project_id, monitoring });

  return await baseFetch(fullURL);
}

export async function fetchOpexMonitoring(): Promise<{ items: Array<string> }> {
  const fullURL = buildURL('/opex/monitoring');

  return await baseFetch(fullURL);
}

export async function uploadOpexFile(formData: FormData): Promise<string> {
  const fullURL = buildURL('/opex/upload');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
}

export async function uploadAdditionalOpexFile(formData: FormData) {
  const fullURL = buildURL('/opex/upload-additional-opex');

  return await baseFetchVoid(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
}

export async function fetchAdditionalOpex(
  projectId: number,
): Promise<{ items: AdditionalOpex[]; info: ChartInfo }> {
  const fullURL = buildURL(`/opex/additional-opex/${projectId}`);

  return baseFetch(fullURL);
}
