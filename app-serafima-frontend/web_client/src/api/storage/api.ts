import { baseFetch, buildURL } from 'src/api/coreApi';

export async function fetchStorage(name: string): Promise<{
  data: unknown;
}> {
  const fullURL = buildURL(`/storage/${name}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function createStorage(
  name: string,
  body: unknown,
): Promise<{
  data: unknown;
  name: string;
}> {
  const fullURL = buildURL('/storage/', { name });
  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export async function updateStorage(
  name: string,
  body: unknown,
): Promise<{
  data: unknown;
  name: string;
}> {
  const fullURL = buildURL(`/storage/${name}`);
  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

// Частный случай для дашбордов
export async function fetchStorageDevDashboard(): Promise<{
  data: unknown;
}> {
  const url = new URL(
    'https://dev-serafima.dl.irkutskoil.ru/api/v1/storage/dashboard',
  );

  return await baseFetch(url, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

// TODO: add delete method
