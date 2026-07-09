from fastapi import APIRouter
from fastapi import Query
from fastapi import Response
from fastapi.responses import FileResponse

from api.v1.depends import SyncUnitOfWorkManagerDep
from models.df.df_data import DFType
from schemas.df.df_data import DFCatalogListResponse
from schemas.df.df_data import DFCatalogResponse
from schemas.df.df_data import DFCatalogUpdate
from schemas.df.df_data import DFDataListResponse
from schemas.df.df_data import DFDataResponse
from schemas.df.kpr_bpmn import KPR_BPMNCreate
from schemas.df.kpr_bpmn import KPR_BPMNListResponse
from schemas.df.kpr_bpmn import KPR_BPMNUpdate
from schemas.df.kpr_data import KPRDataListResponse
from schemas.df.kpr_data import KPRDataResponse
from usecases.df_data.create_kpr_bpmn import CreateKPR_BPMNUseCase
from usecases.df_data.delete_kpr_bpmn import DeleteKPR_BPMNUseCase
from usecases.df_data.export_df_report import GetDFReportFileUseCase
from usecases.df_data.get_df_catalog_data import GetDFCatalogByIdUseCase
from usecases.df_data.get_df_catalog_data import GetDFCatalogListUseCase
from usecases.df_data.get_df_data import GetDFDataByIdUseCase
from usecases.df_data.get_df_data import GetDFDataListUseCase
from usecases.df_data.get_kpr_bpmn import GetKPR_BPMNsUseCase
from usecases.df_data.get_kpr_data import GetKPRDataByIdUseCase
from usecases.df_data.get_kpr_data import GetKPRDataListUseCase
from usecases.df_data.update_df_catalog import UpdateDFCatalogUseCase
from usecases.df_data.update_kpr_bpmn import UpdateKPR_BPMNUseCase


router = APIRouter()


@router.get("/", response_model=DFDataListResponse)
def get_df_data_by_type(
    uow_manager: SyncUnitOfWorkManagerDep,
    df_type: DFType = Query(default=None),
):
    get_df_data_list_use_case = GetDFDataListUseCase(
        df_type=df_type, uow_manager=uow_manager
    )
    response_model = get_df_data_list_use_case()
    return response_model


@router.get("/{df_data_id}", response_model=DFDataResponse)
def get_df_data_by_id(uow_manager: SyncUnitOfWorkManagerDep, df_data_id: int):
    get_df_data_use_case = GetDFDataByIdUseCase(
        uow_manager=uow_manager, df_data_id=df_data_id
    )
    response_model = get_df_data_use_case()
    return response_model


@router.get("/catalog/{df_catalog_id}", response_model=DFCatalogResponse)
def get_df_catalog_by_id(uow_manager: SyncUnitOfWorkManagerDep, df_catalog_id: int):
    get_df_catalog_use_case = GetDFCatalogByIdUseCase(
        uow_manager=uow_manager, df_catalog_id=df_catalog_id
    )
    response_model = get_df_catalog_use_case()
    return response_model


@router.get(
    "/catalog/",
    # dependencies=[Depends(CheckPermissions("calendar_read"))],
    response_model=DFCatalogListResponse,
)
def get_df_catalog_by_type(
    uow_manager: SyncUnitOfWorkManagerDep,
    df_type: DFType = Query(default=None),
):
    get_df_catalog_list_use_case = GetDFCatalogListUseCase(
        df_type=df_type, uow_manager=uow_manager
    )
    response_model = get_df_catalog_list_use_case()
    return response_model


@router.put("/catalog/{df_catalog_id}", response_model=DFCatalogResponse)
def update_df_catalog(
    df_catalog_id: int,
    to_update: DFCatalogUpdate,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    update_df_catalog_use_case = UpdateDFCatalogUseCase(
        df_catalog_id=df_catalog_id, to_update=to_update, uow_manager=uow_manager
    )
    response_model = update_df_catalog_use_case()
    return response_model


@router.get("/kpr/{kpr_data_id}", response_model=KPRDataResponse)
def get_kpr_data_by_id(uow_manager: SyncUnitOfWorkManagerDep, kpr_data_id: int):
    get_kpr_data_use_case = GetKPRDataByIdUseCase(
        uow_manager=uow_manager, kpr_data_id=kpr_data_id
    )
    response_model = get_kpr_data_use_case()
    return response_model


@router.get("/kpr/", response_model=KPRDataListResponse)
def get_all_kpr_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int = Query(default=None),
):
    get_all_kpr_data_use_case = GetKPRDataListUseCase(
        uow_manager=uow_manager,
        invest_project_id=investment_project_id,
    )
    response_model = get_all_kpr_data_use_case()
    return response_model


@router.post("/kpr/bpmn/")
def create_kpr_bpmn(
    uow_manager: SyncUnitOfWorkManagerDep, kpr_bpmn_data: KPR_BPMNCreate
):
    kpr_bpmn_use_case = CreateKPR_BPMNUseCase(uow_manager, kpr_bpmn_data)
    kpr_bpmn = kpr_bpmn_use_case()
    return kpr_bpmn


@router.get("/kpr/bpmn/", response_model=KPR_BPMNListResponse)
def get_kpr_bpmns(uow_manager: SyncUnitOfWorkManagerDep):
    kpr_bpmns_use_case = GetKPR_BPMNsUseCase(uow_manager)
    result = kpr_bpmns_use_case()
    return result


@router.delete("/kpr/bpmn/{kpr_bpmn_id}")
def delete_kpr_bpmn(uow_manager: SyncUnitOfWorkManagerDep, kpr_bpmn_id: int):
    delete_kpr_bpmn_use_case = DeleteKPR_BPMNUseCase(uow_manager, kpr_bpmn_id)
    delete_kpr_bpmn_use_case()
    return Response(status_code=200)


@router.put("/kpr/bpmn/{kpr_bpmn_id}")
def update_kpr_bpmn(
    uow_manager: SyncUnitOfWorkManagerDep,
    kpr_bpmn_id: int,
    update_data: KPR_BPMNUpdate,
):
    update_kpr_bpmn_use_case = UpdateKPR_BPMNUseCase(
        uow_manager, kpr_bpmn_id, update_data
    )
    result = update_kpr_bpmn_use_case()
    return result


@router.get("/report/{df_data_id}")
def get_df_xlsx_report(uow_manager: SyncUnitOfWorkManagerDep, df_data_id: int):
    """
    Выдает уже готовый файл от шедулера (не нужно генерить)
    """
    get_df_report_use_case = GetDFReportFileUseCase(
        uow_manager=uow_manager, df_data_id=df_data_id
    )
    result = get_df_report_use_case()
    return FileResponse(
        path=result.file_path,
        filename=result.file_name,
        media_type="multipart/form-data",
    )
