from datetime import datetime

import pandas as pd

from exceptions.api import FileTemplateError


def parce_capex(file_path: str) -> list:
    result_rows = []
    cur_year = datetime.now().year
    df = pd.read_excel(file_path)
    expected_cols = [
        "Наименование",
        f"Факт освоения на 01.01.{cur_year}",
    ]
    possible_years = [i for i in range(cur_year, cur_year + 8)]
    expected_cols.extend(possible_years)

    if not all(col in df.columns for col in expected_cols):
        raise FileTemplateError

    percent_cols = [i for i in df.columns if i != "Наименование"]
    for col in percent_cols:
        df[col] = df[col].apply(lambda x: round(x, 2))

    for i, row in df.iterrows():
        row_dict = row.to_dict()
        result_rows.append(row_dict)

    return result_rows
