from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class LandAllotmentModel(Base):
    __tablename__ = "LandAllotment"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    investment_project_id: Mapped[int | None]
    status: Mapped[str | None]
    organization: Mapped[str | None]
    operation_name: Mapped[str | None]
    mvz_code: Mapped[str | None]
    rental_agreement: Mapped[str | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    __table_args__ = (
        UniqueConstraint(
            "investment_project_id",
            "mvz_code",
            "operation_name",
            "rental_agreement",
            name="land_allotment_unique__constraint",
        ),
        {"schema": "temp"},
    )
