import { ChangeStatusRequestStatusEnum } from '@/api/generated/product';
import { translate } from '@/utils/i18n';

export type SelectValue = string | number | boolean | null

export type FormSelectMultiValue = Array<SelectValue>

// значение которое передается v-model:value
export type FormSelectValue = SelectValue | FormSelectMultiValue | null

// эмитим событие @select и передаем этот тип данных (весь объект option)
export type FormSelectOptionType = FormSelectOption | Array<FormSelectOption> | null

export interface FormSelectOption {
  label: string
  value: SelectValue
  textColor?: string // пример --color-accent-yellow
  bgColor?: string // пример --color-accent-yellow
  borderColor?: string // пример --color-accent-yellow
  icon?: string
}

export enum FormSelectEvent {
  updateValue = 'update:value',
  change = 'change',
  blur = 'blur',
  select = 'select'
}

type ProductStatusesType = {
  [k: string]: {
    label: string,
    value: ChangeStatusRequestStatusEnum,
    textColor: string,
    bgColor: string,
    borderColor: string,
    icon: string,
    descriptionConfirm?: string,
  }
}

export const ProductStatuses: ProductStatusesType = {
  NEW: {
    label: 'Новый',
    value: ChangeStatusRequestStatusEnum.New,
    textColor: '--color-primary-blue',
    bgColor: '--color-disabled',
    borderColor: '--color-secondary-blue-1',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.abstract-product-item.newDescription'),
  },
  CHECKING: {
    label: 'Проверка',
    value: ChangeStatusRequestStatusEnum.Checking,
    textColor: '--color-accent-yellow',
    bgColor: '--color-secondary-yellow-1',
    borderColor: '--color-secondary-yellow-2',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.abstract-product-item.checkingDescription'),
  },
  DISCONTINUED_DELETED: {
    label: 'Снято с продаж',
    value: ChangeStatusRequestStatusEnum.DiscontinuedDeleted,
    textColor: '--color-black',
    bgColor: '--color-secondary-gray-1',
    borderColor: '--secondary-gray-5',
    icon: 'x-circle',
    descriptionConfirm: translate('page.abstract-product-item.discontinuedDeletedDescription'),
  },
  DEACTIVATED: {
    label: 'Деактивировано',
    value: ChangeStatusRequestStatusEnum.Deactivated,
    textColor: '--color-primary-black',
    bgColor: '--color-secondary-gray-2',
    borderColor: '--secondary-gray-5',
    icon: 'ban',
    descriptionConfirm: translate('page.abstract-product-item.deactivatedDescription'),
  },
  APPROVED: {
    label: 'Утверждено',
    value: ChangeStatusRequestStatusEnum.Approved,
    textColor: '--color-secondary-green',
    bgColor: '--color-secondary-green-1',
    borderColor: '--color-secondary-green-2',
    icon: 'check-circle',
    descriptionConfirm: translate('page.abstract-product-item.approvedDescription'),
  },
  NOT_APPROVED: {
    label: 'Не утверждено',
    value: ChangeStatusRequestStatusEnum.NotApproved,
    textColor: '--color-secondary-red',
    bgColor: '--colorr-secondary-red-1',
    borderColor: '--color-secondary-red-2',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.abstract-product-item.notApprovedDescription'),
  },
  UPDATED: {
    label: 'Обновлено',
    value: ChangeStatusRequestStatusEnum.Updated,
    textColor: '--color-accent-purple',
    bgColor: '--color-secondary-purple-1',
    borderColor: '--color-secondary-purple-2',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.abstract-product-item.updatedDescription'),
  },
};

export const AbstractProductStatuses: ProductStatusesType = {
  NEW: {
    label: 'Новый',
    value: ChangeStatusRequestStatusEnum.New,
    textColor: '--color-primary-blue',
    bgColor: '--color-disabled',
    borderColor: '--color-secondary-blue-1',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.catalog-products-add.newDescription'),
  },
  CHECKING: {
    label: 'Проверка',
    value: ChangeStatusRequestStatusEnum.Checking,
    textColor: '--color-accent-yellow',
    bgColor: '--color-secondary-yellow-1',
    borderColor: '--color-secondary-yellow-2',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.catalog-products-add.checkingDescription'),
  },
  DISCONTINUED_DELETED: {
    label: 'Деактивировано',
    value: ChangeStatusRequestStatusEnum.DiscontinuedDeleted,
    textColor: '--color-black',
    bgColor: '--color-secondary-gray-1',
    borderColor: '--secondary-gray-5',
    icon: 'x-circle',
    descriptionConfirm: translate('page.catalog-products-add.discontinuedDeletedDescription'),
  },
  APPROVED: {
    label: 'Утверждено',
    value: ChangeStatusRequestStatusEnum.Approved,
    textColor: '--color-secondary-green',
    bgColor: '--color-secondary-green-1',
    borderColor: '--color-secondary-green-2',
    icon: 'check-circle',
    descriptionConfirm: translate('page.catalog-products-add.approvedDescription'),
  },
  NOT_APPROVED: {
    label: 'Не утверждено',
    value: ChangeStatusRequestStatusEnum.NotApproved,
    textColor: '--color-secondary-red',
    bgColor: '--colorr-secondary-red-1',
    borderColor: '--color-secondary-red-2',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.catalog-products-add.notApprovedDescription'),
  },
  UPDATED: {
    label: 'Обновлено',
    value: ChangeStatusRequestStatusEnum.Updated,
    textColor: '--color-accent-purple',
    bgColor: '--color-secondary-purple-1',
    borderColor: '--color-secondary-purple-2',
    icon: 'plus-circle',
    descriptionConfirm: translate('page.catalog-products-add.updatedDescription'),
  },
};
