from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import ForeignKey
from sqlalchemy import Index
from sqlalchemy import String
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.operations import OperationTypeEnum
from models.projects.investment_projects import InvestmentProjectModel

if TYPE_CHECKING:
    from models.projects.projects import ProjectModel
    from models.messages_assignments.messages import MessageModel
    from models.messages_assignments.assignments import AssignmentModel


class OperationModel(Base):
    __tablename__ = "operations"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    gant_operation_id: Mapped[int | None] = mapped_column(BigInteger)
    mvz_code: Mapped[str | None] = mapped_column(String(255))
    project_code: Mapped[str | None] = mapped_column(String(255))
    operation_name: Mapped[str] = mapped_column(String(255))
    operation_type: Mapped[OperationTypeEnum | None] = mapped_column(
        postgresql.ENUM(
            OperationTypeEnum,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )

    project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.projects.id", name="fk_operations_project_id"),
        nullable=True,
    )

    invest_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id", name="fk_operations_invest_project_id"
        ),
        nullable=True,
    )

    project: Mapped["ProjectModel"] = relationship(
        "ProjectModel", back_populates="operations"
    )

    invest_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="operations"
    )

    messages: Mapped[list["MessageModel"]] = relationship(
        "MessageModel", back_populates="operation"
    )

    assignments: Mapped[list["AssignmentModel"]] = relationship(
        "AssignmentModel", back_populates="operation"
    )

    __table_args__ = (
        Index(
            "idx_operations_project_code_mvz_code",
            "project_code",
            "mvz_code",
            unique=True,
            postgresql_where="operation_type = 'project'",
        ),
        Index(
            "idx_operations_invest_project_id_operation_name",
            "invest_project_id",
            "operation_name",
            unique=True,
            postgresql_where="operation_type = 'investment_project'",
        ),
        Index(
            "idx_operations_project_code_mvz_code_operation_name",
            "project_code",
            "mvz_code",
            "operation_name",
            unique=True,
            postgresql_where="operation_type = 'operation'",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return (
            f"<gant_operation_id={self.gant_operation_id}, mvz_code={self.mvz_code},"
            f" project_code={self.project_code}, operation_name={self.operation_name}>"
        )
