import { Swiper as SwiperClass } from 'swiper/types';
import { ProductTabForMainPage } from '@/pages/home/components/medicines/model.ts';
import { adPlacementApi } from '@/entities/ad-placement';
import { catalogApi } from '@/entities/catalog';
import { ProductCardData } from '@/features/product/card';
import { deliveryLabel } from '@/shared/config';
import { GtmTypesSectionNames, gtmEvent } from '@/features/analytics/gtm';
import { ProductSwiper } from '@/features/product/products-swiper';

export function useAdProducts(iterationStep = 10) {
  const tabs = ref<ProductTabForMainPage[]>([]);
  const activeIndexTab = ref<number>(0);
  const currentTab = computed(() => tabs.value[activeIndexTab.value]);
  const isLoading = ref(true);

  async function getTabsAndFirstProducts(
    productSwipers: Ref<Array<InstanceType<typeof ProductSwiper>>>,
  ) {
    if (tabs.value.length) return null;

    const tabList = await adPlacementApi.getTabs();

    if (tabList?.length) {
      tabList.forEach((tab, index) => {
        tabs.value.push({
          id: tab.id,
          title: tab.title,
          productIds: tab.productIds,
          productIdsUsed: [],
          products: [],
          fullyLoaded: false,
          viewedProductsByIndex: 0,
          sortIndex: tab.sortIndex,
        });
      });

      tabs.value = tabs.value.sort((a, b) => {
        return (b.sortIndex || 0) - (a.sortIndex || 0);
      });

      await updateProducts();

      setTimeout(() => {
        // прогрузили первые товары
        if (productSwipers.value.length) {
          const productSwiper = productSwipers.value[0];

          if (productSwiper && productSwiper.swiperRef) {
            emitSwiperList(productSwiper.swiperRef);
          }
        }
      }, 1000);
    }

    return tabList;
  }

  async function onChangeActiveTab(
    newIndexTab: number,
    productSwipers: Ref<Array<InstanceType<typeof ProductSwiper>>>,
  ) {
    activeIndexTab.value = newIndexTab;

    if (
      currentTab.value?.productIds.length &&
      !currentTab.value.products.length
    ) {
      await updateProducts();

      // прогрузили товары для другой вкладки
      if (productSwipers.value.length && productSwipers.value[newIndexTab]) {
        const productSwiper = productSwipers.value[newIndexTab];

        if (productSwiper && productSwiper.swiperRef) {
          emitSwiperList(productSwiper.swiperRef);
        }
      }
    }
  }

  function emitSwiperList(swiper: SwiperClass) {
    const visibleSlides = swiper.params.slidesPerView as number;
    const { activeIndex } = swiper;

    const { products } = currentTab.value;
    const lastProductIndex = visibleSlides + activeIndex - 1;

    currentTab.value.viewedProductsByIndex = lastProductIndex;
    gtmEvent.impressionList(products.slice(0, lastProductIndex + 1));
  }

  function onChangeActiveSwiperIndex(swiper: SwiperClass) {
    const visibleSlides = swiper.params.slidesPerView as number;
    const totalSlides = swiper.slides.length;
    const { activeIndex } = swiper;

    sendAnalyticsEvent(activeIndex, swiper.previousIndex, visibleSlides);

    if (activeIndex >= totalSlides - visibleSlides - 1) {
      if ((currentTab.value?.productIds.length || 0) > totalSlides) {
        updateProducts();
      }
    }
  }

  function sendAnalyticsEvent(
    activeIndex: number,
    previousIndex: number,
    visibleSlides: number,
  ) {
    if (activeIndex > previousIndex) {
      const { products, viewedProductsByIndex } = currentTab.value;
      const lastProductIndex = visibleSlides + activeIndex - 1;
      const currentProduct = products[lastProductIndex];

      if (currentProduct && lastProductIndex > viewedProductsByIndex) {
        const diff = viewedProductsByIndex
          ? lastProductIndex - viewedProductsByIndex - 1
          : lastProductIndex - visibleSlides;

        currentTab.value.viewedProductsByIndex = lastProductIndex;
        gtmEvent.impression(currentProduct);

        if (diff) {
          for (let i = 1; i <= diff; i += 1) {
            const product = products[lastProductIndex - i];

            if (product) {
              gtmEvent.impression(product);
            }
          }
        }
      }
    }
  }

  async function getProducts(
    productIds: string[],
    productIdsUsed: string[],
    sectionName: string,
  ) {
    const quantityShown = productIdsUsed.length;
    const finalQuantityShown = quantityShown + iterationStep;
    const currentProductIds = productIds
      .slice(quantityShown, finalQuantityShown)
      .filter((id) => !productIdsUsed.includes(id));
    const result = {
      products: [] as ProductCardData[],
      productIdsUsed: currentProductIds,
    };

    if (currentProductIds.length) {
      isLoading.value = true;

      const products = await catalogApi.getCatalogProductsByIds(
        currentProductIds,
        sectionName,
      );

      isLoading.value = false;

      if (products?.length) {
        result.products = products.map((item) => {
          item.chips = item.chips.filter(
            (item) => item.code !== deliveryLabel.code,
          );

          return item;
        });
      } else if (finalQuantityShown < productIds.length) {
        return getProducts(productIds, result.productIdsUsed, sectionName);
      }
    }

    return result;
  }

  async function updateProducts() {
    if (!currentTab.value || currentTab.value.fullyLoaded) return;

    const { products, productIdsUsed } = await getProducts(
      currentTab.value.productIds,
      currentTab.value.productIdsUsed,
      `${GtmTypesSectionNames.MAIN_PAGE}/${currentTab.value.title}`,
    );

    if (productIdsUsed.length) {
      currentTab.value.productIdsUsed.push(...productIdsUsed);
    }
    if (products.length) {
      currentTab.value.products.push(...products);
    }
    if (!products.length && !productIdsUsed.length) {
      currentTab.value.fullyLoaded = true;
    }
  }

  return {
    tabs,
    activeIndexTab,
    currentTab,
    isLoading,
    getTabsAndFirstProducts,
    onChangeActiveTab,
    onChangeActiveSwiperIndex,
    updateProducts,
  };
}
