from typing import Annotated

from fastapi import APIRouter
from fastapi import Query

from api.v1.depends import SyncMDMSessionDep
from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from mdm.dals.gant_tree_DAL import GanttLevelQueryBuilder
from schemas.well_pads_status import WellPadsStatus
from usecases.get_well_pads_status import GetWellPadsStatusUseCase


router = APIRouter()


@router.get("", response_model=WellPadsStatus)
def get_well_pads_status(
    investment_project_id: int,
    monitoring: Annotated[str, Query(pattern=r"^\d{4} [\w\dА-Яа-я-]+$")],
    uow_manager: SyncUnitOfWorkManagerDep,
    session: SyncSessionDep,
    ods_session: SyncODSSessionDep,
    mdm_session: SyncMDMSessionDep,
):
    get_well_pad_status_use_case = GetWellPadsStatusUseCase(
        investment_project_id=investment_project_id,
        monitoring=monitoring,
        uow_manager=uow_manager,
        gantt_builder=GanttLevelQueryBuilder(ods_session),
        session=session,
        mdm_session=mdm_session,
        ods_session=ods_session,
    )
    response_model = get_well_pad_status_use_case()
    return response_model
