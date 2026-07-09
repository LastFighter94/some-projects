import type {
  IconParam,
  ImageUrl,
  Params,
  PriceExtra,
  DictObj,
} from '~/entities/commonTypes.ts';

export type CityObj = {
  id: number;
  name: string;
  address: string;
  inn: string;
  ogrn: string;
  kpp: string;
  phone: string;
  email: string;
  workingHours: string;
  signer?: string;
  whatsapp: string;
  instagram: string;
  telegram: string;
  website: string;
  oferta: string;
  privacy: string;
  faq: string;
  credentials: string;
  map: string;
};

export type Company = DictObj & { logo: string };

type Category = DictObj & { image: string };

export const DELIVERY_TYPE = {
  PICKUP: 'pickup',
  DELIVERY: 'delivery',
} as const;

export type DeliveryType = (typeof DELIVERY_TYPE)[keyof typeof DELIVERY_TYPE];

export type PickupOffice = {
  id: number;
  name: string;
  address: string;
  workingHours: string;
  metro: string;
  metroColor: string;
  description: string;
};

export type Org = {
  name: string;
  address: string;
  inn: string;
  ogrn: string;
  phone: string;
  pickup_offices: PickupOffice[];
  email: string;
  workingHours: string;
  oferta: string; // todo на бэке бы подправить - а то очевидно что опечатка
  privacy: string;
  chat: string;
};

type RejectReason = {
  id: number;
  rejectText: string;
};

type CategoryRejectReason = {
  categoryId: number;
  rejectReasonId: number;
};

export type Price = {
  id: number;
  period: number;
  week: number;
  month: number;
  // todo - опечатка - два f в слове tariff
  weekTarif: boolean;
  monthTarif: boolean;
  dayTarif: boolean;
  requiredPeriod: number;
  price: number;
  promotionalPrice: boolean;
  deposit: number;
  downPayment: number;
  insurance: boolean;
  insurancePrice: number;
  delivery: boolean;
  deliveryPrice: number;
  description: string;
  extras: PriceExtra[];
};

type Tag = {
  id: number;
  name: string;
  color: string;
  textColor: string;
  sortOrder: number;
};

export type Gadget = {
  id: number;
  name: string;
  model: string;
  subscript: string;
  categoyID: number; // todo на бэке бы подправить - а то очевидно что опечатка
  images: ImageUrl[];
  extras: any[];
  prices: Price[];
  parameters: Params;
  manual: string | null;
  icon_parameters: IconParam[];
  tags: Tag[];
  label: string;
  description: string;
};

export type CatalogDictResponse = {
  actEquipments: DictObj[];
  countries: DictObj[];
  cities: CityObj[];
  branch: DictObj[];
  companies: Company[];
  gadgets: Gadget[];
  category: Category[];
  org: Org;
  rejectReasons: RejectReason[];
  commonRejectReasons: number[];
  categoryRejectReasons: CategoryRejectReason[];
};

export type CountryDictResponse = {
  countries: DictObj[];
};

export type CityDictResponse = {
  cities: DictObj[];
};

export type CompanyDictResponse = {
  companies: Company[];
};

export type TextInfoResponse = {
  doc: {
    clientType: number;
    title: string;
    body: string;
  };
};
