/* eslint-disable camelcase */
import { baseFetch, baseFetchVoid, buildURL } from 'src/api/coreApi';
import { Directions, DirectionsBody } from './models';

export async function fetchDirections(): Promise<{
  data: Array<Directions>;
}> {
  const fullURL = buildURL('/directions');
  return await baseFetch(fullURL);
}

export async function createDirection(
  dataBody: DirectionsBody,
): Promise<Directions> {
  const fullURL = buildURL('/directions');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function updateDirection(
  direction_id: number | string,
  dataBody: DirectionsBody,
): Promise<Directions> {
  const fullURL = buildURL(`/directions/${direction_id}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteDirection(
  direction_id: number | string,
): Promise<void> {
  const fullURL = buildURL(`/directions/${direction_id}`);

  await baseFetchVoid(fullURL, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}
