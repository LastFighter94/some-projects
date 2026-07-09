import pytest
from factories import InvestmentProjectFactory
from factories import PermissionFactory
from factories import PositionFactory
from factories import RoleFactory
from factories import RolePermissionFactory
from factories import UserFactory
from factories import UsersRolesFactory
from fastapi import status
from helpers.users import (
    assert_user_model_and_user_data,
)

from schemas.users.user import UserResponseById

USERS_API_URL = "/api/v1/users/"
USERS_ROLES_API_URL = f"{USERS_API_URL}addRole"
USERS_POSITIONS_API_URL = f"{USERS_API_URL}changePosition"
USERS_PROJECTS_API_URL = f"{USERS_API_URL}addInvestmentProjects"


pytestmark = pytest.mark.truncate


def test_get_all_users(
    client, get_users_roles, get_users_positions, get_users_investment_projects
):
    # Arrange
    investment_project = InvestmentProjectFactory()
    user_model_1 = UserFactory(
        roles=[RoleFactory()],
        roles__investment_project=investment_project,
    )
    user_model_2 = UserFactory(positions=[PositionFactory()])
    user_model_3 = UserFactory(investment_projects=[InvestmentProjectFactory()])

    # Act
    response = client.get(USERS_API_URL)

    # Assert
    assert response.status_code == status.HTTP_200_OK

    users_from_response = response.json()["users"]
    assert len(users_from_response) == 3
    user_res_1, user_res_2, user_res_3 = users_from_response

    assert_user_model_and_user_data(expected=user_model_1, fact=user_res_1)
    assert_user_model_and_user_data(expected=user_model_2, fact=user_res_2)
    assert_user_model_and_user_data(expected=user_model_3, fact=user_res_3)

    roles_from_db = get_users_roles(user_model_1)
    assert len(roles_from_db) == len(user_res_1["roles"])
    assert roles_from_db[0].id == user_res_1["roles"][0]["id"]
    assert roles_from_db[0].name == user_res_1["roles"][0]["name"]

    positions_from_db = get_users_positions(user_model_2)
    assert len(positions_from_db) == len(user_res_2["positions"])
    assert positions_from_db[0].id == user_res_2["positions"][0]["id"]
    assert positions_from_db[0].name == user_res_2["positions"][0]["name"]

    projects_from_db = get_users_investment_projects(user_model_3)
    assert len(projects_from_db) == len(user_res_3["investment_projects"])
    assert projects_from_db[0].id == user_res_3["investment_projects"][0]["id"]
    assert projects_from_db[0].name == user_res_3["investment_projects"][0]["name"]


def test_get_user_by_id(client):
    user = UserFactory()

    response = client.get(USERS_API_URL + f"{user.id}")

    assert response.status_code == status.HTTP_200_OK
    user = UserResponseById(**response.json())
    assert user.id == user.id


def test_delete_user_by_id(client):
    user = UserFactory()

    response = client.delete(USERS_API_URL + f"{user.id}/")

    assert response.status_code == status.HTTP_204_NO_CONTENT
    response = client.get(USERS_API_URL + f"{user.id}")
    assert response.status_code == status.HTTP_404_NOT_FOUND


def test_create_users_roles__true(client, get_users_roles):
    investment_project = InvestmentProjectFactory()
    user = UserFactory(investment_projects=[investment_project])
    role = RoleFactory()

    response = client.post(
        USERS_ROLES_API_URL,
        json={
            "user_id": user.id,
            "role_id": role.id,
            "investment_project_id": investment_project.id,
        },
        headers={"Content-Type": "application/json"},
    )

    assert response.status_code == status.HTTP_200_OK
    roles_from_db = get_users_roles(user)
    assert response.json()["roles"][0]["id"] == roles_from_db[0].id


def test_create_users_roles__false(client):
    investment_project = InvestmentProjectFactory()
    user = UserFactory(investment_projects=[investment_project])
    role = RoleFactory()

    response = client.post(
        USERS_ROLES_API_URL,
        json={
            "user_id": user.id + 1,
            "role_id": role.id + 1,
            "investment_project_id": investment_project.id + 1,
        },
        headers={"Content-Type": "application/json"},
    )

    assert response.status_code == status.HTTP_404_NOT_FOUND


def test_create_users_positions__true(client, get_users_positions):
    user = UserFactory()
    position = PositionFactory()

    response = client.post(
        USERS_POSITIONS_API_URL,
        json={"user_id": user.id, "position_id": position.id},
        headers={"Content-Type": "application/json"},
    )

    assert response.status_code == status.HTTP_200_OK
    positions_from_db = get_users_positions(user)
    assert response.json()["positions"][0]["id"] == positions_from_db[0].id


