import {
  AttributeValueDto,
  BaseAttributeDto,
  BaseAttributeDtoTypeEnum,
} from '@/api/generated/product';

export enum ProductPhotoSizes {
  xs = 'XS', // 80x80
  xsRetina = 'XS_RETINA', // 160x160
  s = 'S', // 150x150
  sRetina = 'S_RETINA', // 300x300
  m = 'M', // 200x200
  mRetina = 'M_RETINA', // 400x400
  l = 'L', // 350x350
  lRetina = 'L_RETINA', // 700x700
  original = 'ORIGINAL', // тот размер который загрузили
}

// сами атрибуты
export type BooleanAttributeDto = BaseAttributeDto & {
  defaultValue?: boolean
}

// Выбор значения из справочника
export type DictionaryAttributeDto = BaseAttributeDto & {
  dictionaryName?: string
  usedFields?: Array<string>
}

// Строковый атрибут
export type StringAttributeDto = BaseAttributeDto & {
  maxNumberSymbols?: number
}

// Числовой атрибут
export type NumberAttributeDto = BaseAttributeDto & {
  maxNumberSymbols?: number
}

// Html атрибут
export type HtmlAttributeDto = BaseAttributeDto & {
  maxNumberSymbols?: number
}

// Атрибут с возможностью указания значений «От» и «До»
export type RangeAttributeDto = StringAttributeDto;

export type ListAttributeDto = BaseAttributeDto & {
  multiSelect?: boolean
  listValues?: Array<string>
};

export type GetAttributeById200Response = BaseAttributeDto | StringAttributeDto | RangeAttributeDto | DictionaryAttributeDto | BooleanAttributeDto | ListAttributeDto;

export type BaseAttributeDtoType = typeof BaseAttributeDtoTypeEnum[keyof typeof BaseAttributeDtoTypeEnum];

// значения атрибутов
export type BooleanAttributeValueDto = AttributeValueDto & {
  value: boolean
}

export type DictionaryAttributeValueDto = AttributeValueDto & {
  code: string
}

export type RangeAttributeValueDto = AttributeValueDto & {
  from: string
  to: string
}

export type StringAttributeValueDto = AttributeValueDto & {
  value: string
}

export type DateAttributeValueDto = AttributeValueDto & {
  value: string
}

export type NumberAttributeValueDto = AttributeValueDto & {
  value: number
}

export type HtmlAttributeValueDto = StringAttributeValueDto;

export type ListAttributeValueDto = AttributeValueDto & {
  value: Array<string>
}

export type ProductCreateRequestAttributeValuesInner = AttributeValueDto | BooleanAttributeValueDto | DictionaryAttributeValueDto | RangeAttributeValueDto | StringAttributeValueDto;
