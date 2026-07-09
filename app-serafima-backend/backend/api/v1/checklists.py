from fastapi import APIRouter
from fastapi import Query
from fastapi import Response
from fastapi import status

from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.checklist_state import ChecklistState
from enums.project_gate import ProjectGate
from exceptions.errors import ErrorCodes
from exceptions.errors import ErrorMessages
from exceptions.errors import open_api_custom_http_exception
from schemas.projects.checklist import ChecklistListResponse
from schemas.projects.checklist import CreateChecklistRequest
from schemas.projects.checklist import SingleChecklistResponse
from schemas.projects.checklist import UpdateChecklistRequest
from schemas.projects.checkpoint import CheckpointsListResponse
from schemas.projects.checkpoint import CreateCheckpointRequest
from schemas.projects.checkpoint import SingleCheckpointResponse
from usecases.checklists.activate_checklist import ActivateChecklistUseCase
from usecases.checklists.create_checklist import CreateChecklistUseCase
from usecases.checklists.duplicate_checklist import DuplicateChecklistUseCase
from usecases.checklists.get_checklists import GetChecklistsUseCase
from usecases.checklists.update_checklist import UpdateChecklistUseCase
from usecases.checkpoints.create_checkpoint import CreateCheckpointUseCase
from usecases.checkpoints.get_checkpoints import GetCheckpointsUseCase
from usecases.checkpoints.remove_checkpoint import RemoveCheckpointsUseCase


router = APIRouter()


@router.get("", response_model=ChecklistListResponse)
def get_checklists(
    uow_manager: SyncUnitOfWorkManagerDep,
    gate: ProjectGate = Query(None),
    state: ChecklistState = Query(None),
):
    get_checklists_use_case = GetChecklistsUseCase(uow_manager)
    response_model = get_checklists_use_case(gate=gate, state=state)
    return response_model


@router.post("", response_model=SingleChecklistResponse)
def create_checklist(
    body: CreateChecklistRequest,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    create_checklist_use_case = CreateChecklistUseCase(
        creation_data=body, uow_manager=uow_manager
    )
    response_model = create_checklist_use_case()
    return response_model


@router.patch("/{checklist_id}", response_model=SingleChecklistResponse)
def update_checklist(
    checklist_id: int,
    body: UpdateChecklistRequest,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    update_checklist_use_case = UpdateChecklistUseCase(
        checklist_id=checklist_id, data_to_update=body, uow_manager=uow_manager
    )
    response_model = update_checklist_use_case()
    return response_model


@router.post(
    "/{checklist_id}/activate",
    responses={
        404: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Checklist not found.": {
                            "value": {
                                "error_code": ErrorCodes.CHECKLIST_NOT_FOUND,
                                "detail": ErrorMessages.CHECKLIST_NOT_FOUND,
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
                        "Failed to activate.": {
                            "value": {
                                "error_code": ErrorCodes.FAILED_TO_ACTIVATE,
                                "detail": ErrorMessages.FAILED_TO_ACTIVATE,
                            },
                        },
                    },
                }
            }
        },
    },
)
def activate_checklist(
    checklist_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    activate_checklist_use_case = ActivateChecklistUseCase(
        checklist_id=checklist_id,
        uow_manager=uow_manager,
    )
    activate_checklist_use_case()
    return Response(status_code=status.HTTP_200_OK)


@router.post(
    "/{checklist_id}/checkpoints",
    response_model=SingleCheckpointResponse,
    responses={
        400: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Checklist not draft.": {
                            "value": {
                                "error_code": ErrorCodes.CHECKLIST_NOT_DRAFT,
                                "detail": ErrorMessages.CHECKLIST_NOT_DRAFT,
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
                        "Checklist not found.": {
                            "value": {
                                "error_code": ErrorCodes.CHECKLIST_NOT_FOUND,
                                "detail": ErrorMessages.CHECKLIST_NOT_FOUND,
                            },
                        },
                    },
                }
            }
        },
    },
)
def create_checkpoint(
    checklist_id: int,
    body: CreateCheckpointRequest,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    add_checkpoint_use_case = CreateCheckpointUseCase(
        checklist_id=checklist_id,
        creation_data=body,
        uow_manager=uow_manager,
    )

    response_model = add_checkpoint_use_case()
    return response_model


@router.get(
    "/{checklist_id}/checkpoints",
    response_model=CheckpointsListResponse,
    responses={
        404: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Checklist not found.": {
                            "value": {
                                "error_code": ErrorCodes.CHECKLIST_NOT_FOUND,
                                "detail": ErrorMessages.CHECKLIST_NOT_FOUND,
                            },
                        },
                    },
                }
            }
        },
    },
)
def get_checkpoints(
    checklist_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_checkpoints_use_case = GetCheckpointsUseCase(
        checklist_id=checklist_id,
        uow_manager=uow_manager,
    )
    response_model = get_checkpoints_use_case()
    return response_model


@router.delete(
    "/{checklist_id}/checkpoints/{checkpoint_id}",
    responses={
        400: {
            "content": {
                "application/json": {
                    "schema": open_api_custom_http_exception,
                    "examples": {
                        "Checklist not draft.": {
                            "value": {
                                "error_code": ErrorCodes.CHECKLIST_NOT_DRAFT,
                                "detail": ErrorMessages.CHECKLIST_NOT_DRAFT,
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
                        "Checklist not found.": {
                            "value": {
                                "error_code": ErrorCodes.CHECKLIST_NOT_FOUND,
                                "detail": ErrorMessages.CHECKLIST_NOT_FOUND,
                            },
                        },
                    },
                }
            }
        },
    },
)
def delete_checkpoint(
    checklist_id: int,
    checkpoint_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    remove_checkpoint_use_case = RemoveCheckpointsUseCase(
        checklist_id=checklist_id,
        checkpoint_id=checkpoint_id,
        uow_manager=uow_manager,
    )
    remove_checkpoint_use_case()
    return Response(status_code=204)


@router.post(
    "/{checklist_id}/duplicate",
    status_code=status.HTTP_201_CREATED,
    response_model=SingleChecklistResponse,
)
def duplicate_checklist(checklist_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    duplicate_checklist_use_case = DuplicateChecklistUseCase(
        checklist_id=checklist_id,
        uow_manager=uow_manager,
    )
    duplicate_checklist_model = duplicate_checklist_use_case()
    return duplicate_checklist_model
