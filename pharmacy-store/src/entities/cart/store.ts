import { computed, onMounted, reactive, ref } from 'vue';
import { defineStore } from 'pinia';
import { useRuntimeConfig } from 'nuxt/app';
import { CartItemDto, CartItemRequest, PreCartDto } from './model';
import cartApi from './api.ts';
import emitter from '@/utils/globalEventEmitter';
import { useMindbox } from '@/shared/services/mindbox.ts';
import { MindboxProductItem } from '@/shared/services/model.ts';
import { gtmEvent, GtmEventForCart } from '@/features/analytics/gtm';
import { useCheckoutStore } from '@/entities/checkout/store';
import { OrderItemType } from '../checkout/index.ts';
import { ApiError } from '@/app/api/model.ts';
import { productApi } from '../product/index.ts';
import { THEME } from '@/shared/lib/theme';

interface CartIsLoading {
  globally: boolean;
  id: string | null;
}

interface UseButtonsData {
  id: string;
  min?: number;
  max?: number;
  dataForAnalytics?: any;
  itemType: OrderItemType;
}

const initialState: PreCartDto = {
  id: '3444',
  items: [],
  sessionId: 'initial-session',
  totalPrice: 0,
  userId: null,
};

export const useCartStore = defineStore('cart', () => {
  const cart = ref<PreCartDto | null>(null);
  const mindbox = useMindbox();
  const checkoutStore = useCheckoutStore();
  const {
    public: { theme },
  } = useRuntimeConfig();
  const isLoading = reactive<CartIsLoading>({
    globally: false,
    id: null,
  });
  const totalQuantity = computed<number>(() =>
    (cart.value?.items || []).reduce((acc, item) => acc + item.quantity, 0),
  );

  onMounted(() => {
    fetchCart();
  });

  async function fetchCart() {
    try {
      isLoading.globally = true;

      const data = await cartApi.getPreCart();

      if (!data) {
        cart.value = initialState;
      } else {
        cart.value = data;
      }

      if (cart.value?.items.length) {
        emitCartState();
      }
    } finally {
      isLoading.globally = false;
    }
  }

  async function updateProduct(
    data: CartItemRequest,
    dataForAnalytics?: GtmEventForCart | null,
  ) {
    try {
      isLoading.id = data.id;
      const success = await cartApi.updateProduct(data);

      if (!success) return;

      const serverCart = await cartApi.getPreCart();
      const currentServerCardItem = serverCart?.items.find(
        (item) => item.id === data.id,
      );
      const currentItem = cart.value?.items.find((item) => item.id === data.id);

      const formattedData: CartItemDto = {
        price: currentServerCardItem?.price!,
        ...data,
      };

      if (currentItem) {
        currentItem.quantity += data.quantity;
      } else if (data.quantity >= 1 && cart.value) {
        cart.value.items.push(formattedData);
      }

      sendGtmEventForCart(formattedData, dataForAnalytics);
      emitCartState();
      checkoutStore.fetchInitialState();
    } catch (error) {
      await errorHandler(error, data);

      throw error;
    } finally {
      isLoading.id = null;
    }
  }

  function removeProduct(id: string) {
    cartApi.removeProductFromCart(id).then((success) => {
      if (!success) return;

      const index = (cart.value?.items || []).findIndex(
        (item) => item.id === id,
      );

      if (index > -1) {
        cart.value?.items.splice(index, 1);
      }

      emitCartState();
    });
  }

  async function errorHandler(e: any, payload: CartItemRequest) {
    const error = e as ApiError;
    const { type: inputItemType } = payload;

    const code = error.response?.data.error?.code;

    if (code === 'CART_ITEM_INTERSECTION_ERROR_CODE') {
      const getTypeText = (type: OrderItemType) =>
        type === OrderItemType.BUNDLE ? 'набора' : 'товара';

      let inputItem;

      if (inputItemType === OrderItemType.BUNDLE) {
        inputItem = await productApi.getBundleById(payload.id, theme as THEME);
      } else {
        inputItem = await productApi.getById(payload.id, theme as THEME);
      }

      const addedItem = error.response?.data.error?.details[0];

      const inputItemTypeText = getTypeText(inputItemType);
      const inputItemName = inputItem?.title;
      const addedItemTypeText = getTypeText(addedItem.type);
      const addedItemName = addedItem.name;

      const text = `Добавление ${inputItemTypeText} <b>${inputItemName}</b> невозможно, т.к. в корзине уже лежит ${addedItemTypeText.substring(0, addedItemTypeText.length - 1)} <b>${addedItemName}</b>`;

      emitter.emit('showNotification', text);
    }
  }

  function getQuantity(id: string, defaultValue = 0): number {
    return (
      cart.value?.items.find((item) => item.id === id)?.quantity || defaultValue
    );
  }

  function sendGtmEventForCart(
    data: CartItemDto,
    dataForAnalytics?: GtmEventForCart | null,
  ) {
    if (dataForAnalytics) {
      if (data.quantity === 1) {
        gtmEvent.addToCart({ ...data, ...dataForAnalytics });
      } else if (data.quantity === -1) {
        gtmEvent.deleteFromCart({ ...data, ...dataForAnalytics });
      }
    }
  }

  function emitCartState() {
    const items: Array<MindboxProductItem> = (cart.value?.items || []).map(
      (item) => ({
        product1cCode: item.id,
        count: item.quantity,
        pricePerItem: String(item.price?.price),
      }),
    );

    mindbox.setCart(items);
  }

  function getLoadStatus(id: string): boolean {
    return isLoading.globally || isLoading.id === id;
  }

  function useButtons({
    id,
    min = 0,
    max = 100,
    dataForAnalytics = null,
    itemType = OrderItemType.PRODUCT,
  }: UseButtonsData) {
    const itemPayload = {
      id,
      type: itemType,
    };
    const count = computed<number>(() => getQuantity(id, min));
    const isLoading = computed<boolean>(() => getLoadStatus(id));

    return {
      count,
      isLoading,
      add: async (itemType?: OrderItemType) => {
        if (!isLoading.value && count.value < max) {
          await updateProduct(
            {
              ...itemPayload,
              type: itemType || OrderItemType.PRODUCT,
              quantity: 1,
            },
            dataForAnalytics,
          );

          emitter.emit('showBuyNotification');
        }
      },
      remove: () => {
        if (!isLoading.value && count.value > min) {
          updateProduct(
            {
              ...itemPayload,
              quantity: -1,
            },
            dataForAnalytics,
          );
        }
      },
      async addByParams(
        itemPayload: CartItemRequest,
        dataForAnalytics?: GtmEventForCart | null,
      ) {
        if (!isLoading.value && count.value < max) {
          await updateProduct(itemPayload, dataForAnalytics);
          emitter.emit('showBuyNotification');
        }
      },
      removeByParams: (
        itemPayload: CartItemRequest,
        dataForAnalytics?: GtmEventForCart | null,
      ) => {
        if (!isLoading.value && count.value > min) {
          updateProduct(
            {
              ...itemPayload,
              quantity: -1,
            },
            dataForAnalytics,
          );
        }
      },
    };
  }

  return {
    cart,
    totalQuantity,
    isLoading,

    fetchCart,
    updateProduct,
    removeProduct,
    getQuantity,
    getLoadStatus,
    useButtons,
    errorHandler,
  };
});
