import {
  axios,
  type AbstractPaginationResponse,
  type ServerAbstractPaginationResponse,
  type ServerAbstractSearchDto,
  type ServerAbstractSearchAdvancedDto,
} from '~/app/api';

import {
  type AdvancedBannerSearchRequestDto,
  type BannerFromServer,
} from './model';
import { getPagination } from '@/app/api/lib/transformer';
import { serverLog } from '@/shared/lib/server-log.ts';

type GetListResponse = ServerAbstractPaginationResponse<BannerFromServer>;
type BannerList = AbstractPaginationResponse<BannerFromServer>;

export default {
  getList,
  getAdvancedList,
};

const bannerEndpoints = {
  getList: (req: AdvancedBannerSearchRequestDto) =>
    axios.post<GetListResponse>(`/api/v1/cms/banners/slot`, req),
  getAdvancedList: (req: AdvancedBannerSearchRequestDto) =>
    axios.post<GetListResponse>('/api/v1/cms/banners/slot/advanced', req),
};

async function getList(
  req: ServerAbstractSearchDto,
): Promise<BannerList | null> {
  try {
    const { data } = await bannerEndpoints.getList(req);

    const list = data.items
      .filter((banner) => banner.active)
      .sort((a, b) => a.sortIndex - b.sortIndex);

    return {
      list,
      pagination: getPagination(data.total, req),
    } satisfies BannerList;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getAdvancedList(
  req: ServerAbstractSearchAdvancedDto,
): Promise<BannerList | null> {
  try {
    const { data } = await bannerEndpoints.getAdvancedList(req);

    const list = data.items
      .filter((banner) => banner.active)
      .sort((a, b) => a.sortIndex - b.sortIndex);

    return {
      list,
      pagination: getPagination(data.total, req),
    } satisfies BannerList;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}
