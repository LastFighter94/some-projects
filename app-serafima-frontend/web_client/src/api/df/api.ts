import { baseFetch, baseURL } from 'src/api/coreApi';
import { DfCatalog } from './models';

export async function fetchDfCatalog(): Promise<{ df_catalog: DfCatalog[] }> {
  const urlString = `${baseURL}/df/catalog/`;

  const fullURL = new URL(urlString);

  return await baseFetch(fullURL);
}

export async function getExcelByDfId(dfId: number | string) {
  return await fetch(`${baseURL}/df/report/${dfId}`);
}
