import { defineStore } from 'pinia';
import { computed, inject, reactive, ref } from 'vue';
import {
  CheckoutCouponError,
  CheckoutCouponResult,
  CheckoutDeliveryForm,
  CheckoutDeliveryTimeSlots,
  CheckoutDropDownListTimeSlot,
  CheckoutDropDownListTimeSlotOption,
  CheckoutPaymentMethod,
  CheckoutPharmacyWithProducts,
  CheckoutProduct,
  CheckoutSendOrderResponseFn,
  CheckoutShippingGroup,
  CheckoutState,
  DeliveryType,
  MapPharmaciesResponse,
  OrderItemType,
  Payments,
  SavedAddresses,
  ServerCheckoutDeliveryCoordinates,
  ServerCheckoutDeliveryInfo,
  ServerCheckoutOrder,
} from '@/entities/checkout/model';
import { CheckoutInterfaceApi } from '@/entities/checkout/interface-api';
import { CheckoutDeliverOptions } from '@/entities/checkout/fixtures/formSelectionOptions';
import { CartItemDto, CartItemRequest, useCartStore } from '@/entities/cart';
import { IconName } from '@/shared/ui/icon';
import { formPharmaciesWithProducts } from '@/entities/checkout/helpers/form-pharmacies-with-products';
import {
  convertTimeSlotsToDropdown,
  getTimeslotLabel,
} from '@/entities/checkout/helpers/convert-time-slots';
import { routerPath } from '@/router';
import { userApi, useUserStore } from '../user';
import { GetPaymentCardsData, IframeMessage } from '@/entities/user/model';
import {
  GtmEventForCart,
  GtmTypesSectionNames,
  gtmEvent,
} from '@/features/analytics/gtm';
import { useMindbox } from '@/shared/services/mindbox';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model';
import { useCityStore } from '@/entities/city';
import { useLocalStorage, useSessionStorage } from '@/shared/lib/browser';
import {
  KEY_OF_ACCESS_TOKEN,
  KEY_OF_ADMIN_ACCESS_TOKEN,
  KEY_OF_ASM_ACCESS_TOKEN,
} from '@/shared/config';
import { sendPostMessage } from '@/shared/lib/post-message.ts';

