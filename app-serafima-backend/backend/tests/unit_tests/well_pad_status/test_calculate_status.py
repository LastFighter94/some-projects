from datetime import date
from datetime import timedelta

from usecases.get_well_pads_status import GetWellPadsStatusUseCase


def test_none_start():
    """Проверяем случай, когда start = None"""

    assert GetWellPadsStatusUseCase.calculate_status(None, date.today()) is None


def test_none_finish():
    """Проверяем случай, когда finish = None"""

    assert GetWellPadsStatusUseCase.calculate_status(date.today(), None) is None


def test_both_none():
    """Проверяем случай, когда оба значения None"""

    assert GetWellPadsStatusUseCase.calculate_status(None, None) is None


def test_start_before_today():
    """Проверяем случай, когда дата начала в прошлом и дата завершения в будущем"""

    start = date.today() - timedelta(days=5)
    finish = date.today() + timedelta(days=5)
    assert GetWellPadsStatusUseCase.calculate_status(start, finish) == 50


def test_today_equals_start():
    """Проверяем случай, когда сегодня = start"""

    start = date.today()
    finish = date.today() + timedelta(days=10)
    assert GetWellPadsStatusUseCase.calculate_status(start, finish) == 0


def test_today_equals_finish():
    """Проверяем случай, когда сегодня = finish"""

    start = date.today() - timedelta(days=10)
    finish = date.today()
    assert GetWellPadsStatusUseCase.calculate_status(start, finish) == 100


def test_today_before_start():
    """Проверяем случай, когда сегодня перед start"""

    start = date.today() + timedelta(days=5)
    finish = date.today() + timedelta(days=10)
    assert GetWellPadsStatusUseCase.calculate_status(start, finish) == 0


def test_today_after_finish():
    """Проверяем случай, когда сегодня после finish"""

    start = date.today() - timedelta(days=10)
    finish = date.today() - timedelta(days=5)
    assert GetWellPadsStatusUseCase.calculate_status(start, finish) == 100
