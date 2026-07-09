from dataclasses import dataclass
from datetime import datetime
from typing import Optional

from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.orm import Session

from exceptions.api import AssignmentNotFound
from models import CamundaQueryReportModel
from models.camunda.camunda_docs import CamundaDocsModel
from schemas.camunda.camunda import CamundaDocsDTO
from schemas.camunda.camunda import CamundaHandlerForm


@dataclass
class CamundaRepository:
    session: Session

    def get_camunda_files_assignments(self, email: str):
        stmt = (
            select(CamundaQueryReportModel)
            .where(CamundaQueryReportModel.responsibles.any(email))
            .order_by(CamundaQueryReportModel.created_at)
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_all_camunda_files_assignments(self, is_new: Optional[bool] = None):
        stmt = (
            select(CamundaQueryReportModel)
            .where(CamundaQueryReportModel.is_deleted.is_(False))
            .order_by(CamundaQueryReportModel.created_at)
        )
        if is_new:
            stmt = stmt.where(CamundaQueryReportModel.calendar_id == None)  # noqa
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_camunda_files_assignment_by_key(self, camunda_assignment_id: int):
        stmt = select(CamundaQueryReportModel).where(
            CamundaQueryReportModel.camunda_id == camunda_assignment_id
        )
        result = self.session.execute(stmt).scalar()
        return result

    def upload_camunda_assignment(self, creation_data: CamundaHandlerForm):
        model = CamundaQueryReportModel(
            camunda_id=creation_data.camunda_id,
            title=creation_data.title,
            content=creation_data.content,
            responsibles=[i.lower().strip() for i in creation_data.responsibles],
            owners=[i.lower().strip() for i in creation_data.owners],
            file_name=creation_data.file_name,
            file_path=creation_data.file_path,
            completion_date=creation_data.completion_date,
            document_id=creation_data.document_id,
        )
        self.session.add(model)
        self.session.flush()
        return model

    def change_file_status(
        self, camunda_id: str, uploaded_filenames: list[str], file_url: str
    ):
        stmt = (
            update(CamundaQueryReportModel)
            .where(CamundaQueryReportModel.camunda_id == camunda_id)
            .values(
                is_uploaded=True,
                actual_uploaded_file_names_list=uploaded_filenames,
                file_url=file_url,
                file_creation_date=datetime.now(),
            )
        )
        self.session.execute(stmt)

    def get_camunda_assignment_by_id(self, camunda_local_id: int):
        stmt = select(CamundaQueryReportModel).where(
            CamundaQueryReportModel.id == camunda_local_id
        )
        result = self.session.execute(stmt).scalar()
        if not result:
            raise AssignmentNotFound(f"Поручение с id = {camunda_local_id} не найдено")
        return result

    def get_all_camunda_docs(self):
        stmt = select(CamundaDocsModel)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_camunda_docs_by_report_id(self, report_id: int):
        stmt = select(CamundaDocsModel).where(CamundaDocsModel.report_id == report_id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def update_open_cloud_link(self, camunda_docs_id: int, open_cloud_link: str):
        stmt = (
            update(CamundaDocsModel)
            .where(CamundaDocsModel.id == camunda_docs_id)
            .values(open_cloud_link=open_cloud_link)
        )
        self.session.execute(stmt)

    def create_camunda_docs(self, camunda_docs: CamundaDocsDTO):
        new_obj = CamundaDocsModel(
            actual_uploaded_file_name=camunda_docs.actual_uploaded_file_name,
            mask_file_name=camunda_docs.mask_file_name,
            open_cloud_link=camunda_docs.open_cloud_link,
            created_by_id=camunda_docs.created_by_id,
            updated_by_id=camunda_docs.updated_by_id,
            report_id=camunda_docs.report_id,
            document_id=camunda_docs.document_id,
            file_creation_date=camunda_docs.file_creation_date,
            responsibles=camunda_docs.responsibles,
            download_file_link=camunda_docs.download_file_link,
            download_file_name=camunda_docs.download_file_name,
        )
        self.session.add(new_obj)
        self.session.flush()
        return new_obj

    def get_document_uploaded_files(self, document_id: int):
        stmt = select(CamundaDocsModel).where(
            CamundaDocsModel.document_id == document_id
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_uploaded_files_history(self, report_id: int):
        stmt = (
            select(CamundaDocsModel)
            .where(CamundaDocsModel.report_id == report_id)
            .order_by(CamundaDocsModel.created_at.desc())
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_camunda_files_assignment_by_id(self, camunda_id: int):
        stmt = select(CamundaQueryReportModel).where(
            CamundaQueryReportModel.id == camunda_id
        )
        result = self.session.execute(stmt).scalar()
        if not result:
            raise AssignmentNotFound(f"Поручение с id = {camunda_id} не найдено")
        return result
