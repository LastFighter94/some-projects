from datetime import datetime
from datetime import timedelta


def get_need_date(cur_date: datetime):
    cur_date = cur_date.replace(tzinfo=None)
    dt = cur_date - timedelta(days=1)
    return dt
