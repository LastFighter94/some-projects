import { baseFetch, baseURL, buildURL } from 'src/api/coreApi';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { getTokenData } from 'src/api/auth';
import { fetchUserDeviation } from 'src/api/deviations/api';
import {
  UserAssignment,
  UserMessages,
  UserInvestmentPermission,
  UserInvestmentProjects,
} from './models';

export { fetchUserDeviation };

export async function fetchUserAssignments(email: string): Promise<{
  assignments: Array<{
    assignment: UserAssignment;
    children: UserAssignment[];
  }>;
}> {
  let urlString = `${baseURL}/camunda/get_assignments_by_email?email=${email}`;
  if (email === 'all') {
    urlString = `${baseURL}/camunda/get_all_camunda_assignments`;
  }

  const fullURL = new URL(urlString);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchUserMessages(userId: string | number): Promise<{
  messages: UserMessages[];
}> {
  const fullURL = buildURL(`/messages/user/${userId}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchUserMe(): Promise<ResponsibleUser | null> {
  const fullURL = buildURL('/users/me');

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchUserFromSub(
  sub: string,
): Promise<ResponsibleUser | null> {
  const token = getTokenData();
  const subId = sub || token?.sub;
  const fullURL = buildURL(`/users/from_sub/${subId}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchUserById(
  id?: string | number,
): Promise<ResponsibleUser | null> {
  const fullURL = buildURL(`/users/${id}`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchCurrentUser(
  id?: string | number,
): Promise<ResponsibleUser | null> {
  try {
    const response = id ? await fetchUserById(id) : await fetchUserMe();
    return response;
  } catch (error) {
    return null;
  }
}

export async function fetchUserInvestmentProjects(
  userId: string | number,
): Promise<UserInvestmentProjects> {
  const fullURL = buildURL(`/users/${userId}/roles/investmentProjects`);

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function fetchUserInvestmentProjectsPermissions(
  userId: string | number,
  investId: string | number,
): Promise<{ items: Array<UserInvestmentPermission> }> {
  const fullURL = buildURL(
    `/users/${userId}/investmentProjects/${investId}/permissions`,
  );

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}