def test_create_users_positions__false(client):
    user = UserFactory()
    position = PositionFactory()

    response = client.post(
        USERS_POSITIONS_API_URL,
        json={"user_id": user.id + 1, "position_id": position.id + 1},
        headers={"Content-Type": "application/json"},
    )

    assert response.status_code == status.HTTP_404_NOT_FOUND


def test_get_role_for_investment_project(client):
    """
    Тест получения идентификаторов инвестиционных проектов в которых у пользователя
    назначена роль.
    """

    # Arrange
    user = UserFactory()

    # Два инвест-проекта в которых у пользователя есть роль
    first_investment_project = InvestmentProjectFactory()
    UsersRolesFactory(
        user=user, role=RoleFactory(), investment_project=first_investment_project
    )
    second_investment_project = InvestmentProjectFactory()
    UsersRolesFactory(
        user=user, role=RoleFactory(), investment_project=second_investment_project
    )
    # Два инвест-проекта в которых у пользователя нету роли
    InvestmentProjectFactory.create_batch(size=2)

    # Act
    response = client.get(f"/api/v1/users/{user.id}/roles/investmentProjects")

    # Assert
    assert response.status_code == status.HTTP_200_OK

    investment_projects_ids_from_resp = response.json()["investment_projects_ids"]

    # Должны быть инвест проекты в которых у пользователя есть роль
    assert investment_projects_ids_from_resp == [
        first_investment_project.id,
        second_investment_project.id,
    ]


def test_get_user_permission_for_investment_project(client):
    """
    Тест получения прав пользователя для конкретного инвестиционного проекта.
    В ответе должны быть права связанные с ролью пользователя в инвестиционном проекте.
    """

    # Arrange
    user = UserFactory()
    permissions_for_role = PermissionFactory.create_batch(size=2)
    role = RoleFactory(permissions=permissions_for_role)
    investment_project = InvestmentProjectFactory()
    UsersRolesFactory(user=user, role=role, investment_project=investment_project)

    # Деактивированные права для данной роли не должны попасть в ответ
    RolePermissionFactory(role=role, permission=PermissionFactory(), is_active=False)

    # Создаём лишние права, чтобы проверить, что они не попали в ответ
    PermissionFactory.create_batch(size=3)

    # Act
    response = client.get(
        f"/api/v1/users/{user.id}/investmentProjects/{investment_project.id}/permissions"
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    permissions_from_resp = {
        (item["id"], item["name"], item["codename"])
        for item in response.json()["items"]
    }
    expected_permissions = {
        (perm.id, perm.name, perm.codename) for perm in permissions_for_role
    }
    assert permissions_from_resp == expected_permissions


def test_create_user(client, get_user_by_work_email):
    # Arrange
    data_to_create = {
        "login": "Test_User",
        "work_email": "test_user@irkutskoil.ru",
        "first_name": "Тестовое имя",
        "last_name": "Тестовая фамилия",
        "patronymic": "Тестовое отчество",
    }

    # Act
    response = client.post(USERS_API_URL, json=data_to_create)

    # Assert
    assert response.status_code == status.HTTP_201_CREATED

    user_from_db = get_user_by_work_email(data_to_create["work_email"])
    assert user_from_db is not None

    response_content = response.json()
    assert_user_model_and_user_data(expected=user_from_db, fact=response_content)

    assert user_from_db.login == data_to_create["login"]
    assert user_from_db.work_email == data_to_create["work_email"]
    assert user_from_db.first_name == data_to_create["first_name"]
    assert user_from_db.last_name == data_to_create["last_name"]
    assert user_from_db.patronymic == data_to_create["patronymic"]


def test_update_user(client, get_user_by_work_email):
    # Arrange
    data_to_update = {
        "first_name": "Новое имя",
        "last_name": "Новая фамилия",
    }
    user = UserFactory()
    old_first_name = user.first_name
    old_last_name = user.last_name

    # Act
    response = client.patch(f"/api/v1/users/{user.id}/", json=data_to_update)

    # Assert
    assert response.status_code == status.HTTP_200_OK

    user_from_db = get_user_by_work_email(user.work_email)
    assert user_from_db is not None

    response_content = response.json()

    assert_user_model_and_user_data(expected=user_from_db, fact=response_content)

    assert old_first_name != user_from_db.first_name
    assert old_last_name != user_from_db.last_name
    assert data_to_update["first_name"] == user_from_db.first_name
    assert data_to_update["last_name"] == user_from_db.last_name

    assert user.id == user_from_db.id
    assert user.login == user_from_db.login
    assert user.work_email == user_from_db.work_email
    assert user.email == user_from_db.email
    assert user.patronymic == user_from_db.patronymic
    assert str(user.sub) == str(user_from_db.sub)
