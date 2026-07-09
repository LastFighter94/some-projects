import {
  axios,
  type ServerAbstractPaginationRequest,
  type ServerAbstractPaginationResponse,
} from '@/app/api';
import { type PlacementTabFromServer } from '~/entities/ad-placement/model';
import { serverLog } from '@/shared/lib/server-log.ts';

export default {
  getTabs,
};

const placementTabEndpoints = {
  getTabs: (req: ServerAbstractPaginationRequest) =>
    axios.post<ServerAbstractPaginationResponse<PlacementTabFromServer>>(
      `/api/v1/cms/placement-tabs`,
      req,
    ),
};

async function getTabs(): Promise<PlacementTabFromServer[] | null> {
  try {
    const { data } = await placementTabEndpoints.getTabs({
      page: 1,
      size: 10,
    });

    return data.items
      .filter((tab) => tab.active)
      .sort((a, b) => (a.sortIndex || 0) - (b.sortIndex || 0));
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}
