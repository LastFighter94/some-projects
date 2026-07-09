from schemas import ConfBaseModel


class IssueMessage(ConfBaseModel):
    status: str
    invest_project_name: str
    project_name: str | None
    location: str | None  # Участок, более детальное местоположение проблемы
    operation_name: str | None  # операция, к которой привязана проблема
    issue_name: str | None  # наименование проблемы
    message: str | None  # Сообщение
    order: str | None  # Поручение
    responsible: str | None
    deadline: str | None
    source: str | None
