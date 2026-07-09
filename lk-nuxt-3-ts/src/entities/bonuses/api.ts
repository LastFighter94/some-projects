import { type ApiResponse, axios } from '@/app/api';
import { apiCall } from '@/app/api';
import type {
  BonusRechargePayload,
  BonusRechargeResponse,
  BonusSubscription,
} from '~/entities/bonuses/model';

export default {
  bonusRecharge,
  bonusSubscription,
};

const bonusesEndpoints = {
  bonusRecharge: (req: BonusRechargePayload) =>
    axios.post<ApiResponse<BonusRechargeResponse>>(`/bonus/promo/`, req),
  bonusSubscription: (req: BonusSubscription) =>
    axios.post<ApiResponse<any>>(`/bonus/subscription/`, req),
};

async function bonusRecharge(
  req: BonusRechargePayload,
): Promise<BonusRechargeResponse> {
  return apiCall(() => bonusesEndpoints.bonusRecharge(req));
}

async function bonusSubscription(req: BonusSubscription): Promise<any> {
  return apiCall(() => bonusesEndpoints.bonusSubscription(req));
}
