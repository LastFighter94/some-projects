import { reactive } from 'vue';
import { createError, useAsyncData } from 'nuxt/app';
import { useI18n } from 'vue-i18n';
import { defaultOspPageData, ospApi, type OspPageData } from '@/entities/osp';

export default function usePage(isDefaultTheme: boolean) {
  const { t } = useI18n();
  const page = reactive<OspPageData>({ ...defaultOspPageData });
  const productTitle = computed<string>(() =>
    page.products.length ? page.products[0].title : '',
  );

  return {
    page,
    productTitle,
    pageTitle: computed<string>(() => {
      const title = t('product.ospInstructionPage.title');

      return !isDefaultTheme
        ? `${productTitle.value} ${title}`
        : `${title} ${productTitle.value}`;
    }),
    breakpoints: {
      '560': {
        slidesPerView: 3.5,
        spaceBetween: 40,
      },
      '768': {
        slidesPerView: 5.5,
        spaceBetween: 40,
      },
      '1024': {
        slidesPerView: 4,
        spaceBetween: 40,
      },
      '1280': {
        slidesPerView: 6,
        spaceBetween: 40,
      },
    },
    getPage: (pageId: string) => getPage(pageId, page),
  };
}

async function getPage(pageId: string, page: OspPageData) {
  const { data } = await useAsyncData('getOspInstructionPage', () =>
    ospApi.get(pageId, true),
  );
  const serverData = data.value?.formattedData;

  if (!serverData) {
    throw createError({
      statusCode: 404,
      statusMessage: 'OSP Instruction Page Not Found',
      data: {
        sourceData: data.value?.sourceData,
        errorMessage: data.value?.errorMessage,
      },
    });
  }

  Object.keys(serverData).forEach((name) => {
    const key = name as keyof OspPageData;
    const item = serverData[key];

    if (item && key in page) {
      // @ts-ignore
      page[key] = item;
    }
  });
}
