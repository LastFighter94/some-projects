import { baseFetch, baseFetchVoid, baseURL, buildURL } from 'src/api/coreApi';
import { RoleHistoryStep, RoleName, UserRole } from './models';

export async function fetchUserRoles(): Promise<{ roles: UserRole[] }> {
  const fullURL = new URL(`${baseURL}/roles`);

  return await baseFetch(fullURL);
}

export async function fetchUserRoleById(
  roleId: number | string,
): Promise<UserRole> {
  const fullURL = new URL(`${baseURL}/roles/${roleId}`);

  return await baseFetch(fullURL);
}

export async function createUserRole(dataBody: RoleName): Promise<UserRole> {
  const fullURL = new URL(`${baseURL}/roles`);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function copyUserRole(query: {
  ref_role: number;
  name: string;
  description?: string;
}): Promise<void> {
  const fullURL = buildURL('/roles/copy_role', query);

  await baseFetchVoid(fullURL, {
    method: 'POST',
    headers: { accept: 'application/json' },
  });
}

export async function editUserRole(
  dataBody: {
    name?: string;
    is_default?: boolean;
  },
  roleId: number,
): Promise<UserRole> {
  const fullURL = new URL(`${baseURL}/roles/${roleId}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteUserRole(roleId: number): Promise<void> {
  const fullURL = new URL(`${baseURL}/roles/${roleId}`);

  return await baseFetch(
    fullURL,
    {
      method: 'DELETE',
    },
    false,
  );
}

export async function addUserRolePermissions({
  id,
  permissions,
}: {
  id: number;
  permissions: {
    id: number;
    is_active: boolean;
  }[];
}): Promise<void> {
  const fullURL = new URL(`${baseURL}/roles/${id}/permissions`);

  return await baseFetch(
    fullURL,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ permissions }),
    },
    true,
  );
}

export async function getUserRoleHistory(
  roleId: number,
): Promise<{ items: RoleHistoryStep[] }> {
  const fullURL = new URL(`${baseURL}/roles/history/${roleId}`);

  return await baseFetch(fullURL);
}
