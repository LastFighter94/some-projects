from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from schemas.temp.capex import CapexDTO
from services.temp.capex_parser import parce_capex

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class UploadCapexFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        rows = parce_capex(self.file.file)

        pydantic_objs = []
        for row in rows:
            for k, v in row.items():
                pydantic_objs.append(
                    CapexDTO(
                        source="capex_fact",
                        category=row["Наименование"],
                        monitoring=str(k) if k != "Наименование" else None,
                        value=v if v != row["Наименование"] else None,
                    )
                )
        objs_to_create = [
            obj
            for obj in pydantic_objs
            if obj.value is not None and obj.monitoring is not None
        ]
        with self.uow_manager as uow:
            uow.capex.bulk_create(objs_to_create)
