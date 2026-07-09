from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import Uuid
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models.projects.projects_checkpoints import ProjectCheckpointModel
    from models.users_access.assignments_history import UserAssignmentsHistoryModel
    from models.messages_assignments.readed_messages import ReadedMessagesModel
    from models.deviations import DeviationModel
    from models.users_access.roles import UsersRolesModel
    from models.users_access.positions import UsersPositionsModel
    from models.projects.investment_projects import (
        InvestmentProjectModel,
        UsersProjectsModel,
    )
    from models.users_access.positions import PositionModel
    from models.users_access.roles import RoleModel
    from models.temp.parser_data import ParserDataModel
    from models.temp.fa_parser_data import FactorAnalysisParserDataModel


class UserModel(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    sub: Mapped[str | None] = mapped_column(Uuid, unique=True, nullable=True)
    login: Mapped[str] = mapped_column(String(255), unique=True)
    work_email: Mapped[str] = mapped_column(String(255), unique=True)
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    first_name: Mapped[str] = mapped_column(String(50))
    last_name: Mapped[str] = mapped_column(String(50))
    patronymic: Mapped[str | None] = mapped_column(String(50), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )
    is_deleted: Mapped[bool] = mapped_column(Boolean, default=False)

    # relations
    roles: Mapped[list["RoleModel"]] = relationship(  # noqa
        back_populates="users",
        secondary="serafima.users_roles",
        overlaps="users_roles",
    )
    users_roles: Mapped[list["UsersRolesModel"]] = relationship(
        "UsersRolesModel",
        back_populates="user",
        overlaps="roles",
    )

    positions: Mapped[list["PositionModel"]] = relationship(  # noqa
        back_populates="users",
        secondary="serafima.users_positions",
        overlaps="users_positions",
    )
    users_positions: Mapped[list["UsersPositionsModel"]] = relationship(
        "UsersPositionsModel",
        back_populates="user",
        overlaps="positions",
    )

    assignment_history: Mapped[
        list["UserAssignmentsHistoryModel"]
    ] = relationship(  # noqa
        "UserAssignmentsHistoryModel",
        foreign_keys="UserAssignmentsHistoryModel.user_id",
        viewonly=True,
    )
    investment_projects: Mapped[list["InvestmentProjectModel"]] = relationship(  # noqa
        back_populates="users",
        secondary="serafima.users__invest_projects",
        overlaps="users_projects",
    )
    users_projects: Mapped[list["UsersProjectsModel"]] = relationship(
        "UsersProjectsModel",
        back_populates="user",
        overlaps="investment_projects",
    )

    projects_checkpoints: Mapped[List["ProjectCheckpointModel"]] = relationship(
        "ProjectCheckpointModel", back_populates="completed_by_user"
    )

    readed_messages: Mapped[list["ReadedMessagesModel"]] = relationship(
        "ReadedMessagesModel", back_populates="user"
    )

    deviations: Mapped[list["DeviationModel"]] = relationship(
        "DeviationModel", back_populates="user"
    )
    parser_data: Mapped[list["ParserDataModel"]] = relationship(
        "ParserDataModel", back_populates="updated_by"
    )

    fa_parser_data: Mapped[list["FactorAnalysisParserDataModel"]] = relationship(
        "FactorAnalysisParserDataModel", back_populates="updated_by"
    )
    __table_args__ = {"schema": "serafima"}

    @property
    def full_name(self):
        return f"{self.last_name} {self.first_name} {self.patronymic}"

    def __repr__(self):
        return f"User(ID: {self.id}, Login: {self.login})"
