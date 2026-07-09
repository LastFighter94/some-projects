export interface IReferralFromServer {
  id: string;
  code: string;
  type: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  active: boolean;
}

export interface IReferralTier {
  currentTier: number;
  discountPercentage: number;
  completedOrders: number;
  nextTier: number;
  nextTierDiscountPercentage: number;
  ordersToNextTier: number;
  tiers: ITier[];
  enrolled: boolean;
  refProgramOver: boolean;
}

export interface ITier {
  threshold: number;
  percentage: number;
}

export enum IReferralCodeType {
  SHARE = 'referral_share',
  REWARD = 'referral_reward',
}

export interface IReferralCode {
  active: boolean;
  code: string;
  createdAt: string;
  expiresAt: string;
  id: string;
  type: IReferralCodeType;
  userId: string;
}
