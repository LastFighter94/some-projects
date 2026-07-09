from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Form
from fastapi import Query
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.news import NewsSourceTypeEnum
from exceptions.api import FieldRequiredError
from schemas.messages_assignments.message import CreateInvestProjectMessageForm
from schemas.messages_assignments.message import CreateOperationMessageForm
from schemas.messages_assignments.message import CreateProjectMessageForm
from schemas.messages_assignments.message import CreateResponseToMessageForm
from schemas.messages_assignments.message import MessageCount
from schemas.messages_assignments.message import MessageListResponse
from schemas.messages_assignments.message import MessageResponse
from schemas.messages_assignments.message import MessageUpdate
from schemas.messages_assignments.message import MessageWithUserFIOListResponse
from schemas.users.user import AuthUser
from usecases.messages.archive_message import ArchiveMessageUseCase
from usecases.messages.assignments_count import GetAssignmentsCountUseCase
from usecases.messages.create_message import CreateMessageUseCase
from usecases.messages.delete_message import DeleteMessageUseCase
from usecases.messages.get_child_messages import GetChildMessagesByMessageIdUseCase
from usecases.messages.get_invest_project_messages import (
    GetInvestProjectMessagesUseCase,
)
from usecases.messages.get_message_by_id import GetMessageByIdUseCase
from usecases.messages.get_messages import GetMessagesUseCase
from usecases.messages.get_user_messages import GetUserMessagesUseCase
from usecases.messages.mark_as_read import MarkMessageAsReadUseCase
from usecases.messages.messages_count import GetMessagesCountUseCase
from usecases.messages.unarchive_message import UnarchiveMessageUseCase
from usecases.messages.update_message import UpdateMessageUseCase
from usecases.messages.upload_csv_file import UploadCSVFileUseCase

# from api.v1.depends import get_gonec_sender

router = APIRouter()


@router.post("/project", response_model=MessageResponse)
def create_message_from_project(
    form_data: Annotated[
        CreateProjectMessageForm, Form(media_type="multipart/form-data")
    ],
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    create_message_use_case = CreateMessageUseCase(
        uow_manager=uow_manager,
        ods_session=ods_session,
        creation_data=form_data,
        created_by=user,
        file=getattr(form_data, "file"),
    )
    response_model = create_message_use_case()
    return response_model


@router.post("/operation", response_model=MessageResponse)
def create_message_from_operation(
    form_data: Annotated[
        CreateOperationMessageForm, Form(media_type="multipart/form-data")
    ],
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    create_message_use_case = CreateMessageUseCase(
        uow_manager=uow_manager,
        ods_session=ods_session,
        creation_data=form_data,
        created_by=user,
        file=getattr(form_data, "file"),
    )
    response_model = create_message_use_case()
    return response_model


@router.post("/invest_project", response_model=MessageResponse)
def create_message_from_invest_project(
    form_data: Annotated[
        CreateInvestProjectMessageForm, Form(media_type="multipart/form-data")
    ],
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
    source_type: NewsSourceTypeEnum = Query(default=None),
):
    create_message_use_case = CreateMessageUseCase(
        uow_manager=uow_manager,
        ods_session=ods_session,
        creation_data=form_data,
        created_by=user,
        file=getattr(form_data, "file"),
        source_type=source_type,
    )
    response_model = create_message_use_case()
    return response_model


@router.post("/response_to_message")
def create_response_message(
    form_data: Annotated[
        CreateResponseToMessageForm, Form(media_type="multipart/form-data")
    ],
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    create_message_use_case = CreateMessageUseCase(
        uow_manager=uow_manager,
        ods_session=None,
        creation_data=form_data,
        created_by=user,
        file=getattr(form_data, "file"),
    )
    response_model = create_message_use_case()
    return response_model


@router.get("/responses_to_message/{message_id}")
def get_responses_to_message(
    message_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_message_use_case = GetChildMessagesByMessageIdUseCase(uow_manager, message_id)
    response_model = get_message_use_case()
    return response_model


@router.get("/{message_id}", response_model=MessageResponse)
def get_message_by_id(message_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    get_message_use_case = GetMessageByIdUseCase(uow_manager, message_id)
    response_model = get_message_use_case()
    return response_model


@router.get("", response_model=MessageListResponse)
def get_all_messages(
    uow_manager: SyncUnitOfWorkManagerDep,
    project_id: int = Query(None),
    gant_id: int = Query(None),
    archive_period: int = Query(None),
):
    if project_id is None and gant_id is None:
        raise FieldRequiredError

    get_messages_use_case = GetMessagesUseCase(
        uow_manager=uow_manager,
        project_id=project_id,
        gant_id=gant_id,
        archive_period=archive_period,
    )
    response_model = get_messages_use_case()
    return response_model


@router.get("/user/{user_id}", response_model=MessageWithUserFIOListResponse)
def get_user_messages(
    user_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    messages = GetUserMessagesUseCase(
        uow_manager=uow_manager,
        user_id=user_id,
    )
    result = messages()
    return result


@router.get("/investment_project_messages/{investment_project_id}")
def get_investment_project_messages(
    investment_project_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    messages = GetInvestProjectMessagesUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
    )
    result = messages()
    return result


@router.patch("/{message_id}", response_model=MessageResponse)
def update_message(
    message_id: int, update_data: MessageUpdate, uow_manager: SyncUnitOfWorkManagerDep
):
    update_message_use_case = UpdateMessageUseCase(message_id, update_data, uow_manager)
    updated_message = update_message_use_case()
    return updated_message


@router.delete("/{message_id}")
def delete_message(message_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    delete = DeleteMessageUseCase(uow_manager, message_id)
    delete()
    return 204


@router.post("/{message_id}/archive", response_model=MessageResponse)
def archive_message(
    message_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    archived = ArchiveMessageUseCase(uow_manager, message_id)
    result = archived()
    return result


@router.post("/{message_id}/unarchive")
def unarchive_message(message_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    unarchived = UnarchiveMessageUseCase(uow_manager, message_id)
    result = unarchived()
    return result


@router.post("/{message_id}/mark_as_read")
def mark_as_read(
    message_id: int, user: AuthUser, uow_manager: SyncUnitOfWorkManagerDep
):
    marked = MarkMessageAsReadUseCase(uow_manager, message_id, user)
    result = marked()
    return result


@router.get("/operation/count", response_model=MessageCount)
def get_messages_count(
    uow_manager: SyncUnitOfWorkManagerDep,
    project_id: int = Query(None),
    gant_id: int = Query(None),
):
    if not project_id and not gant_id:
        raise FieldRequiredError
    count = GetMessagesCountUseCase(uow_manager, project_id, gant_id)
    count = count()
    return count


@router.get("/{message_id}/assignments/count")
def get_assignments_count_for_message(
    uow_manager: SyncUnitOfWorkManagerDep, message_id: int
):
    assignments_count = GetAssignmentsCountUseCase(uow_manager, message_id)
    assignments_count = assignments_count()
    return assignments_count


@router.post("/upload_superset_excel_file")
def upload_excel_file(
    uow_manager: SyncUnitOfWorkManagerDep, file: UploadFile = UploadFile
):
    uploaded_use_case = UploadCSVFileUseCase(uow_manager, file)
    uploaded_use_case()
    return 200
