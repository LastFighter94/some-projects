import { apiCall, type ApiResponse, axios } from '@/app/api';
import type {
  SubscriptionCalculatePayload,
  SubscriptionCalculateResponse,
  SubscriptionCreatePayload,
  SubscriptionInfoResponse,
  SubscriptionSetStatusPayload,
  SubscriptionSignActPayload,
} from '~/entities/subscription/model';

export default {
  getSubscriptionInfo,
  calculateSubscriptionPrice,
  setStatusSubscription,
  createSubscription,
  signAct,
};

type GetSubscriptionInfoParams = {
  type?: number;
  first?: number;
};

const subscriptionEndpoints = {
  getSubscriptionInfo: (params?: GetSubscriptionInfoParams) =>
    axios.get<ApiResponse<SubscriptionInfoResponse>>(`/subscription/info/`, {
      params,
    }),
  calculateSubscriptionPrice: (req: SubscriptionCalculatePayload) =>
    axios.post<ApiResponse<SubscriptionCalculateResponse>>(
      `/subscription/calculate/`,
      req,
    ),
  setStatusSubscription: (req: SubscriptionSetStatusPayload) =>
    axios.post<ApiResponse<SubscriptionInfoResponse>>(
      `/subscription/setstatus/`,
      req,
    ),
  createSubscription: (req: SubscriptionCreatePayload) =>
    axios.post<ApiResponse<SubscriptionInfoResponse>>(
      `/subscription/create/`,
      req,
    ),
  signSubscriptionAct: (req: SubscriptionSignActPayload) =>
    axios.post<any>(`/subscription/signact`, req),
};

async function getSubscriptionInfo(
  params?: GetSubscriptionInfoParams,
): Promise<ApiResponse<SubscriptionInfoResponse>> {
  return apiCall(() => subscriptionEndpoints.getSubscriptionInfo(params));
}

async function calculateSubscriptionPrice(
  req: SubscriptionCalculatePayload,
): Promise<ApiResponse<SubscriptionCalculateResponse>> {
  return apiCall(() => subscriptionEndpoints.calculateSubscriptionPrice(req));
}

async function setStatusSubscription(
  req: SubscriptionSetStatusPayload,
): Promise<ApiResponse<SubscriptionInfoResponse>> {
  return apiCall(() => subscriptionEndpoints.setStatusSubscription(req));
}

async function createSubscription(
  req: SubscriptionCreatePayload,
): Promise<ApiResponse<SubscriptionInfoResponse>> {
  return apiCall(() => subscriptionEndpoints.createSubscription(req));
}

async function signAct(req: SubscriptionSignActPayload): Promise<any> {
  return apiCall(() => subscriptionEndpoints.signSubscriptionAct(req));
}
