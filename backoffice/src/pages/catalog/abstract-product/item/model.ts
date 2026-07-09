import { AbstractProductStatuses } from '@/pages/catalog/shared/status-select/model';
import { ChangeStatusRequestStatusEnum } from '@/api/generated/product';

export function getProductStatuses(status: ChangeStatusRequestStatusEnum) {
  // можно обновлять товар всегда кроме ChangeStatusRequestStatusEnum.Checking
  switch (status) {
    case ChangeStatusRequestStatusEnum.New:
      return [
        AbstractProductStatuses.NEW,
        AbstractProductStatuses.APPROVED,
        AbstractProductStatuses.DISCONTINUED_DELETED,
      ];
    // case ChangeStatusRequestStatusEnum.Checking:
    //   return [
    //     AbstractProductStatuses.CHECKING,
    //     AbstractProductStatuses.APPROVED,
    //     AbstractProductStatuses.NOT_APPROVED,
    //     AbstractProductStatuses.DISCONTINUED_DELETED,
    //   ];
    case ChangeStatusRequestStatusEnum.Approved:
      return [
        AbstractProductStatuses.APPROVED,
        AbstractProductStatuses.UPDATED,
        AbstractProductStatuses.DISCONTINUED_DELETED,
      ];
    // case ChangeStatusRequestStatusEnum.NotApproved:
    //   return [
    //     AbstractProductStatuses.NOT_APPROVED,
    //     AbstractProductStatuses.CHECKING,
    //     AbstractProductStatuses.DISCONTINUED_DELETED,
    //   ];
    case ChangeStatusRequestStatusEnum.Updated:
      return [
        AbstractProductStatuses.UPDATED,
        AbstractProductStatuses.APPROVED,
        AbstractProductStatuses.DISCONTINUED_DELETED,
      ];

    case ChangeStatusRequestStatusEnum.DiscontinuedDeleted:
      return [
        AbstractProductStatuses.DISCONTINUED_DELETED,
        AbstractProductStatuses.APPROVED,
      ];

    default:
      return [];
  }
}
