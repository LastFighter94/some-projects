import { ref, reactive, onMounted, computed } from 'vue';
import { defineStore } from 'pinia';
import {
  type PreCartDto,
  type CartItemRequest,
  CartCouponResult,
} from '~/entities/cart/model/server-model';
import { cartApi } from '~/entities/cart/api';
import {
  OrderItemType,
  type CheckoutProduct,
} from '~/entities/checkout/model/server-model';
import { type CheckoutShippingGroup } from '~/entities/checkout/model/our-model';

interface CartIsLoading {
  globally: boolean;
  id: string | null;
}

const initialState: PreCartDto = {
  id: '3444',
  items: [],
  sessionId: 'initial-session',
  totalPrice: 0,
  userId: null,
};

export const useCartStore = defineStore('cart', () => {
  const state = ref<any>({
    id: '',
    sessionId: '',
    shippingGroups: [],
    paymentsType: {},
    pickupPoint: [],
    savedAddresses: [],

    totals: {
      totalProductsCount: 0,
      totalAmount: 0,
      totalBonuses: 0,
      totalStocks: 0,
      totalPrice: 0,
      totalPriceNoDiscount: 0,
      totalDiscount: 0,
      totalDeliveryCost: 0,
    },
    isLoading: false,
    couponCode: '',
    bonuses: {
      bonusesAccrued: 0,
      bonusesHold: 0,
      bonusesTotal: 0,
      maxBonusDiscount: 0,
      spendBonuses: false,
      precalculatedBonuses: 0,
    },
    shippingMethod: 'UNKNOWN',
  });

  const cart = ref<PreCartDto | null>(null);
  const isLoading = reactive<CartIsLoading>({
    globally: false,
    id: null,
  });
  const shippingGroups = computed(() => state.value.getShippingGroupsData);

  async function fetchCart() {
    try {
      isLoading.globally = true;

      const data = await cartApi.getPreCart();

      if (!data) {
        cart.value = initialState;
      } else {
        cart.value = data;
      }
    } finally {
      isLoading.globally = false;
    }
  }

  async function getShippingGroups() {
    try {
      state.value.getShippingGroupsData =
        (await cartApi.getInitialState()).shippingGroups || [];
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    }
  }

  async function fetchInitialState() {
    const serverState = await cartApi.getInitialState();
    state.value = { ...serverState };
  }

  async function savePromoCoupon(couponCode: string | null) {
    state.value.isLoading = true;
    state.value.couponResult = CartCouponResult.EMPTY;
    await cartApi.savePromoCoupon(couponCode);
    await fetchInitialState();
    state.value.isLoading = false;
  }

  async function updateProduct(data: CartItemRequest) {
    return cartApi.updateProduct(data);
  }

  async function changeCount(
    id: string,
    quantity: number,
    type: OrderItemType = OrderItemType.PRODUCT,
  ) {
    const item = getItemById(id);

    if (!item && quantity < 0) {
      return;
    }

    const data: CartItemRequest = {
      id,
      quantity,
      type,
    };

    state.value.isLoading = true;
    await updateProduct(data);
    await fetchInitialState();
    await fetchCart();
    state.value.isLoading = false;
  }

  function getItemById(id: string): CheckoutProduct | null {
    const groups = state.value.shippingGroups || [];
    let product: CheckoutProduct | null = null;
    let quantity = 0;

    groups.forEach((shippingGroup: CheckoutShippingGroup) => {
      if (shippingGroup && shippingGroup.items.length) {
        const data = shippingGroup.items.find(
          (item: CheckoutProduct) => item.id === id,
        );

        if (data) {
          product = { ...data } as CheckoutProduct;
          quantity += data.quantity || 0;
        }
      }
    });

    if (!product) {
      return null;
    }

    return { ...(product as CheckoutProduct), quantity };
  }

  async function clearBasket() {
    state.value.isLoading = true;
    await cartApi.clearCart();

    await fetchInitialState();
    await fetchCart();
    state.value.isLoading = false;
  }

  const productIdsQuantity = computed(() => {
    const groups = state.value.shippingGroups || [];
    const productIdCount: { [key: string]: number } = {};
    const productIdCountResult: { [key: string]: number } = {};

    groups.forEach((group: any) => {
      (group.items || []).forEach((item: any) => {
        if (productIdCount[item.id]) {
          productIdCount[item.id] += Number(item.quantity);
        } else {
          productIdCount[item.id] = Number(item.quantity);
        }
      });
    });

    const keys = Object.keys(productIdCount).sort((a, b) =>
      a.localeCompare(b),
    );

    keys.forEach((productId) => {
      productIdCountResult[productId] = productIdCount[productId];
    });

    return productIdCountResult;
  });

  const productsCount = computed(() => {
    return Object.values(productIdsQuantity.value || {}).reduce((acc, cnt) => {
      acc += cnt;
      return acc;
    }, 0);
  });

  return {
    state,
    cart,
    isLoading,
    shippingGroups,
    productsCount,
    fetchCart,
    getShippingGroups,
    fetchInitialState,
    savePromoCoupon,
    changeCount,
    clearBasket,
    updateProduct,
    getItemById,
  };
});
