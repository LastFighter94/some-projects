from dataclasses import dataclass
from datetime import datetime

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel


class NotFoundIDS(ConfBaseModel):
    items: list[int]


@dataclass
class UpdateOpenLinksUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        df = pd.read_excel(self.file.file)
        df_dict = df.to_dict(orient="records")
        with self.uow_manager as uow:
            source_docs = uow.camunda.get_all_camunda_docs()

        not_found_ids = []
        for source_doc in source_docs:
            for row in df_dict:
                if (
                    row["mask_file_name"].strip() == source_doc.mask_file_name.strip()
                    and row["report_id"] == source_doc.report_id
                ):
                    with self.uow_manager as uow:
                        uow.camunda.update_open_cloud_link(
                            source_doc.id, row["open_cloud_link"]
                        )
                    break
            else:
                if (
                    source_doc.created_at.date()
                    > datetime.strptime("2025-02-27", "%Y-%m-%d").date()
                ):
                    not_found_ids.append(source_doc.id)

        return NotFoundIDS(items=not_found_ids)
