from __future__ import annotations

from abc import ABC
from abc import abstractmethod
from typing import TYPE_CHECKING


if TYPE_CHECKING:
    from database.unit_of_work import SyncUnitOfWork


class DomainCommand(ABC):
    @abstractmethod
    def execute(self, *, uow: SyncUnitOfWork | None = None):
        pass
