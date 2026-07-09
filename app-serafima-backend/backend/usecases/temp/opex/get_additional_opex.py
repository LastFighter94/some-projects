from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.opex import AdditionalOpexListResponse
from schemas.temp.opex import AdditionalOpexResponse
from schemas.temp.opex import OpexInfo


@dataclass
class GetAdditionalOpexUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int

    def __call__(self) -> AdditionalOpexListResponse:
        with self.uow_manager as uow:
            opex_items = uow.opex.get_by_investment_id(self.investment_project_id)

        opex_items_response = []
        for item in opex_items:
            opex_items_response.append(
                AdditionalOpexResponse(
                    category=item.category,
                    value_sum=item.value_sum,
                    comment=item.comment,
                    info=OpexInfo(
                        created_at=item.created_at,
                    ),
                )
            )
        return AdditionalOpexListResponse(items=opex_items_response)
