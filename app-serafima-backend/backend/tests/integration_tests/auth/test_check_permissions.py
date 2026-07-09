# временно закомментировал, так как проверку прав в календаре пришлось временно отключить
# возможно есть смысл сделать тестовый ендпойнт для проверки системы прав
# import pytest
# from fastapi import status
# from tests.factories import InvestmentProjectFactory
# from tests.factories import PermissionFactory
# from tests.factories import RoleFactory
# from tests.factories import RolePermissionFactory
# from tests.factories import UserFactory
# pytestmark = pytest.mark.truncate
# def test_get_df_catalog_without_permission(client):
#     response = client.get("/api/v1/df/catalog/", params={"investment_project_id": 1})
#     assert response.status_code == status.HTTP_403_FORBIDDEN
# def test_get_df_catalog_with_correct_permission(client, test_user_data):
#     # Arrange
#     investment_project = InvestmentProjectFactory()
#     role = RoleFactory(permissions=[PermissionFactory(codename="calendar_read")])
#     UserFactory(
#         roles=[role],
#         roles__investment_project=investment_project,
#         **dict(test_user_data)
#     )
#     # Act
#     response = client.get(
#         "/api/v1/df/catalog/",
#         params={"investment_project_id": investment_project.id},
#     )
#     # Assert
#     assert response.status_code == status.HTTP_200_OK
# def test_get_df_catalog_with_incorrect_permission(client, test_user_data):
#     """Пользователь имеет неверное разрешение, доступ должен быть запрещен."""
#     # Arrange
#     investment_project = InvestmentProjectFactory()
#     role = RoleFactory(permissions=[PermissionFactory(codename="incorrect_permission")])
#     UserFactory(
#         roles=[role],
#         roles__investment_project=investment_project,
#         **dict(test_user_data)
#     )
#     # Act
#     response = client.get(
#         "/api/v1/df/catalog/",
#         params={"investment_project_id": investment_project.id},
#     )
#     # Assert
#     assert response.status_code == status.HTTP_403_FORBIDDEN
# def test_get_df_catalog_with_different_investment_project(client, test_user_data):
#     """
#     У пользователя походящая роль, но для другого инвестиционного проекта,
#     доступ должен быть запрещен.
#     """
#     # Arrange
#     investment_project_user = InvestmentProjectFactory()
#     investment_project_other = InvestmentProjectFactory()  # другой проект
#     role = RoleFactory(permissions=[PermissionFactory(codename="calendar_read")])
#     UserFactory(
#         roles=[role],
#         roles__investment_project=investment_project_user,
#         **dict(test_user_data)
#     )
#     # Act
#     response = client.get(
#         "/api/v1/df/catalog/",
#         params={
#             "investment_project_id": investment_project_other.id,
#         },
#     )
#     # Assert
#     assert response.status_code == status.HTTP_403_FORBIDDEN
# def test_get_df_catalog_with_not_active_permission(client, test_user_data):
#     """
#     У пользователя походящая роль, но для этой роли разрешение деактивировано,
#     доступ должен быть запрещен.
#     """
#     # Arrange
#     investment_project = InvestmentProjectFactory()
#     permission = PermissionFactory(codename="calendar_read")
#     role = RoleFactory()
#     RolePermissionFactory.create(role=role, permission=permission, is_active=False)
#     UserFactory(
#         roles=[role],
#         roles__investment_project=investment_project,
#         **dict(test_user_data)
#     )
#     # Act
#     response = client.get(
#         "/api/v1/df/catalog/",
#         params={"investment_project_id": investment_project.id},
#     )
#     # Assert
#     assert response.status_code == status.HTTP_403_FORBIDDEN
