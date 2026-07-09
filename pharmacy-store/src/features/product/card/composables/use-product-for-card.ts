import { computed } from 'vue';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model.ts';
import {
  deliveryHomeLabel,
  deliveryLabel,
  deliveryPharmacyLabel,
  RECIPE_LABEL_CODE,
  recipeLabel,
} from '@/shared/config';
import { routerPathContext } from '@/router';
import { ProductCardData } from '@/features/product/card';
import { useCityStore } from '@/entities/city';

export function useProductForCard(product: ProductCardData) {
  const cityStore = useCityStore();
  const reactiveChips = computed(() => {
    const labels = [...product.chips];
    const extra = product.additionalProperties;

    // выбрана любимая аптека
    if (cityStore.shippingMethod === DeliveryTypeEnum.PICKUP.toUpperCase()) {
      if (extra?.inPickupStore) {
        labels.unshift(deliveryPharmacyLabel);
      } else if (extra?.shipToStore) {
        labels.unshift(deliveryHomeLabel);
      }

      // добавим лейбл - доставляем - если выбран адрес доставки
    } else if (
      cityStore.shippingMethod === DeliveryTypeEnum.DELIVERY.toUpperCase()
    ) {
      if (product.deliveryAvailable && extra?.inPickupStore) {
        labels.unshift(deliveryLabel);
      }
      // добавим лейбл - доставляем - если ничего не выбрано
    } else if (extra?.deliveryAvailable && !cityStore.shippingMethod) {
      labels.unshift(deliveryLabel);
    }

    // добавим лейбл - по рецепту
    if (
      extra?.prescription ||
      labels.find((item) => item.code === RECIPE_LABEL_CODE)
    ) {
      labels.unshift(recipeLabel);
    }

    return labels;
  });

  const routeFromLink = computed(() =>
    typeof product.link === 'string'
      ? routerPathContext({
          cityPrefix: cityStore.cityPrefix,
        }).productId(product.link)
      : product.link,
  );

  return {
    reactiveChips,
    routeFromLink,
  };
}
