from datetime import datetime
from datetime import timedelta


def get_target_period(period: int):
    target_period = datetime.now() - timedelta(days=(period * 365))
    return target_period
