import { axios, type ServerAbstractPaginationRequest } from '@/app/api';
import type {
  ArticleCategoryFromServer,
  ArticleFromServer,
  ArticleItemData,
  ArticleList,
  ArticlePage,
  ArticleSearchRequestDto,
  GetListArticleCategories,
  GetListArticles,
} from './model';
import { getPagination } from '@/app/api/lib/transformer';
import { serverLog } from '@/shared/lib/server-log.ts';
import { routerName } from '~/router';

export default {
  getList,
  getById,
  getCategories,
};

const articleEndpoints = {
  getList: (req: ArticleSearchRequestDto) =>
    axios.post<GetListArticles>(`/api/v1/cms/articles`, req),
  getById: (seoCode: string) =>
    axios.get<ArticleFromServer>(`/api/v1/cms/articles/seo/${seoCode}`),
  getCategories: (req: ServerAbstractPaginationRequest) =>
    axios.get<GetListArticleCategories>('/api/v1/cms/article-categories', {
      params: req,
    }),
};

async function getList(
  req: ArticleSearchRequestDto = { page: 1, size: 10 },
): Promise<ArticleList | null> {
  try {
    const { data } = await articleEndpoints.getList(req);

    return {
      list: data.items
        .filter((article) => article.active)
        .map(
          (article) =>
            ({
              title: article.title,
              categoryName: article.categoryName ?? '',
              img: article.teaserImage,
              date: new Date(article.createdAt).toLocaleDateString(),
              previewContent: article.previewContent,
              // eslint-disable-next-line no-nested-ternary
              link: article.seoCode
                ? {
                    name: routerName.ARTICLE_SUBVISION, // routerName.ARTICLE_SUBVISION || routerName.ARTICLE_DRINK_PAGE - в зависимости от параметров
                    params: { id: article.seoCode },
                  }
                : { name: routerName.INDEX },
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

async function getCategories(
  req: ServerAbstractPaginationRequest = {
    page: 1,
    size: 50,
  },
): Promise<ArticleCategoryFromServer[]> {
  try {
    const { data } = await articleEndpoints.getCategories(req);

    return data.items;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return [];
  }
}
