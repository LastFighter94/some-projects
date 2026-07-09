from fastapi import APIRouter
from fastapi import Response

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.parser_data import ParserDataListResponse
from schemas.temp.parser_data_type import ParserDataTypeListResponse
from usecases.temp.parser.data_type import DeleteDataTypeUseCase
from usecases.temp.parser.data_type import GetDataTypeUseCase
from usecases.temp.parser.data_type import UpdateDataTypeUseCase
from usecases.temp.parser.data_type import UploadDataTypeUseCase
from usecases.temp.parser.parser_category import DeleteParserCategoryUseCase
from usecases.temp.parser.parser_category import GetParserCategoryUseCase
from usecases.temp.parser.parser_category import UpdateParserCategoryUseCase
from usecases.temp.parser.parser_category import UploadParserCategoryUseCase
from usecases.temp.parser.parser_data import GetParserDataByIdUseCase
from usecases.temp.parser.parser_data import GetParserDataUseCase

router = APIRouter()


@router.post("/data_type", description="Наименование графика")
def upload_data_type(uow_manager: SyncUnitOfWorkManagerDep, data_type_name: str):
    upload_data_type_use_case = UploadDataTypeUseCase(uow_manager, data_type_name)
    upload_data_type_use_case()
    return Response(status_code=200)


@router.get("/data_type", response_model=ParserDataTypeListResponse)
def get_data_type(uow_manager: SyncUnitOfWorkManagerDep):
    get_data_type_use_case = GetDataTypeUseCase(uow_manager)
    data_type_list = get_data_type_use_case()
    return data_type_list


@router.delete("/data_type/{data_type_id}")
def delete_data_type(uow_manager: SyncUnitOfWorkManagerDep, data_type_id: int):
    delete_data_type_use_case = DeleteDataTypeUseCase(uow_manager, data_type_id)
    delete_data_type_use_case()
    return Response(status_code=200)


@router.patch("/data_type/{data_type_id}")
def update_data_type(
    uow_manager: SyncUnitOfWorkManagerDep, data_type_id: int, new_data_type_name: str
):
    update_data_type_use_case = UpdateDataTypeUseCase(
        uow_manager, data_type_id, new_data_type_name
    )
    update_data_type_use_case()
    return Response(status_code=200)


@router.post("/parser_category", description="Наименование категории")
def upload_parser_category(
    uow_manager: SyncUnitOfWorkManagerDep, parser_category_name: str
):
    upload_parser_category_use_case = UploadParserCategoryUseCase(
        uow_manager, parser_category_name
    )
    upload_parser_category_use_case()
    return Response(status_code=200)


@router.get("/parser_category")
def get_parser_category(uow_manager: SyncUnitOfWorkManagerDep):
    get_parser_category_use_case = GetParserCategoryUseCase(uow_manager)
    parser_category_list = get_parser_category_use_case()
    return parser_category_list


@router.delete("/parser_category/{parser_category_id}")
def delete_parser_category(
    uow_manager: SyncUnitOfWorkManagerDep, parser_category_id: int
):
    delete_parser_category_use_case = DeleteParserCategoryUseCase(
        uow_manager, parser_category_id
    )
    delete_parser_category_use_case()
    return Response(status_code=200)


@router.patch("/parser_category/{parser_category_id}")
def update_parser_category(
    uow_manager: SyncUnitOfWorkManagerDep,
    parser_category_id: int,
    new_parser_category_name: str,
):
    update_parser_category_use_case = UpdateParserCategoryUseCase(
        uow_manager, parser_category_id, new_parser_category_name
    )
    update_parser_category_use_case()
    return Response(status_code=200)


@router.get("/{data_type_id}", response_model=ParserDataListResponse)
def get_parser_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    data_type_id: int | None,
    investment_project_id: int | None,
    monitoring_id: int | None,
):
    parser_data_use_case = GetParserDataUseCase(
        uow_manager, data_type_id, investment_project_id, monitoring_id
    )
    parser_data_list = parser_data_use_case()
    return parser_data_list


@router.get("/id/{data_id}")
def get_parser_data_by_id(
    uow_manager: SyncUnitOfWorkManagerDep,
    data_id: int | None,
):
    parser_data_use_case = GetParserDataByIdUseCase(uow_manager, data_id)
    parser_data_list = parser_data_use_case()
    return parser_data_list
