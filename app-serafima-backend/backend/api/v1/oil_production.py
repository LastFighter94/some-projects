from fastapi import APIRouter
from fastapi import Query
from fastapi import Response
from sqlalchemy import text

from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.oil_production_period import OilProductionPeriodEnum
from enums.pp_product import Product
from enums.total_production import OilProductionEnum
from schemas.kpr_value_operations import KPRValueOperationList
from schemas.oil_production.oil_production import OilProductionFactList
from schemas.oil_production.oil_production import OilProductionPlanList
from schemas.oil_production.oil_production import OilProductionPlanMonitoring
from schemas.oil_production.oil_production import OilProductionPortalList
from schemas.oil_production.pp_products import PPProductsCreate
from schemas.oil_production.pp_products import PPProductsListResponse
from schemas.oil_production.pp_products import PPProductsResponse
from schemas.oil_production.pp_products import PPProductsUpdate
from usecases.oil_production.create_pp_products import CreatePPProductsUseCase
from usecases.oil_production.delete_pp_products import DeletePPProductsUseCase
from usecases.oil_production.fill_table_pp_products_objects import (
    FillTablePPProductsObjectsUseCase,
)
from usecases.oil_production.get_all_pp_products import GetAllPPProductsUseCase
from usecases.oil_production.get_kpr_value_operations import (
    GetKPRValueOperationsUseCase,
)
from usecases.oil_production.get_oil_production_fact import GetOilProductionFactUseCase
from usecases.oil_production.get_oil_production_from_portal import (
    GetOilProductionFromPortalUseCase,
)
from usecases.oil_production.get_oil_production_from_portal import ReportDetail
from usecases.oil_production.get_oil_production_plan import GetOilProductionPlanUseCase
from usecases.oil_production.update_pp_products import UpdatePPProductsUseCase

router = APIRouter()


@router.get("/plan", response_model=OilProductionPlanList)
def get_oil_production_plan(
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    investment_project_id: int,
    period: OilProductionPeriodEnum = Query(OilProductionPeriodEnum.SIX_MONTH),
    start_date: str
    | None = Query(
        None,
        pattern=r"^\d{2}-\d{4}$",
        description="Месяц и год в формате MM-YYYY, если параметр period имеет значение custom",
    ),
    end_date: str
    | None = Query(
        None,
        pattern=r"^\d{2}-\d{4}$",
        description="Месяц и год в формате MM-YYYY, если параметр period имеет значение custom",
    ),
    monitoring: str | None = Query(None, pattern=r"^\d{4} [\w\dА-Яа-я-]+$"),
    product: OilProductionEnum = Query(
        default=OilProductionEnum.OIL_PRODUCTION,
        description="Категория продукции (oil_production, gas_production, gas_injection, water_injection, water_production)",
    ),
):
    get_oil_production_use_case = GetOilProductionPlanUseCase(
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
        ods_session=ods_session,
        period=period,
        start_date=start_date,
        end_date=end_date,
        monitoring=monitoring,
        product=product,
    )
    response_model = get_oil_production_use_case()
    return response_model


@router.get("/plan/monitoring", response_model=OilProductionPlanMonitoring)
def get_oil_production_plan_monitoring(ods_session: SyncODSSessionDep):
    with ods_session as session:
        stmt = text(
            """
            SELECT DISTINCT CONCAT(df06_start_period, ' ', df06_plan_type)
            FROM df.df06_entity
            """
        )
        rows = session.scalars(stmt).all()

    response_model = OilProductionPlanMonitoring(data=rows)
    return response_model


@router.get("/fact", response_model=OilProductionFactList)
def get_oil_production_fact(
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    investment_project_id: int,
    period: OilProductionPeriodEnum = Query(OilProductionPeriodEnum.SIX_MONTH),
    start_date: str
    | None = Query(
        None,
        pattern=r"^\d{2}-\d{4}$",
        description="Месяц и год в формате MM-YYYY, если параметр period имеет значение custom",
    ),
    end_date: str
    | None = Query(
        None,
        pattern=r"^\d{2}-\d{4}$",
        description="Месяц и год в формате MM-YYYY, если параметр period имеет значение custom",
    ),
):
    get_oil_production_use_case = GetOilProductionFactUseCase(
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
        ods_session=ods_session,
        period=period,
        start_date=start_date,
        end_date=end_date,
    )
    response_model = get_oil_production_use_case()
    return response_model


