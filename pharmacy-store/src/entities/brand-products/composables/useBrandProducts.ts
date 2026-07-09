import { ref } from 'vue';
import { ProductCardData } from '@/features/product/card';
import { productApi } from '@/entities/product';
import { BrandProductCodes } from '@/entities/brand-products/model';
import { catalogApi } from '@/entities/catalog';
import { serverLog } from '@/shared/lib/server-log';

export default function useBrandProducts() {
  const eucerinNewProducts = ref<ProductCardData[]>([]);
  const eucerinBestProducts = ref<ProductCardData[]>([]);
  const vichyProductsNews = ref<ProductCardData[]>([]);
  const vichyProductsHits = ref<ProductCardData[]>([]);
  const laRochePosayProductsNews = ref<ProductCardData[]>([]);
  const laRochePosayProductsHits = ref<ProductCardData[]>([]);
  const brainmaxProducts = ref<ProductCardData[]>([]);
  const evalarLabProducts = ref<ProductCardData[]>([]);
  const vitaMarketProductsGoodDeals = ref<ProductCardData[]>([]);
  const vitaMarketProductsHits = ref<ProductCardData[]>([]);
  const customProducts = ref<ProductCardData[]>([]);
  const otProstudyProducts = ref<ProductCardData[]>([]);
  const otProstudySimptomProducts = ref<ProductCardData[]>([]);
  const otProstudyKashlProducts = ref<ProductCardData[]>([]);
  const otProstudyNasmorkProducts = ref<ProductCardData[]>([]);
  const otProstudyGorloProducts = ref<ProductCardData[]>([]);
  const kontaktnyeLinziPopularProducts = ref<ProductCardData[]>([]);
  const kontaktnyeLinziSolutionsProducts = ref<ProductCardData[]>([]);
  const artraProducts = ref<ProductCardData[]>([]);
  const isLoading = ref(false);

  async function fetchEucerinProducts() {
    try {
      isLoading.value = true;

      const { productIds: productsNewIds } = await productApi.getBrandProduct(
        BrandProductCodes.EUCERIN_NEW,
      );

      const { productIds: productsBestIds } = await productApi.getBrandProduct(
        BrandProductCodes.EUCERIN_BEST,
      );

      if (productsNewIds?.length) {
        eucerinNewProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsNewIds,
            BrandProductCodes.EUCERIN_NEW,
          )) || [];
      }

      if (productsBestIds?.length) {
        eucerinBestProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsBestIds,
            BrandProductCodes.EUCERIN_BEST,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchKontaktnyeLinziProducts() {
    try {
      isLoading.value = true;

      const { productIds: productsPopularIds } =
        await productApi.getBrandProduct(
          BrandProductCodes.KONTAKTNYE_LINZI_POPULAR,
        );

      const { productIds: productsSolutionsIds } =
        await productApi.getBrandProduct(
          BrandProductCodes.KONTAKTNYE_LINZI_SOLUTIONS,
        );

      if (productsPopularIds?.length) {
        kontaktnyeLinziPopularProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsPopularIds,
            BrandProductCodes.KONTAKTNYE_LINZI_POPULAR,
          )) || [];
      }

      if (productsSolutionsIds?.length) {
        kontaktnyeLinziSolutionsProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsSolutionsIds,
            BrandProductCodes.KONTAKTNYE_LINZI_SOLUTIONS,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchOtProstudyIGrippaProducts() {
    try {
      isLoading.value = true;

      const { productIds: productsIdsProstuda } =
        await productApi.getBrandProduct(BrandProductCodes.OT_PROSTUDY);

      const { productIds: productsIdsSimptom } =
        await productApi.getBrandProduct(BrandProductCodes.OT_PROSTUDY_SIMPTOM);

      const { productIds: productsIdsKashl } = await productApi.getBrandProduct(
        BrandProductCodes.OT_PROSTUDY_KASHL,
      );

      const { productIds: productsIdsNasmork } =
        await productApi.getBrandProduct(BrandProductCodes.OT_PROSTUDY_NASMORK);

      const { productIds: productsIdsGorlo } = await productApi.getBrandProduct(
        BrandProductCodes.OT_PROSTUDY_GORLO,
      );

      if (productsIdsProstuda?.length) {
        otProstudyProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsIdsProstuda,
            BrandProductCodes.OT_PROSTUDY,
          )) || [];
      }

      if (productsIdsSimptom?.length) {
        otProstudySimptomProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsIdsSimptom,
            BrandProductCodes.OT_PROSTUDY_SIMPTOM,
          )) || [];
      }

      if (productsIdsKashl?.length) {
        otProstudyKashlProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsIdsKashl,
            BrandProductCodes.OT_PROSTUDY_KASHL,
          )) || [];
      }

      if (productsIdsNasmork?.length) {
        otProstudyNasmorkProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsIdsNasmork,
            BrandProductCodes.OT_PROSTUDY_NASMORK,
          )) || [];
      }

      if (productsIdsGorlo?.length) {
        otProstudyGorloProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productsIdsGorlo,
            BrandProductCodes.OT_PROSTUDY_GORLO,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchVichyNewsProduct() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.VICHY_NEW,
      );

      if (productIds?.length) {
        vichyProductsNews.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.VICHY_NEW,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchVichyHitsProduct() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.VICHY_HITS,
      );

      if (productIds?.length) {
        vichyProductsHits.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.VICHY_NEW,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchArtraProducts() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.ARTRA,
      );

      if (productIds?.length) {
        artraProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.ARTRA,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchLaRochePosayProductsNews() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.LA_ROCHE_POSAY_NEW,
      );

      if (productIds?.length) {
        laRochePosayProductsNews.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.LA_ROCHE_POSAY_NEW,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchLaRochePosayProductsHits() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.LA_ROCHE_POSAY_HITS,
      );

      if (productIds?.length) {
        laRochePosayProductsHits.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.LA_ROCHE_POSAY_HITS,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchBrainmaxProduct() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.BRAINMAX,
      );

      if (productIds?.length) {
        brainmaxProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.BRAINMAX,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchEvalarLabProduct() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.EVALAR_LAB,
      );

      if (productIds?.length) {
        evalarLabProducts.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.EVALAR_LAB,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchVitaMarketGoodDeals() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.VITA_MARKET_GOOD_DEALS,
      );

      if (productIds?.length) {
        vitaMarketProductsGoodDeals.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.VITA_MARKET_GOOD_DEALS,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchVitaMarketHits() {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(
        BrandProductCodes.VITA_MARKET_HITS,
      );

      if (productIds?.length) {
        vitaMarketProductsHits.value =
          (await catalogApi.getCatalogProductsByIds(
            productIds,
            BrandProductCodes.VITA_MARKET_HITS,
          )) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchCustomProducts(code: BrandProductCodes) {
    try {
      isLoading.value = true;

      const { productIds } = await productApi.getBrandProduct(code);

      if (productIds?.length) {
        customProducts.value =
          (await catalogApi.getCatalogProductsByIds(productIds, code)) || [];
      }
    } catch (error) {
      serverLog(error, true);
    } finally {
      isLoading.value = false;
    }
  }

  return {
    eucerinNewProducts,
    eucerinBestProducts,
    vichyProductsNews,
    vichyProductsHits,
    brainmaxProducts,
    evalarLabProducts,
    laRochePosayProductsNews,
    laRochePosayProductsHits,
    vitaMarketProductsGoodDeals,
    vitaMarketProductsHits,
    otProstudyProducts,
    otProstudySimptomProducts,
    otProstudyKashlProducts,
    otProstudyNasmorkProducts,
    otProstudyGorloProducts,
    kontaktnyeLinziPopularProducts,
    kontaktnyeLinziSolutionsProducts,
    customProducts,
    artraProducts,
    isLoading,
    fetchEucerinProducts,
    fetchVichyNewsProduct,
    fetchVichyHitsProduct,
    fetchBrainmaxProduct,
    fetchEvalarLabProduct,
    fetchLaRochePosayProductsNews,
    fetchLaRochePosayProductsHits,
    fetchVitaMarketGoodDeals,
    fetchVitaMarketHits,
    fetchOtProstudyIGrippaProducts,
    fetchCustomProducts,
    fetchArtraProducts,
    fetchKontaktnyeLinziProducts,
  };
}
