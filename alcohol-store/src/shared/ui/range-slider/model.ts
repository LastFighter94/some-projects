export interface RangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  modelValueFrom: number;
  modelValueTo: number;
}

export type RangeSliderEmit = {
  (e: 'update:modelValueFrom', value: number): void;
  (e: 'update:modelValueTo', value: number): void;
};
