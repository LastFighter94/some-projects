import { apiCall, type ApiResponse, axios } from '@/app/api';
import type {
  PaymentCardActivatePayload,
  PaymentCardBindPayload,
  PaymentCardGetListResponse,
  PaymentCardRemovePayload,
  PaymentCardsResponse,
  PaymentCreatePayload,
  PaymentCreateResponse,
} from '~/entities/payment/model';

export default {
  paymentGetCards,
  paymentCreate,
  paymentCardActivate,
  paymentCardRemove,
  paymentCardBind,
  paymentListGet,
};

const paymentEndpoints = {
  paymentGetCards: () =>
    axios.get<ApiResponse<PaymentCardsResponse>>(`/payment/cards/`), // в проекте нет параметров на запрос - в доке есть
  paymentListGet: () =>
    axios.get<ApiResponse<PaymentCardGetListResponse>>(`/payment/list/`), // в проекте нет параметров на запрос - в доке есть
  paymentCreate: (req: PaymentCreatePayload) =>
    axios.post<ApiResponse<PaymentCreateResponse>>(
      `/payment/payment-create/`,
      req,
    ),
  paymentCardActivate: (req: PaymentCardActivatePayload) =>
    axios.post<ApiResponse<any>>(`/payment/activate-card/`, req),
  paymentCardRemove: (req: PaymentCardRemovePayload) =>
    axios.post<ApiResponse<any>>(`/payment/remove-card/`, req),
  paymentCardBind: (req: PaymentCardBindPayload) =>
    axios.post<ApiResponse<any>>(`/payment/bind-card/`, req),
};

async function paymentGetCards(): Promise<PaymentCardsResponse> {
  return apiCall(() => paymentEndpoints.paymentGetCards());
}

async function paymentListGet(): Promise<PaymentCardGetListResponse> {
  return apiCall(() => paymentEndpoints.paymentListGet());
}

async function paymentCreate(
  req: PaymentCreatePayload,
): Promise<PaymentCreateResponse> {
  return apiCall(() => paymentEndpoints.paymentCreate(req));
}

async function paymentCardActivate(
  req: PaymentCardActivatePayload,
): Promise<any> {
  return apiCall(() => paymentEndpoints.paymentCardActivate(req));
}

async function paymentCardRemove(req: PaymentCardRemovePayload): Promise<any> {
  return apiCall(() => paymentEndpoints.paymentCardRemove(req));
}

async function paymentCardBind(req: PaymentCardBindPayload): Promise<any> {
  return apiCall(() => paymentEndpoints.paymentCardBind(req));
}
