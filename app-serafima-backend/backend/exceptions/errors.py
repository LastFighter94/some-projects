from enum import auto
from enum import StrEnum


class ErrorCodes(StrEnum):
    AUTHORIZATION_ERROR = auto()
    INVEST_PROJECT_NOT_FOUND = auto()
    INVALID_FILE_TYPE = auto()
    FILE_READ_ERROR = auto()
    UN_PASSPORT_ALREADY_UPLOADED = auto()
    MISSING_REQUIRED_FIELDS = auto()
    DATABASE_ERROR = auto()
    NO_MATCHING_PROJECTS_FOUND = auto()
    FILE_UPLOAD_FAILED = auto()
    CHECKLIST_NOT_FOUND = auto()
    CHECKLIST_DATA_ERROR = auto()
    PREVIOUS_CHECKLIST_NOT_FOUND = auto()
    FAILED_TO_ACTIVATE = auto()
    CHECKLIST_NOT_DRAFT = auto()
    FILE_ALREADY_UPLOADED = auto()
    PROJECT_NOT_FOUND = auto()
    CHECKPOINT_NOT_FOUND = auto()
    INVALID_FIELD_INPUT = auto()
    ROLE_NOT_FOUND = auto()
    ROLE_HAS_USERS = auto()
    ROLE_DATA_ERROR = auto()
    POSITION_NOT_FOUND = auto()
    POSITION_HAS_USERS = auto()
    POSITION_DATA_ERROR = auto()
    USER_NOT_FOUND = auto()
    USER_DATA_ERROR = auto()
    USERS_ROLES_ERROR = auto()
    USERS_ROLES_NOT_FOUND = auto()
    USERS_POSITIONS_ERROR = auto()
    USERS_POSITIONS_NOT_FOUND = auto()
    USERS_POSITIONS_EXISTS = auto()
    USERS_PROJECTS_ERROR = auto()
    USERS_PROJECTS_NOT_FOUND = auto()
    DF_DATA_NOT_FOUND = auto()
    DF_DATA_ERROR = auto()
    MESSAGE_NOT_FOUND = auto()
    ASSIGNMENT_NOT_FOUND = auto()
    OPERATION_NOT_FOUND = auto()
    GATE_HISTORY_DATA_ERROR = auto()
    GATE_GRADE_DATA_ERROR = auto()
    ARCHIVE_PERIOD_ERROR = auto()
    FIELD_REQUIRED_ERROR = auto()
    MISSING_PERIOD_DATES = auto()
    NEWS_NOT_FOUND = auto()
    FIELD_NOT_FOUND = auto()
    CONTROL_DATE_ERROR = auto()
    STORAGE_ALREADY_EXISTS = auto()
    STORAGE_NOT_FOUND = auto()
    DEVIATION_NOT_FOUND = auto()
    FILE_TEMPLATE_ERROR = auto()
    OIL_STOCK_MOVEMENT_NOT_FOUND = auto()
    OIL_STOCK_MOVEMENT_DATA_ERROR = auto()
    GEOLOG_VALUES_NOT_FOUND = auto()
    GEOLOG_VALUES_DATA_ERROR = auto()
    CAREX_STRUCTURE_NOT_FOUND = auto()
    CAREX_STRUCTURE_DATA_ERROR = auto()
    CAREX_YEARS_NOT_FOUND = auto()
    CAREX_YEARS_DATA_ERROR = auto()
    EXPENSE_STRUCTURE_NOT_FOUND = auto()
    EXPENSE_STRUCTURE_DATA_ERROR = auto()
    EXPENSE_RELATIVE_NOT_FOUND = auto()
    EXPENSE_RELATIVE_DATA_ERROR = auto()
    CASH_FLOW_NOT_FOUND = auto()
    CASH_FLOW_DATA_ERROR = auto()
    DISCOUNT_FLOW_NOT_FOUND = auto()
    DISCOUNT_FLOW_DATA_ERROR = auto()
    NPV_NOT_FOUND = auto()
    NPV_DATA_ERROR = auto()
    KPR_DATA_NOT_FOUND = auto()
    KPR_DATA_ERROR = auto()
    ORDER_NOT_FOUND = auto()
    PERMISSION_NOT_FOUND = auto()
    MONITORING_CATALOG_DATA_ERROR = auto()
    CLUSTER_NOT_FOUND = auto()
    CLUSTER_DATA_ERROR = auto()
    PARSER_DATA_NOT_FOUND = auto()
    SET_PERMISSION_FOR_ROLE_ERROR = auto()
    PARSER_CATEGORY_NOT_FOUND = auto()
    CALENDAR_NOT_FOUND = auto()
    JSON_DECODE_ERROR = auto()
    PROBLEM_QUESTION_NOT_FOUND = auto()
    KPR_BPMN_NOT_FOUND = auto()
    DIRECTION_NOT_FOUND = auto()
    DIRECTION_DATA_ERROR = auto()
    DIRECTION_IN_USE_ERROR = auto()
    MINING_INFORM_GROUP_NOT_FOUND = auto()
    MINING_INFORM_GROUP_DATA_ERROR = auto()
    MINING_INFORM_GROUP_IN_USE_ERROR = auto()
    MINING_INFORM_DATA_NOT_FOUND = auto()
    MINING_INFORM_DATA_DATA_ERROR = auto()
    OPKV_DATA_NOT_FOUND = auto()
    OPKV_DATA_DATA_ERROR = auto()
    PARSING_ERROR = auto()
    NPVFCF_DATA_ERROR = auto()
    INVALID_DATE_ERROR = auto()
    USERS_REPLACEMENT_ERROR = auto()
    USERS_REPLACEMENT_NOT_FOUND = auto()
    PP_PRODUCTS_NOT_FOUND = auto()
    FILE_REPLACEMENT_NOT_ALLOWED = auto()
    GRR_DATA_NOT_FOUND = auto()
    GRR_DATA_ERROR = auto()
    ASSIGNMENT_CREATION_ERROR = auto()
    TASKS_1C_DO_DOWNLOAD_ERROR = auto()
    PAGINATION_ERROR = auto()
    DOWNLOAD_FILE_LENGTH_ERROR = auto()


