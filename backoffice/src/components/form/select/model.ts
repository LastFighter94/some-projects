import { Ref } from 'vue';

export type SelectValue = string | number | boolean | null | Record<string, any>

export type FormSelectMultiValue = Array<SelectValue>

// значение которое передается v-model:value
export type FormSelectValue = SelectValue | FormSelectMultiValue | null | undefined

// эмитим событие @select и передаем этот тип данных (весь объект option)
export type FormSelectOptionType = FormSelectOption | Array<FormSelectOption> | null

export interface FormSelectOption {
  label: string
  value: SelectValue
  textColor?: string // пример --color-accent-yellow
  data?: Record<string, any>
}

export interface DictionaryParams {
  keyValue?:<T>(item: T) => string | object
}

export enum FormSelectSizes {
  small = 'small',
  medium = 'medium',
}

export enum FormSelectEvent {
  updateValue = 'update:value',
  change = 'change',
  blur = 'blur',
  select = 'select'
}

export type UseAsyncDictionaryOptions = (value: Ref<FormSelectValue>, search: Ref<string>, excludeValues: Array<SelectValue>, params?: DictionaryParams) => UseAsyncOptionValues

export interface UseAsyncOptionValues {
  asyncOptions: Ref<Array<FormSelectOption>>
  isAsyncLoading: Ref<boolean>
  asyncFetchData: () => Promise<void>
  setExcludeValues: (excludeValues: Array<SelectValue>) => void
}
