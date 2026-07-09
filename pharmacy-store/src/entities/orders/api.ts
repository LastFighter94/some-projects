import { axios } from '@/app/api';
import {
  OrderInterfaceApi,
  SearchedOrdersRequestData,
  OrderResponseData,
  SearchedOrdersResponseData,
  ICancelReason,
  DeleteOrderRequestData,
  PaymentOnline,
  PaymentOnlineResponse,
} from '@/entities/orders/model';
import { serverLog } from '@/shared/lib/server-log.ts';

export const orderApi: OrderInterfaceApi = {
  paymentOnline,
  getOrder,
  getSearchedOrders,
  getCancelOrderReason,
  deleteOrderById,
  extendStoragePeriodById,
};

const orderEndpoints = {
  paymentOnline: (data: PaymentOnline) =>
    axios.post<PaymentOnlineResponse | null>(
      '/api/v2/payment/order/writeoff/manual',
      data || {},
    ),
  getOrder: (number: string) =>
    axios.get<OrderResponseData>(`/api/v1/oms-client/orders/${number}`),
  getSearchedOrders: (payload: SearchedOrdersRequestData) =>
    axios.post<SearchedOrdersResponseData>(
      '/api/v1/oms-client/orders/search',
      payload,
    ),
  getCancelOrderReason: () =>
    axios.get<ICancelReason[]>('/api/v1/oms-client/orders/cancel-reason'),
  deleteOrderById: (id: string, payload: DeleteOrderRequestData) =>
    axios.put(`/api/v1/oms-client/orders/${id}/cancel`, payload),
  extendStoragePeriodById: (id: string) =>
    axios.put(`/api/v1/oms-client/orders/${id}/ext-storage-period`),
};

async function paymentOnline(
  payload: PaymentOnline,
): Promise<PaymentOnlineResponse | null> {
  try {
    const { data } = await orderEndpoints.paymentOnline(payload);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getOrder(number: string): Promise<OrderResponseData> {
  let res: OrderResponseData = null;

  try {
    const { data } = await orderEndpoints.getOrder(number);

    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getSearchedOrders(
  payload: SearchedOrdersRequestData,
): Promise<SearchedOrdersResponseData> {
  let res: SearchedOrdersResponseData = null;

  try {
    const { data } = await orderEndpoints.getSearchedOrders(payload);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getCancelOrderReason(): Promise<ICancelReason[]> {
  let res: ICancelReason[] = [];

  try {
    const { data } = await orderEndpoints.getCancelOrderReason();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function deleteOrderById(
  id: string,
  payload: DeleteOrderRequestData,
): Promise<void> {
  try {
    await orderEndpoints.deleteOrderById(id, payload);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}

async function extendStoragePeriodById(id: string): Promise<void> {
  try {
    await orderEndpoints.extendStoragePeriodById(id);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}
