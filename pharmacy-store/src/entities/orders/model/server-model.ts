import {
  IOrder,
  ISearchedOrder,
  OrderStatusCode,
} from '@/entities/orders/model/our-model';
import { PaymentOnline, PaymentOnlineResponse } from '@/entities/orders/model';

export interface OrderInterfaceApi {
  paymentOnline: (data: PaymentOnline) => Promise<PaymentOnlineResponse | null>;
  getOrder: (number: string) => Promise<OrderResponseData>;
  getSearchedOrders: (
    payload: SearchedOrdersRequestData,
  ) => Promise<SearchedOrdersResponseData>;
  getCancelOrderReason: () => Promise<ICancelReason[]>;
  deleteOrderById: (
    id: string,
    payload: DeleteOrderRequestData,
  ) => Promise<void>;
  extendStoragePeriodById: (id: string) => Promise<void>;
}

export type OrderResponseData = IOrder | null;
export type SearchedOrdersResponseData = ISearchedOrdersResponseData | null;

export interface SearchedOrdersRequestData {
  page?: number;
  size?: number;
  sort?: string;
  desc?: boolean;
  filters: {
    status: OrderStatusCode[];
  } | null;
}

export interface DeleteOrderRequestData {
  code: string;
  userInput: string;
}

export interface ISearchedOrdersResponseData {
  items: ISearchedOrder[];
  total: number;
}

export interface ICancelReason {
  name: string;
  code: string;
}
