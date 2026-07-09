import { baseFetch, baseFetchVoid, baseURL } from 'src/api/coreApi';
import { PositionName, UserPosition } from './models';

export async function fetchUserPositions(): Promise<{
  positions: UserPosition[];
}> {
  const fullURL = new URL(`${baseURL}/positions`);

  return await baseFetch(fullURL);
}

export async function fetchUserPositionById(
  positionId: number | string,
): Promise<UserPosition> {
  const fullURL = new URL(`${baseURL}/positions/${positionId}`);

  return await baseFetch(fullURL);
}

export async function createUserPosition(
  dataBody: PositionName,
): Promise<UserPosition> {
  const fullURL = new URL(`${baseURL}/positions`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function editUserPosition(
  dataBody: PositionName,
  positionId: number,
): Promise<UserPosition> {
  const fullURL = new URL(`${baseURL}/positions/${positionId}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteUserPosition(positionId: number): Promise<void> {
  const fullURL = new URL(`${baseURL}/position/${positionId}`);

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}