export const useCheckoutStore = defineStore('checkout', () => {
  const checkoutApi = inject('checkoutApi') as CheckoutInterfaceApi;
  const cartStore = useCartStore();
  const mindbox = useMindbox();
  const userStore = useUserStore();
  const cityStore = useCityStore();

  const checkoutPharmacies = ref<MapPharmaciesResponse>({
    storehouses: [],
    stores: [],
  });

  const state = ref<CheckoutState>({
    id: '',
    sessionId: '',
    shippingGroups: [],
    paymentsType: {} as Payments,
    pickupPoint: null as CheckoutState['pickupPoint'],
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
    flexPromoInfo: {
      success: false,
      programId: '',
      totalDiscount: 0,
      appliedPromoCode: '',
      couponError: CheckoutCouponError.EMPTY,
    },
    shippingMethod: 'UNKNOWN',
  });

  const isPreSelection = ref(false); // Есть ли предвыбрранная аптека или адрес
  const isPreSelectionForcedDecline = ref(false); // Отказ от предвыбора
  const deliveryType = ref<DeliveryType>('pickup');
  const signInModal = ref(false);
  const hasErrorBeforeMakeOrder = ref(false);
  const hasErrorMakeOrder = ref(false);
  const savedAddressOnMobile = ref(false);
  const paymentCards = ref<GetPaymentCardsData>();
  const invoiceId = ref<string | undefined>(undefined);
  const deliveryForm = reactive<CheckoutDeliveryForm>({
    address: '',
    house: '',
    entrance: '',
    floor: '',
    home: '',
    comment: '',
  });
  const deliveryCoordinates = reactive<ServerCheckoutDeliveryCoordinates>({
    address: '',
    latitude: 0,
    longitude: 0,
  });
  const selectedDeliveryDate = ref<string | null>(null);
  const selectedDeliveryTime = ref<number | null>(null);
  const deliveryTimeSlots = ref<CheckoutDeliveryTimeSlots>({
    dropDownList: {
      date: [],
      time: {},
    },
    timeSlotsFromServer: [],
  });

  const isEmptyBasket = computed(() => {
    const countItems = state.value.shippingGroups.reduce((acc, group) => {
      if (group?.items.length) {
        acc += group.items.length;
      }

      return acc;
    }, 0);

    return countItems <= 0;
  });

  const externalIds = computed(() => {
    return state.value.shippingGroups.reduce(
      (acc: string[], id: CheckoutShippingGroup) => {
        if (id?.items.length) {
          id.items?.map((item: CheckoutProduct) => {
            if (item.extId) {
              acc.push(item.extId);
            }
            return acc;
          });
        }
        return acc;
      },
      [],
    );
  });

  // соберем объект товаров и кол-ва
  const productIdsQuantity = computed(() => {
    const groups = state.value.shippingGroups || [];
    const productId2Count: { [key: string]: number } = {};
    const productId2CountResult: { [key: string]: number } = {};

    groups.forEach((group) => {
      (group.items || []).forEach((item) => {
        if (productId2Count[item.id]) {
          productId2Count[item.id] += Number(item.quantity);
        } else {
          productId2Count[item.id] = Number(item.quantity);
        }
      });
    });

    const keys = Object.keys(productId2Count).sort((a, b) =>
      a.localeCompare(b),
    );

    keys.forEach((productId) => {
      productId2CountResult[productId] = productId2Count[productId];
    });

    return productId2CountResult;
  });

  // массив товаров
  const productIds = computed(() => {
    const groups = state.value.shippingGroups || [];
    const res: { [key: string]: boolean } = {};

    groups.forEach((group) => {
      (group.items || []).forEach((item) => {
        if (item.type === OrderItemType.PRODUCT) {
          res[item.id] = true;
        }
      });
    });

    return Object.keys(res);
  });

  // массив бандлов
  const bundleIds = computed(() => {
    const groups = state.value.shippingGroups || [];
    const res: { [key: string]: boolean } = {};

    groups.forEach((group) => {
      (group.items || []).forEach((item) => {
        if (item.type === OrderItemType.BUNDLE) {
          res[item.id] = true;
        }
      });
    });

    return Object.keys(res);
  });

  const productsCount = computed(() => {
    return Object.values(productIdsQuantity.value || {}).reduce((acc, cnt) => {
      acc += cnt;
      return acc;
    }, 0);
  });

  // соберем аптеки с товарами и шиппинг группами
  function pharmaciesWithProducts(): Array<CheckoutPharmacyWithProducts> {
    return formPharmaciesWithProducts(
      checkoutPharmacies.value,
      productIdsQuantity.value,
      getItemById,
    );
  }

  async function fetchInitialState() {
    const serverState = await checkoutApi.getInitialState();
    state.value = { ...serverState };

    const payment = state.value.paymentsType || {};

    if (!Object.keys(payment).length) {
      state.value.paymentsType = {
        paymentType: 'Наличными или картой',
        paymentTime: 'При получении',
        icon: IconName.BOX,
      };
    }

    // deliveryType
    if (state.value.deliveryInfo?.address && !hasOnlyRecipeProducts()) {
      deliveryType.value = 'delivery';
    }

    // заполним доставку - если пришла с сервера а на клиенте не заполнено
    if (state.value.deliveryInfo?.address && !deliveryForm.address) {
      await setNewAddress(
        state.value.deliveryInfo?.address || '',
        state.value.deliveryInfo?.entrance || '',
        state.value.deliveryInfo?.floor || '',
        state.value.deliveryInfo?.apartment || '',
        state.value.deliveryInfo?.comment || '',
        state.value.deliveryInfo?.latitude || '',
        state.value.deliveryInfo?.longitude || '',
      );
    }
  }

  async function setNewAddress(
    address: string,
    entrance: string,
    floor: string,
    apartment: string,
    comment: string,
    latitude: number | string,
    longitude: number | string,
  ) {
    deliveryForm.address = address || '';
    deliveryForm.entrance = entrance || '';
    deliveryForm.floor = floor || '';
    deliveryForm.home = apartment || '';
    deliveryForm.house = '99';
    deliveryForm.comment = comment || '';

    deliveryCoordinates.address = address || '';
    deliveryCoordinates.latitude = Number(latitude);
    deliveryCoordinates.longitude = Number(longitude);

    deliveryType.value = DeliveryTypeEnum.DELIVERY;

    if (deliveryCoordinates.address && deliveryCoordinates.latitude) {
      await fetchTimeSlots(deliveryCoordinates);

      // запросили тайм слоты - сделаем выбор этого тайм слота и сохраним его
      let selectedDate: CheckoutDropDownListTimeSlotOption | null = null;
      let selectedTime: CheckoutDropDownListTimeSlot | null = null;

      const dateOptions = deliveryTimeSlots.value.dropDownList.date || [];
      const timeOptions = deliveryTimeSlots.value.dropDownList.time || {};

      // тут на беке после того как мы запросили тайм слоты - чистится выбор на сервере
      // поэтому выбираем еще раз - если получится - если нет - не выбираем
      if (state.value.deliveryInfo?.timeslot && dateOptions.length) {
        const timeslot = state.value.deliveryInfo?.timeslot;
        const { dateLabel, timeLabel } = getTimeslotLabel(
          timeslot?.start || '',
          timeslot?.end || '',
        );

        // ищем дату
        selectedDate = dateOptions.find((d) => d.label === dateLabel) || null;

        // ищем время
        if (selectedDate && timeOptions[selectedDate.value]) {
          selectedTime =
            timeOptions[selectedDate.value].find(
              (t) => t.label === timeLabel,
            ) || null;
        }

        // не смогли найти время - выбираем первое время доставки
        if (selectedDate && !selectedTime && timeOptions[selectedDate.value]) {
          selectedTime = timeOptions[selectedDate.value][0] || null;
        }

        // на сервере нет выбранного тайм слота поэтому выберем первый
      } else if (dateOptions.length) {
        selectedDate = dateOptions[0] || null;

        if (selectedDate) {
          selectedTime = timeOptions[selectedDate.value][0] || null;
        }
      }

      // сохраним выбор тайм слота
      if (selectedDate && selectedTime) {
        selectedDeliveryDate.value = selectedDate.value;
        selectedDeliveryTime.value = selectedTime.value;

        await saveDeliveryInfo({
          address: deliveryCoordinates.address,
          entrance: deliveryForm.entrance,
          floor: deliveryForm.floor,
          apartment: deliveryForm.home,
          latitude: deliveryCoordinates.latitude,
          longitude: deliveryCoordinates.longitude,
          comment: deliveryForm.comment,
          timeslot:
            deliveryTimeSlots.value.timeSlotsFromServer[
              selectedDeliveryTime.value
            ],
        });

        await fetchPaymentCards();

        savedAddressOnMobile.value = true;

        // не нашли это время (видимо таймслоты уже обновились - удалим)
      } else if (
        state.value.deliveryInfo &&
        state.value.deliveryInfo.timeslot
      ) {
        // @ts-ignore
        delete state.value.deliveryInfo.timeslot;
      }
    }
  }

  async function clearBasket() {
    state.value.isLoading = true;
    await checkoutApi.clearCart();

    clearLocalVariables();

    await fetchInitialState();
    await cartStore.fetchCart();
    state.value.isLoading = false;
  }

  function clearLocalVariables() {
    deliveryType.value = 'pickup';
    hasErrorBeforeMakeOrder.value = false;
    hasErrorMakeOrder.value = false;
    invoiceId.value = undefined;
    Object.assign(deliveryForm, {
      address: '',
      house: '',
      entrance: '',
      floor: '',
      home: '',
      comment: '',
    });
    Object.assign(deliveryCoordinates, {
      address: '',
      latitude: 0,
      longitude: 0,
    });
    selectedDeliveryDate.value = null;
    selectedDeliveryTime.value = null;
    deliveryTimeSlots.value = {
      dropDownList: {
        date: [],
        time: {},
      },
      timeSlotsFromServer: [],
    };
  }

  async function refreshStore() {
    await fetchInitialState();
    await cartStore.fetchCart();
  }

  async function fetchMapPharmacies(): Promise<MapPharmaciesResponse> {
    checkoutPharmacies.value = await checkoutApi.getMapPharmacies({
      productIds: productIds.value,
      bundleIds: bundleIds.value,
      emptyStock: true,
    });

    return checkoutPharmacies.value;
  }

  async function fetchDeliverOptions(): Promise<CheckoutDeliverOptions> {
    return checkoutApi.getDeliverOptions();
  }

  async function fetchPaymentCards(): Promise<void> {
    const legalEntityId = state.value.deliveryInfo?.timeslot
      ?.storeInn as unknown as string;

    // если мы не под АСМ модулем - тогда не нужно запрашивать карты
    if (legalEntityId && !userStore.isAsmRole && userStore.isAuthorized) {
      paymentCards.value = await userApi.getPaymentCards(legalEntityId);
    }
  }

  async function changeCount(
    id: string,
    quantity: number,
    positionInList?: number,
    type: OrderItemType = OrderItemType.PRODUCT,
  ) {
    const item = getItemById(id);

    if (!item) {
      return;
    }

    const data: CartItemRequest = {
      id,
      quantity,
      type,
    };

    const gtmData = {
      ...data,
      price: item.price,
    };

    const dataForAnalytics: GtmEventForCart = {
      manufacturer: '',
      couponCode: state.value.couponCode,
      productExtId: item.extId,
      productName: item.name,
      discount: item.price.priceNoDiscount
        ? item.price.priceNoDiscount - item.price.price
        : 0,
      sectionName: GtmTypesSectionNames.CHECKOUT,
      positionInSection: positionInList || 0,
    };

    if (quantity === 1) {
      gtmEvent.addToCart({ ...gtmData, ...dataForAnalytics });
    } else if (quantity === -1) {
      gtmEvent.deleteFromCart({ ...gtmData, ...dataForAnalytics });
    }

    state.value.isLoading = true;
    await checkoutApi.updateProduct(data);
    await fetchInitialState();
    await cartStore.fetchCart();
    state.value.isLoading = false;
  }

  async function changeDeliveryType(delivery: DeliveryType) {
    deliveryType.value = delivery;
    hasErrorBeforeMakeOrder.value = false;
    hasErrorMakeOrder.value = false;

    if (delivery === 'delivery') {
      selectDelivery();
    }

    if (delivery === 'pickup') {
      clearTimeSlots();

      if (state.value.pickupPoint?.locationId) {
        state.value.isLoading = true;
        await selectPharmacy(state.value.pickupPoint?.locationId);
        state.value.isLoading = false;
        // сбросим корзину на неопределено
      } else {
        state.value.isLoading = true;
        await checkoutApi.unknownPharmacy();
        await fetchInitialState();
        state.value.isLoading = false;
      }
    }
  }

  function changeSignInModal(value: boolean) {
    signInModal.value = value;
  }

  function checkIsRecipe(): boolean {
    const groups = state.value.shippingGroups || [];

    return groups.some((group) =>
      group?.items.some((p) => p.prescription === true),
    );
  }

  function hasOnlyRecipeProducts(): boolean {
    const groups = state.value.shippingGroups || [];

    return groups.every((group) =>
      group?.items.every((p) => p.prescription === true),
    );
  }

  async function selectPharmacy(storeId: string) {
    await checkoutApi.selectPharmacy({
      storeId,
      pickupType: 'pickup',
    });
    deliveryType.value = DeliveryTypeEnum.PICKUP;
    await fetchInitialState();
  }

  async function selectDelivery() {
    state.value.isLoading = true;
    await checkoutApi.selectDelivery();
    await fetchInitialState();
    state.value.isLoading = false;
  }

  async function fetchTimeSlots(
    data: ServerCheckoutDeliveryCoordinates,
  ): Promise<CheckoutDeliveryTimeSlots | null> {
    if (
      isPreSelection.value &&
      !isPreSelectionForcedDecline.value &&
      cityStore.storeId
    ) {
      data.storeId = cityStore.storeId;
    }

    const timeSlots = await checkoutApi.getTimeSlots(data);

    const res = timeSlots ? convertTimeSlotsToDropdown(timeSlots) : timeSlots;

    if (res) {
      deliveryTimeSlots.value = res;
    }

    return res;
  }

  async function savePromoCoupon(couponCode: string | null) {
    state.value.isLoading = true;
    state.value.couponResult = CheckoutCouponResult.EMPTY;
    await checkoutApi.savePromoCoupon(couponCode);
    await fetchInitialState();
    state.value.isLoading = false;
  }

  async function spendBonuses(spendBonuses: boolean) {
    state.value.isLoading = true;
    const res = await checkoutApi.spendBonuses(spendBonuses);
    await fetchInitialState();
    state.value.isLoading = false;

    return res;
  }

  async function sendPayment(
    order: ServerCheckoutOrder,
    allOrders: ServerCheckoutOrder[],
  ) {
    const legalEntityId = state.value.deliveryInfo?.timeslot
      .storeInn as unknown as number;

    const paymentSum = allOrders.reduce((acc, ord) => {
      const act = ord.details.find((dt) => dt.actual);
      acc += act ? act.total : 0;

      return acc;
    }, 0);

    const res = await checkoutApi.sendPayment({
      paymentSum: paymentSum || state.value.totals.totalPrice,
      currency: 'RUB',
      isHold: true,
      orderNumber: order.number,
      callBackUrl:
        window.location.origin + routerPath.thanksForOrderOnlyString(order.id),
      isPaymentMethodSave: true,
      legalEntityId,
      invoiceId: invoiceId.value ?? undefined,
    });

    let isRedirected = false;

    if (res && res.confirmationUrl) {
      // window.open(res.confirmationUrl, '_self');

      // если мы под АСМ модулем работаем - тогда url прокинем выше
      if (userStore.isAsmRole) {
        console.log('userStore.isAsmRole', userStore.isAsmRole);

        const message: IframeMessage = {
          isIframe: true,
          type: 'RedirectToPayment',
          redirectUrl: res.confirmationUrl,
        };

        sendPostMessage(message);
      } else {
        window.location.href = res.confirmationUrl;
        isRedirected = true;
      }
    }

    return isRedirected;
  }

  async function makeOrder() {
    hasErrorBeforeMakeOrder.value = !validationBeforeCheckout();
    let orders = null;

    if (!hasErrorBeforeMakeOrder.value) {
      hasErrorMakeOrder.value = false;
      state.value.isLoading = true;

      // если включена глалка и нет бонусов - выключим галку
      const score = state.value.bonuses?.maxBonusDiscount || 0;
      if (state.value.bonuses?.spendBonuses && !score) {
        await checkoutApi.spendBonuses(false);
      }

      const res = await checkoutApi.sendOrder(
        deliveryType.value === 'delivery'
          ? CheckoutPaymentMethod.ONLINE
          : CheckoutPaymentMethod.UPON_RECEIPT,
      );
      hasErrorMakeOrder.value = !res.data;

      // не создался зака- пишем ошибку
      if (hasErrorMakeOrder.value) {
        state.value.isLoading = false;
        return null;
      }

      let currentOrder = null;

      if (res?.data?.orders.length) {
        currentOrder = res?.data?.orders[0];
      }

      orders = res?.data?.orders || [];

      sendOrdersToServerLogs(orders, res.config);
      gtmEvent.purchase(orders);
      await mindbox.createOrder(orders);

      if (
        deliveryType.value === 'delivery' &&
        currentOrder &&
        currentOrder.id
      ) {
        // пытаемся кинут на платеж если нет - просто уйдем на спасибо
        const isRedirected = await sendPayment(
          currentOrder,
          orders as ServerCheckoutOrder[],
        );

        // не дадим ответ чтоб на спасибо не ушло
        if (isRedirected) {
          return [];
        }
      }

      state.value.isLoading = false;
    }

    return orders || [];
  }

  function sendOrdersToServerLogs(
    orders?: ServerCheckoutOrder[],
    config?: CheckoutSendOrderResponseFn['config'],
  ) {
    const list = orders || [];

    const asmAccess = useSessionStorage<string>(KEY_OF_ASM_ACCESS_TOKEN, '');
    const access = useLocalStorage<string>(KEY_OF_ACCESS_TOKEN, '');
    const adminAccess = useSessionStorage<string>(
      KEY_OF_ADMIN_ACCESS_TOKEN,
      '',
    );
    const phone = userStore.data?.phone || '';

    const sendXHR = async (data: Record<string, any>) => {
      const url = '/event-logs/';

      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: new Headers({
            'content-type': 'application/json; charset=utf-8',
            accept: 'application/json',
          }),
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          // eslint-disable-next-line
          console.error(response.status);
        }
      } catch (error: any) {
        // eslint-disable-next-line
        console.error(error.message);
      }
    };

    list.forEach((order) => {
      const orderData = {
        orderId: order.id,
        orderNumber: order.number,
        isAsmRole: userStore.isAsmRole,
        accessToken: asmAccess.value || access.value,
        asmAccessToken: adminAccess.value || '',
        clientPhone: phone,
        reqHeaders: JSON.stringify(config?.headers || {}),
      };

      sendXHR(orderData);
    });
  }

  function validationBeforeCheckout(): boolean {
    return deliveryType.value === 'delivery'
      ? !!(deliveryForm.address && deliveryForm.house)
      : !!state.value.pickupPoint;
  }

  async function saveDeliveryInfo(
    data: ServerCheckoutDeliveryInfo,
  ): Promise<boolean> {
    state.value.isLoading = true;
    const res = await checkoutApi.saveDeliveryInfo(data);
    await fetchInitialState();
    state.value.isLoading = false;

    return res;
  }

  function chooseSavedAddress(val: SavedAddresses) {
    state.value.savedAddresses?.forEach((el) => {
      el.isChosen = el.id === val.id;
    });
  }

  function deleteSavedAddress(val: SavedAddresses) {
    const index = state.value.savedAddresses?.findIndex(
      (item) => Number(item.id) === Number(val.id),
    );
    if (index !== -1 && index !== undefined) {
      state.value.savedAddresses?.splice(index, 1);
    }
  }

  function getItemById(id: string): CheckoutProduct | null {
    const groups = state.value.shippingGroups || [];
    let product: CheckoutProduct | null = null;
    let quantity = 0;

    groups.forEach((shippingGroup) => {
      if (shippingGroup && shippingGroup.items.length) {
        const data = shippingGroup.items.find((item) => item.id === id);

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

  function clearTimeSlots() {
    selectedDeliveryDate.value = null;
    selectedDeliveryTime.value = null;
    deliveryTimeSlots.value.dropDownList.date = [];
    deliveryTimeSlots.value.timeSlotsFromServer = [];

    // тут на беке после того как мы запросили тайм слоты - чистится выбор на сервере
    // поэтому чистим на клиенте так же
    if (state.value.deliveryInfo?.timeslot) {
      // @ts-ignore
      delete state.value.deliveryInfo.timeslot;
    }
  }

  function savedAddressOnMobileVersion(val: boolean) {
    savedAddressOnMobile.value = val;
  }

  function changeIsPreSelection(value: boolean) {
    isPreSelection.value = value;
  }

  return {
    deliveryType,
    state,
    isEmptyBasket,
    signInModal,
    productIdsQuantity,
    productsCount,
    hasErrorBeforeMakeOrder,
    hasErrorMakeOrder,
    deliveryForm,
    deliveryCoordinates,
    deliveryTimeSlots,
    paymentCards,
    invoiceId,
    selectedDeliveryDate,
    selectedDeliveryTime,
    savedAddressOnMobile,
    isPreSelection,
    isPreSelectionForcedDecline,
    externalIds,
    bundleIds,
    productIds,

    pharmaciesWithProducts,
    fetchInitialState,
    changeCount,
    clearBasket,
    refreshStore,
    changeDeliveryType,
    changeSignInModal,
    checkIsRecipe,
    fetchMapPharmacies,
    selectPharmacy,
    chooseSavedAddress,
    deleteSavedAddress,
    fetchDeliverOptions,
    getItemById,
    selectDelivery,
    fetchTimeSlots,
    saveDeliveryInfo,
    savePromoCoupon,
    makeOrder,
    spendBonuses,
    fetchPaymentCards,
    hasOnlyRecipeProducts,
    clearTimeSlots,
    clearLocalVariables,
    savedAddressOnMobileVersion,
    changeIsPreSelection,
    setNewAddress,
  };
});
