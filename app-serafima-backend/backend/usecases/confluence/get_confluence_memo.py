from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.confluence_memo import ConfluenceMemoListResponse
from schemas.confluence_memo import ConfluenceMemoResponse


@dataclass
class GetConfluenceMemoUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> ConfluenceMemoListResponse:
        with self.uow_manager as uow:
            memo = uow.confluence_memo.get_all()
            obj = [ConfluenceMemoResponse.model_validate(m) for m in memo]
            return ConfluenceMemoListResponse(confluence_memo=obj)
