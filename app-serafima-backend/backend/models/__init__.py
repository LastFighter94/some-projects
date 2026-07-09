from .confluence_memo import ConfluenceMemoModel
from .df.df_catalog import DFCatalogModel
from .df.df_data import DFDataModel
from .messages_assignments.assignments import AssignmentModel
from .messages_assignments.readed_messages import ReadedMessagesModel
from .news.oper_news import OperNewsModel
from .operations import OperationModel
from .projects.checklists import ChecklistModel
from .projects.checklists import ChecklistState
from .projects.checklists_checkpoints import ChecklistCheckpointModel
from .projects.checkpoints import CheckpointModel
from .projects.gate_grade_class import GateGradeClassModel
from .projects.gate_history import GateHistoryModel
from .projects.investment_projects import InvestmentProjectModel
from .projects.projects import ProjectModel
from .projects.projects_checklists import ProjectChecklistModel
from .projects.projects_checkpoints import ProjectCheckpointModel
from .un_passport import UNPassportModel
from .users_access import PositionModel
from .users_access import RoleModel
from .users_access import UserAssignmentsHistoryModel
from .users_access import UserModel
from .users_access import UsersPositionsModel
from .users_access import UsersRolesModel
from database import Base
from models.calendar.calendar import CalendarModel
from models.camunda.camunda import CamundaQueryReportModel
from models.camunda.camunda_docs import CamundaDocsModel
from models.deviations import DeviationModel
from models.deviations_category import DeviationsCategoryModel
from models.df.df_document import DFDocumentModel
from models.df.df_plan_info import DFPlanInfoModel
from models.df.kpr_bpmn import KPR_BPMNModel
from models.df.kpr_data import KPRDataModel
from models.gonec import GonecModel
from models.messages_assignments.messages import MessageModel
from models.news.milestone_news import MilestoneNewsModel
from models.news.news import NewsModel
from models.notifications import NotificationModel
from models.oil_production.pp_products import PPProductsModel
from models.problem_questions import ProblemQuestionsModel
from models.project_percent.mto_data import MTODataModel
from models.project_percent.nomenclature import NomenclatureModel
from models.project_percent.pir_smr import PirSmrModel
from models.project_percent.temporary_solutions import TemporarySolutionsModel
from models.projects.clusters import ClusterModel
from models.storage import StorageModel
from models.tasks_1c_do import Tasks1CDoModel
from models.temp.capex import CapexModel
from models.temp.direction import DirectionModel
from models.temp.fa_parser_data import FactorAnalysisParserDataModel
from models.temp.factor_analysis import FactorAnalysisModel
from models.temp.gas_production import GasProductionModel
from models.temp.grr.grr import GRRModel
from models.temp.grr.grr_season import GRRSeasonModel
from models.temp.grr.grr_status import GRRStatusModel
from models.temp.grr.grr_work_name import GRRWorkNameModel
from models.temp.grr.grr_work_type import GRRWorkTypeModel
from models.temp.land_allotment import LandAllotmentModel
from models.temp.mining.mining_inform_data import MiningInformDataModel
from models.temp.mining.mining_inform_group import MiningInformGroupModel
from models.temp.monitoring_catalog import MonitoringCatalogModel
from models.temp.npv_factor import NPVFactorModel
from models.temp.npv_plan_forecast import NPVPlanForecastModel
from models.temp.oil_stock_movement import OilStockMovementModel
from models.temp.opex import OpexModel
from models.temp.opkv_info import OPKVInfoModel
from models.temp.parser_category import ParserCategoryModel
from models.temp.parser_data import ParserDataModel
from models.temp.parser_data_type import ParserDataTypeModel
from models.temp.timeline import TimelineModel
from models.temp.total_production import TotalProductionModel
from models.users_access.permissions import PermissionModel
from models.users_access.permissions import RolePermissionModel
from models.users_access.role_history import RoleHistoryModel
from models.users_access.user_replacement import UserReplacementModel


__all__ = [
    "Base",
    "AssignmentModel",
    "ClusterModel",
    "InvestmentProjectModel",
    "ProjectModel",
    "UserModel",
    "RoleModel",
    "UsersRolesModel",
    "PositionModel",
    "UsersPositionsModel",
    "UserAssignmentsHistoryModel",
    "ChecklistModel",
    "CheckpointModel",
    "ChecklistCheckpointModel",
    "ProjectChecklistModel",
    "ProjectCheckpointModel",
    "ConfluenceMemoModel",
    "DFDataModel",
    "DFCatalogModel",
    "ChecklistState",
    "UNPassportModel",
    "MessageModel",
    "OperationModel",
    "ReadedMessagesModel",
    "GateHistoryModel",
    "NewsModel",
    "OperNewsModel",
    "MilestoneNewsModel",
    "DeviationModel",
    "StorageModel",
    "OilStockMovementModel",
    "PirSmrModel",
    "TemporarySolutionsModel",
    "CapexModel",
    "OpexModel",
    "GateGradeClassModel",
    "NPVFactorModel",
    "NPVPlanForecastModel",
    "GonecModel",
    "KPRDataModel",
    "TimelineModel",
    "LandAllotmentModel",
    "CamundaQueryReportModel",
    "TotalProductionModel",
    "DeviationsCategoryModel",
    "PermissionModel",
    "RolePermissionModel",
    "GasProductionModel",
    "MonitoringCatalogModel",
    "ParserDataModel",
    "ParserDataTypeModel",
    "ParserCategoryModel",
    "NomenclatureModel",
    "MTODataModel",
    "CalendarModel",
    "DFDocumentModel",
    "DFPlanInfoModel",
    "ProblemQuestionsModel",
    "KPR_BPMNModel",
    "DirectionModel",
    "MiningInformGroupModel",
    "MiningInformDataModel",
    "OPKVInfoModel",
    "NotificationModel",
    "PPProductsModel",
    "RoleHistoryModel",
    "UserReplacementModel",
    "FactorAnalysisParserDataModel",
    "GRRModel",
    "GRRSeasonModel",
    "GRRStatusModel",
    "GRRWorkNameModel",
    "GRRWorkTypeModel",
    "CamundaDocsModel",
    "Tasks1CDoModel",
    "FactorAnalysisModel",
]
