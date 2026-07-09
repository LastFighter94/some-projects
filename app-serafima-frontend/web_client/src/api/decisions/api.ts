/* eslint-disable camelcase */
import { baseFetch, baseFetchVoid, buildURL } from 'src/api/coreApi';

import { IDecision } from 'src/api/decisions/models';

export async function fetchDecisions(payload: {
  cluster_id?: number;
  monitoring: string;
  monitoring_tab: string;
}): Promise<{
  data: IDecision[];
}> {
  const fullURL = buildURL('/decisions', payload);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function createDecision(dataBody: {
  cluster_id?: number;
  monitoring: string;
  monitoring_tab: string;
  content: string;
  responsible: string[];
  control_date: string;
}): Promise<IDecision> {
  const fullURL = buildURL('/decisions');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function updateDecision(
  id: number,
  dataBody: {
    content: string;
    responsible: string[];
    control_date: string;
  },
): Promise<IDecision> {
  const fullURL = buildURL(`/decisions/${id}/update`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteDecision(id: number): Promise<void> {
  const fullURL = buildURL(`/decisions/${id}`);

  await baseFetchVoid(fullURL, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}
