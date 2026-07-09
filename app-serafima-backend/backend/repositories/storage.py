from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import StorageAlreadyExists
from exceptions.api import StorageNotFound
from models.storage import StorageModel


@dataclass
class StorageRepository:
    session: Session

    def check_storage(self, name: str):
        check_storage = select(StorageModel).where(StorageModel.name == name)
        result = self.session.execute(check_storage).scalar()
        if result:
            raise StorageAlreadyExists

    def create(self, data: dict, name: str):
        self.check_storage(name)
        query = StorageModel(name=name, data=data)
        self.session.add(query)
        self.session.flush()
        return query

    def get(self, name: str):
        stmt = select(StorageModel).where(StorageModel.name == name)
        result = self.session.execute(stmt).scalar()
        return result

    def update(self, name: str, data: dict):
        stmt = select(StorageModel).where(StorageModel.name == name)
        result = self.session.execute(stmt).scalar()
        if result:
            result.data = data
            self.session.flush()
            return result
        else:
            raise StorageNotFound

    def get_names(self, search: str | None = None):
        stmt = select(StorageModel.name)
        if search:
            stmt = stmt.where(StorageModel.name.like(f"%{search}%"))
        result = self.session.execute(stmt).scalars().all()
        return result

    def delete(self, name: str):
        stmt = select(StorageModel).where(StorageModel.name == name)
        result = self.session.execute(stmt).scalar()
        if result:
            self.session.delete(result)
            self.session.flush()
            return True
        else:
            raise StorageNotFound
