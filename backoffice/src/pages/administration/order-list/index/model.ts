import { LocaleDto } from '@/api/generated/auth';

export interface FilterState {
  number: string;
  cartId: string;
  customerFio: string;
  customerPhone: string;
  warehouseId: string[];
  clientPlatform: never[];
  locale: LocaleDto[];
  status: never[];
  type: never[];
  oneClick: undefined | boolean;
  cancelReasonCode: never[];
  paymentStatus: never[];
  region: never[];
  createdAt: {
    from: string;
    to: string;
  };
  price: {
    from: string;
    to: string;
  };
}

export const filterEmptyState: FilterState = {
  number: '',
  cartId: '',
  customerFio: '',
  customerPhone: '',
  warehouseId: [],
  clientPlatform: [],
  locale: [],
  status: [],
  type: [],
  oneClick: undefined,
  region: [],
  paymentStatus: [],
  cancelReasonCode: [],
  createdAt: {
    from: '',
    to: '',
  },
  price: {
    from: '',
    to: '',
  },
};

export function getFilterState(defaultState: Partial<FilterState>): FilterState {
  return ({
    ...filterEmptyState,
    ...defaultState,
  });
}
