export interface IframeMessage {
  isIframe: boolean;
  type: string;
  redirectUrl?: string;
}

export interface User {
  id?: string;
  phone?: string;
  firstName?: null | string;
  lastName?: null | string;
  barcode?: null | string;
  middleName?: null | string;
  email?: null | string;
  birthDate?: null | string;
  gender?: null | string;
  newsAgreement?: null | string;
  createdAt?: string;
  updatedAt?: string;
  canChangeBirthDate?: boolean;
  country?: string;
  bs?: string;
  cardLevel?: string;
}

export enum ICommunicationMethods {
  EMAIL = 'EMAIL',
  SMS = 'SMS',
}

export interface Agreements {
  receiveNewsAndPromotions?: boolean;
  programRules?: boolean;
  preferredMethodCommunications: ICommunicationMethods[];
  ereceipt?: boolean;
}

export type Resolve<T> = (value: T | PromiseLike<T>) => void;

export interface ILoyaltyCard {
  phone: string;
  barcode: string;
  number: string;
  ereceipt: boolean;
  cardLevel: string;
  cardInfo: {
    barcode: string;
    bonuses: {
      balance: number;
    };
    cardInfo: {
      title: {
        text: string;
      };
      levelUp: {
        from: number;
        to: number;
        toNextLevel: number;
      };
    };
    importantProduct: null | IImportantProduct;
    expirationDates: IExpirationDate[];
  };
}

export interface IImportantProduct {
  productId: string;
  dateFrom: string;
  dateTo: string;
}

export interface IExpirationDate {
  amount: number;
  expirationDate: string;
}

export interface ILoyaltyCardHistory {
  phone: string;
  barcode: string;
  ereceipt: boolean;
  operations: {
    items: ILoyaltyCardOperation[];
    pageable: {
      pageNumber: number;
      pageSize: number;
      totalPages: number;
    };
  };
}

export interface ILoyaltyCardOperation {
  descriptionHTML: string;
  date: string;
  bonuses: number;
}
