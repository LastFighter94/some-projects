from dataclasses import dataclass

from sqlalchemy.orm import Session

from enums.project_type import ProjectType
from mdm.dals.df16_value import DF16ValueDAL
from mdm.dals.mdm import MdmDAL
from mdm.factories.df16_project import MDMProjectFactory


@dataclass
class MDMLoadProjects:
    ods_session: Session
    mdm_session: Session

    def run(self):
        df16_value_dal = DF16ValueDAL(self.ods_session)
        mdm_dal = MdmDAL(self.mdm_session)

        projects = []

        # Получение кустовых площадок
        df16_records = df16_value_dal.get_records(
            name_pattern="Обустройство кустовой площадки%"
        )
        well_pads = MDMProjectFactory.create(df16_records, ProjectType.WELL_PAD)

        # Получение в mdm названий кустовых площадок
        project_code_on_well_pad_name = mdm_dal.get_well_pads_names_by_project_codes(
            project_codes=[x.project_code for x in well_pads]
        )
        for well_pad in well_pads:
            well_pad_name = project_code_on_well_pad_name.get(well_pad.project_code)

            if well_pad_name:
                well_pad.name = well_pad_name

        projects.extend(well_pads)

        # Получение нефтегазопроводов
        df16_records = df16_value_dal.get_records(name_pattern="%нефтегазопровод%")
        oil_gas_pipelines = MDMProjectFactory.create(
            df16_records, ProjectType.OIL_GAS_PIPELINE
        )
        projects.extend(oil_gas_pipelines)

        # Получение парков хранения
        df16_records = df16_value_dal.get_records(name_pattern="Парк хранения%")
        storage_parks = MDMProjectFactory.create(df16_records, ProjectType.STORAGE_PARK)
        projects.extend(storage_parks)

        # Получение БУОС
        df16_records = df16_value_dal.get_records(name_pattern="%БУОС%")
        buos = MDMProjectFactory.create(df16_records, ProjectType.BUOS)
        # Должны быть загружены только проекты БУОС с данными мвз-кодами
        buos = [
            project
            for project in buos
            if project.mvz_code
            in (
                "МВЗ013326",
                "МВЗ014673",
                "МВЗ015782",
            )
        ]
        projects.extend(buos)

        # Получение ПСП
        df16_records = df16_value_dal.get_records(name_pattern="%ПСП%")
        psp = MDMProjectFactory.create(df16_records, ProjectType.PSP)
        projects.extend(psp)

        # Получение в mdm названий инвестиционных проектов
        project_code_on_invest_project_name = (
            mdm_dal.get_invest_project_names_by_project_codes(
                project_codes=[x.project_code for x in projects]
            )
        )

        # Связывание проектов с инвестиционными проектами
        projects_linked_to_investment_projects = []
        for project in projects:
            invest_project_name = project_code_on_invest_project_name.get(
                project.project_code
            )
            if invest_project_name:
                project.invest_project_name = invest_project_name
                projects_linked_to_investment_projects.append(project)

        return projects_linked_to_investment_projects
