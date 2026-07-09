import {
  GetUserInfoRes,
  MindboxError,
  MindboxEventParam,
  MindboxIds,
  MindboxOrderData,
  MindboxProductItem,
  MindboxWebsiteIds,
  UserData,
} from '@/shared/services/model.ts';
import { THEME } from '@/shared/lib/theme';
import { useUserStore } from '@/entities/user';
import {
  CheckoutReceivingMethod,
  ServerCheckoutOrder,
} from '@/entities/checkout';

export function useMindbox() {
  const userStore = useUserStore();

  // Авторизация в ЛК
  function emitLogin() {
    const ids: MindboxIds = formUserId();

    emitEvent({
      operation: 'Website.AuthorizeCustomer',
      data: {
        ids,
      },
    });
  }

  // Пользователь перешел в Appstore / Google Play
  function movedToAppstoreGooglePlay() {
    emitEvent({
      operation: 'Website.MovedToAppstoreGooglePlay',
      data: {
        customerAction: {},
      },
    });
  }

  // Регистрация в ЛК
  function registrationCustomer() {
    const ids: MindboxIds = formUserId();

    emitEvent({
      operation: 'Website.RegisterCustomer',
      data: {
        customer: {
          ids,
          email: userStore.data?.email,
          mobilePhone: userStore.data?.phone,
          birthDate: userStore.data?.birthDate,
          sex: userStore.data?.gender,
          lastName: userStore.data?.lastName,
          firstName: userStore.data?.firstName,
          middleName: userStore.data?.middleName,
          subscriptions: [
            {
              brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
              pointOfContact: 'Email',
              isSubscribed: 'false',
            },
            {
              brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
              pointOfContact: 'SMS',
              isSubscribed: 'false',
            },
          ],
        },
      },
    });
  }

  function subscribeEmail(email: string) {
    emitEvent({
      operation: 'Website.RegisterCustomer',
      data: {
        customer: {
          email,
          subscriptions: [
            {
              brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
              pointOfContact: 'Email',
              isSubscribed: 'true',
            },
            {
              brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
              pointOfContact: 'SMS',
              isSubscribed: 'false',
            },
          ],
        },
      },
    });
  }

  async function fetchUserInfo(phone: string) {
    const url = '/mindbox-fetch-user/';
    let hasUser = false;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify({
          customer: {
            mobilePhone: phone,
          },
        }),
      });
      if (!response.ok) {
        // eslint-disable-next-line
        console.error(response.status);
      } else {
        const json = await response.json();

        if (json.status && json.userInfo) {
          hasUser = true;
        }
      }
    } catch (error: any) {
      // eslint-disable-next-line
      console.error(error.message);
    }

    return hasUser;
  }

  // Отправить изменение данных о пользователе
  async function editCustomer(userData: UserData) {
    const ids: MindboxIds = formUserId();

    const emitEdit = async (mindboxId: number) => {
      const url = '/mindbox-emit-update-user/';
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'content-type': 'application/json; charset=utf-8',
          },
          body: JSON.stringify({
            customer: {
              ids: {
                mindboxId,
              },
              email: userData.email,
              mobilePhone: userData.phone,
              birthDate: userData.birthDate,
              sex: userData.gender,
              lastName: userData.lastName,
              firstName: userData.firstName,
              middleName: userData.middleName,
              subscriptions: [
                {
                  brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
                  pointOfContact: 'Email',
                  isSubscribed: userData.comfortCommunicateMail
                    ? 'true'
                    : 'false',
                },
                {
                  brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
                  pointOfContact: 'SMS',
                  isSubscribed: userData.comfortCommunicateSms
                    ? 'true'
                    : 'false',
                },
              ],
            },
          }),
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

    const { mindbox } = window;
    mindbox('sync', {
      operation: 'Website.GetUserInfo',
      data: {
        customer: {
          ids,
        },
      },
      onSuccess: (data: GetUserInfoRes) => {
        // eslint-disable-next-line
        console.log('success get mindboxId', data.customer?.ids.mindboxId);

        if (data.customer?.ids.mindboxId) {
          emitEdit(data.customer?.ids.mindboxId);
        }
      },
      onError: (error: MindboxError) => {
        log('mindbox error', error);
      },
    });
  }

  // Отписать от всех каналов
  async function unsubscribeAllChannels() {
    if (!userStore.data?.id) {
      // eslint-disable-next-line
      console.error('Mindbox unsubscribeAllChannels');
      return;
    }

    const customer = {
      email: userStore.data?.email,
      mobilePhone: userStore.data?.phone,
    };

    const url = '/mindbox-unsubscribe-user/';
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify({
          customer,
        }),
      });
      if (!response.ok) {
        // eslint-disable-next-line
        console.error(response.status);
      }
    } catch (error: any) {
      // eslint-disable-next-line
      console.error(error.message);
    }
  }

  // Подписаться на отсутствующий товар
  async function outOfStock(product1cCode: string, email: string) {
    let ids = {};

    if (userStore.data?.id) {
      ids = formUserId();
    }

    const data = {
      customer: {
        email,
        ids,
        subscriptions: [
          {
            brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
            pointOfContact: 'Email',
          },
        ],
      },
      addProductToList: {
        product: {
          ids: formWebSiteIds(product1cCode),
        },
      },
    };

    const { mindbox } = window;
    mindbox('sync', {
      operation: is366Theme()
        ? 'Website366.OutOfStock'
        : 'WebsiteGorzdrav.OutOfStock',
      data,
      onSuccess: () => {
        // eslint-disable-next-line
        console.log('success OutOfStock');
      },
      onError: (error: MindboxError) => {
        log('mindbox error', error);
      },
    });
  }

  // Просмотр продукта
  function viewProduct(product1cCode: string, price?: number) {
    const ids = formWebSiteIds(product1cCode);

    emitEvent({
      operation: 'Website.ViewProduct',
      data: {
        viewProduct: {
          product: {
            ids,
          },
        },
      },
    });

    if (price) {
      emitEvent({
        operation: is366Theme()
          ? 'Website366.Add.ViewProductList'
          : 'WebsiteGorzdrav.Add.ViewProductList',
        data: {
          addProductToList: {
            product: {
              ids,
            },
            pricePerItem: price,
          },
        },
      });
    }
  }

  // Просмотр категории
  function viewCategory(categoryId: string) {
    const ids = formWebSiteIds(categoryId);

    emitEvent({
      operation: 'Website.ViewCategory',
      data: {
        viewProductCategory: {
          productCategory: {
            ids,
          },
        },
      },
    });
  }

  // Установка списка корзины
  function setCart(productList: Array<MindboxProductItem>) {
    const list = productList.map((item) => ({
      product: {
        ids: formWebSiteIds(item.product1cCode),
      },
      count: item.count,
      pricePerItem: item.pricePerItem,
      priceOfLine: item.pricePerItem,
    }));

    emitEvent({
      operation: is366Theme()
        ? 'Website366.SetCart'
        : 'WebsiteGorzdrav.SetCart',
      data: {
        productList: list,
      },
    });
  }

  // Установка списка “Избранное”
  function setWishList(productList: Array<MindboxProductItem>) {
    const list = productList.map((item) => ({
      product: {
        ids: formWebSiteIds(item.product1cCode),
      },
      count: item.count,
      pricePerItem: item.pricePerItem,
      priceOfLine: item.pricePerItem,
    }));

    emitEvent({
      operation: is366Theme()
        ? 'Website366.SetWishList'
        : 'WebsiteGorzdrav.SetWishList',
      data: {
        productList: list,
      },
    });
  }

  // Просмотр аптеки
  function viewProductPharmacies(pharmacyCode: string) {
    emitEvent({
      operation: 'Website.ViewProductPharmacies',
      data: {
        viewProduct: {
          product: {
            ids: formIds(pharmacyCode),
          },
        },
      },
    });
  }

  // Добавление аптеки в список Любимых аптек
  function addFavoritePharmacies(pharmacyCode: string) {
    emitEvent({
      operation: is366Theme()
        ? 'Website366.Add.PharmaciesList'
        : 'WebsiteGorzdrav.Add.PharmaciesList',
      data: {
        addProductToList: {
          product: {
            ids: formWebSiteIds(pharmacyCode),
          },
        },
      },
    });
  }

  // Удаление аптеки из списка Любимых аптек
  function removeFavoritePharmacies(pharmacyCode: string) {
    emitEvent({
      operation: is366Theme()
        ? 'Website366.Del.PharmaciesList'
        : 'WebsiteGorzdrav.Del.PharmaciesList',
      data: {
        removeProductFromList: {
          product: {
            ids: formWebSiteIds(pharmacyCode),
          },
        },
      },
    });
  }

  // Оформление заказа авторизованным клиентом
  async function createOrder(orders?: ServerCheckoutOrder[]) {
    const emitOrders = (
      orderIndex: number,
      finnalyResolve: (value: boolean) => void,
    ) => {
      const order = (orders || [])[orderIndex];

      if (!order) {
        finnalyResolve(true);
        return;
      }

      const ids = {};

      if (is366Theme()) {
        // @ts-ignore
        ids.externalSystemApteka366Website = order.number;
      } else {
        // @ts-ignore
        ids.gorzdravWebsiteID = order.number;
      }

      const detailed = order.details.find((detail) => detail.actual);

      const productLines: MindboxOrderData['order']['lines'] = [];

      if (detailed) {
        let lineNumber = 1;

        productLines.push(
          ...detailed.items.map((product) => ({
            basePricePerItem: product.price,
            quantity: product.quantity,
            discountedPricePerLine: product.price * product.quantity,
            // eslint-disable-next-line no-plusplus
            lineNumber: lineNumber++,
            discounts: [],
            product: {
              ids: formWebSiteIds(product.product.code || product.product.id),
            },
          })),
        );
      }

      const data: Partial<MindboxOrderData> = {
        order: {
          ids,
          deliveryCost: order.deliveryDetails?.price,
          customFields: {
            deliveryType: order.receivingMethod,
            frompharmacy: !!order.storeId,
            orderPromo: order.couponCode,
          },
          totalPrice: detailed ? detailed.total : 0,
          payments: [
            {
              type:
                order.receivingMethod === CheckoutReceivingMethod.PICKUP
                  ? 'cash'
                  : 'card',
              amount: detailed ? detailed.total : 0,
            },
          ],
          lines: productLines,
        },
      };

      if (order.couponCode && data.order && detailed) {
        const discount = detailed.items.reduce((acc, item) => {
          acc += item.promoDiscount;
          return acc;
        }, 0);

        data.order.discounts = [
          {
            type: 'promoCode',
            promoCode: {
              ids: {
                code: order.couponCode,
              },
            },
            amount: discount,
          },
        ];
      }

      if (userStore.data?.id) {
        data.customer = {
          ids: formUserId(),
          mobilePhone: userStore.data.phone,
          email: userStore.data.email || '',
          birthDate: userStore.data.birthDate || '',
          sex: userStore.data.gender || '',
          lastName: userStore.data.lastName || '',
          firstName: userStore.data.firstName || '',
          subscriptions: [
            {
              brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
              pointOfContact: 'Email',
              isSubscribed: 'true',
            },
            {
              brand: is366Theme() ? 'Apteka36' : 'gorzdrav',
              pointOfContact: 'SMS',
              isSubscribed: 'true',
            },
          ],
        };

        if (data.order) {
          data.order.email = userStore.data.email || '';
          data.order.mobilePhone = userStore.data.phone;
        }
      }

      const { mindbox } = window;

      console.log('mindbox data', data);

      mindbox('sync', {
        operation: 'Website.CreateAuthorizedOrder',
        data,
        onSuccess: () => {
          // eslint-disable-next-line
          console.log('success CreateAuthorizedOrder');
          emitOrders(orderIndex + 1, finnalyResolve);
        },
        onError: (error: MindboxError) => {
          log('mindbox error', error);
          emitOrders(orderIndex + 1, finnalyResolve);
        },
      });
    };

    // eslint-disable-next-line consistent-return,no-async-promise-executor
    return new Promise(async (resolve) => {
      if (!orders) {
        resolve(false);
        return;
      }

      if (!orders.length) {
        resolve(false);
        return;
      }

      const { mindbox } = window;

      if (!mindbox) {
        resolve(false);
        return;
      }

      // если нет этого пользователя в майндбоксе - создадим его
      if (userStore.data?.phone) {
        const hasUser = await fetchUserInfo(userStore.data?.phone);

        if (!hasUser) {
          registrationCustomer();
        }
      }

      emitOrders(0, resolve);
    });
  }

  function formWebSiteIds(
    id: MindboxWebsiteIds['apteka366Website'],
  ): MindboxWebsiteIds {
    const ids: MindboxWebsiteIds = {};

    if (is366Theme() && id) {
      ids.apteka366Website = id;
    } else if (id) {
      ids.gorzdravWebSite = id;
    }

    return ids;
  }

  function formIds(id: MindboxIds['apteka366WebSiteId']): MindboxIds {
    const ids: MindboxIds = {};

    if (is366Theme() && id) {
      ids.apteka366WebSiteId = id;
    } else if (id) {
      ids.gorzdravExternalWebSiteID = id;
    }

    return ids;
  }

  function formUserId(): MindboxIds {
    const phone = (String(userStore.data?.phone) || '')
      .replace(/\D/g, '')
      .substring(1, 11);

    return formIds(phone);
  }

  function is366Theme() {
    return import.meta.env.VITE_THEME === THEME.THIRTY_SIX_SIX;
  }

  function log(...message: any[]) {
    // eslint-disable-next-line
    console.log(message);
  }

  function emitEvent(params: MindboxEventParam, repeatCount = 0) {
    if (process.server) {
      return;
    }

    const { mindbox } = window;
    // возможно не загрузился еще скрипт - подождем
    if (!mindbox) {
      if (repeatCount <= 10) {
        setTimeout(() => {
          emitEvent(params, repeatCount + 1);
        }, 1200);
      }
      return;
    }

    mindbox('async', {
      ...params,
      onSuccess: () => {
        log('mindbox emitEvent success', params);
      },
      onError: (error: MindboxError) => {
        log('mindbox emitEvent error', error);
      },
    });
  }

  return {
    emitLogin,
    editCustomer,
    movedToAppstoreGooglePlay,
    registrationCustomer,
    unsubscribeAllChannels,
    viewProduct,
    viewCategory,
    setCart,
    setWishList,
    viewProductPharmacies,
    addFavoritePharmacies,
    removeFavoritePharmacies,
    outOfStock,
    createOrder,
    subscribeEmail,
    fetchUserInfo,
  };
}
