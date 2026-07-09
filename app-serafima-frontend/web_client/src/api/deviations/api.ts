/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';
import { Deviation, DeviationBody, DeviationCategory } from './models';

export async function createDeviation(
  deviation_id: string,
  dataBody: DeviationBody,
): Promise<Deviation> {
  const fullURL = buildURL(`/deviations/${deviation_id}`);

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function fetchUserDeviation(userId: string | number): Promise<{
  deviations: Deviation[];
}> {
  const fullURL = buildURL(`/deviations/user/${userId}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchDeviations(): Promise<{
  deviations: Deviation[];
}> {
  const fullURL = buildURL('/deviations');

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchDeviationsByOperation(
  operation_id: string,
): Promise<{
  deviations: Deviation[];
}> {
  const fullURL = buildURL(`/deviations/operation/${operation_id}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchDeviation(deviation_id: string | number): Promise<{
  deviations: Deviation[];
}> {
  const fullURL = buildURL(`/deviations/${deviation_id}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function checkGantTree(): Promise<string> {
  const fullURL = buildURL('/deviations/check_gantt_tree');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { accept: 'application/json' },
  });
}

export async function fetchDeviationCategories(): Promise<{
  categories: DeviationCategory[];
}> {
  const fullURL = buildURL('/deviations/deviation_categories');

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}
