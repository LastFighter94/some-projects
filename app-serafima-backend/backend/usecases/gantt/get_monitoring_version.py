from sqlalchemy import select
from sqlalchemy.orm import Session

from mdm.models import MDMGanttTree


def get_monitoring_versions_response(session: Session):
    """
    Fetch monitoring versions from database.
    :param session:
    :return:
    """
    stmt = select(MDMGanttTree.monitoring).distinct()
    query = session.execute(stmt)
    rows = query.fetchall()
    result = [row[0] for row in rows]
    return result
