"""merge 75c0a987e220 9d0cece0f5d4

Revision ID: 6c9907059b70
Revises: 75c0a987e220, 9d0cece0f5d4
Create Date: 2024-11-12 18:17:48.951491

"""
from typing import Sequence
from typing import Union


# revision identifiers, used by Alembic.
revision: str = "6c9907059b70"
down_revision: Union[str, None] = ("75c0a987e220", "9d0cece0f5d4")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
