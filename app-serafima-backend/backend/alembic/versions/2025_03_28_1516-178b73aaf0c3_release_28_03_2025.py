"""release_28_03_2025

Revision ID: 178b73aaf0c3
Revises: acbde2a68906, 29428def53da, a9c61321cf5b, 82dfad83a4f0
Create Date: 2025-03-28 15:16:55.595988

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '178b73aaf0c3'
down_revision: Union[str, None] = ('acbde2a68906', '29428def53da', 'a9c61321cf5b', '82dfad83a4f0')
branch_labels: Union[str, Sequence[str], None] = ('release_28_03_2025',)
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