@router.get("/kpr_value_operations", response_model=KPRValueOperationList)
def get_kpr_value_operations(
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    investment_project_id: int,
):
    get_kpr_value_operations_use_case = GetKPRValueOperationsUseCase(
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
        ods_session=ods_session,
    )
    response_model = get_kpr_value_operations_use_case()
    return response_model


@router.get(
    "/total_production_new_data",
    response_model=OilProductionPortalList,
    description=(
        "Дебиты добычи нефти. Данные из Производственного портала.\n\n"
        "Возвращает показатели по продуктам: Добыча нефти, Добыча УВС, Добыча конденсата, "
        "Добыча жидкости, Добыча газа, Закачка воды, Закачка газа.\n\n"
        "Разрез данных: день, месяц, год.\n\n"
        "Источник: portal.total_production_new_data."
    ),
)
def get_oil_production_portal(
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    investment_project_id: int,
    product: Product = Query(Product.OIL_PRODUCTION),
    report_detail: ReportDetail = Query(ReportDetail.MONTH),
    start_date: str
    | None = Query(
        None,
        pattern=r"^\d{2}-\d{4}$",
        description="Месяц и год в формате MM-YYYY, если параметр period имеет значение custom",
    ),
    end_date: str
    | None = Query(
        None,
        pattern=r"^\d{2}-\d{4}$",
        description="Месяц и год в формате MM-YYYY, если параметр period имеет значение custom",
    ),
    order: str = Query(
        default="desc", description="Тип сортировки (desc, asc). По-умолчанию desc"
    ),
):
    get_oil_production_use_case = GetOilProductionFromPortalUseCase(
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
        ods_session=ods_session,
        product=product,
        report_detail=report_detail,
        start_date=start_date,
        end_date=end_date,
        order=order,
    )
    response_model = get_oil_production_use_case()
    return response_model


@router.post("/pp_products_objects", response_model=PPProductsResponse)
def create_new_pp_product(
    uow_manager: SyncUnitOfWorkManagerDep,
    pp_product: PPProductsCreate,
):
    create_new_pp_product = CreatePPProductsUseCase(
        uow_manager=uow_manager,
        pp_product=pp_product,
    )
    response_model = create_new_pp_product()
    return response_model


@router.get("/pp_products_objects", response_model=PPProductsListResponse)
def get_all_pp_products(
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_all_pp_products = GetAllPPProductsUseCase(
        uow_manager=uow_manager,
    )
    response_model = get_all_pp_products()
    return response_model


@router.patch(
    "/pp_products_objects/{pp_products_objects_id}",
    response_model=PPProductsResponse,
)
def update_pp_product(
    pp_products_objects_id: int,
    to_update: PPProductsUpdate,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    update_pp_product_use_case = UpdatePPProductsUseCase(
        pp_product_id=pp_products_objects_id,
        to_update=to_update,
        uow_manager=uow_manager,
    )
    response_model = update_pp_product_use_case()
    return response_model


@router.delete("/pp_products_objects/{pp_products_objects_id}")
def delete_pp_product(
    pp_products_objects_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    delete_pp_product_use_case = DeletePPProductsUseCase(
        pp_product_id=pp_products_objects_id,
        uow_manager=uow_manager,
    )
    delete_pp_product_use_case()
    return Response(status_code=204)


@router.post(
    "/pp_products_objects/fill_table",
    description=(
        "Заполнение данными таблицы 'serafima.pp_products_objects', которые используются для запросов 'portal.total_production_new_data'.\n\n"
        "Заполнение происходит данными, которые изначально были прописаны в коде.\n\n"
        "Если запись уже существует (определяется набором полей: product, object_id, investment_project_id), "
        "то новая запись в таблице не создается.\n\n"
        "При выполнении скрипта другие записи из таблицы не удаляются."
    ),
)
def fill_table_pp_products_objects(session: SyncSessionDep):
    use_case = FillTablePPProductsObjectsUseCase(session=session)
    use_case()
    return Response(status_code=200)