class ErrorMessages(StrEnum):
    AUTHORIZATION_ERROR = "Ошибка при авторизации пользователя."
    INVEST_PROJECT_NOT_FOUND = "Инвестиционный проект с данным ID не найден."
    INVALID_FILE_TYPE_XLS = "Невалидный тип файла. Загрузите Excel файл."
    ERROR_READING_FILE_CONTENTS = "Ошибка при чтении содержимого файла."
    UN_PASSPORT_ALREADY_UPLOADED = "Данный паспорт УН уже загружен."
    MISSING_REQUIRED_FIELDS = "Отсутствуют обязательные поля: {fields}."
    DATABASE_ERROR = "Ошибка при работе с базой данных."
    NO_MATCHING_PROJECTS_FOUND = "Не найдено подходящих проектов."
    FILE_UPLOAD_FAILED = "Ошибка загрузки файла."
    CHECKLIST_DATA_ERROR = "Чек-лист c таким именем уже существует."
    CHECKLIST_NOT_FOUND = "Чек-лист с данным ID не найден."
    PREVIOUS_CHECKLIST_NOT_FOUND = "Чек-лист для прошлого этапа не найден."
    FAILED_TO_ACTIVATE = "Невозможно активировать пустой чек-лист. "
    CHECKLIST_NOT_DRAFT = "Данный чек-лист не является черновиком."
    FILE_ALREADY_UPLOADED = "Файл уже загружен."
    INVALID_FILE_TYPE = "Недопустимый тип файла."
    PROJECT_NOT_FOUND = "Проект с данным ID не найден."
    CHECKPOINT_NOT_FOUND = "Чек-поинт с данным ID не найден."
    INVALID_FIELD_INPUT = "Некорректное значение поля."
    ROLE_NOT_FOUND = "Роль с данным ID не найдена."
    ROLE_HAS_USERS = "Данная роль назначена пользователям."
    ROLE_DATA_ERROR = "Ошибка в данных роли."
    POSITION_NOT_FOUND = "Должность с данным ID не найдена."
    POSITION_HAS_USERS = "Данная должность назначена пользователям."
    POSITION_DATA_ERROR = "Ошибка в параметрах должности."
    USER_NOT_FOUND = "Пользователь с данным ID не найден."
    USER_DATA_ERROR = "Ошибка в данных пользователя."
    USERS_ROLES_ERROR = "Такая роль уже есть у пользователя."
    USERS_ROLES_NOT_FOUND = "Указанная роль отсутствует у пользователя."
    USERS_POSITIONS_ERROR = "Такая должность уже есть у пользователя."
    USERS_POSITIONS_EXISTS = "У пользователя может быть одна должность."
    USERS_POSITIONS_NOT_FOUND = "Должность отсутствует у пользователя."
    USERS_PROJECTS_ERROR = "Такой проект уже есть у пользователя."
    USERS_PROJECTS_NOT_FOUND = "Указанный проект отсутствует у пользователя."
    DF_DATA_NOT_FOUND = "Информация по ДФ-ХХ с указанным ID не найдена."
    DF_DATA_ERROR = "Ошибка в данных ДФ-ХХ."
    MESSAGE_NOT_FOUND = "Сообщение с данным ID не найдено."
    ASSIGNMENT_NOT_FOUND = "Поручение с данным ID не найдено."
    OPERATION_NOT_FOUND = "Операция с данным ID не найдена."
    ARCHIVE_PERIOD_ERROR = "Неверный период архивации."
    FIELD_REQUIRED_ERROR = "Хотя бы одно из полей обязательно для заполнения."
    GATE_HISTORY_DATA_ERROR = "Ошибка в данных о гейте проекта."
    GATE_GRADE_DATA_ERROR = "Данных по Классам оценки не найдено."
    MISSING_PERIOD_DATES = "Отсутствуют даты начала или конца периода"
    NEWS_NOT_FOUND = "Новость с данным ID не найдена."
    FIELD_NOT_FOUND = "Не удалось получить поля для создания операции."
    CONTROL_DATE_ERROR = (
        "Контрольная дата не может быть назначена раньше завтрашнего дня."
    )
    STORAGE_ALREADY_EXISTS = "Хранилище с данным названием уже существует."
    STORAGE_NOT_FOUND = "Хранилище с данным именем не найдено."
    DEVIATION_NOT_FOUND = "Отклонение с данным ID не найдено."
    FILE_TEMPLATE_ERROR = "Загружаемый файл не соответствует шаблону."
    OIL_STOCK_MOVEMENT_NOT_FOUND = (
        "Информация по Движению запасов с указанным ID не найдена."
    )
    OIL_STOCK_MOVEMENT_DATA_ERROR = "Ошибка в данных Движения запасов."
    GEOLOG_VALUES_NOT_FOUND = (
        "Информация по 'Накопленная добыча и КИН' с указанным ID не найдена."
    )
    GEOLOG_VALUES_DATA_ERROR = "Ошибка в данных 'Накопленная добыча и КИН'."
    CAREX_STRUCTURE_NOT_FOUND = (
        "Информация по 'CAPEX инфраструктуры, млн руб' с указанным ID не найдена."
    )
    CAREX_STRUCTURE_DATA_ERROR = "Ошибка в данных 'CAPEX инфраструктуры, млн руб'."
    CAREX_YEARS_NOT_FOUND = "Информация по 'CAPEX по годам' с указанным ID не найдена."
    CAREX_YEARS_DATA_ERROR = "Ошибка в данных 'CAPEX по годам'."
    EXPENSE_STRUCTURE_NOT_FOUND = (
        "Информация по 'Структура затрат и Ebitda, млн руб' с указанным ID не найдена."
    )
    EXPENSE_STRUCTURE_DATA_ERROR = (
        "Ошибка в данных 'Структура затрат и Ebitda, млн руб'."
    )
    NPVFCF_DATA_ERROR = "Ошибка в данных 'NPV/FCF'."
    EXPENSE_RELATIVE_NOT_FOUND = (
        "Информация по 'Удельные затраты и Ebitda, руб/т' с указанным ID не найдена."
    )
    EXPENSE_RELATIVE_DATA_ERROR = "Ошибка в данных 'Удельные затраты и Ebitda, руб/т'."
    CASH_FLOW_NOT_FOUND = (
        "Информация по 'Денежные потоки, млн руб' с указанным ID не найдена."
    )
    CASH_FLOW_DATA_ERROR = "Ошибка в данных 'Денежные потоки, млн руб'."
    DISCOUNT_FLOW_NOT_FOUND = (
        "Информация по 'Дисконтированные потоки, мнл руб' с указанным ID не найдена."
    )
    DISCOUNT_FLOW_DATA_ERROR = "Ошибка в данных 'Дисконтированные потоки, мнл руб'."
    NPV_NOT_FOUND = (
        "Информация по 'NPV План-Прогноз, млн руб' с указанным ID не найдена."
    )
    NPV_DATA_ERROR = "Ошибка в данных 'NPV План-Прогноз, млн руб'."
    KPR_DATA_ERROR = "Ошибка в данных КПР."
    KPR_DATA_NOT_FOUND = "Информация по данным КПР с указанным ID не найдена."
    ORDER_NOT_FOUND = "Данный тип сортировки не поддерживается."
    PERMISSION_NOT_FOUND = "Разрешение с данным ID не найдено."
    MONITORING_CATALOG_DATA_ERROR = "Ошибка в данных каталога мониторинга."
    CLUSTER_NOT_FOUND = "Кластер не найден."
    CLUSTER_DATA_ERROR = "Ошибка в данных Кластера."
    PARSER_DATA_NOT_FOUND = "Данные по этому парсеру не найдены."
    SET_PERMISSION_FOR_ROLE_ERROR = "Не удалось связать роль с разрешениями."
    PARSER_CATEGORY_NOT_FOUND = (
        "Отсутствует категория %s на листе %s! Данные не были загружены"
    )
    CALENDAR_NOT_FOUND = "Указанный календарь не найден."
    JSON_DECODE_ERROR = "Ошибка при декодировании JSON."
    PROBLEM_QUESTION_NOT_FOUND = "Проблема с данным ID не найден."
    KPR_BPMN_NOT_FOUND = "КПР для BPMN с данным ID не найден."
    DIRECTION_NOT_FOUND = "Указанное направление не найдено."
    DIRECTION_IN_USE_ERROR = "Ошибка удаления! Указанное направление используется."
    DIRECTION_DATA_ERROR = "Ошибка в данных Направления."
    MINING_INFORM_GROUP_NOT_FOUND = "Указанная Группа не найдена."
    MINING_INFORM_GROUP_DATA_ERROR = "Ошибка в данных Группы."
    MINING_INFORM_GROUP_IN_USE_ERROR = "Ошибка удаления! Указанное группа используется."
    MINING_INFORM_DATA_NOT_FOUND = "Указанные данные MiningInformation не найдены."
    MINING_INFORM_DATA_ERROR = "Ошибка в данных MiningInformation."
    OPKV_DATA_NOT_FOUND = "Указанное ОПКВ не найдено."
    OPKV_DATA_DATA_ERROR = "Ошибка в данных ОПКВ."
    PARSING_ERROR = "Ошибка при парсинге файла. Проверьте входные данные."
    INVALID_DATE_ERROR = "Неверный формат даты."
    USERS_REPLACEMENT_ERROR = "Ошибка при назначении замещающего пользователя!"
    USERS_REPLACEMENT_NOT_FOUND = "Информация о замещаемом пользователе не найдена!"
    PP_PRODUCTS_NOT_FOUND = "Объект ПП-продукт не найден."
    FILE_REPLACEMENT_NOT_ALLOWED = "Пройдена контрольная дата, замена файла запрещена."
    GRR_DATA_NOT_FOUND = "Указанное ГРР не найдено."
    GRR_DATA_ERROR = "Ошибка в данных ГРР."
    ASSIGNMENT_CREATION_ERROR = "Ошибка при создании поручения."
    TASKS_1C_DO_DOWNLOAD_ERROR = "Ошибка загрузки данных из 1С"
    PAGINATION_ERROR = "Ошибка данных пагинации."
    DOWNLOAD_FILE_LENGTH_ERROR = (
        "Имя загруженного файла не должно превышать 244 символов."
    )


open_api_custom_http_exception = {
    "type": "object",
    "title": "ErrorResponse",
    "properties": {
        "error_code": {
            "type": "string",
            "enum": [x.value for x in ErrorCodes],
        },
        "detail": {"type": "string"},
    },
    "required": ["error_code", "detail"],
}
