import { axios } from '@/app/api';
import {
  IReferralCode,
  IReferralCodeType,
  IReferralFromServer,
  IReferralTier,
} from '@/entities/referral/model/server-model';
import { serverLog } from '@/shared/lib/server-log';
import { ReferralInterfaceApi } from '@/entities/referral/interface-api';

export const referralApi: ReferralInterfaceApi = {
  getReferral,
  getReferralTier,
  getAllReferralCodes,
  applyReferralCode,
};

const referralEndpoints = {
  getReferral: () =>
    axios.post<IReferralFromServer>('/api/v1/promo/referral/me/code'),
  getDiscountTier: () =>
    axios.get<IReferralTier>('/api/v1/promo/referral/me/tier'),
  getAllReferralCodes: () =>
    axios.get<IReferralCode[]>('/api/v1/promo/referral/me/codes'),
  applyReferralCode: (code: string) =>
    axios.post<any>(`/api/v1/promo/referral/me/apply/${code}`),
};

async function getReferral(): Promise<IReferralFromServer | null> {
  try {
    const { data } = await referralEndpoints.getReferral();

    return data;
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);
  }
  return null;
}

async function getReferralTier(): Promise<IReferralTier | null> {
  try {
    const { data } = await referralEndpoints.getDiscountTier();

    return data;
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);
  }
  return null;
}

async function getAllReferralCodes(): Promise<IReferralCode[]> {
  try {
    const { data } = await referralEndpoints.getAllReferralCodes();

    return data.filter((item) => item.type === IReferralCodeType.REWARD);
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);
  }
  return [];
}

async function applyReferralCode(code: string): Promise<boolean> {
  try {
    await referralEndpoints.applyReferralCode(code);

    return true;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return false;
  }
}
