from fastapi import status

from exceptions.errors import ErrorCodes
from exceptions.errors import ErrorMessages


class APIException(Exception):
    status_code: str
    error_code: str
    msg: str

    def __init__(self, msg: str | None = None):
        if msg is not None:
            self.msg = msg


class AuthorizationError(APIException):
    status_code = status.HTTP_401_UNAUTHORIZED
    error_code = ErrorCodes.AUTHORIZATION_ERROR
    msg = ErrorMessages.AUTHORIZATION_ERROR

    def __init__(self, error_code: str | None = None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class InvalidFileType(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.INVALID_FILE_TYPE
    msg = ErrorMessages.INVALID_FILE_TYPE


class ChecklistNotDraft(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.CHECKLIST_NOT_DRAFT
    msg = ErrorMessages.CHECKLIST_NOT_DRAFT


class InvestProjectNotFound(APIException):
    def __init__(
        self,
        detail: str = ErrorMessages.INVEST_PROJECT_NOT_FOUND,
        status_code=status.HTTP_404_NOT_FOUND,
    ):
        super().__init__(detail)
        self.status_code = status_code
        self.error_code = ErrorCodes.INVEST_PROJECT_NOT_FOUND
        self.msg = detail


class ProjectNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PROJECT_NOT_FOUND
    msg = ErrorMessages.PROJECT_NOT_FOUND


class ChecklistNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CHECKLIST_NOT_FOUND
    msg = ErrorMessages.CHECKLIST_NOT_FOUND


class ChecklistDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.CHECKLIST_DATA_ERROR
    msg = ErrorMessages.CHECKLIST_DATA_ERROR

    def __init__(self, error_code=None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class PreviousChecklistNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PREVIOUS_CHECKLIST_NOT_FOUND
    msg = ErrorMessages.PREVIOUS_CHECKLIST_NOT_FOUND


class CheckpointNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CHECKPOINT_NOT_FOUND
    msg = ErrorMessages.CHECKPOINT_NOT_FOUND


class FailedToActivate(APIException):
    status_code = status.HTTP_409_CONFLICT
    error_code = ErrorCodes.FAILED_TO_ACTIVATE
    msg = ErrorMessages.FAILED_TO_ACTIVATE


class FileAlreadyUploaded(APIException):
    status_code = status.HTTP_409_CONFLICT
    error_code = ErrorCodes.FILE_ALREADY_UPLOADED
    msg = ErrorMessages.FILE_ALREADY_UPLOADED


class FileReadError(APIException):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    error_code = ErrorCodes.FILE_READ_ERROR
    msg = ErrorMessages.ERROR_READING_FILE_CONTENTS


class MissingRequiredFields(APIException):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    error_code = ErrorCodes.MISSING_REQUIRED_FIELDS
    msg = ErrorMessages.MISSING_REQUIRED_FIELDS
    # detail=ErrorMessages.MISSING_REQUIRED_FIELDS.format(fields=str(exc)),


class FileUploadFailed(APIException):
    status_code = status.HTTP_500_INTERNAL_SERVER_ERROR
    error_code = ErrorCodes.FILE_UPLOAD_FAILED
    msg = ErrorMessages.FILE_UPLOAD_FAILED


class InternalServerError(APIException):
    status_code = status.HTTP_500_INTERNAL_SERVER_ERROR
    error_code = "INTERNAL_SERVER_ERROR"
    msg = ErrorMessages.FILE_UPLOAD_FAILED


class InvalidField(APIException):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    error_code = ErrorCodes.INVALID_FIELD_INPUT
    msg = ErrorMessages.INVALID_FIELD_INPUT


class RoleNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.ROLE_NOT_FOUND
    msg = ErrorMessages.ROLE_NOT_FOUND


class RoleDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.ROLE_DATA_ERROR
    msg = ErrorMessages.ROLE_DATA_ERROR

    def __init__(self, error_code):
        super().__init__()
        self.msg = f"{self.msg} {error_code}"


class RoleHasUsersError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.ROLE_HAS_USERS
    msg = ErrorMessages.ROLE_HAS_USERS


class UserNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.USER_NOT_FOUND
    msg = ErrorMessages.USER_NOT_FOUND


class UserDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USER_DATA_ERROR
    msg = ErrorMessages.USER_DATA_ERROR

    def __init__(self, error_code):
        super().__init__()
        self.msg = f"{self.msg} {error_code}"


class UsersRolesError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_ROLES_ERROR
    msg = ErrorMessages.USERS_ROLES_ERROR


class UsersRolesNotFound(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_ROLES_NOT_FOUND
    msg = ErrorMessages.USERS_ROLES_NOT_FOUND


class PositionNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.POSITION_NOT_FOUND
    msg = ErrorMessages.POSITION_NOT_FOUND


class PositionDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.POSITION_DATA_ERROR
    msg = ErrorMessages.POSITION_DATA_ERROR

    def __init__(self, error_code):
        super().__init__()
        self.msg = f"{self.msg} {error_code}"


class PositionHasUsersError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.POSITION_HAS_USERS
    msg = ErrorMessages.POSITION_HAS_USERS


class UsersPositionsError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_POSITIONS_ERROR
    msg = ErrorMessages.USERS_POSITIONS_ERROR


class UsersPositionsExistsError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_POSITIONS_EXISTS
    msg = ErrorMessages.USERS_POSITIONS_EXISTS


class UsersPositionsNotFound(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_POSITIONS_NOT_FOUND
    msg = ErrorMessages.USERS_POSITIONS_NOT_FOUND


class UsersProjectsError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_PROJECTS_ERROR
    msg = ErrorMessages.USERS_PROJECTS_ERROR


class UsersProjectsNotFound(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_PROJECTS_NOT_FOUND
    msg = ErrorMessages.USERS_PROJECTS_NOT_FOUND


class DFDataNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.DF_DATA_NOT_FOUND
    msg = ErrorMessages.DF_DATA_NOT_FOUND

    def __init__(self, error_code=None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class DFDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.DF_DATA_ERROR
    msg = ErrorMessages.DF_DATA_ERROR

    def __init__(self, error_code):
        super().__init__()
        self.msg = f"{self.msg} {error_code}"


class MessageNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.MESSAGE_NOT_FOUND
    msg = ErrorMessages.MESSAGE_NOT_FOUND


class AssignmentNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.ASSIGNMENT_NOT_FOUND
    msg = ErrorMessages.ASSIGNMENT_NOT_FOUND


class OperationNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.OPERATION_NOT_FOUND
    msg = ErrorMessages.OPERATION_NOT_FOUND


class ArchivePeriodError(APIException):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    error_code = ErrorCodes.ARCHIVE_PERIOD_ERROR
    msg = ErrorMessages.ARCHIVE_PERIOD_ERROR


class FieldRequiredError(APIException):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    error_code = ErrorCodes.FIELD_REQUIRED_ERROR
    msg = ErrorMessages.FIELD_REQUIRED_ERROR


class GateHistoryDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.GATE_HISTORY_DATA_ERROR
    msg = ErrorMessages.GATE_HISTORY_DATA_ERROR

    def __init__(self, error_code):
        super().__init__()
        self.msg = f"{self.msg} {error_code}"


class GateGradeDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.GATE_GRADE_DATA_ERROR
    msg = ErrorMessages.GATE_GRADE_DATA_ERROR

    def __init__(self, error_code=None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class MissingPeriodDates(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.MISSING_PERIOD_DATES
    msg = ErrorMessages.MISSING_PERIOD_DATES


class NewsNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.NEWS_NOT_FOUND
    msg = ErrorMessages.NEWS_NOT_FOUND


class OperationFieldNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.FIELD_NOT_FOUND
    msg = ErrorMessages.FIELD_NOT_FOUND


class ControlDateError(APIException):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    error_code = ErrorCodes.CONTROL_DATE_ERROR
    msg = ErrorMessages.CONTROL_DATE_ERROR


class StorageAlreadyExists(APIException):
    status_code = status.HTTP_409_CONFLICT
    error_code = ErrorCodes.STORAGE_ALREADY_EXISTS
    msg = ErrorMessages.STORAGE_ALREADY_EXISTS


class StorageNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.STORAGE_NOT_FOUND
    msg = ErrorMessages.STORAGE_NOT_FOUND


class DeviationNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.DEVIATION_NOT_FOUND
    msg = ErrorMessages.DEVIATION_NOT_FOUND


class FileTemplateError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.FILE_TEMPLATE_ERROR
    msg = ErrorMessages.FILE_TEMPLATE_ERROR


class OilStockMovementNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.OIL_STOCK_MOVEMENT_NOT_FOUND
    msg = ErrorMessages.OIL_STOCK_MOVEMENT_NOT_FOUND


class OilStockMovementDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.OIL_STOCK_MOVEMENT_DATA_ERROR
    msg = ErrorMessages.OIL_STOCK_MOVEMENT_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class GeologValuesNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.GEOLOG_VALUES_NOT_FOUND
    msg = ErrorMessages.GEOLOG_VALUES_NOT_FOUND


class GeologValuesDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.GEOLOG_VALUES_DATA_ERROR
    msg = ErrorMessages.GEOLOG_VALUES_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class CarexStructureNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CAREX_STRUCTURE_NOT_FOUND
    msg = ErrorMessages.CAREX_STRUCTURE_NOT_FOUND


class CarexStructureDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.CAREX_STRUCTURE_DATA_ERROR
    msg = ErrorMessages.CAREX_STRUCTURE_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class CarexYearsNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CAREX_YEARS_NOT_FOUND
    msg = ErrorMessages.CAREX_YEARS_NOT_FOUND


class CarexYearsDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.CAREX_YEARS_DATA_ERROR
    msg = ErrorMessages.CAREX_YEARS_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class ExpenseStructureNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.EXPENSE_STRUCTURE_NOT_FOUND
    msg = ErrorMessages.EXPENSE_STRUCTURE_NOT_FOUND


class ExpenseStructureDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.EXPENSE_STRUCTURE_DATA_ERROR
    msg = ErrorMessages.EXPENSE_STRUCTURE_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class ExpenseRelativeNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.EXPENSE_RELATIVE_NOT_FOUND
    msg = ErrorMessages.EXPENSE_RELATIVE_NOT_FOUND


class ExpenseRelativeDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.EXPENSE_RELATIVE_DATA_ERROR
    msg = ErrorMessages.EXPENSE_RELATIVE_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class CashFlowNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CASH_FLOW_NOT_FOUND
    msg = ErrorMessages.CASH_FLOW_NOT_FOUND


class CashFlowDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.CASH_FLOW_DATA_ERROR
    msg = ErrorMessages.CASH_FLOW_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class DiscountFlowNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.DISCOUNT_FLOW_NOT_FOUND
    msg = ErrorMessages.DISCOUNT_FLOW_NOT_FOUND


class DiscountFlowDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.DISCOUNT_FLOW_DATA_ERROR
    msg = ErrorMessages.DISCOUNT_FLOW_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class NPVPlanForecastNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.NPV_NOT_FOUND
    msg = ErrorMessages.NPV_NOT_FOUND


class NPVPlanForecastDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.NPV_DATA_ERROR
    msg = ErrorMessages.NPV_DATA_ERROR

    def __init__(self, addon_msg=None):
        super().__init__()
        if addon_msg:
            self.msg = f"{self.msg} {addon_msg}"


class KPRDataNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.KPR_DATA_NOT_FOUND
    msg = ErrorMessages.KPR_DATA_NOT_FOUND


class KPRDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.KPR_DATA_ERROR
    msg = ErrorMessages.KPR_DATA_ERROR

    def __init__(self, error_code: str = None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class OrderNotFoundError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.ORDER_NOT_FOUND
    msg = ErrorMessages.ORDER_NOT_FOUND


class PermissionNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PERMISSION_NOT_FOUND
    msg = ErrorMessages.PERMISSION_NOT_FOUND


class MonitoringCatalogDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.MONITORING_CATALOG_DATA_ERROR
    msg = ErrorMessages.MONITORING_CATALOG_DATA_ERROR

    def __init__(self, error_code: str = None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class ClusterNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CLUSTER_NOT_FOUND
    msg = ErrorMessages.CLUSTER_NOT_FOUND


class ClusterDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.CLUSTER_DATA_ERROR
    msg = ErrorMessages.CLUSTER_DATA_ERROR

    def __init__(self, error_code=None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class ParserDataNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PARSER_DATA_NOT_FOUND
    msg = ErrorMessages.PARSER_DATA_NOT_FOUND


class SetPermissionForRoleError(APIException):
    status_code = status.HTTP_500_INTERNAL_SERVER_ERROR
    error_code = ErrorCodes.SET_PERMISSION_FOR_ROLE_ERROR
    msg = ErrorMessages.SET_PERMISSION_FOR_ROLE_ERROR


class ParserCategoryNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PARSER_CATEGORY_NOT_FOUND
    msg = ErrorMessages.PARSER_CATEGORY_NOT_FOUND

    def __init__(
        self, category_name: str | None = None, current_xlsx_list: str | None = None
    ):
        super().__init__()
        if category_name and current_xlsx_list:
            self.msg = self.msg % (category_name, current_xlsx_list)


class CalendarNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.CALENDAR_NOT_FOUND
    msg = ErrorMessages.CALENDAR_NOT_FOUND


class JsonDecodeError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.JSON_DECODE_ERROR
    msg = ErrorMessages.JSON_DECODE_ERROR

    def __init__(self, error_code: str = None):
        super().__init__()
        if error_code:
            self.msg = f"{self.msg} {error_code}"


class ProblemQuestionNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PROBLEM_QUESTION_NOT_FOUND
    msg = ErrorMessages.PROBLEM_QUESTION_NOT_FOUND


class KPR_BPMNNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.KPR_BPMN_NOT_FOUND
    msg = ErrorMessages.KPR_BPMN_NOT_FOUND


class DirectionNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.DIRECTION_NOT_FOUND
    msg = ErrorMessages.DIRECTION_NOT_FOUND


class DirectionDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.DIRECTION_DATA_ERROR
    msg = ErrorMessages.DIRECTION_DATA_ERROR


class DirectionInUseError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.DIRECTION_IN_USE_ERROR
    msg = ErrorMessages.DIRECTION_IN_USE_ERROR


class MiningInformGroupNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.MINING_INFORM_GROUP_NOT_FOUND
    msg = ErrorMessages.MINING_INFORM_GROUP_NOT_FOUND


class MiningInformGroupDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.MINING_INFORM_GROUP_DATA_ERROR
    msg = ErrorMessages.MINING_INFORM_GROUP_DATA_ERROR


class MiningInformGroupInUseError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.MINING_INFORM_GROUP_IN_USE_ERROR
    msg = ErrorMessages.MINING_INFORM_GROUP_IN_USE_ERROR


class MiningInformDataNotFoundError(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.MINING_INFORM_DATA_NOT_FOUND
    msg = ErrorMessages.MINING_INFORM_DATA_NOT_FOUND


class MiningInformDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.MINING_INFORM_DATA_DATA_ERROR
    msg = ErrorMessages.MINING_INFORM_DATA_ERROR


class OPKVDataNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.OPKV_DATA_NOT_FOUND
    msg = ErrorMessages.OPKV_DATA_NOT_FOUND


class OPKVDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.OPKV_DATA_DATA_ERROR
    msg = ErrorMessages.OPKV_DATA_DATA_ERROR


class ParsingError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.PARSING_ERROR
    msg = ErrorMessages.PARSING_ERROR


class NPVFCFDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.NPVFCF_DATA_ERROR
    msg = ErrorMessages.NPVFCF_DATA_ERROR

    def __init__(self, addon_msg):
        super().__init__()
        self.msg = f"{self.msg} {addon_msg}"


class InvalidDateError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.INVALID_DATE_ERROR
    msg = ErrorMessages.INVALID_DATE_ERROR


class AssignmentCreationError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.ASSIGNMENT_CREATION_ERROR
    msg = ErrorMessages.ASSIGNMENT_CREATION_ERROR


class UserReplacementError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_REPLACEMENT_ERROR
    msg = ErrorMessages.USERS_REPLACEMENT_ERROR

    def __init__(self, addon_msg: str = None):
        super().__init__()
        if addon_msg:
            self.msg = f"{self.msg} {addon_msg}"


class UserReplacementNotFound(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.USERS_REPLACEMENT_NOT_FOUND
    msg = ErrorMessages.USERS_REPLACEMENT_NOT_FOUND


class PPProductsNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.PP_PRODUCTS_NOT_FOUND
    msg = ErrorMessages.PP_PRODUCTS_NOT_FOUND


class FileReplacementNotAllowed(APIException):
    status_code = status.HTTP_409_CONFLICT
    error_code = ErrorCodes.FILE_REPLACEMENT_NOT_ALLOWED
    msg = ErrorMessages.FILE_REPLACEMENT_NOT_ALLOWED


class GRRDataNotFound(APIException):
    status_code = status.HTTP_404_NOT_FOUND
    error_code = ErrorCodes.GRR_DATA_NOT_FOUND
    msg = ErrorMessages.GRR_DATA_NOT_FOUND


class GRRDataError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.GRR_DATA_ERROR
    msg = ErrorMessages.GRR_DATA_ERROR


class Tasks1CDODownloadError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.TASKS_1C_DO_DOWNLOAD_ERROR
    msg = ErrorMessages.TASKS_1C_DO_DOWNLOAD_ERROR


class PaginationError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.PAGINATION_ERROR
    msg = ErrorMessages.PAGINATION_ERROR


class DownloadFileLengthError(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    error_code = ErrorCodes.DOWNLOAD_FILE_LENGTH_ERROR
    msg = ErrorMessages.DOWNLOAD_FILE_LENGTH_ERROR
