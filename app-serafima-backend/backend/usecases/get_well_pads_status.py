from collections import defaultdict
from dataclasses import dataclass
from datetime import date
from typing import Iterable
from typing import Sequence

from sqlalchemy import bindparam
from sqlalchemy import String
from sqlalchemy import text
from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from mdm.dals.gant_tree_DAL import GanttLevelQueryBuilder
from mdm.models import MDMGanttTree
from schemas.well_pads_status import GeologicTrafficLightItem
from schemas.well_pads_status import WellPadOperationStatus
from schemas.well_pads_status import WellPadsStatus
from schemas.well_pads_status import WellPadStatus


@dataclass
class GetWellPadsStatusUseCase:
    investment_project_id: int
    monitoring: str
    uow_manager: SyncUnitOfWorkManager
    gantt_builder: GanttLevelQueryBuilder
    session: Session
    mdm_session: Session
    ods_session: Session

    def __call__(self) -> WellPadsStatus:
        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_id(
                self.investment_project_id
            )
            if investment_project is None:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект c идентификатором {self.investment_project_id} не найден в базе данных"
                )

            investment_project_name = investment_project.name

        gantt_data = self._get_gantt_data(
            investment_project_name=investment_project_name,
            monitoring=self.monitoring,
        )

        well_pads = gantt_data.get("well_pads")
        operations = gantt_data.get("well_pads_operations")

        well_pad_id_on_operation = defaultdict(list)

        for operation in operations:
            well_pad_id_on_operation[operation.parent_id].append(operation)

        well_pad_project_codes = [x.project_code for x in well_pads]

        project_codes_on_geologic_traffic_light = self._get_geologic_traffic_light(
            well_pad_project_codes
        )

        project_codes_on_development_well_pad = (
            self._get_status_for_development_well_pad(well_pad_project_codes)
        )
        project_codes_on_temporary_solutions = self._get_status_for_temporary_solutions(
            well_pad_project_codes
        )

        result = []

        for well_pad in well_pads:
            well_pad_operation_status = self._get_well_pad_operations_status_objs(
                operations=well_pad_id_on_operation[well_pad.id]
            )
            if well_pad.project_code in project_codes_on_development_well_pad:
                well_pad_operation_status.append(
                    project_codes_on_development_well_pad[well_pad.project_code]
                )

            if well_pad.project_code in project_codes_on_temporary_solutions:
                well_pad_operation_status.extend(
                    project_codes_on_temporary_solutions[well_pad.project_code]
                )

            well_pad_traffic_light = project_codes_on_geologic_traffic_light.get(
                well_pad.project_code, []
            )

            result.append(
                WellPadStatus(
                    name=well_pad.operation_name,
                    project_code=well_pad.project_code,
                    mvz_code=well_pad.mvz_code,
                    tree_gant_id=well_pad.id,
                    operations=well_pad_operation_status,
                    geologic_traffic_light=well_pad_traffic_light,
                )
            )

        return WellPadsStatus(data=result)

    @staticmethod
    def calculate_status(start: date | None, finish: date | None) -> None | float:
        if start is None or finish is None:
            return None

        current_day = date.today()

        status = (current_day - start).days / (finish - start).days * 100

        if status > 100:
            status = 100
        elif status < 0:
            status = 0

        return round(status, 2)

    def _get_gantt_data(
        self, investment_project_name: str, monitoring: str
    ) -> dict[str, Sequence[MDMGanttTree]]:
        qb = self.gantt_builder

        result = {"well_pads": [], "well_pads_operations": []}

        qb.with_operation_name(investment_project_name)
        qb.with_monitoring(monitoring)
        level_1 = qb.get_level(1)

        if len(level_1) != 1:
            return result

        qb.with_parent_id(level_1[0].id)
        qb.with_operation_name_pattern("Кустовая площадка%")
        level_2 = qb.get_level(2)

        qb.with_parent_ids((x.id for x in level_2))
        qb.with_operation_names(
            (
                "Земельный отвод",
                "График строительства КП и коммуникаций",
                "График строительства скважин",
                "Нефтегазопровод",
                "Водовод",
            )
        )
        level_3 = qb.get_level(3)

        result["well_pads"] = level_2
        result["well_pads_operations"] = level_3

        return result

    def _get_well_pad_operations_status_objs(
        self, operations: Iterable[MDMGanttTree]
    ) -> list[WellPadOperationStatus]:
        result = []

        for operation in operations:
            plan = self.calculate_status(
                start=operation.started_plan, finish=operation.finished_plan
            )
            fact = self.calculate_status(
                start=operation.started_fact, finish=operation.finished_fact
            )

            result.append(
                WellPadOperationStatus(
                    name=operation.operation_name,
                    project_code=operation.project_code,
                    mvz_code=operation.mvz_code,
                    tree_gant_id=operation.id,
                    plan=plan,
                    fact=fact,
                )
            )

        return result

    def _get_geologic_traffic_light(
        self, project_codes: Iterable[str]
    ) -> dict[str, list[GeologicTrafficLightItem]]:
        stmt = text(
            """
            SELECT
                pad.global_id,
                project.global_code
            FROM
                mdm.hub_pad pad
            JOIN
                mdm.hub_project project
                ON pad.source_data LIKE '%' || project.global_id || '%'
            WHERE
                project.global_code IN :project_codes
            """
        ).bindparams(
            bindparam("project_codes", expanding=True, type_=String()),
            project_codes=project_codes,
        )
        objs = self.mdm_session.execute(stmt).all()

        global_ids_on_project_codes = {obj.global_id: obj.global_code for obj in objs}

        stmt = text(
            """
            SELECT
                prw.pad_guid_1c,
                wp.id
            FROM
                ipr.prognose_wellpad prw
            JOIN
                ipr.wells_pad wp ON prw.id = wp.integrated_pad_id
            WHERE
                prw.pad_guid_1c IN :global_ids
            """
        ).bindparams(
            bindparam("global_ids", expanding=True, type_=String()),
            global_ids=tuple(global_ids_on_project_codes),
        )
        objs = self.ods_session.execute(stmt).all()

        well_pad_ids_on_global_ids = {obj.id: obj.pad_guid_1c for obj in objs}

        stmt = text(
            """
            SELECT
                DISTINCT ON (sig.well_pad_id, sig.type_id)
                sig.well_pad_id,
                tp.name as type,
                st.name as status
            FROM
                ipr.infrastructure_infrastructuresignal sig
            JOIN
                ipr.infrastructure_signalstatus st ON sig.status_id = st.id
            JOIN
                ipr.infrastructure_signaltype tp ON sig.type_id = tp.id
            WHERE
                sig.well_pad_id in :well_pad_ids
            ORDER BY
                sig.well_pad_id,
                sig.type_id,
                sig.updated_datetime DESC;
            """
        ).bindparams(
            bindparam("well_pad_ids", expanding=True),
            well_pad_ids=tuple(well_pad_ids_on_global_ids),
        )
        rows = self.ods_session.execute(stmt).all()

        project_codes_on_traffic_light = defaultdict(list)

        for row in rows:
            global_id = well_pad_ids_on_global_ids[row.well_pad_id]
            project_code = global_ids_on_project_codes[global_id]

            project_codes_on_traffic_light[project_code].append(
                GeologicTrafficLightItem(type=row.type, status=row.status)
            )

        return dict(project_codes_on_traffic_light)

    def _get_status_for_development_well_pad(
        self, project_codes: Iterable[str]
    ) -> dict[str, list[WellPadOperationStatus]]:
        stmt = text(
            """
            select
                a3.project_code,
                a3.plan_smr,
                a3.fact_smr,
                a3.name,
                a3.mvz_project_id
            from
                "temp"."a3-pir_smr" a3
            where
                a3.project_code in :project_codes
        """
        ).bindparams(
            bindparam("project_codes", expanding=True, type_=String()),
            project_codes=project_codes,
        )
        rows = self.session.execute(stmt).all()

        key_on_operations = defaultdict(list)

        for row in rows:
            key_on_operations[(row.project_code, row.name)].append(row)

        result = {}
        for (project_code, _), operations in key_on_operations.items():
            if len(operations) > 1:
                # Для одного проекта может быть несколько записей,
                # находим среднее арифметическое плана и факта
                plan = round(
                    sum([self._str_percent_to_float(x.plan_smr) for x in operations])
                    / len(operations),
                    2,
                )
                fact = round(
                    sum([self._str_percent_to_float(x.fact_smr) for x in operations])
                    / len(operations),
                    2,
                )
            elif len(operations) == 1:
                plan = self._str_percent_to_float(operations[0].plan_smr)
                fact = self._str_percent_to_float(operations[0].fact_smr)
            else:
                continue

            result[project_code] = WellPadOperationStatus(
                name="Обустройство кустовой площадки",
                project_code=project_code,
                mvz_code=", ".join([x.mvz_project_id for x in operations]),
                plan=plan if plan < 100 else 100,
                fact=fact if fact < 100 else 100,
            )

        return result

    def _get_status_for_temporary_solutions(
        self, project_codes: Iterable[str]
    ) -> dict[str, list[WellPadOperationStatus]]:
        stmt = text(
            """
            select
                pts.project_code,
                pts.plan,
                pts.fact,
                pts.name
            from
                "temp"."Primavera_temporary_solutions" pts
            where
                pts.project_code in :project_codes
        """
        ).bindparams(
            bindparam("project_codes", expanding=True, type_=String()),
            project_codes=project_codes,
        )
        rows = self.session.execute(stmt).all()

        project_codes_on_operations = defaultdict(list)

        for row in rows:
            project_codes_on_operations[row.project_code].append(
                WellPadOperationStatus(
                    name="Временные решения",
                    project_code=row.project_code,
                    mvz_code=None,
                    tree_gant_id=None,
                    plan=self._str_percent_to_float(row.plan),
                    fact=self._str_percent_to_float(row.fact),
                )
            )

        return project_codes_on_operations

    @staticmethod
    def _str_percent_to_float(str_percent: str) -> int:
        try:
            return round(float(str_percent.replace("%", "")), 2)
        except ValueError:
            return 0
