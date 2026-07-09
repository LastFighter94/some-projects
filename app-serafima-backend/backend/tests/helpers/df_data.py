from models.df.df_data import DFDataModel


def check_df_data_attrs(expected: DFDataModel, fact: dict) -> None:
    assert expected.id == fact["id"]
    assert expected.df_created.strftime("%d.%m.%Y %H:%M") == fact["df_created"]
    assert expected.df_type == fact["df_type"]
    assert expected.uuid == fact["uuid"]
    assert expected.version == fact["version"]
    assert expected.df_created_by == fact["df_created_by"]
    assert expected.is_approved == fact["is_approved"]
    assert f"{expected.start_period} {expected.plan_type}" == fact["monitoring"]
