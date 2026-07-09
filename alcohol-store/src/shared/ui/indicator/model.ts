export interface IIndicatorProps {
  modelValue: number;
  step?: number;
  disabled?: boolean;
  isPercentage?: boolean;
}

export interface IIndicatorEmits {
  (e: 'update:modelValue', value: number): void;
}
