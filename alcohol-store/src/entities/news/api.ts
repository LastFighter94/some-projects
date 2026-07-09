import { axios, type ServerAbstractPaginationRequest } from '@/app/api';
import { type GetListNews } from '@/entities/news/model/endpoint-response';
import type {
  NewsFromServer,
  NewsList,
  NewsItemData,
  NewsPage,
} from '@/entities/news/model';
import { getPagination } from '~/app/api/lib/transformer';
import { serverLog } from '@/shared/lib/server-log.ts';
import { routerName } from '~/router';

const newsEndpoints = {
  getList: (req: ServerAbstractPaginationRequest) =>
    axios.post<GetListNews>('/api/v1/cms/news', req),
  getById: (seoCode: string) =>
    axios.get<NewsFromServer>(`/api/v1/cms/news/seo/${seoCode}`),
};

export default {
  getList,
  getById,
};

async function getList(
  req: ServerAbstractPaginationRequest = { page: 1, size: 20 },
): Promise<NewsList | null> {
  try {
    const { data } = await newsEndpoints.getList(req);

    return {
      list: data.items
        .filter((news) => news.active)
        .map(
          (news) =>
            ({
              title: news.title,
              img: news.teaserImage,
              date: new Date(news.createdAt).toLocaleDateString(),
              link: news.seoCode
                ? { name: routerName.NEWS_ID, params: { id: news.seoCode } }
                : { name: routerName.INDEX },
            }) satisfies NewsItemData,
        ),
      pagination: getPagination(data.total, req),
    } satisfies NewsList;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getById(seoCode: string): Promise<NewsPage | null> {
  try {
    const { data } = await newsEndpoints.getById(seoCode);

    return {
      title: data.title,
      img: data.teaserImage,
      content: data.content,
    };
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}
