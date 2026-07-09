from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.menu import SerafimaMenuListResponse
from schemas.menu import SerafimaMenuResponse
from services.df.load_df_data import DataLoaderFromSerafimaService


@dataclass
class GetSerafimaMenuUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(
        self,
    ) -> SerafimaMenuListResponse:
        menu_items = DataLoaderFromSerafimaService().load_menu()

        menu_items = [SerafimaMenuResponse(**item) for item in menu_items]

        return SerafimaMenuListResponse(menu=menu_items)
