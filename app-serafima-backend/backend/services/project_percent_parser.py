import pandas as pd

from exceptions.api import FileTemplateError


def parce_temporary_solutions(file_path: str) -> list:
    expected_columns = [
        "ПроектПроектныйКод",
        "ПроектНаименование",
        "План на дату",
        "Факт график",
    ]
    df = pd.read_excel(file_path, skiprows=1)
    df = df.dropna(axis=0, how="any")
    df.columns = df.iloc[0]
    df = df[1:]
    if not all(col in df.columns for col in expected_columns):
        raise FileTemplateError
    percent_cols = ["План на дату", "Факт график"]
    for col in percent_cols:
        df = convert_percents(df, col)
    df_dict = df.to_dict("records")
    return df_dict


def parce_mto_data(file_path: str) -> list:
    expected_columns = [
        item.lower()
        for item in [
            "ПроектObjectId",
            "ПроектПроектныйКод",
            "Проект",
            "МВЗObjectId",
            "МВЗ",
            "МВЗКод",
            "Укрупненная номенклатурная группа",
            "ЕИ",
            "% план на дату",
            "% факт на дату",
            "Кол-во план на дату",
            "кол-во факт на дату",
            "Всего по проекту",
        ]
    ]
    df = pd.read_excel(file_path, skiprows=2)
    df = df.dropna(axis=0, how="any")
    df.columns = map(str.lower, df.columns)

    if not all(col in df.columns for col in expected_columns):
        raise FileTemplateError

    df_dict = df.to_dict("records")
    return df_dict


def parce_pir_smr_solutions(file_path: str) -> list:
    expected_columns = [
        "ПроектObjectId",
        "ПроектПроектныйКод",
        "Проект",
        "МВЗObjectId",
        "МВЗ",
        "МВЗКод",
        "План на дату ПИР",
        "Факт на дату ПИР",
        "План на дату МТО",
        "Факт на дату МТО",
        "План на дату СМР",
        "Факт на дату СМР",
    ]
    df = pd.read_excel(file_path, skiprows=1)
    df = df.dropna(axis=0, how="any")
    df.columns = df.iloc[0]
    df = df[1:]
    if not all(col in df.columns for col in expected_columns):
        raise FileTemplateError
    percent_cols = [
        "План на дату ПИР",
        "Факт на дату ПИР",
        "План на дату МТО",
        "Факт на дату МТО",
        "План на дату СМР",
        "Факт на дату СМР",
    ]
    for col in percent_cols:
        df = convert_percents(df, col)
    df_dict = df.to_dict("records")
    return df_dict


def convert_percents(df, col):
    df[col] = df[col].apply(lambda x: round(x * 100, 2)).astype(str) + "%"
    return df
