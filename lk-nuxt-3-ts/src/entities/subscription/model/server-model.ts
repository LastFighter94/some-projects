import {
  type DictObj,
  type Extra,
  type IconParam,
  type ImageUrl,
  type Params,
  type PriceExtra,
} from '~/entities/commonTypes.ts';

export type Device = {
  name: string;
  model: string;
  subscript: string;
  isElectroBike?: boolean;
  categoryID: number;
  subscriptionType: {
    id: number;
    title: string;
  };
  images: ImageUrl[];
  parameters: Params;
  manual?: null | string | number; // ?
  icon_parameters: IconParam[];
};

type Discount = {
  active: boolean;
  promocode: string;
  description: string;
  amount: number;
};

export type Tarif = {
  period: number;
  week: number;
  weekTarif: boolean;
  monthTarif: boolean;
  requiredPeriod: number;
  price: number;
  insurance: boolean;
  insurancePrice: number;
  delivery: boolean;
  deliveryPrice: number;
  extras: Extra[];
  discount: Discount;
  amount: number;
  total: number;
  requiredUntil: null | string; // ? dateTime
  requiredPayments: number;
};

type FirstPayment = {
  period: number;
  week: number;
  weekTarif: boolean;
  monthTarif: boolean;
  requiredPeriod: number;
  price: number;
  insurance: boolean;
  insurancePrice: number;
  delivery: boolean;
  deliveryPrice: number;
  extras: PriceExtra[];
  deposit: number;
  downPayment: number;
  discount: Discount;
  amount: number;
  total: number;
};

export type GadgetActItem = {
  id: number;
  sn: number;
  model: string;
  assessedValue: number;
  barcode: string;
  stateNumber: string;
  qnt?: any; // todo - не приходит с бэка
};

export type PrintClientInfo = Client & {
  lastName: string;
  firstName: string;
  patronymic: string;
  phone: number;
};

export type Client = {
  crmID: number;
  orgName: string;
  inn: number;
  passport: string;
  registrationAddress: string;
  livingAddress: string;
  citizenship: null | number;
  birthdate: null | string;
  email?: string;
};

export type Act = {
  id: number;
  actType: number;
  oneSided: false;
  docDate: number;
  comment: string;
  damages: string;
  repairs: string;
  deliveryAddress: string;
  delivery: boolean;
  deliveryTime: string | null; // dateTime ?
  deliveryDate: string | null; // dateTime ?
  actEquipments: DictObj[];
  actEquipmentsClient: DictObj[];
  models: any[]; // ?
  payment: number;
  needPayment: boolean;
  items: GadgetActItem[];
  returnItems: GadgetActItem[];
  returnGadgetActItems: GadgetActItem[];
  reason: string;
  deliveryStatus: number;
  signedDate: null;
  signed: false;
  podpislon: string;
  podpislon_id: string;
  clientSignature: string;
  managerSignature: string;
  clientSignedDate: string | null;
  descriptionState: string[];
  location: DictObj[];
  client: Client;
};

type ActType = {
  acts: Act[];
  delivery: any; // todo прописать тип актов delivery
};

export type Subscription = {
  id: number;
  clientID: string;
  nextPaymentDate: null;
  registrationDate: string; // dateTime
  status: number;
  statusText: string;
  category: number;
  gadget: number;
  model: string;
  sn: number;
  amount: number;
  price: number;
  period: number;
  insurance: boolean;
  insurancePrice: number;
  address: string;
  paymentType: number;
  deliveryType: boolean;
  deliveryDate: string | null;
  deliveryPrice: number;
  client: Client;
  city: number;
  type: number;
  promo: boolean;
  startdate?: null | string; // ? string - dateTime
  enddate?: null | string; // ? string - dateTime
  promodesc?: null | string; // ?
  subscriptionStart?: null | string; // ? string - dateTime
  subscriptionEnd?: null | string; // ? string - dateTime
  needPayment: true;
  device: Device;
  promoCode: boolean;
  discountDescription: string;
  returnDate: null | string; // ? string - dateTime
  bonus: number;
  extras: Extra[];
  tarif: Tarif;
  firstPayment: FirstPayment;
  office: number;
  acts: ActType;
};

export type SubscriptionInfoResponse = {
  subscriptions: Subscription[];
};

export type SubscriptionCalculatePayload = {
  category: number;
  gadget: number;
  period: number;
  promo: string;
  insurance: boolean;
  deliveryType: boolean;
  extras: number[];
  priceID: number;
  promoSubscriptionTariffType: number;
};

export type SubscriptionCalculateResponse = {
  category: string;
  gadget: string;
  amount: number;
  period: number;
  deviceAmount: number;
  insurance: boolean;
  insuranceAmount: number;
  deliveryType: string;
  deliveryAmount: number;
  city: number;
  type: number;
  discount: number;
  discountDescription: string;
};

export type SubscriptionSetStatusPayload = {
  subscriptionID: number | string;
  status: number | string;
};

export type SubscriptionCreatePayload = {
  category: number;
  gadget: number;
  amount: number;
  period: number;
  insurance: boolean;
  paymentType: string | number; // ?
  deliveryType: boolean;
  address: string;
  type: number;
  promo: string;
  extras: number[];
  priceID: number;
  office: number;
  promoSubscriptionTariffType: number;
};

export type SubscriptionSignActPayload = {
  id: number;
  signed: number;
  lat: string;
  lon: string;
};
