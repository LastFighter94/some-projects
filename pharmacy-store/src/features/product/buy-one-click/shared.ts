import { navigateTo } from 'nuxt/app';
import { BuyOneClickRequest, productApi } from '@/entities/product';
import { gtmEvent } from '@/features/analytics/gtm';
import { routerPath } from '@/router';
import { useMindbox } from '@/shared/services/mindbox.ts';
import { useLocalStorage } from '@/shared/lib/browser';
import { ONE_CLICK_DATA } from '@/shared/config';

export function createOrderBuyOneClick(
  purchaseRequestData: BuyOneClickRequest,
): Promise<boolean> {
  const mindbox = useMindbox();

  return new Promise((resolve, reject) => {
    if (!purchaseRequestData) {
      resolve(false);
      return;
    }

    productApi
      .buyOneClick(purchaseRequestData)
      .then(async (res) => {
        if (res && res.orders.length) {
          await gtmEvent.purchase(res.orders);
          await mindbox.createOrder(res.orders);
          await navigateTo(
            routerPath.thanksForOrder(res.orders.map((order) => order.id)),
          );

          const oneClickData = useLocalStorage<BuyOneClickRequest | {}>(
            ONE_CLICK_DATA,
            {},
          );

          oneClickData.remove();

          resolve(true);

          setTimeout(() => {
            window.location.reload();
          }, 0);
        } else {
          resolve(false);
        }
      })
      .catch((e) => {
        // eslint-disable-next-line
        console.error(e);
        resolve(false);
      });
  });
}
