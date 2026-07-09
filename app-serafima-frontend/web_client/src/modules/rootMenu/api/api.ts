import { baseFetch, buildURL } from 'src/api/coreApi';
import { ResponseMenuItem } from 'src/modules/rootMenu/types/responseMenuItem';

export async function fetchMenu(options: {
  depth: number;
  object_id: number;
}): Promise<{ menu: Array<ResponseMenuItem> }> {
  const fullURL = buildURL('/serafima/menu/hierachy_objects', options);

  return await baseFetch(fullURL);
}

export async function fetchMenuObject(
  objectId: number,
): Promise<{ menu: Array<ResponseMenuItem> }> {
  const fullURL = buildURL('/serafima/menu/hierachy_objects', {
    depth: 1,
    object_id: objectId,
  });

  return await baseFetch(fullURL);
}
