from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import MiningInformDataError
from exceptions.api import MiningInformDataNotFoundError
from exceptions.api import MiningInformGroupDataError
from exceptions.api import MiningInformGroupInUseError
from exceptions.api import MiningInformGroupNotFoundError
from models.temp.mining.mining_inform_data import MiningInformDataModel
from models.temp.mining.mining_inform_group import MiningInformGroupModel
from schemas.temp.mining.mining_inform_data import MiningInformDataForm
from schemas.temp.mining.mining_inform_group import MiningInformGroupForm


@dataclass
class MiningInformRepository:
    session: Session

    def create_mining_inform_group(
        self, creation_data: MiningInformGroupForm, user_id: int
    ):
        try:
            mining_inform_group = MiningInformGroupModel(
                title=creation_data.title,
                created_by_id=user_id,
                updated_by_id=user_id,
                updated_at=datetime.now(),
            )
            self.session.add(mining_inform_group)
            self.session.flush()
        except Exception:
            raise MiningInformGroupDataError
        return mining_inform_group

    def get_all_mining_inform_groups(self):
        stmt = select(MiningInformGroupModel).order_by(MiningInformGroupModel.id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_mining_inform_group_by_id(self, mining_inform_group_id: int):
        stmt = select(MiningInformGroupModel).where(
            MiningInformGroupModel.id == mining_inform_group_id
        )
        result = self.session.execute(stmt).scalars().one_or_none()
        if not result:
            raise MiningInformGroupNotFoundError
        return result

    def delete_mining_inform_group(self, mining_inform_group_id: int):
        stmt = select(MiningInformDataModel).where(
            MiningInformDataModel.group_id == mining_inform_group_id
        )
        result = self.session.execute(stmt).scalars().first()
        if result:
            raise MiningInformGroupInUseError
        stmt = select(MiningInformGroupModel).where(
            MiningInformGroupModel.id == mining_inform_group_id
        )
        result = self.session.execute(stmt).scalars().first()
        if result:
            self.session.delete(result)
            return self.session.flush()
        raise MiningInformGroupNotFoundError

    def update_mining_inform_group(
        self,
        mining_inform_group_id: int,
        update_data: MiningInformGroupForm,
        user_id: int,
    ):
        stmt = select(MiningInformGroupModel).where(
            MiningInformGroupModel.id == mining_inform_group_id
        )
        result = self.session.execute(stmt).scalars().first()
        if not result:
            raise MiningInformGroupNotFoundError
        try:
            for key, value in dict(update_data).items():
                if value is not None:
                    setattr(result, key, value)
            result.updated_by_id = user_id
            self.session.flush()
        except Exception:
            raise MiningInformGroupDataError
        return result

    def create_mining_inform_data(self, creation_data: MiningInformDataForm):
        try:
            mining_inform_group = MiningInformDataModel(**dict(creation_data))
            self.session.add(mining_inform_group)
            self.session.flush()
        except Exception:
            raise MiningInformDataError
        return mining_inform_group

    def get_all_mining_inform_datas(self, investment_project_id: int | None = None):
        stmt = select(MiningInformDataModel)
        if investment_project_id:
            stmt = stmt.where(
                MiningInformDataModel.investment_project_id == investment_project_id
            )
        stmt = stmt.order_by(MiningInformDataModel.id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_mining_inform_data_by_id(self, mining_inform_data_id: int):
        stmt = select(MiningInformDataModel).where(
            MiningInformDataModel.id == mining_inform_data_id
        )
        result = self.session.execute(stmt).scalars().all()
        if not result:
            raise MiningInformDataNotFoundError
        return result

    def delete_mining_inform_data(self, mining_inform_data_id: int):
        stmt = select(MiningInformDataModel).where(
            MiningInformDataModel.id == mining_inform_data_id
        )
        result = self.session.execute(stmt).scalars().first()
        if result:
            self.session.delete(result)
            return self.session.flush()
        raise MiningInformDataNotFoundError

    def update_mining_inform_data(
        self, mining_inform_data_id: int, update_data: MiningInformDataForm
    ):
        stmt = select(MiningInformDataModel).where(
            MiningInformDataModel.id == mining_inform_data_id
        )
        result = self.session.execute(stmt).scalars().first()
        if not result:
            raise MiningInformDataNotFoundError
        try:
            for key, value in dict(update_data).items():
                if value is not None:
                    setattr(result, key, value)
            self.session.flush()
        except Exception:
            raise MiningInformDataError
        return result
