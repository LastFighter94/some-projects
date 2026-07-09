import io

import pandas as pd
import pytest


@pytest.fixture
def create_excel_file():
    def inner(data):
        df = pd.DataFrame(data)
        excel_file = io.BytesIO()
        df.to_excel(excel_file, index=False)
        excel_file.seek(0)
        return excel_file

    return inner
