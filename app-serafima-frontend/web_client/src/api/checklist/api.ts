/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';
import {
  ChecklistState,
  CheckpointBody,
  GateNumber,
  ResponseChecklists,
  ResponseCheckpoints,
  ResponseCheckpointUpload,
  GatesHistory,
} from './models';

export async function fetchChecklists(
  gate?: GateNumber,
  state?: ChecklistState,
): Promise<ResponseChecklists> {
  const fullURL = buildURL('/checklists', { gate, state });
  return await baseFetch(fullURL);
}

export async function createChecklists(dataBody: {
  gate: string;
  name: string;
  description: string;
}): Promise<ResponseChecklists> {
  const fullURL = buildURL('/checklists');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}
export async function updateChecklists(
  id: number,
  dataBody: {
    gate: string;
    name: string;
    description: string;
  },
): Promise<ResponseChecklists> {
  const fullURL = buildURL(`/checklists/${id}`);

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function activateChecklist(id: number): Promise<string> {
  const fullURL = buildURL(`/checklists/${id}/activate`);
  return await baseFetch(fullURL, { method: 'POST' }, true);
}

export async function createCheckpoint(
  id: number,
  body: CheckpointBody,
): Promise<string> {
  const fullURL = buildURL(`/checklists/${id}/checkpoints`);
  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
export async function updateCheckpoint(
  id: number,
  body: CheckpointBody,
): Promise<string> {
  const fullURL = buildURL(`/checkpoints/${id}`);
  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export async function fetchCheckpoints(
  id: number,
): Promise<ResponseCheckpoints> {
  const fullURL = buildURL(`/checklists/${id}/checkpoints`);
  return await baseFetch(fullURL);
}

export async function deleteCheckpoint(
  checklistId: number,
  checkpointId: number,
): Promise<void> {
  const fullURL = buildURL(
    `/checklists/${checklistId}/checkpoints/${checkpointId}`,
  );
  return await baseFetch(fullURL, { method: 'DELETE' }, true);
}

export async function uploadCheckpointFile(
  projectID: number,
  checkpointId: number,
  formData: FormData,
): Promise<ResponseCheckpointUpload> {
  const fullURL = buildURL(
    `/projects/${projectID}/checkpoints/${checkpointId}/upload`,
  );
  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
}

export async function fetchGatesHistory(
  project_id: number,
): Promise<{ gates_history: Array<GatesHistory> }> {
  const fullURL = buildURL(`/projects/${project_id}/gates/history`);
  return await baseFetch(fullURL);
}
