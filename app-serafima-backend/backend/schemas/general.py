from datetime import date
from datetime import datetime


def convert_datetime(dt: datetime) -> str:
    return dt.strftime("%d.%m.%Y %H:%M")


def convert_date(dt: date) -> str:
    return dt.strftime("%d.%m.%Y")
