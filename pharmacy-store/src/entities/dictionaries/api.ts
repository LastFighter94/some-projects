import { axios } from '@/app/api';
import {
  IMetro,
  MetroByRegionResponseData,
} from '@/entities/dictionaries/model';
import { AlphabetPage } from '@/entities/alphabet';
import { routerPath } from '@/router';
import { getAlphabetPage } from '@/entities/alphabet/api';
import { DEFAULT_REGION_ID } from '@/entities/city';
import { useDictionaryStore } from '@/entities/dictionaries/store';
import { serverLog } from '@/shared/lib/server-log.ts';

export const dictionariesApi = {
  getMetroByRegion,
};

const dictionariesEndpoints = {
  getMetroByRegion: (id: string) =>
    axios.get<MetroByRegionResponseData>(
      `/api/v1/dictionary-data/metro/by-region?regionId=${id}`,
    ),
};

async function getMetroByRegion(
  id?: string,
  needAlphabet?: boolean,
): Promise<IMetro[] | AlphabetPage> {
  let res: IMetro[] | AlphabetPage = [];

  try {
    const dictionaryStore = useDictionaryStore();

    if (!dictionaryStore.metroList.length) {
      const { data } = await dictionariesEndpoints.getMetroByRegion(
        id || DEFAULT_REGION_ID,
      );
      dictionaryStore.setMetroList(data);
    }

    res = needAlphabet
      ? getAlphabetPage(dictionaryStore.metroList, (prefix: string) =>
          routerPath.aptekiMetroMap(prefix),
        )
      : dictionaryStore.metroList;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}
