from sqlalchemy import select
from sqlalchemy import tuple_

from database import SyncMDMSessionFactory
from database import SyncODSSessionFactory
from database import SyncSessionFactory
from database.unit_of_work import SyncUnitOfWork
from mdm.load_projects import MDMLoadProjects
from mdm.models import MDMGanttTree
from models import OperationModel
from models import ProjectModel
from repositories.operations import SyncOperationsRepository
from repositories.projects import CreateProjectDTO


def load_projects_from_mdm():
    with SyncODSSessionFactory() as ods_session:
        with SyncMDMSessionFactory() as mdm_session:
            ods_load_projects = MDMLoadProjects(
                ods_session=ods_session, mdm_session=mdm_session
            )
            projects_from_df_16 = ods_load_projects.run()

    if not projects_from_df_16:
        return

    with SyncSessionFactory() as session:
        uow = SyncUnitOfWork(session)

        invest_projects_names = [x.invest_project_name for x in projects_from_df_16]
        uow.invest_projects.bulk_insert_by_names(invest_projects_names)
        uow.commit()

        invest_project_name_on_id = uow.invest_projects.get_lower_names_on_ids()

        projects_data_to_insert = []

        for project in projects_from_df_16:
            invest_project_name = project.invest_project_name.lower()
            invest_project_id = invest_project_name_on_id[invest_project_name]

            projects_data_to_insert.append(
                CreateProjectDTO(
                    name=project.name,
                    project_code=project.project_code,
                    mvz_code=project.mvz_code,
                    investment_project_id=invest_project_id,
                    type=project.type,
                )
            )

        uow.projects.bulk_upsert(projects_data_to_insert)
        uow.commit()


def set_finished_plan_to_projects():
    with SyncSessionFactory() as session:
        stmt = select(ProjectModel)
        projects = session.scalars(stmt).all()
        uniq_key_on_project = {
            (project.project_code.strip(), project.mvz_code.strip()): project
            for project in projects
        }

        with SyncODSSessionFactory() as ods_session:
            stmt = (
                select(
                    MDMGanttTree.project_code,
                    MDMGanttTree.mvz_code,
                    MDMGanttTree.finished_plan,
                    MDMGanttTree.finished_fact,
                    MDMGanttTree.monitoring,
                    MDMGanttTree.is_approved,
                )
                .where(
                    tuple_(MDMGanttTree.project_code, MDMGanttTree.mvz_code).in_(
                        uniq_key_on_project
                    )
                )
                .where(MDMGanttTree.level == 2)
                .where(
                    MDMGanttTree.finished_plan.is_not(None),
                    MDMGanttTree.project_code.is_not(None),
                    MDMGanttTree.mvz_code.is_not(None),
                )
                .order_by(
                    MDMGanttTree.project_code,
                    MDMGanttTree.mvz_code,
                    MDMGanttTree.monitoring,
                )
            )
            mdm_results = ods_session.execute(stmt).fetchall()

        current_project = None
        _finished_plan = None
        _finished_fact = None
        _plan_fact_delta = 0
        for (
            project_code,
            mvz_code,
            finished_plan,
            finished_fact,
            monitoring,
            is_approved,
        ) in mdm_results:
            project: ProjectModel = uniq_key_on_project.get(
                (project_code.strip(), mvz_code.strip())
            )
            if not project:
                continue
            # На один проект может быть несколько записей TM-мониторинга после СД-мониторинга
            if current_project and current_project.name != project.name:
                current_project.finished_plan = _finished_plan
                current_project.plan_fact_days_delta = _plan_fact_delta
                session.add(current_project)

                _finished_plan = None
                _finished_fact = None
                _plan_fact_delta = 0

            current_project = project

            if monitoring.find("СД") >= 0:
                _finished_plan = finished_plan
            # Ищем ТМ- или М-. Идет по сортировке к последнему ТМ
            if monitoring.find("М-") >= 0 and is_approved:
                _finished_fact = finished_fact
            if _finished_plan and _finished_fact:
                if _finished_fact >= _finished_plan:
                    _plan_fact_delta = (_finished_fact - _finished_plan).days
                else:
                    _plan_fact_delta = -(_finished_plan - _finished_fact).days

        # Последний проект сохраняем после цикла
        if current_project:
            current_project.finished_plan = _finished_plan
            current_project.plan_fact_days_delta = _plan_fact_delta
            session.add(current_project)

        session.commit()


def compare_ods_operations_ids():
    with SyncSessionFactory() as session:
        stmt_operations = select(OperationModel.gant_operation_id)
        session_results = session.execute(stmt_operations).scalars().all()

    with SyncODSSessionFactory() as ods_session:
        stmt_ods = select(
            MDMGanttTree.id,
            MDMGanttTree.project_code,
            MDMGanttTree.mvz_code,
            MDMGanttTree.operation_name,
        ).where(MDMGanttTree.id.in_(session_results))
        ods_results = ods_session.execute(stmt_ods).all()

    with SyncSessionFactory() as session:
        operations_repo = SyncOperationsRepository(session)
        for operations, gant_operations in zip(session_results, ods_results):
            if operations != gant_operations[0]:
                print(
                    f"Operation {operations} has different id in ODS: {gant_operations[0]}"
                )
                operations_repo.update_operation_id(operations, gant_operations[0])
