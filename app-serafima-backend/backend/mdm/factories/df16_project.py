from collections import defaultdict

from enums.project_type import ProjectType
from mdm.dals.df16_value import DF16ValueDTO
from mdm.models import DF16Attrib
from schemas import ConfBaseModel


class DF16ProjectDTO(ConfBaseModel):
    name: str
    project_code: str
    mvz_code: str
    type: ProjectType
    invest_project_name: str | None = None


class MDMProjectFactory:
    @staticmethod
    def create(
        records: list[DF16ValueDTO], project_type: ProjectType
    ) -> list[DF16ProjectDTO]:
        data_by_row_ids = defaultdict(dict)

        for record in records:
            data_by_row_ids[record.row_id].update({record.attr_id: record.value})

        unique_data = {}

        for x in data_by_row_ids.values():
            mvz_code = x[DF16Attrib.MVZ_CODE].strip()
            project_code = x[DF16Attrib.PROJECT_CODE].strip()
            project_name = x[DF16Attrib.DF_NAME].strip()

            unique_data[(mvz_code, project_code)] = project_name

        projects = []

        for (mvz_code, project_code), name in unique_data.items():
            projects.append(
                DF16ProjectDTO(
                    name=name,
                    project_code=project_code,
                    mvz_code=mvz_code,
                    type=project_type,
                )
            )

        return projects
