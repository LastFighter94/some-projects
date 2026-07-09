import uuid

import db_session
import factory
from factory.alchemy import SQLAlchemyModelFactory

from database import sync_mdm_test_session_maker
from database import sync_test_session_maker
from enums.checklist_state import ChecklistState
from enums.notification_status import NotificationStatus
from enums.pp_product import Product
from enums.project_gate import ProjectGate
from enums.project_type import ProjectType
from mdm.models import MDMGanttTree
from models import ChecklistModel
from models.deviations import DeviationModel
from models.df.df_catalog import DFCatalogModel
from models.df.df_data import DFDataModel
from models.df.df_data import DFType
from models.messages_assignments.assignments import AssignmentModel
from models.messages_assignments.assignments import AssignmentStatus
from models.messages_assignments.messages import MessageModel
from models.news.milestone_news import MilestoneNewsModel
from models.news.oper_news import OperNewsModel
from models.notifications import NotificationModel
from models.oil_production.pp_products import PPProductsModel
from models.operations import OperationModel
from models.projects.checklists_checkpoints import ChecklistCheckpointModel
from models.projects.checkpoints import CheckpointModel
from models.projects.clusters import ClusterModel
from models.projects.investment_projects import InvestmentProjectModel
from models.projects.investment_projects import UsersProjectsModel
from models.projects.projects import ProjectModel
from models.projects.projects_checkpoints import ProjectCheckpointModel
from models.storage import StorageModel
from models.users_access.permissions import PermissionModel
from models.users_access.permissions import RolePermissionModel
from models.users_access.positions import PositionModel
from models.users_access.positions import UsersPositionsModel
from models.users_access.roles import RoleModel
from models.users_access.roles import UsersRolesModel
from models.users_access.users import UserModel


sync_session = sync_test_session_maker()
sync_mdm_session = sync_mdm_test_session_maker()


class ChecklistFactory(SQLAlchemyModelFactory):
    class Meta:
        model = ChecklistModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Checklist {n}")
    gate = factory.Faker(
        "random_element",
        elements=[e.value for e in ProjectGate if e != ProjectGate.ONE],
    )
    state = factory.Faker("random_element", elements=[e.value for e in ChecklistState])
    description = factory.Faker("paragraph")
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")

    @factory.post_generation
    def checkpoints(self, create, extracted, **kwargs):
        if not create:
            return

        if extracted:
            for checkpoint in extracted:
                ChecklistCheckpointFactory.create(checklist=self, checkpoint=checkpoint)


class CheckpointFactory(SQLAlchemyModelFactory):
    class Meta:
        model = CheckpointModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Checkpoint {n}")
    description = factory.Faker("paragraph")
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")


class ChecklistCheckpointFactory(SQLAlchemyModelFactory):
    class Meta:
        model = ChecklistCheckpointModel
        sqlalchemy_session = db_session.Session

    checklist = factory.SubFactory(ChecklistFactory)
    checkpoint = factory.SubFactory(CheckpointFactory)


class InvestmentProjectFactory(SQLAlchemyModelFactory):
    class Meta:
        model = InvestmentProjectModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"InvestmentProject {n}")
    description = factory.Faker("text", max_nb_chars=200)
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")
    cluster = factory.SubFactory("factories.ClusterFactory")


class ProjectFactory(SQLAlchemyModelFactory):
    class Meta:
        model = ProjectModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Project {n}")
    project_code = factory.Faker("bothify", text="##.#.##.###.")
    mvz_code = factory.Faker("bothify", text="МВЗ########")
    type = factory.Iterator(ProjectType)
    description = factory.Faker("text", max_nb_chars=200)
    investment_project = factory.SubFactory(InvestmentProjectFactory)
    investment_project_id = factory.Faker("pyint")
    gate = factory.Iterator(ProjectGate)
    finished_plan = factory.Faker("date_time")
    plan_fact_days_delta = factory.Faker("pyint")
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")

    @factory.post_generation
    def checkpoints(self, create, extracted, **kwargs):
        if not create:
            return

        if extracted:
            for checkpoint in extracted:
                ProjectCheckpointFactory.create(project=self, checkpoint=checkpoint)


class ProjectCheckpointFactory(SQLAlchemyModelFactory):
    class Meta:
        model = ProjectCheckpointModel
        sqlalchemy_session = db_session.Session

    project = factory.SubFactory(ProjectFactory)
    checkpoint = factory.SubFactory(CheckpointFactory)
    completed_at = factory.Faker("date_time")
    completed_by_user = factory.SubFactory("factories.UserFactory")
    file_path = factory.Faker("file_path", depth=3)
    file_name = factory.Faker("file_name")


