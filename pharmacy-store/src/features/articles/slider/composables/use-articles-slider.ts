import { articleApi, ArticleItemData } from '@/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '@/shared/config';

export function useArticlesSlider() {
  async function initArticle() {
    let articles: ArticleItemData[] = [];

    try {
      const { data } = await useAsyncData('getArticleListForMainPage', () =>
        articleApi.getList({
          page: 1,
          size: MAX_NUM_ARTICLES_IN_SLIDER,
        }),
      );

      articles = data.value?.list || [];
    } catch (error) {
      console.log(error);
    }

    return articles;
  }

  return {
    initArticle,
  };
}
