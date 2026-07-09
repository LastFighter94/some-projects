from fastapi import APIRouter
from fastapi import Depends

from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from exceptions.errors import ErrorCodes
from exceptions.errors import ErrorMessages
from exceptions.errors import open_api_custom_http_exception
from repositories.get_gantt_analysis import GanttAnalysis
from schemas.confluence_memo import ConfluenceMemoListResponse
from schemas.gant import GantListResponse
from schemas.gant import GantListWithMetadata
from schemas.gant import GanttTreeParams
from schemas.gant import MonitoringVersionsResponse
from usecases.confluence.get_confluence_memo import GetConfluenceMemoUseCase
from usecases.gantt.get_gantt_tree import GetGanttTreeUseCase
from usecases.gantt.get_monitoring_version import get_monitoring_versions_response


router = APIRouter()


@router.get(
    "/gantt_tree",
    response_model=GantListResponse,
    description="""
            Метод для получения дерева Ганта из базы ODS

            Параметры:
               invest_project_id: ID инвест. проекта в локальной базе Серафимы
               project_code: код проекта в базе ODS
               mvz_code: МВЗ-код для дочерних проектов
               monitoring: мониторинг в формате "2025 ТМ-01"
               max_level: глубина дерева, для тестов в SWAGGER лучше указывать 1, чтобы долго не ждать
               node_id: id узла, для генерации поддерева, используется на фронте
               comparison_monitoring: мониторинг для сравнения

               !!ВАЖНО!!!
               Через Swagger большое дерево может просто не отобразиться. Поэтомус следите за max_level
            """,
)
def get_gantt_data(
    ods_session: SyncODSSessionDep,
    query_params: GanttTreeParams = Depends(),
) -> GantListResponse:
    get_gantt_tree = GetGanttTreeUseCase(
        ods_session=ods_session,
        invest_project_id=query_params.invest_project_id,
        project_code=query_params.project_code,
        mvz_code=query_params.mvz_code,
        monitoring=query_params.monitoring,
        max_level=query_params.max_level,
        node_id=query_params.node_id,
        comparison_monitoring=query_params.comparison_monitoring,
    )

    response_model = get_gantt_tree()
    return response_model


@router.get("/gantt/monitoring_versions", response_model=MonitoringVersionsResponse)
def get_monitoring_versions(session: SyncODSSessionDep):
    monitoring_versions = get_monitoring_versions_response(session)
    return MonitoringVersionsResponse(monitoring_versions=monitoring_versions)


@router.get(
    "/gantt/analysis",
    response_model=GantListResponse | GantListWithMetadata,
    responses={
        422: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Checklist not found.": {
                            "value": {
                                "error_code": ErrorCodes.INVALID_FIELD_INPUT,
                                "detail": ErrorMessages.INVALID_FIELD_INPUT,
                            },
                        },
                    },
                }
            }
        },
    },
)
def get_gant_analysis(
    session: SyncODSSessionDep,
    operation_id: int,
    monitoring_source: str | None = "2024 СД",
    monitoring_target: str | None = None,
):
    gant_analysis = GanttAnalysis(
        session,
        operation_id,
        monitoring_source,
        monitoring_target,
    )
    analysis_data = gant_analysis.get_gantt_analysis()
    return analysis_data


@router.get("/confluence_memo", response_model=ConfluenceMemoListResponse)
def get_confluence_memo(uow_manager: SyncUnitOfWorkManagerDep):
    get_confluence_use_case = GetConfluenceMemoUseCase(uow_manager=uow_manager)
    response_model = get_confluence_use_case()
    return response_model
