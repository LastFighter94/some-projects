from sqlalchemy.orm import Session

from repositories.assignments_history import SyncUserAssignmentsHistoryRepository
from repositories.calendar import SyncCalendarRepository
from repositories.camunda import CamundaRepository
from repositories.checklists import SyncChecklistsRepository
from repositories.checkpoints import SyncCheckpointsRepository
from repositories.clusters import SyncClustersRepository
from repositories.confluence_memo import ConfluenceMemoRepository
from repositories.deviation_categories import DeviationCategoriesRepository
from repositories.deviations import SyncDeviationsRepository
from repositories.df_data import SyncDFDataRepository
from repositories.gate_history_grade import SyncGateHistoryAndGradeRepository
from repositories.gonec import SyncGonecRepository
from repositories.investment_projects import SyncInvestmentProjectsRepository
from repositories.messages_assignments.assignments import SyncAssignmentsRepository
from repositories.messages_assignments.messages import SyncMessagesRepository
from repositories.news.milestone_news import SyncMilestoneNewsRepository
from repositories.news.news import SyncNewsRepository
from repositories.news.oper_news import SyncOperNewsRepository
from repositories.notifications import NotificationsRepository
from repositories.oil_production import OilProductionRepository
from repositories.operations import SyncOperationsRepository
from repositories.permissions import PermissionsRepository
from repositories.positions import SyncPositionsRepository
from repositories.problem_questions import ProblemQuestionsRepository
from repositories.project_percent import ProjectPercentRepository
from repositories.projects import SyncProjectsRepository
from repositories.projects_checklists import SyncProjectsChecklistsRepository
from repositories.projects_checkpoints import SyncProjectsCheckpointsRepository
from repositories.role_history import SyncRoleHistoryRepository
from repositories.roles import SyncRolesRepository
from repositories.storage import StorageRepository
from repositories.tasks_1c_do import Tasks1CDoRepository
from repositories.temp.capex import CapexRepository
from repositories.temp.direction import DirectionsRepository
from repositories.temp.fa_parser_data import FAParserDataRepository
from repositories.temp.factor_analysis import FactorAnalysisRepository
from repositories.temp.gas_production import GasProductionRepository
from repositories.temp.grr import GRRRepository
from repositories.temp.land_allotment import LandAllotmentRepository
from repositories.temp.mining_inform import MiningInformRepository
from repositories.temp.monitoring_catalog import MonitoringCatalogRepository
from repositories.temp.npv_factor import NPVFactorRepository
from repositories.temp.npv_graph_passport_un import SyncNPVPlanForecastRepository
from repositories.temp.oil_stock_movement import SyncOilStockMovementRepository
from repositories.temp.opex import SyncOpexRepository
from repositories.temp.opkv_info import OPKVRepository
from repositories.temp.parser_category import ParserCategoryRepository
from repositories.temp.parser_data import ParserDataRepository
from repositories.temp.parser_data_type import ParserDataTypeRepository
from repositories.temp.timeline import TimelineRepository
from repositories.temp.total_production import TotalProductionRepository
from repositories.un_passport import SyncUNPassportsRepository
from repositories.users import SyncUsersRepository
from repositories.users_positions import SyncUsersPositionsRepository
from repositories.users_projects import SyncUsersProjectsRepository
from repositories.users_replace import UsersReplacementRepository
from repositories.users_roles import SyncUsersRolesRepository


class SyncUnitOfWork:
    def __init__(self, session: Session):
        self._session = session

        self.invest_projects = SyncInvestmentProjectsRepository(session)
        self.opex = SyncOpexRepository(session)
        self.messages = SyncMessagesRepository(session)
        self.operations = SyncOperationsRepository(session)
        self.news = SyncNewsRepository(session)
        self.npv_factor = NPVFactorRepository(session)
        self.checklists = SyncChecklistsRepository(session)
        self.checkpoints = SyncCheckpointsRepository(session)
        self.projects_checkpoints = SyncProjectsCheckpointsRepository(session)
        self.projects = SyncProjectsRepository(session)
        self.projects_checklists = SyncProjectsChecklistsRepository(session)
        self.users = SyncUsersRepository(session)
        self.un_passports = SyncUNPassportsRepository(session)
        self.gates_history_grade = SyncGateHistoryAndGradeRepository(session)
        self.deviations = SyncDeviationsRepository(session)
        self.project_percent = ProjectPercentRepository(session)
        self.timeline = TimelineRepository(session)
        self.capex = CapexRepository(session)
        self.storage = StorageRepository(session)
        self.land_allotment = LandAllotmentRepository(session)
        self.roles = SyncRolesRepository(session)
        self.users_roles = SyncUsersRolesRepository(session)
        self.users_history = SyncUserAssignmentsHistoryRepository(session)
        self.positions = SyncPositionsRepository(session)
        self.users_positions = SyncUsersPositionsRepository(session)
        self.users_projects = SyncUsersProjectsRepository(session)
        self.gonec = SyncGonecRepository(session)
        self.confluence_memo = ConfluenceMemoRepository(session)
        self.total_production = TotalProductionRepository(session)
        self.df_data = SyncDFDataRepository(session)
        self.assignments = SyncAssignmentsRepository(session)
        self.deviation_categories = DeviationCategoriesRepository(session)
        self.permissions = PermissionsRepository(session)
        self.oper_news = SyncOperNewsRepository(session)
        self.milestone_news = SyncMilestoneNewsRepository(session)
        self.gas_production = GasProductionRepository(session)
        self.monitoring_catalog = MonitoringCatalogRepository(session)
        self.clusters = SyncClustersRepository(session)
        self.parser_data_type = ParserDataTypeRepository(session)
        self.parser_category = ParserCategoryRepository(session)
        self.parser_data = ParserDataRepository(session)
        self.npv_data = SyncNPVPlanForecastRepository(session)
        self.osm_data = SyncOilStockMovementRepository(session)
        self.camunda = CamundaRepository(session)
        self.calendar = SyncCalendarRepository(session)
        self.problem_questions = ProblemQuestionsRepository(session)
        self.directions = DirectionsRepository(session)
        self.mining_inform = MiningInformRepository(session)
        self.opkv_data = OPKVRepository(session)
        self.notifications = NotificationsRepository(session)
        self.oil_production = OilProductionRepository(session)
        self.role_history = SyncRoleHistoryRepository(session)
        self.users_replacement = UsersReplacementRepository(session)
        self.fa_parser_data = FAParserDataRepository(session)
        self.tasks_1c_do = Tasks1CDoRepository(session)
        self.factor_analysis = FactorAnalysisRepository(session)
        self.grr_data = GRRRepository(session)

    def commit(self):
        self._session.commit()

    def rollback(self):
        self._session.rollback()


class SyncUnitOfWorkManager:
    def __init__(self, unit_of_work: SyncUnitOfWork):
        self._unit_of_work = unit_of_work

    def __enter__(self) -> SyncUnitOfWork:
        return self._unit_of_work

    def __exit__(self, type, value, traceback):
        if type is None:
            self._unit_of_work.commit()
        else:
            self._unit_of_work.rollback()
