// import {BaseAttributeDtoTypeEnum} from '@/api/generated/product';

export enum TypeFormsEvents {
  updateValue = 'update:value'
}

export enum TypeFormsValues {
  string = 'STRING',
  date = 'DATE',
  range = 'RANGE',
  boolean = 'BOOLEAN',
  list = 'LIST',
  dictionary = 'DICTIONARY',
  html = 'HTML',
  compound = 'compound',
  number = 'NUMBER',
}

export const typeOptions = [
  {
    label: 'Строковый атрибут',
    value: TypeFormsValues.string,
  },
  {
    label: 'Логическое значение',
    value: TypeFormsValues.boolean,
  },
  {
    label: 'Множественный атрибут',
    value: TypeFormsValues.list,
  },
  {
    label: 'Выбор значения из справочника',
    value: TypeFormsValues.dictionary,
  },
  {
    label: 'Атрибут с возможностью добавления html-вёрстки',
    value: TypeFormsValues.html,
  },
  {
    label: 'Атрибут с возможностью указания 2-х числовых значений',
    value: TypeFormsValues.range,
  },
  {
    label: 'Атрибут с возможностью указания даты без времени',
    value: TypeFormsValues.date,
  },
  {
    label: 'Числовой атрибут',
    value: TypeFormsValues.number,
  },
  // {
  //   label: 'Составной атрибут',
  //   value: TypeFormsValues.compound,
  // },
];
