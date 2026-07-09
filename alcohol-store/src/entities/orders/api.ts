import { axios } from '@/app/api';

import {
  type OrderClientDto,
  type SearchedOrdersRequestData,
  type SearchedOrdersResponseData,
} from '~/entities/orders/model/server-model';

export const orderEndpoints = {
  getSearchedOrders: (payload: SearchedOrdersRequestData) =>
    axios.post<SearchedOrdersResponseData>(
      '/api/v1/oms-client/orders/search',
      payload,
    ),
  getOrder: (orderId: string) =>
    axios.get<OrderClientDto>(`/api/v1/oms-client/orders/${orderId}`),
};
