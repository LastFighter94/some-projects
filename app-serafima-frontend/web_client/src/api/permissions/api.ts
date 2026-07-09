import { baseFetch, baseURL } from 'src/api/coreApi';
import { Permission } from './models';

export async function fetchPermissions(): Promise<{ items: Permission[] }> {
  const fullURL = new URL(`${baseURL}/permissions/`);

  return await baseFetch(fullURL);
}