class UserFactory(SQLAlchemyModelFactory):
    class Meta:
        model = UserModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    sub = factory.LazyFunction(lambda: str(uuid.uuid4()))
    login = factory.Faker("user_name")
    work_email = factory.Faker("email")
    email = factory.Faker("email")
    first_name = factory.Faker("first_name")
    last_name = factory.Faker("last_name")
    patronymic = factory.Faker("first_name")
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")
    is_deleted = False

    @factory.post_generation
    def investment_projects(self, create, extracted, **kwargs):
        if not create:
            return

        if extracted:
            for investment_project in extracted:
                UsersProjectsFactory.create(user=self, project=investment_project)

    @factory.post_generation
    def roles(self, create, extracted, investment_project=None, **kwargs):
        if not create:
            return

        if extracted:
            for role in extracted:
                UsersRolesFactory.create(
                    user=self, role=role, investment_project=investment_project
                )

    @factory.post_generation
    def positions(self, create, extracted, **kwargs):
        if not create:
            return

        if extracted:
            for position in extracted:
                UsersPositionsFactory.create(user=self, position=position)


class UsersProjectsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = UsersProjectsModel
        sqlalchemy_session = db_session.Session

    user = factory.SubFactory(UserFactory)
    project = factory.SubFactory(InvestmentProjectFactory)


class RoleFactory(SQLAlchemyModelFactory):
    class Meta:
        model = RoleModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Role {n}")
    description = factory.Faker("paragraph")
    is_deleted = False
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")

    @factory.post_generation
    def permissions(self, create, extracted, **kwargs):
        if not create:
            return

        if extracted:
            for permission in extracted:
                RolePermissionFactory.create(role=self, permission=permission)


class UsersRolesFactory(SQLAlchemyModelFactory):
    class Meta:
        model = UsersRolesModel
        sqlalchemy_session = db_session.Session

    user = factory.SubFactory(UserFactory)
    role = factory.SubFactory(RoleFactory)
    investment_project = factory.SubFactory(InvestmentProjectFactory)


class PositionFactory(SQLAlchemyModelFactory):
    class Meta:
        model = PositionModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Position {n}")
    is_deleted = False


class UsersPositionsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = UsersPositionsModel
        sqlalchemy_session = db_session.Session

    user = factory.SubFactory(UserFactory)
    position = factory.SubFactory(PositionFactory)


class DeviationsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = DeviationModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    reason = factory.Faker("sentence", nb_words=6)
    root_reason = factory.Faker("sentence", nb_words=6)
    reason_category_id = factory.Faker("sentence", nb_words=1)
    is_high_priority = factory.Faker("boolean")
    is_notified = factory.Faker("boolean")
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")
    author = factory.SubFactory(UserFactory)
    operation_id = factory.Faker("pyint")
    operation_topic = factory.Faker("sentence", nb_words=6)


class MDMGanttTreeFactory(SQLAlchemyModelFactory):
    class Meta:
        model = MDMGanttTree
        sqlalchemy_session = db_session.MDMSession

    id = factory.Sequence(lambda n: n)
    level = factory.Sequence(lambda n: n)
    parent_id = factory.Maybe(
        factory.LazyAttribute(
            lambda o: None if o.level == 1 else factory.Sequence(lambda n: n + 1)
        )
    )
    operation_name = factory.Faker("sentence", nb_words=5)
    project_code = factory.Faker("bothify", text="##.#.##.###.")
    mvz_code = factory.Faker("bothify", text="МВЗ########")
    started_plan = factory.Faker("date_object")
    finished_plan = factory.Faker("date_object")
    started_fact = factory.Faker("date_object")
    finished_fact = factory.Faker("date_object")
    monitoring = factory.Faker("bothify", text="М-###")


class OperationFactory(SQLAlchemyModelFactory):
    class Meta:
        model = OperationModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    gant_operation_id = factory.Faker("pyint")
    mvz_code = factory.Faker("bothify", text="МВЗ########")
    project_code = factory.Faker("bothify", text="##.#.##.###.")
    operation_name = factory.Faker("sentence", nb_words=4)


class MessageFactory(SQLAlchemyModelFactory):
    class Meta:
        model = MessageModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    operation_id = factory.Faker("pyint")
    created_by = factory.Faker("name")
    recipient = factory.LazyAttribute(
        lambda _: [str(factory.Faker("email")) for _ in range(3)]
    )
    title = factory.Faker("sentence", nb_words=6)
    message = factory.Faker("paragraph", nb_sentences=3)
    is_read = factory.Faker("boolean")
    is_archived = factory.Faker("boolean")
    is_deleted = factory.Faker("boolean", chance_of_getting_true=10)
    archived_at = factory.Faker("date_time")
    file_path = factory.Faker("file_path")
    file_name = factory.Faker("file_name")
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")
    operation = factory.SubFactory(OperationFactory)


