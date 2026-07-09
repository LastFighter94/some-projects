import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { productApi } from '~/entities/product';
import type { ProductDto } from '~/entities/product/model/product';
import { type ProductFromList } from '~/entities/product/model/server-model.ts';

export const useProductStore = defineStore('product', () => {
  // state
  const getRecentlyProduct = ref<ProductFromList[]>([]);
  const productIdData = ref<ProductDto>({} as ProductDto);
  const attributes = ref<any>({});
  const storesData = ref<any>({});
  const recommendedProductsData = ref<any>({
    analogues: [],
    recommended: [],
  });

  // getters
  const getRecentlyProductsData = computed(() => getRecentlyProduct.value);
  const getStoresData = computed(() => storesData.value);
  const getRecommendedProductsData = computed(
    () => recommendedProductsData.value,
  );
  const getProductData = computed(() => productIdData.value);

  // actions
  async function analogsByProductId(productId: string) {
    try {
      recommendedProductsData.value =
        await productApi.analogsByProductId(productId);
    } catch (e) {
      console.error(e);
    }
  }

  async function getRecentlyProductsByUrls(urls: string[]) {
    try {
      getRecentlyProduct.value =
        await productApi.getRecentlyProductsByUrls(urls);
    } catch (e) {
      console.error(e);
    }
  }

  function clearRecentlyProducts() {
    getRecentlyProduct.value = [];
  }

  function clearProductData() {
    productIdData.value = {} as ProductDto;
  }

  async function getProductById(productId: string) {
    try {
      productIdData.value = (await productApi.getProductById(
        productId,
      )) as ProductDto;
    } catch (e) {
      console.error(e);
    }
  }

  async function getStores(productIds: string[]) {
    try {
      storesData.value = await productApi.getStores(productIds);
    } catch (e) {
      console.error(e);
    }
  }

  return {
    // state
    getRecentlyProduct,
    productIdData,
    attributes,
    storesData,
    recommendedProductsData,

    // getters
    getRecentlyProductsData,
    getStoresData,
    getRecommendedProductsData,
    getProductData,

    // actions
    analogsByProductId,
    getRecentlyProductsByUrls,
    clearRecentlyProducts,
    clearProductData,
    getProductById,
    getStores,
  };
});
