"""Fix primary key on users_roles

Revision ID: 80db953270d2
Revises: 2392cbb76345
Create Date: 2024-11-14 18:59:22.384378

"""
from typing import Sequence
from typing import Union

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "80db953270d2"
down_revision: Union[str, None] = "2392cbb76345"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("ALTER TABLE serafima.users_roles DROP CONSTRAINT users_roles_pkey;")
    op.execute(
        "ALTER TABLE serafima.users_roles ADD CONSTRAINT users_roles_pkey PRIMARY KEY (user_id, role_id, investment_project_id);"
    )


def downgrade() -> None:
    op.execute("ALTER TABLE serafima.users_roles DROP CONSTRAINT users_roles_pkey;")
    op.execute(
        "ALTER TABLE serafima.users_roles ADD CONSTRAINT users_roles_pkey PRIMARY KEY (user_id, role_id);"
    )
