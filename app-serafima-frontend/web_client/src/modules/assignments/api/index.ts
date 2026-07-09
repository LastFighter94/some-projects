import { baseFetch, baseURL, buildURL } from 'src/api/coreApi';
import { AssignmentItemRaw } from 'src/modules/assignments/types';

export const finishCamundaAssignment = async (
  id: number | string,
  body: FormData,
): Promise<void> => {
  const urlString = `${baseURL}/camunda/finish_camunda_assignment/${id}`;
  const fullURL = new URL(urlString);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
  });
};

export const startCamundaAssignment = async (
  id: number | string,
): Promise<void> => {
  const urlString = `${baseURL}/camunda/start_camunda_assignment/${id}`;
  const fullURL = new URL(urlString);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
};

export async function fetchAssignments(
  queryId:
    | { project_id: number | string }
    | { gant_operation_id: number | string }
    | { message_id: number | string },
): Promise<{
  assignments: Array<{
    assignment: AssignmentItemRaw;
    children: AssignmentItemRaw[];
  }>;
}> {
  const fullURL = buildURL('/camunda/get_camunda_assignments', queryId);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export function buildUrlAssignmentFromOperations(): URL {
  return buildURL('/camunda/create_camunda_assignment/operation');
}

export function buildUrlAssignmentFromMessage(): URL {
  return buildURL('/camunda/create_camunda_assignment/message');
}

export async function createAssignmentFromProject(
  formData: FormData,
): Promise<AssignmentItemRaw> {
  const fullURL = buildURL('/camunda/create_camunda_assignment/project');
  return await baseFetch(fullURL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
    },
    body: formData,
  });
}

export async function createAssignmentFrom(
  type: 'project' | 'operation' | 'message',
  formData: FormData,
): Promise<AssignmentItemRaw> {
  const fullURL = buildURL(`/camunda/create_camunda_assignment/${type}`);
  return await baseFetch(fullURL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
    },
    body: formData,
  });
}

export async function fetchAssignment(
  id: number | string,
): Promise<{ assignment: AssignmentItemRaw; children: AssignmentItemRaw[] }> {
  const fullURL = buildURL(`/camunda/get_camunda_assignment/${id}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}
