import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { OrderAdminDto } from '@/api/generated/oms';
import { mapByKeys } from '@/helpers/object';
import { formatCurrency } from '@/helpers/currency.ts';

export const useCompositionDataStore = defineStore('order-composition-data', () => {
  const data = ref(initState());

  const activeBasket = computed(() => {
    return data.value.details?.find((item) => item.actual);
  });

  const formmatedBasket = computed(() => {
    const items = activeBasket.value?.items ?? [];
    const activeBasketProductIds = items.map((item) => item.product?.productId);

    const diffItems = data.value.details?.filter((item) => !item.actual).map((item) => item.items).flat() ?? [];
    const deletedItems = diffItems.filter((item) => !activeBasketProductIds.includes(item?.product?.productId));
    const changedItems = diffItems.filter((item) => activeBasketProductIds.includes(item?.product?.productId));

    const formmatedDeletedItems = deletedItems.map((item) => {
      return {
        name: item?.product?.name,
        price: formatCurrency(item?.originalPrice as number),
        count: `${item?.quantity} шт.`,
        discount: formatCurrency(item?.promoDiscount ?? 0),
        total: formatCurrency((item?.quantity as number) * (item?.price as number)),
        image: item?.product?.mainImage,
        isDeleted: true,
      };
    });

    const formmatedActualItems = items.map((item) => {
      const changedItem = changedItems.find((changedItem) => item.product?.productId === changedItem?.product?.productId);

      const oldPrice = changedItem?.originalPrice === item.originalPrice ? null : changedItem?.originalPrice;
      const oldCound = changedItem?.quantity === item.quantity ? null : changedItem?.quantity;
      const oldDiscound = changedItem?.promoDiscount === item.promoDiscount ? null : changedItem?.promoDiscount;
      const oldTotal = ((changedItem?.quantity ?? 0) * (changedItem?.originalPrice ?? 0)) === ((item?.quantity ?? 0) * (item?.originalPrice ?? 0)) ? null : ((changedItem?.quantity ?? 0) * (changedItem?.originalPrice ?? 0));
      const isChanged = Boolean(oldCound || oldDiscound || oldPrice || oldTotal);

      return {
        id: item.product?.productId,
        name: item.product?.name,
        price: formatCurrency(item?.originalPrice as number),
        oldPrice,
        count: `${item.quantity} шт.`,
        oldCound,
        discount: formatCurrency((item.promoDiscount ?? 0) * (item.quantity as number)),
        oldDiscound,
        total: formatCurrency((item.quantity as number) * (item.price as number)),
        oldTotal,
        image: item.product?.mainImage,
        isChanged,
      };
    });

    return [...formmatedActualItems, ...formmatedDeletedItems];
  });

  function setData(order: Partial<OrderAdminDto>) {
    data.value = initState(order);
  }

  return {
    data,

    formmatedBasket,
    activeBasket,

    setData,
  };
});

function initState(data: Partial<OrderAdminDto> = {}): Partial<OrderAdminDto> {
  const source = {
    details: [],
  };

  return mapByKeys(source, data);
}
