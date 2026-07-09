import { Ref } from 'vue';

export type SelectValue = string | number | boolean;

export type FormSelectMultiValue = Array<SelectValue>;

// значение которое передается v-model:value
export type FormSelectValue = SelectValue | FormSelectMultiValue | null;

// эмитим событие @select и передаем этот тип данных (весь объект option)
export type FormSelectOptionType =
  | FormSelectOption
  | Array<FormSelectOption>
  | null;

export interface FormSelectOption {
  label: string;
  value: SelectValue;
  textColor?: string; // пример --color-accent-yellow
  data?: Record<string, any>;
}

export enum FormSelectEvent {
  updateValue = 'update:value',
  change = 'change',
  blur = 'blur',
  select = 'select',
}

export enum FormSelectSize {
  small = 'small',
  medium = 'medium',
}

export enum FormSelectView {
  primary = 'primary',
  clean = 'clean',
}

export type UseAsyncDictionaryOptions = (
  value: Ref<FormSelectValue>,
  search: Ref<string>,
) => UseAsyncOptionValues;

export interface UseAsyncOptionValues {
  asyncOptions: Ref<Array<FormSelectOption>>;
  isAsyncLoading: Ref<boolean>;
  asyncFetchData: () => Promise<void>;
}
