import { ChangeStatusRequestStatusEnum, FullAttributeGroupDto } from '@/api/generated/product';
import { MainAttribute } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { ProductStatuses } from '@/pages/catalog/shared/status-select/model';

export type ProductPages = {
  [k: string]: any
}

export type CategoryAttribute = Omit<FullAttributeGroupDto, 'attributes'> & {
  attributes: Array<MainAttribute>
}

export function getProductStatuses(status: ChangeStatusRequestStatusEnum) {
  // можно обновлять товар всегда кроме ChangeStatusRequestStatusEnum.Checking
  switch (status) {
    case ChangeStatusRequestStatusEnum.New:
      return [
        ProductStatuses.NEW,
        ProductStatuses.CHECKING,
        ProductStatuses.DISCONTINUED_DELETED,
        ProductStatuses.DEACTIVATED,
      ];
    case ChangeStatusRequestStatusEnum.Checking:
      return [
        ProductStatuses.CHECKING,
        ProductStatuses.APPROVED,
        ProductStatuses.NOT_APPROVED,
        ProductStatuses.DISCONTINUED_DELETED,
        ProductStatuses.DEACTIVATED,
      ];
    case ChangeStatusRequestStatusEnum.Approved:
      return [
        ProductStatuses.APPROVED,
        ProductStatuses.UPDATED,
        ProductStatuses.DISCONTINUED_DELETED,
        ProductStatuses.DEACTIVATED,
      ];
    case ChangeStatusRequestStatusEnum.NotApproved:
      return [
        ProductStatuses.NOT_APPROVED,
        ProductStatuses.CHECKING,
        ProductStatuses.DISCONTINUED_DELETED,
        ProductStatuses.DEACTIVATED,
      ];
    case ChangeStatusRequestStatusEnum.Updated:
      return [
        ProductStatuses.UPDATED,
        ProductStatuses.CHECKING,
        ProductStatuses.DISCONTINUED_DELETED,
        ProductStatuses.DEACTIVATED,
      ];

    case ChangeStatusRequestStatusEnum.DiscontinuedDeleted:
      return [
        ProductStatuses.DISCONTINUED_DELETED,
        ProductStatuses.CHECKING,
        ProductStatuses.APPROVED,
        ProductStatuses.DEACTIVATED,
      ];

    case ChangeStatusRequestStatusEnum.Deactivated:
      return [
        ProductStatuses.DEACTIVATED,
        ProductStatuses.CHECKING,
      ];

    default:
      return [];
  }
}
