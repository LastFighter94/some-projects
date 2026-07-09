import { reactive } from 'vue';
import { useI18n } from 'vue-i18n';
import { THEME } from '@/shared/lib/theme';
import { ProductCardData } from '@/features/product/card';
import {
  productApi,
  ProductAttributeId,
  ProductIdPageAttribute,
  ProductIdPageData,
  ProductIdRelatedProducts,
} from '@/entities/product';
import { ProductIdPageBlock, ProductPageSectionWithLink } from '../model';
import { routerPath } from '@/router';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';

type ProductSection = Omit<ProductIdPageBlock<ProductCardData[]>, 'data'> & {
  info: ProductPageSectionWithLink;
};
interface RelatedProducts {
  common: {
    analogues: ProductSection;
    recommended: ProductSection;
  };
  releaseForm: ProductSection;
  activeSubstance: ProductSection;
}
interface RequiredParams {
  theme: THEME;
  relatedProducts: RelatedProducts;
  productId: string;
}
interface UseRelatedProductsParams {
  page: ProductIdPageData;
  theme: THEME;
  isDefaultTheme: boolean;
}

export const useHasAnalugesData = () =>
  useState('hasAnalugesData', () => false);

export default function useRelatedProducts({
  theme,
  isDefaultTheme,
  page,
}: UseRelatedProductsParams) {
  const { t } = useI18n();
  const position = isDefaultTheme ? 2 : 0;
  const relatedProducts = reactive<RelatedProducts>({
    common: {
      analogues: {
        position,
        info: {
          title: t('product.detailedPage.analogues'),
          linkText: page.ospBreadcrumb
            ? `${t('product.detailedPage.linkToAnalogues')} ${page.ospBreadcrumb.name}`
            : '',
          link: page.ospBreadcrumb
            ? routerPath.ospAnalogs(page.ospBreadcrumb.url as string)
            : null,
        },
      },
      recommended: {
        position,
        info: {
          title: t('product.detailedPage.buyWithThisProduct'),
        },
      },
    },
    releaseForm: {
      position,
      info: {
        title: page.ospBreadcrumb
          ? `${t('product.detailedPage.releaseForm')} ${page.ospBreadcrumb.name}`
          : t('product.detailedPage.releaseForm'),
        linkText: '', // t('product.detailedPage.linkToReleaseForms'),
        link: null, // routerPath.ospId(page.ospBreadcrumb.url as string)
      },
    },
    activeSubstance: {
      position,
      info: {
        title: (() => {
          let text = t('product.detailedPage.activeSubstance.prefix');
          const activeSubstance =
            page.attributes.all[ProductAttributeId.ACTIVE_SUBSTANCE];

          const ospName = page.ospBreadcrumb?.name || page.shortTitle;

          if (activeSubstance?.value) {
            text += ` ${ospName} ${t('product.detailedPage.activeSubstance.postfix')} ${activeSubstance.value}`;
          }

          return text;
        })(),
      },
    },
  });
  const requiredParams: RequiredParams = {
    relatedProducts,
    productId: page.id,
    theme,
  };

  return {
    relatedProducts,
    relatedProductsHandler: {
      getByReleaseForm: () =>
        getByAttribute(requiredParams, ProductAttributeId.FORM).then(
          (releaseForm) => {
            return releaseForm;
          },
        ),
      getByActiveSubstance: (pageAttributes: ProductIdPageAttribute) => {
        const attributeId = ProductAttributeId.ACTIVE_SUBSTANCE;
        const activeSubstance = pageAttributes.all[attributeId];

        return getByAttribute(
          requiredParams,
          attributeId,
          activeSubstance?.value,
        ).then((activeSubstance) => {
          return activeSubstance;
        });
      },
      getCommon: () => getAnalogsAndRecommendations(requiredParams),
      getAnalogs: () => getAnalogs(requiredParams),
    },
  };
}

async function getByAttribute(
  { theme, productId }: RequiredParams,
  attributeCode: ProductAttributeId.FORM | ProductAttributeId.ACTIVE_SUBSTANCE,
  attributeValue?: string,
) {
  return productApi.analogsByAttribute(
    {
      productId,
      code: attributeCode,
      value: attributeValue,
    },
    theme as THEME,
    attributeCode === ProductAttributeId.FORM
      ? GtmTypesSectionNames.PRODUCT_FORM_FROM_PRODUCT
      : GtmTypesSectionNames.ANALOGUES_BY_ACTIVE_SUBSTANCE,
  );
}

async function getAnalogs({ theme, productId }: RequiredParams) {
  const result = await productApi.analogsByProductId(productId, theme as THEME);
  const hasAnalugesData = useHasAnalugesData();

  hasAnalugesData.value = Boolean((result?.analogues || []).length);

  return result?.analogues || [];
}

async function getAnalogsAndRecommendations({
  theme,
  productId,
}: RequiredParams): Promise<ProductIdRelatedProducts> {
  const hasAnalugesData = useHasAnalugesData();

  const result = await productApi.analogsByProductId(productId, theme as THEME);

  hasAnalugesData.value = Boolean((result?.analogues || []).length);

  return result;
}
