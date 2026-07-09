from models.users_access.users import UserModel


def assert_user_model_and_user_data(expected: UserModel, fact: dict):
    assert expected.id == fact["id"]
    assert expected.login == fact["login"]
    assert expected.work_email == fact["work_email"]
    assert expected.email == fact["email"]
    assert expected.first_name == fact["first_name"]
    assert expected.last_name == fact["last_name"]
    assert expected.patronymic == fact["patronymic"]
    assert str(expected.sub) == str(fact["sub"])
