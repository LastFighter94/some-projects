import { axios } from '@/app/api';
import {
  GetListPromotions,
  GetListPromotionsRequest,
  PromotionFromServer,
  PromotionItemData,
  PromotionList,
  PromotionPage,
} from './model';
import { getPagination } from '@/app/api/lib/transformer';
import { getFormattedDate } from './composables/get-formatted-date.ts';
import { serverLog } from '@/shared/lib/server-log.ts';
import { routerPathContext } from '@/router';

export default {
  getList,
  getById,
};

const promotionEndpoints = {
  getList: ({
    showOnMainPage,
    filterExpired,
    ...req
  }: GetListPromotionsRequest) =>
    axios.post<GetListPromotions>(`/api/v1/cms/promotions`, req, {
      params: { showOnMainPage, filterExpired },
    }),
  getById: (seoCode: string) =>
    axios.get<PromotionFromServer>(`/api/v1/cms/promotions/seo/${seoCode}`),
};

async function getList(
  req: GetListPromotionsRequest = { page: 1, size: 10 },
): Promise<PromotionList | null> {
  try {
    const routerManager = routerPathContext();
    const { data } = await promotionEndpoints.getList(req);

    return {
      list: data.items
        .filter((promo) => promo.active)
        .sort((a, b) => (a.sortIndex || 0) - (b.sortIndex || 0))
        .map(
          (promo) =>
            ({
              title: promo.title,
              img: promo.teaserImage,
              date: getFormattedDate(promo),
              adId: promo.adId,
              owner: promo.owner,
              link: promo.seoCode
                ? routerManager.promotionId({ id: promo.seoCode })
                : routerManager.index(),
            }) satisfies PromotionItemData,
        ),
      pagination: getPagination(data.total, req),
    } satisfies PromotionList;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getById(seoCode: string): Promise<PromotionPage | null> {
  try {
    const { data } = await promotionEndpoints.getById(seoCode);

    return {
      title: data.title,
      img: data.pageImage,
      adId: data.adId,
      owner: data.owner,
      date: getFormattedDate(data),
      content: data.content,
      productIds: data.productIds,
    } satisfies PromotionPage;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}
