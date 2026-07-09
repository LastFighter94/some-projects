import { axios, ServerAbstractPaginationRequest } from '@/app/api';
import {
  ArticleFromServer,
  ArticleItemData,
  ArticleList,
  ArticlePage,
  GetListArticles,
} from './model';
import { getPagination } from '@/app/api/lib/transformer';
import { serverLog } from '@/shared/lib/server-log.ts';
import { routerPathContext } from '@/router';

export default {
  getList,
  getById,
};

const articleEndpoints = {
  getList: (req: ServerAbstractPaginationRequest) =>
    axios.post<GetListArticles>(`/api/v1/cms/articles`, req),
  getById: (seoCode: string) =>
    axios.get<ArticleFromServer>(`/api/v1/cms/articles/seo/${seoCode}`),
};

async function getList(
  req: ServerAbstractPaginationRequest = { page: 1, size: 10 },
): Promise<ArticleList | null> {
  try {
    const routerManager = routerPathContext();
    const { data } = await articleEndpoints.getList(req);

    return {
      list: data.items
        .filter((article) => article.active)
        .map(
          (article) =>
            ({
              title: article.title,
              img: article.teaserImage,
              date: new Date(article.createdAt).toLocaleDateString(),
              link: article.seoCode
                ? routerManager.articleId(article.seoCode)
                : routerManager.index(),
            }) satisfies ArticleItemData,
        ),
      pagination: getPagination(data.total, req),
    } satisfies ArticleList;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getById(seoCode: string): Promise<ArticlePage | null> {
  try {
    const { data } = await articleEndpoints.getById(seoCode);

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
