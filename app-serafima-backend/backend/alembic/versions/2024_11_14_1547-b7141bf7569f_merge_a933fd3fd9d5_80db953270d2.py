"""merge a933fd3fd9d5 80db953270d2

Revision ID: b7141bf7569f
Revises: a933fd3fd9d5, 80db953270d2
Create Date: 2024-11-14 15:47:03.297618

"""
from typing import Sequence
from typing import Union


# revision identifiers, used by Alembic.
revision: str = "b7141bf7569f"
down_revision: Union[str, None] = ("a933fd3fd9d5", "80db953270d2")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
