import { baseFetch, buildURL } from 'src/api/coreApi';

import { SimpleRecord } from 'src/api/gpun/api';
import { NpvFcfItem } from 'src/api/npvFcf/models';

const fetchNpvFcF = async (
  dataTypeName: string,
  params: SimpleRecord,
): Promise<{
  data: NpvFcfItem[];
}> => {
  const fullURL = buildURL('/npv_fcf/', {
    data_type_name: dataTypeName,
    ...params,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
};

export const fetchNpv = async (
  params: SimpleRecord = {},
): Promise<{
  data: NpvFcfItem[];
}> => await fetchNpvFcF('npv', params);

export const fetchFcf = async (
  params: SimpleRecord = {},
): Promise<{
  data: NpvFcfItem[];
}> => await fetchNpvFcF('fcf', params);
