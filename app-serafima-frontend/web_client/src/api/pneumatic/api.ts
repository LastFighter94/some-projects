/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';
import { Assignment } from './models';

// TODO: удалить после рефактора всего в модуль assignments
export async function fetchAssignments(
  queryId:
    | { project_id: number | string }
    | { gant_operation_id: number | string }
    | { message_id: number | string },
): Promise<{
  assignments: Array<{ assignment: Assignment; children: Assignment[] }>;
}> {
  const fullURL = buildURL('/camunda/get_camunda_assignments', queryId);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function createAssignment(
  fullURL: URL,
  formData: FormData,
): Promise<Assignment> {
  return await baseFetch(fullURL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
    },
    body: formData,
  });
}

export function buildUrlAssignmentFromOperations(): URL {
  return buildURL('/camunda/create_camunda_assignment/operation');
}

export function buildUrlAssignmentFromProject(): URL {
  return buildURL('/camunda/create_camunda_assignment/project');
}

export function buildUrlAssignmentFromMessage(): URL {
  return buildURL('/camunda/create_camunda_assignment/message');
}
