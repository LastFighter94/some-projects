from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Index
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models import ProjectModel
    from models.news.news import NewsModel
    from models.operations import OperationModel
    from models.news.oper_news import OperNewsModel
    from models.news.milestone_news import MilestoneNewsModel
    from models.project_percent.temporary_solutions import TemporarySolutionsModel
    from models.project_percent.pir_smr import PirSmrModel
    from models.users_access.users import UserModel
    from models.temp.opex import OpexModel
    from models.users_access.roles import UsersRolesModel
    from models.projects.clusters import ClusterModel
    from models.temp.fa_parser_data import FactorAnalysisParserDataModel
    from models.tasks_1c_do import Tasks1CDoModel
    from models.temp.factor_analysis import FactorAnalysisModel


class InvestmentProjectModel(Base):
    __tablename__ = "investment_projects"
    __bind_key__ = "serafima"

    # fields
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String, nullable=True)
    mvz_code: Mapped[str] = mapped_column(String, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    # relationships
    cluster_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.clusters.id", ondelete="SET NULL"),
        default=None,
        nullable=True,
    )
    cluster: Mapped["ClusterModel"] = relationship(
        back_populates="investment_projects",
        lazy="selectin",
    )

    projects: Mapped[List["ProjectModel"]] = relationship(
        back_populates="investment_project"
    )
    users: Mapped[List["UserModel"]] = relationship(  # noqa
        back_populates="investment_projects",
        secondary="serafima.users__invest_projects",
        overlaps="users_projects",
    )
    users_projects: Mapped[list["UsersProjectsModel"]] = relationship(
        "UsersProjectsModel",
        back_populates="project",
        overlaps="users",
    )
    operations: Mapped[List["OperationModel"]] = relationship(
        "OperationModel",
        back_populates="invest_project",
    )

    news: Mapped[List["NewsModel"]] = relationship(
        "NewsModel",
        back_populates="investment_project",
    )

    oper_news: Mapped[List["OperNewsModel"]] = relationship(
        "OperNewsModel",
        back_populates="invest_project",
    )

    milestone_news: Mapped[List["MilestoneNewsModel"]] = relationship(
        "MilestoneNewsModel",
        back_populates="invest_project",
    )

    temporary_solutions: Mapped[list["TemporarySolutionsModel"]] = relationship(
        "TemporarySolutionsModel",
        back_populates="investment_project",
    )

    pir_smr: Mapped[list["PirSmrModel"]] = relationship(
        "PirSmrModel",
        back_populates="investment_project",
    )
    opexes: Mapped[list["OpexModel"]] = relationship(
        "OpexModel", back_populates="investment_project"
    )

    users_roles: Mapped[list["UsersRolesModel"]] = relationship(
        "UsersRolesModel", back_populates="investment_project"
    )
    fa_parser_data: Mapped[list["FactorAnalysisParserDataModel"]] = relationship(
        "FactorAnalysisParserDataModel",
        back_populates="investment_project",
    )
    tasks_1c_do: Mapped[list["Tasks1CDoModel"]] = relationship(
        "Tasks1CDoModel",
        back_populates="investment_project",
    )
    factor_analysis: Mapped[list["FactorAnalysisModel"]] = relationship(
        "FactorAnalysisModel",
        back_populates="investment_project",
    )

    __table_args__ = (
        Index("ix_unique_investment_project_name", func.lower(name), unique=True),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"InvProject(ID: {self.id}, Name: {self.name})"


class UsersProjectsModel(Base):
    """Таблица многие-ко-многим для User <--> InvestmentProjectModel"""

    __tablename__ = "users__invest_projects"

    user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"), primary_key=True
    )
    project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        primary_key=True,
    )

    # relations
    user: Mapped["UserModel"] = relationship(
        "UserModel",
        back_populates="users_projects",
        overlaps="investment_projects,users",
    )
    project: Mapped[InvestmentProjectModel] = relationship(
        "InvestmentProjectModel",
        back_populates="users_projects",
        overlaps="investment_projects,users",
    )

    __table_args__ = {"schema": "serafima"}
