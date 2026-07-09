export type PaymentCreatePayload = {
  subscriptionId?: string;
  type: number;
  city: number;
};

export type PaymentCreateResponse = {
  orderId: string;
  formUrl: string;
  successurl: string;
  failurl: string;
};

export type Card = {
  lastFourDigits?: unknown;
  paymentSystem?: unknown;
  id?: unknown;
  month?: unknown;
  year?: unknown;
  cardID?: string;
  card?: string;
  status?: string;
  expire?: string;
};

export type PaymentCardsResponse = {
  cards: Card[];
  activeCardId: number;
};

export type PaymentCardActivatePayload = {
  subscriptionId?: string;
  clientID?: string;
  cardID: number;
  city?: number;
  type?: number;
};

export type PaymentCardRemovePayload = PaymentCardActivatePayload;

export type PaymentCardBindPayload = {
  // subscriptionId: string;
  // clientId: string;

  type: number;
  city: number;
};

export type PaymentCardGetListResponse = {
  payments: {
    order: string;
    cardID: string;
    status: string;
    paymentdate: string; // dateTime
    amount: number;
    paymenttype: number;
    summary: string;
  }[];
};
