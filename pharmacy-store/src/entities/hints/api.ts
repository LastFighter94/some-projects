import { axios, ServerAbstractPaginationRequest } from '@/app/api';
import {
  IHint,
  SearchHintsFromServer,
} from '@/entities/hints/model/server-model';
import { serverLog } from '@/shared/lib/server-log.ts';

export default {
  getAllHints,
};
const hintsEndpoints = {
  getAllHints: (req: ServerAbstractPaginationRequest) =>
    axios.post<SearchHintsFromServer>(
      `/api/v1/cms/monetization/search-hints/all`,
      req,
    ),
};

async function getAllHints(
  req?: ServerAbstractPaginationRequest,
): Promise<IHint[] | null> {
  try {
    const { data } = await hintsEndpoints.getAllHints(
      req || {
        page: 1,
        size: 10,
      },
    );

    return data.items
      .filter((hint: IHint) => hint.isActive)
      .sort((a: IHint, b: IHint) => (b.sortIndex || 0) - (a.sortIndex || 0));
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return null;
}
