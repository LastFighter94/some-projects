export type BonusRechargePayload = {
  promo: string;
};

export type BonusRechargeResponse = {
  description: string;
  bonus: number;
};

export type BonusSubscription = {
  ID: number;
  bonus: number;
};
