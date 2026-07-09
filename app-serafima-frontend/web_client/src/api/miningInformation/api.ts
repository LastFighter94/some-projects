/* eslint-disable camelcase */
import { baseFetch, baseFetchVoid, buildURL } from 'src/api/coreApi';
import { MiningInformation, MiningInformationBody } from './models';

export async function fetchMiningInformation(): Promise<{
  data: Array<MiningInformation>;
}> {
  const fullURL = buildURL('/mining_information/data');

  return await baseFetch(fullURL);
}

export async function fetchMiningInformationById(id: string | number): Promise<{
  data: Array<MiningInformation>;
}> {
  const fullURL = buildURL(`/mining_information/data/${id}`);

  return await baseFetch(fullURL);
}

export async function createMiningInformation(
  dataBody: MiningInformationBody,
): Promise<MiningInformation> {
  const fullURL = buildURL('/mining_information/data');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function updateMiningInformation(
  id: number | string,
  dataBody: MiningInformationBody,
): Promise<MiningInformation> {
  const fullURL = buildURL(`/mining_information/data/${id}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteMiningInformation(
  id: number | string,
): Promise<void> {
  const fullURL = buildURL(`/mining_information/data/${id}`);

  await baseFetchVoid(fullURL, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}
