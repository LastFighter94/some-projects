export interface Mindbox {
  (action: 'sync' | 'async' | 'create', params?: Record<string, unknown>): void;
  queue: unknown[];
}

export interface MindboxEventParam {
  operation: string;
  data: Record<string, unknown>;
}

export interface MindboxError {
  [key: string]: any;
}

export interface MindboxIds {
  apteka366WebSiteId?: string;
  gorzdravExternalWebSiteID?: string;
}

export interface MindboxWebsiteIds {
  apteka366Website?: string;
  gorzdravWebSite?: string;
}

export interface GetUserInfoRes {
  customer?: {
    ids: {
      apteka366WebSiteId?: string;
      gorzdravExternalWebSiteID?: string;
      mindboxId: number;
    };
  };
}

export interface MindboxProductItem {
  product1cCode: string;
  count: number;
  pricePerItem: string;
}

export interface UserData {
  firstName: string;
  middleName: string;
  lastName: string;
  birthDate: string;
  gender: string;
  phone: string;
  email: string;
  comfortCommunicateMail: boolean;
  comfortCommunicateSms: boolean;
  receiveNewsAndPromotions: boolean;
  programRules: boolean;
  canChangeBirthDate: boolean;
}

export interface MindboxOrderData {
  customer: Partial<{
    mobilePhone: string;
    email: string;
    ids: MindboxIds;
    birthDate: string;
    sex: string;
    lastName: string;
    firstName: string;
    middleName: string;
    subscriptions: [
      {
        brand: 'Apteka36' | 'gorzdrav';
        pointOfContact: 'Email';
        isSubscribed: string;
      },
      {
        brand: 'Apteka36' | 'gorzdrav';
        pointOfContact: 'SMS';
        isSubscribed: string;
      },
    ];
  }>;
  order: Partial<{
    ids: {
      externalSystemApteka366Website?: string;
      gorzdravWebsiteID?: string;
    };
    deliveryCost: any;
    customFields: Partial<{
      bagsInOrder: string;
      deliveryType: string;
      frompharmacy: any;
      macroChannel: string;
      orderForRecommend: string;
      orderPromo: any;
    }>;
    totalPrice: any;
    discounts: Array<any>;
    payments: [
      {
        type: any;
        amount: any;
      },
    ];
    lines: Array<
      Partial<{
        basePricePerItem: any;
        quantity: any;
        quantityType: any;
        discountedPricePerLine: any;
        lineId: any;
        lineNumber: any;
        product: {
          ids: MindboxWebsiteIds;
        };
      }>
    >;
    email: string;
    mobilePhone: string;
  }>;
}
