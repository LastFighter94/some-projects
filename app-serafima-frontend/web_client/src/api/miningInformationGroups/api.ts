import { baseFetch, baseFetchVoid, baseURL, buildURL } from 'src/api/coreApi';
import { MiningInformationGroup } from './models';

export async function fetchMiningInformationGroups(): Promise<{
  data: MiningInformationGroup[];
}> {
  const fullURL = new URL(`${baseURL}/mining_information/group`);

  return await baseFetch(fullURL);
}

export async function createMiningInformationGroup({
  title,
}: {
  title: string;
}): Promise<void> {
  const fullURL = buildURL('/mining_information/group');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
}

export async function editMiningInformationGroup({
  id,
  title,
}: {
  id: number;
  title: string;
}): Promise<void> {
  const fullURL = buildURL(`/mining_information/group/${id}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
}

export async function deleteMiningInformationGroup(id: number): Promise<void> {
  const fullURL = new URL(`${baseURL}/mining_information/group/${id}`);

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}
