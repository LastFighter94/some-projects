/* eslint-disable camelcase */
import { baseFetch, baseFetchVoid, baseURL, buildURL } from 'src/api/coreApi';
import {
  ResponsibleUser,
  NewRole,
  NewPosition,
  InvestmentProjectToAdd,
  UserBody,
  User,
} from './models';

export async function fetchResponsibleUsersData(): Promise<{
  users: ResponsibleUser[];
}> {
  const fullURL = new URL(`${baseURL}/users/`);

  return await baseFetch(fullURL);
}

export async function fetchResponsibleUserDataById(
  userId: number | string,
): Promise<ResponsibleUser> {
  const fullURL = new URL(`${baseURL}/users/${userId}`);

  return await baseFetch(fullURL);
}

export async function createResponsibleUser(
  dataBody: ResponsibleUser,
): Promise<ResponsibleUser> {
  const fullURL = new URL(`${baseURL}/users`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function editResponsibleUser(
  dataBody: ResponsibleUser,
  id: number,
): Promise<ResponsibleUser> {
  const fullURL = new URL(`${baseURL}/users/${id}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteResponsibleUser(id: number): Promise<void> {
  const fullURL = new URL(`${baseURL}/users/${id}`);

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}

export async function addRoleToResponsibleUser(
  dataBody: NewRole,
): Promise<ResponsibleUser> {
  const fullURL = new URL(`${baseURL}/users/addRole`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteRoleFromResponsibleUser({
  userId,
  roleId,
  investmentProjectId,
}: {
  userId: number;
  roleId: number;
  investmentProjectId: number;
}): Promise<void> {
  const fullURL = new URL(
    `${baseURL}/users/${userId}/deleteRole/${roleId}/${investmentProjectId}`,
  );

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}

export async function addPositionToResponsibleUser(
  dataBody: NewPosition,
): Promise<ResponsibleUser> {
  const fullURL = new URL(`${baseURL}/users/changePosition`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deletePositionFromResponsibleUser(
  userId: number,
  positionId: number,
): Promise<void> {
  const fullURL = new URL(
    `${baseURL}/users/${userId}/deletePosition/${positionId}`,
  );

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}

export async function getHistoryOfResponsibleUsersData(
  userId?: number | string,
): Promise<ResponsibleUser> {
  const urlString = `${baseURL}/users/${userId}/history`;

  const fullURL = new URL(urlString);

  return await baseFetch(fullURL);
}

export async function addInvestmentProject(
  dataBody: InvestmentProjectToAdd,
): Promise<ResponsibleUser> {
  const fullURL = new URL(`${baseURL}/users/addInvestmentPojects`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteInvestmentProject(
  dataBody: InvestmentProjectToAdd,
): Promise<void> {
  const fullURL = new URL(`${baseURL}/users/deleteInvestmentProjects`);

  return await baseFetchVoid(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function createUser(dataBody: UserBody): Promise<User> {
  const fullURL = buildURL('/users');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function updateUser(
  user_id: number,
  dataBody: UserBody,
): Promise<User> {
  const fullURL = buildURL(`/users/${user_id}/`);

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(dataBody),
  });
}
