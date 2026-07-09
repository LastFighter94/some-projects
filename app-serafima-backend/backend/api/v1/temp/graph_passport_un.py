from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from auth.check_permissions import CheckPermissions
from schemas.temp.parser_data import GraphPassportUnFromFileResponse
from schemas.temp.parser_data import ParserDataCapexStructureFullListResponse
from schemas.temp.parser_data import ParserDataFullListResponse
from services.auth_tokens import AuthUser
from usecases.temp.graph_passport_un import GetValuesListUseCase
from usecases.temp.graph_passport_un import LoadGraphPassportUNFromFileUseCase

router = APIRouter()


@router.get("/geolog_values/", response_model=ParserDataFullListResponse)
def get_all_new_geolog_values(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_geolog_values_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="geolog_values",
    )
    response_model = get_all_geolog_values_use_case.get_values_base_mode()
    return response_model


@router.get(
    "/capex_structure/", response_model=ParserDataCapexStructureFullListResponse
)
def get_all_new_capex_structure(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_capex_structure_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="capex_structure",
    )
    response_model = get_all_capex_structure_use_case.get_values_capex_structure()
    return response_model


@router.get("/capex_years/", response_model=ParserDataFullListResponse)
def get_all_new_capex_years(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_capex_years_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="capex_years",
    )
    response_model = get_all_capex_years_use_case.get_values_base_mode()
    return response_model


@router.get("/expense_structure/", response_model=ParserDataFullListResponse)
def get_all_new_expense_structure(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="expense_structure",
    )
    response_model = get_all_use_case.get_values_base_mode()
    return response_model


@router.get("/expense_relative/", response_model=ParserDataFullListResponse)
def get_all_new_expense_relative(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="expense_relative",
    )
    response_model = get_all_use_case.get_values_base_mode()
    return response_model


@router.get("/cash_flow/", response_model=ParserDataFullListResponse)
def get_all_new_cash_flow(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="cash_flow",
    )
    response_model = get_all_use_case.get_values_base_mode()
    return response_model


@router.get("/discount_flow/", response_model=ParserDataFullListResponse)
def get_all_new_discount_flow(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    get_all_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type="discount_flow",
    )
    response_model = get_all_use_case.get_values_base_mode()
    return response_model


@router.post(
    "/loadFromFile/",
    response_model=GraphPassportUnFromFileResponse,
    dependencies=[Depends(CheckPermissions("gpun_file_load"))],
)
def load_graph_passport_un_from_new_xlsx_file(
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
):
    load_graph_passport_un_use_case = LoadGraphPassportUNFromFileUseCase(
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
    )
    response_model = load_graph_passport_un_use_case.parse_gpun_new()
    return response_model
