import {
  IReferralCode,
  IReferralFromServer,
  IReferralTier,
} from '@/entities/referral/model/server-model';

export interface ReferralInterfaceApi {
  getReferral: () => Promise<IReferralFromServer | null>;
  getReferralTier: () => Promise<IReferralTier | null>;
  getAllReferralCodes: () => Promise<IReferralCode[]>;
  applyReferralCode: (code: string) => Promise<any>;
}
