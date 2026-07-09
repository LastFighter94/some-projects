from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from services.confluence_memo import ConfluenceClient


@dataclass
class ConfluenceMemoCreateUseCase:
    client: ConfluenceClient
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            memo = self.client.get_content()
            uow.confluence_memo.create_memo(memo)