class DFDataFactory(SQLAlchemyModelFactory):
    class Meta:
        model = DFDataModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")
    df_type = factory.Faker("random_element", elements=[e.value for e in DFType])
    uuid = factory.LazyFunction(lambda: str(uuid.uuid4()))
    version = factory.Faker("pyint")
    df_created_by = "DF-03-LISTENER"
    df_created = factory.Faker("date_time")
    start_period = 2024
    plan_type = factory.Faker("random_element", elements=["СД", "ТМ-10", "М-01"])
    is_approved = factory.Faker("boolean")


class DFCatalogFactory(SQLAlchemyModelFactory):
    class Meta:
        model = DFCatalogModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    created_at = factory.Faker("date_time")
    updated_at = factory.Faker("date_time")
    df_type = factory.Faker("random_element", elements=[e.value for e in DFType])
    row_df_data_uuid = factory.LazyFunction(lambda: str(uuid.uuid4()))
    row_df_data = factory.SubFactory(
        DFDataFactory,
        df_type=factory.SelfAttribute("..df_type"),
    )


class PermissionFactory(SQLAlchemyModelFactory):
    class Meta:
        model = PermissionModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Permission {n}")
    codename = factory.Sequence(lambda n: f"resource_action_{n}")


class RolePermissionFactory(SQLAlchemyModelFactory):
    class Meta:
        model = RolePermissionModel
        sqlalchemy_session = db_session.Session

    role = factory.SubFactory(RoleFactory)
    permission = factory.SubFactory(PermissionFactory)
    is_active = True


class OperNewsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = OperNewsModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    primavera_pk = factory.Faker("bothify", text="##.##")
    source = factory.Faker("random_element", elements=["primavera", "serafima"])
    is_critical = factory.Faker("boolean")
    created_at = factory.Faker("date_time")
    title = factory.Faker("sentence", nb_words=6)
    content = factory.Faker("paragraph", nb_sentences=3)
    source_url = factory.Faker("url")
    message = factory.SubFactory(MessageFactory)
    invest_project = factory.SubFactory(InvestmentProjectFactory)


class MilestoneNewsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = MilestoneNewsModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    primavera_pk = factory.Faker("bothify", text="#####.#######")
    operation_id = factory.Faker("sentence", nb_words=1)
    project_code = factory.Faker("bothify", text="##.#.##.###.")
    created_at = factory.Faker("date_time")
    name = factory.Faker("sentence", nb_words=6)
    reason = factory.Faker("sentence", nb_words=6)
    priority = factory.Faker("sentence", nb_words=1)
    responsibility = factory.LazyAttribute(
        lambda _: [str(factory.Faker("user_name")) for _ in range(3)]
    )
    invest_project = factory.SubFactory(InvestmentProjectFactory)


class StorageFactory(SQLAlchemyModelFactory):
    class Meta:
        model = StorageModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Faker("name")
    data = factory.Faker("json")


class PPProductsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = PPProductsModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    created_at = factory.Faker("date_time")
    product = factory.Faker("random_element", elements=[e.value for e in Product])
    object_id = factory.Faker(
        "random_element", elements=[x for x in ("106", "562, 586", "867, 701,565")]
    )
    investment_project = factory.SubFactory(InvestmentProjectFactory)


class AssignmentFactory(SQLAlchemyModelFactory):
    class Meta:
        model = AssignmentModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    title = factory.Faker("sentence", nb_words=3)
    content = factory.Faker("paragraph", nb_sentences=3)
    assigned_to_email = factory.Faker("email")
    created_by_email = factory.Faker("email")
    is_urgent = factory.Faker("boolean")
    pneumatic_id = factory.Faker("pyint")
    operation = factory.SubFactory(OperationFactory)
    created_at = factory.Faker("date_time")
    commentary = factory.Faker("paragraph", nb_sentences=3)
    status = factory.Faker(
        "random_element", elements=[e.value for e in AssignmentStatus]
    )


class NotificationFactory(SQLAlchemyModelFactory):
    class Meta:
        model = NotificationModel
        sqlalchemy_session = db_session.Session

    id = factory.LazyFunction(lambda: str(uuid.uuid4()))
    content = factory.Faker("json")
    status = factory.Faker(
        "random_element", elements=[e.value for e in NotificationStatus]
    )
    created_at = factory.Faker("date_time")


class ClusterFactory(SQLAlchemyModelFactory):
    class Meta:
        model = ClusterModel
        sqlalchemy_session = db_session.Session

    id = factory.Sequence(lambda n: n)
    name = factory.Sequence(lambda n: f"Cluster {n}")
