from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from schemas.projects.clusters import ClusterResponse
from schemas.temp.opkv_info import OPKVClusterCountListResponse
from schemas.temp.opkv_info import OPKVClusterResponse
from schemas.temp.opkv_info import OPKVFromFileResponse
from schemas.temp.opkv_info import OPKVListResponse
from schemas.temp.opkv_info import OPKVResponse
from schemas.users.user import AuthUser
from services.temp.opkv_parser import ImportOPKVDataFromExcel
from settings import config
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file


ALLOWED_EXTENSION = "xlsx"


@dataclass
class GetOPKVListUseCase:
    uow_manager: SyncUnitOfWorkManager
    cluster: str | None = None
    investment_project_id: str | None = None
    status: str | None = None
    affect_is: bool | None = None

    def __call__(self) -> OPKVListResponse:
        with self.uow_manager as uow:
            cluster = uow.clusters.get_by_name(self.cluster, need_exc=True)
            model_objs = uow.opkv_data.get_all(
                cluster_id=cluster.id,
                investment_project_id=self.investment_project_id,
                status=self.status,
                affect_is=self.affect_is,
            )
            pydantic_objs = [OPKVResponse.model_validate(obj) for obj in model_objs]
            return OPKVListResponse(data=pydantic_objs)


@dataclass
class GetOPKVClusterListUseCase:
    uow_manager: SyncUnitOfWorkManager
    cluster: str | None = None

    def __call__(self) -> OPKVClusterCountListResponse:
        with self.uow_manager as uow:
            cluster = None
            if self.cluster:
                cluster = uow.clusters.get_by_name(self.cluster, need_exc=True)
            model_objs = uow.opkv_data.get_cluster_counts_info(
                cluster.name if cluster else None
            )
            current_cluster: OPKVClusterResponse = None
            pydantic_objs = []
            for _item in model_objs:
                item = _item._asdict()
                if current_cluster and current_cluster.cluster.id != item["cluster_id"]:
                    pydantic_objs.append(current_cluster)
                    current_cluster = None
                if not current_cluster:
                    current_cluster = OPKVClusterResponse(
                        cluster=ClusterResponse(
                            id=item["cluster_id"], name=item["cluster_name"]
                        )
                    )
                deviation_plan = (
                    item["count"] if item["deviation_cd"] == "в плане" else 0
                )
                deviation_gap = (
                    item["count"] if item["deviation_cd"] == "с отставанием" else 0
                )
                deviation_vvl = item["count"] if item["deviation_cd"] == "ВВЛ" else 0

                if deviation_gap:
                    current_cluster.deviation_gap = deviation_gap
                if deviation_plan:
                    current_cluster.deviation_plan = deviation_plan
                if deviation_vvl:
                    current_cluster.deviation_vvl = deviation_vvl
            if current_cluster:
                pydantic_objs.append(current_cluster)
            return OPKVClusterCountListResponse(data=pydantic_objs)


@dataclass
class GetOPKVByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    opkv_id: int

    def __call__(self) -> OPKVResponse:
        with self.uow_manager as uow:
            obj = uow.opkv_data.get_by_id(self.opkv_id)
            opkv_response = OPKVResponse.model_validate(obj)
            return opkv_response


@dataclass
class LoadOPKVDataFromFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    auth_user: AuthUser | None

    def _save_file_to_storage(self, file: UploadFile) -> str:
        if not file.filename.endswith(ALLOWED_EXTENSION):
            raise InvalidFileType

        file_path = f"{config.EXCEL_REPORT_FOLDER}/to_parse_opkv.xlsx"

        sync_save_file(file_path, self.file.file)

        if not (sync_path_exists(file_path)):
            raise FileUploadFailed

        return file_path

    def _parse_opkv_xlsx_file(
        self, uow_manager: SyncUnitOfWorkManager, from_file: str
    ) -> OPKVFromFileResponse:
        return ImportOPKVDataFromExcel().parse_data(uow_manager, from_file)

    def __call__(self) -> OPKVFromFileResponse:
        xlsx_file_path = self._save_file_to_storage(self.file)
        return self._parse_opkv_xlsx_file(self.uow_manager, xlsx_file_path)
