import { IconName } from '@/shared/ui/icon';
import { DeliveryType } from '@/entities/checkout';

export interface CheckoutSwitcherOption {
  text: string;
  value: DeliveryType;
  icon: IconName;
  disabled: boolean;
}

export enum CheckoutSwitcherEvents {
  updateValue = 'update:modelValue',
  preSelectWarning = 'pre-select-warning',
}
