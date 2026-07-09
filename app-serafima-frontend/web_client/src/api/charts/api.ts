/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';

async function uploadChartDataFile(
  url: string,
  formData: FormData,
  query: Record<string, string | number> = {},
): Promise<void> {
  const fullURL = buildURL(url, query);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
}

function createUploader(url: string) {
  return (
    formData: FormData,
    query: Record<string, string | number> = {},
  ): Promise<void> => uploadChartDataFile(url, formData, query);
}

export const osmUpload = createUploader('/osm/loadFromFile/');
export const gpunUpload = createUploader('/gpun/loadFromFile/');
export const npvFcfUpload = createUploader('/npv_fcf/loadFromFile/');
export const opexUpload = createUploader('/opex/upload');
export const opexAdditionalUpload = createUploader(
  '/opex/upload-additional-opex',
);
export const opkvUpload = createUploader('/opkv/loadFromFile/');
export const timelineUpload = createUploader('/timeline/upload');
export const gasProductionUpload = createUploader('/gas_production/upload');

export const listUploadFunctions = {
  'osm/loadFromFile': osmUpload,
  'gpun/loadFromFile': gpunUpload,
  'npv_fcf/loadFromFile': npvFcfUpload,
  'opex/upload': opexUpload,
  '/opex/upload-additional-opex': opexAdditionalUpload,
  'opkv/loadFromFile': opkvUpload,
  'timeline/upload': timelineUpload,
  'gas_production/upload': gasProductionUpload,
} as const;
