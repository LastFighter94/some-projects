import { baseFetch, baseFetchVoid, baseURL, buildURL } from 'src/api/coreApi';
import {
  ppProductObjectItem,
  ppProductObject,
  ppProductObjectRequestBody,
  ppProductParamItem,
} from './models';

export async function fetchPpProductObjectsFormulas(): Promise<{
  data: ppProductObject[];
}> {
  const fullURL = new URL(
    `${baseURL}/oil_production/pp_products_objects_formulas`,
  );

  return await baseFetch(fullURL);
}

export async function fetchPpProductObjectsDict(): Promise<{
  items: ppProductObjectItem[];
}> {
  const fullURL = new URL(`${baseURL}/oil_production/pp_products_objects`);

  return await baseFetch(fullURL);
}

export async function fetchPpProductParamsDict(): Promise<{
  items: ppProductParamItem[];
}> {
  const fullURL = new URL(`${baseURL}/oil_production/pp_products_parameters`);

  return await baseFetch(fullURL);
}

export async function createPpProductObject(
  requestBody: ppProductObjectRequestBody,
): Promise<ppProductObject> {
  const fullURL = buildURL('/oil_production/pp_products_objects_formulas');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  });
}

export async function editPpProductObject(
  ppProjectId: number,
  requestBody: ppProductObjectRequestBody,
): Promise<{ data: ppProductObject[] }> {
  const fullURL = buildURL(
    `/oil_production/pp_products_objects_formulas/${ppProjectId}`,
  );

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  });
}

export async function deletePpProductObject(
  ppProjectId: number,
): Promise<void> {
  const fullURL = buildURL(
    `/oil_production/pp_products_objects_formulas/${ppProjectId}`,
  );

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}
