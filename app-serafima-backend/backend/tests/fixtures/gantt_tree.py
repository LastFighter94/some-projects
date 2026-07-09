import pytest
from sqlalchemy import select

from mdm.models import MDMGanttTree


@pytest.fixture
def get_gant_tree_node_by_id(mdm_session):
    def inner(node_id: int):
        stmt = select(MDMGanttTree).where(MDMGanttTree.id == node_id)
        return mdm_session.execute(stmt).scalar_one_or_none()

    return inner
