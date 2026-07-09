from fastapi import APIRouter
from fastapi import Query
from fastapi import status
from fastapi import UploadFile

from api.v1.depends import SyncSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from exceptions.errors import ErrorCodes
from exceptions.errors import ErrorMessages
from exceptions.errors import open_api_custom_http_exception
from schemas.projects.clusters import ClusterCreate
from schemas.projects.clusters import ClusterListResponse
from schemas.projects.clusters import ClusterResponse
from schemas.projects.clusters import ClusterUpdate
from schemas.projects.clusters import InvProjectClusterUpdate
from schemas.projects.investment_project import InvestmentProjectShortResponse
from schemas.projects.investment_project import InvestmentProjectsListResponse
from schemas.projects.project import ProjectsListResponse
from schemas.projects.project import ProjectType
from schemas.un_passport import UploadUNPassportResponse
from services.investment_projects import get_investment_projects_list
from usecases.clusters.create_cluster import CreateClusterUseCase
from usecases.clusters.delete_cluster import DeleteClusterUseCase
from usecases.clusters.get_clusters import GetClusterByIdUseCase
from usecases.clusters.get_clusters import GetClusterListUseCase
from usecases.clusters.update_cluster import UpdateClusterUseCase
from usecases.clusters.update_cluster import UpdateInvProjectClusterUseCase
from usecases.get_projects import GetProjectsUseCase
from usecases.upload_passport_un import UploadPassportUnUseCase


router = APIRouter()


@router.get("", response_model=InvestmentProjectsListResponse)
def get_investment_projects(session: SyncSessionDep):
    investment_projects = get_investment_projects_list(session)
    return InvestmentProjectsListResponse(investment_projects=investment_projects)


@router.get(
    "/{investment_project_id}/projects",
    response_model=ProjectsListResponse,
)
def get_projects(
    investment_project_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
    types: list[ProjectType] = Query(default=None),
):
    get_projects_use_case = GetProjectsUseCase(uow_manager=uow_manager)
    projects = get_projects_use_case(
        investment_project_id=investment_project_id,
        projects_types=types,
    )
    return ProjectsListResponse(projects=projects)


@router.post(
    "/{investment_project_id}/files/passport_un",
    response_model=UploadUNPassportResponse,
    responses={
        400: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Invalid file type": {
                            "value": {
                                "error_code": ErrorCodes.INVALID_FILE_TYPE,
                                "detail": ErrorMessages.INVALID_FILE_TYPE_XLS,
                            },
                        },
                    },
                }
            }
        },
        404: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Investment project not found": {
                            "value": {
                                "error_code": ErrorCodes.INVEST_PROJECT_NOT_FOUND,
                                "detail": ErrorMessages.INVEST_PROJECT_NOT_FOUND,
                            },
                        },
                        "No matches projects found.": {
                            "value": {
                                "error_code": ErrorCodes.NO_MATCHING_PROJECTS_FOUND,
                                "detail": ErrorMessages.NO_MATCHING_PROJECTS_FOUND,
                            },
                        },
                    },
                }
            }
        },
        409: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "UN passport already uploaded": {
                            "value": {
                                "error_code": ErrorCodes.UN_PASSPORT_ALREADY_UPLOADED,
                                "detail": ErrorMessages.UN_PASSPORT_ALREADY_UPLOADED,
                            },
                        },
                    },
                }
            }
        },
        422: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Error when reading file contents": {
                            "value": {
                                "error_code": ErrorCodes.FILE_READ_ERROR,
                                "detail": ErrorMessages.ERROR_READING_FILE_CONTENTS,
                            },
                        },
                        "Missing requred fields.": {
                            "value": {
                                "error_code": ErrorCodes.MISSING_REQUIRED_FIELDS,
                                "detail": ErrorMessages.MISSING_REQUIRED_FIELDS.format(
                                    fields="Поле1, Поле2"
                                ),
                            },
                        },
                    },
                }
            }
        },
        500: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Database error.": {
                            "value": {
                                "error_code": ErrorCodes.DATABASE_ERROR,
                                "detail": ErrorMessages.DATABASE_ERROR,
                            },
                        },
                        "File upload failed.": {
                            "value": {
                                "error_code": ErrorCodes.FILE_UPLOAD_FAILED,
                                "detail": ErrorMessages.FILE_UPLOAD_FAILED,
                            },
                        },
                    },
                }
            }
        },
    },
)
def upload_passport_un(
    investment_project_id: int,
    file: UploadFile,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    upload_passport_un_use_case = UploadPassportUnUseCase(
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
        file=file,
    )
    response = upload_passport_un_use_case()
    return response


@router.get("/clusters/", response_model=ClusterListResponse)
def get_investment_projects_clusters(uow_manager: SyncUnitOfWorkManagerDep):
    get_clusters = GetClusterListUseCase(uow_manager=uow_manager)
    return get_clusters()


@router.get("/clusters/{cluster_id}", response_model=ClusterResponse)
def get_investment_projects_cluster_by_id(
    uow_manager: SyncUnitOfWorkManagerDep, cluster_id: int
):
    get_cluster = GetClusterByIdUseCase(uow_manager=uow_manager, cluster_id=cluster_id)
    return get_cluster()


@router.post("/clusters/", response_model=ClusterResponse)
def create_investment_projects_cluster(
    to_create: ClusterCreate, uow_manager: SyncUnitOfWorkManagerDep
):
    create_use_case = CreateClusterUseCase(to_create=to_create, uow_manager=uow_manager)
    return create_use_case()


@router.put("/clusters/{cluster_id}", response_model=ClusterResponse)
def update_investment_projects_cluster(
    cluster_id: int, to_update: ClusterUpdate, uow_manager: SyncUnitOfWorkManagerDep
):
    update_use_case = UpdateClusterUseCase(
        cluster_id=cluster_id, to_update=to_update, uow_manager=uow_manager
    )
    return update_use_case()


@router.delete("/clusters/{cluster_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_investment_projects_cluster(
    cluster_id: int, uow_manager: SyncUnitOfWorkManagerDep
):
    delete_use_case = DeleteClusterUseCase(
        cluster_id=cluster_id, uow_manager=uow_manager
    )
    return delete_use_case()


@router.put("/clusters/link/", response_model=InvestmentProjectShortResponse)
def update_investment_projects_cluster_link(
    to_update: InvProjectClusterUpdate, uow_manager: SyncUnitOfWorkManagerDep
):
    update_use_case = UpdateInvProjectClusterUseCase(
        to_update=to_update, uow_manager=uow_manager
    )
    return update_use_case()
