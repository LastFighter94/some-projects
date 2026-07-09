from openpyxl import load_workbook
from openpyxl import Workbook

from settings import config


class ExcelTemplate:
    """
    Шаблон отчетов экселя
    """

    title: str
    from_file: str = None

    def __new__(cls) -> Workbook:
        if cls.from_file:
            new_workbook = load_workbook(cls.from_file)
            if cls.title:
                new_workbook.active.title = cls.title
            return new_workbook

        new_workbook = Workbook(write_only=True)
        return new_workbook


class DF01Template(ExcelTemplate):
    """
    Шаблон ДФ_01
    """

    title = "ДФ_01"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df01_template.xlsx"


class DF02Template(ExcelTemplate):
    """
    Шаблон ДФ_02
    """

    title = "ДФ_02"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df02_template.xlsx"


class DF03Template(ExcelTemplate):
    """
    Шаблон ДФ_03
    """

    title = "ДФ_03"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df03_template.xlsx"


class DF04Template(ExcelTemplate):
    """
    Шаблон ДФ_04
    """

    title = "ДФ_04"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df04_template.xlsx"


class DF06Template(ExcelTemplate):
    """
    Шаблон ДФ_06
    """

    title = "ДФ_06"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df06_template.xlsx"


class DF07Template(ExcelTemplate):
    """
    Шаблон ДФ_07
    """

    title = "ДФ_07"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df07_template.xlsx"


class DF08Template(ExcelTemplate):
    """
    Шаблон ДФ_08
    """

    title = "ДФ_08"
    from_file = f"{config.EXCEL_TEMPLATES_FOLDER}/df08_template.xlsx"


class OSMDataTemplate(ExcelTemplate):
    """
    Входной файл для парсера данных Движения запасов
    """

    title = None
    from_file = None


class GPUNDataTemplate(ExcelTemplate):
    """
    Входной файл для парсера `Графики Паспорта УН`
    """

    title = None
    from_file = None


class NPVPlanForecastDataTemplate(ExcelTemplate):
    """
    Входной файл для парсера `NPV План-Прогноз`
    """

    title = None
    from_file = None
