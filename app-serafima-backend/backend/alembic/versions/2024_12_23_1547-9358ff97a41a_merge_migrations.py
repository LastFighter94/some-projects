"""empty message

Revision ID: 9358ff97a41a
Revises: 5bbe91852d74, d5ffd87fcb42
Create Date: 2024-12-23 15:47:11.346325

"""
from typing import Sequence
from typing import Union


# revision identifiers, used by Alembic.
revision: str = "9358ff97a41a"
down_revision: Union[str, None] = ("5bbe91852d74", "d5ffd87fcb42")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
