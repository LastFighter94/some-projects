from datetime import date

from sqlalchemy.orm import Session

from models import InvestmentProjectModel
from models import PositionModel
from models import RoleModel
from models import UserModel
from models.users_access.assignments_history import ActionType
from models.users_access.assignments_history import UserAssignmentsHistoryModel


class SyncUserAssignmentsHistoryRepository:
    """ "Ведение логов пользователей по вопросам должностей и проектов"""

    def __init__(self, session: Session):
        self.session = session

    def _write_message(
        self,
        for_user: UserModel,
        comment: str,
        action_type: ActionType,
        created_by: UserModel,
    ):
        new_obj = UserAssignmentsHistoryModel(
            user_id=for_user.id,
            comment=comment,
            action_type=action_type,
            created_by=created_by,
        )
        self.session.add(new_obj)
        self.session.flush()

    def add_new_position(
        self, user: UserModel, position: PositionModel, created_by: UserModel = None
    ):
        comment = f"Пользователю {user} назначили новую должность {position}."
        return self._write_message(
            user, comment, ActionType.CHANGE_POSITION, created_by
        )

    def change_position(
        self,
        user: UserModel,
        previous_position: PositionModel,
        new_position: PositionModel,
        changed_by: UserModel = None,
    ):
        comment = f"Пользователю {user} изменили должность с {previous_position} на {new_position}."
        return self._write_message(
            user, comment, ActionType.CHANGE_POSITION, changed_by
        )

    def delete_position(
        self, user: UserModel, position: PositionModel, deleted_by: UserModel = None
    ):
        comment = f"Пользователя {user} освободили от должности {position}."
        return self._write_message(
            user, comment, ActionType.CHANGE_POSITION, deleted_by
        )

    def add_role(self, user: UserModel, role: RoleModel, created_by: UserModel = None):
        comment = f"Пользователю {user} назначили новую авторизационную роль {role}."
        return self._write_message(user, comment, ActionType.CHANGE_ROLE, created_by)

    def delete_role(
        self, user: UserModel, role: RoleModel, deleted_by: UserModel = None
    ):
        comment = f"Пользователя {user} освободили от авторизационной роли {role}."
        return self._write_message(user, comment, ActionType.CHANGE_ROLE, deleted_by)

    def add_project(
        self,
        user: UserModel,
        project: InvestmentProjectModel,
        created_by: UserModel = None,
    ):
        comment = f"Пользователю {user} назначили проект {project}."
        return self._write_message(user, comment, ActionType.CHANGE_PROJECT, created_by)

    def delete_project(
        self,
        user: UserModel,
        project: InvestmentProjectModel,
        deleted_by: UserModel = None,
    ):
        comment = f"Пользователя {user} убрали с проекта {project}."
        return self._write_message(user, comment, ActionType.CHANGE_PROJECT, deleted_by)

    def add_user_replacement(
        self,
        replaces_user: UserModel,
        replaced_user: UserModel,
        start_date: date,
        end_date: date,
    ):
        comment = f"Пользователя {replaced_user} будет замещать {replaces_user} с {start_date} по {end_date}."
        return self._write_message(
            replaced_user, comment, ActionType.CHANGE_USER_DATA, created_by=None
        )

    def remove_user_replacement(self, replaced_user: UserModel):
        comment = f"Удалено замещение пользователя {replaced_user}."
        return self._write_message(
            replaced_user, comment, ActionType.CHANGE_USER_DATA, created_by=None
        )

    def start_user_replacement(
        self,
        replaces_user: UserModel,
        replaced_user: UserModel,
        start_date: date,
        end_date: date,
    ):
        comment = f"У Пользователя {replaced_user} стартовало замещение сотрудником {replaces_user} с {start_date} по {end_date}."
        return self._write_message(
            replaced_user, comment, ActionType.CHANGE_USER_DATA, created_by=None
        )

    def end_user_replacement(
        self,
        replaces_user: UserModel,
        replaced_user: UserModel,
        start_date: date,
        end_date: date,
    ):
        comment = f"У Пользователя {replaced_user} закончен процесс замещение сотрудником {replaces_user} с {start_date} по {end_date}."
        return self._write_message(
            replaced_user, comment, ActionType.CHANGE_USER_DATA, created_by=None
        )
