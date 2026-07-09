from fastapi import APIRouter

from api.v1.auth import router as auth_router
from api.v1.calendar import router as calendar_router
from api.v1.camunda import router as camunda_router
from api.v1.checklists import router as checklists_router
from api.v1.checkpoints import router as checkpoints_router
from api.v1.data_loader import router as data_loader_router
from api.v1.deviations import router as deviations_router
from api.v1.df_data import router as df_router
from api.v1.healtcheck import router as healtcheck_router
from api.v1.investment_projects import router as investment_projects_router
from api.v1.menu import router as serafima_menu_router
from api.v1.messages import router as messages_router
from api.v1.news import router as news_router
from api.v1.oil_production import router as oil_production_router
from api.v1.permissions import router as permissions_router
from api.v1.positions import router as positions_router
from api.v1.problem_questions import router as problem_questions_router
from api.v1.projects import router as projects_router
from api.v1.roles import router as roles_router
from api.v1.scripts import router as gantt_router
from api.v1.storage import router as storage_router
from api.v1.temp.capex import router as capex
from api.v1.temp.directions import router as directions_router
from api.v1.temp.fa_parser_data import router as fa_parser_data_router
from api.v1.temp.factor_analysis import router as factor_analysis_router
from api.v1.temp.gas_production import router as gas_production_router
from api.v1.temp.graph_passport_un import router as gpun_router
from api.v1.temp.grr import router as grr_parser_router
from api.v1.temp.land_allotment import router as land_allotment_router
from api.v1.temp.mining_information import router as mining_information_router
from api.v1.temp.monitoring_catalog import router as monitoring_catalog_router
from api.v1.temp.mto_data_parser import router as mto_data_router
from api.v1.temp.npv_factor import router as npv_factor
from api.v1.temp.npv_fcf import router as npv_fcf_router
from api.v1.temp.npv_plan_forecast import router as npv_router
from api.v1.temp.oil_stock_movement import router as osm_router
from api.v1.temp.opex import router as opex_router
from api.v1.temp.opkv_info import router as opkv_router
from api.v1.temp.parser_data import router as parser_data_router
from api.v1.temp.project_percent import router as project_percent_router
from api.v1.temp.timeline import router as timeline_router
from api.v1.users import router as users_router
from api.v1.well_pads_status import router as well_pads_status_router


router = APIRouter(prefix="/v1")


router.include_router(healtcheck_router, prefix="", tags=["Healtcheck"])
router.include_router(auth_router, prefix="/auth", tags=["Auth"])
router.include_router(users_router, prefix="/users", tags=["Users"])
router.include_router(roles_router, prefix="/roles", tags=["Roles"])
router.include_router(permissions_router, prefix="/permissions", tags=["Permissions"])
router.include_router(calendar_router, prefix="/calendar", tags=["Calendar"])
router.include_router(df_router, prefix="/df", tags=["DF_Data"])
router.include_router(osm_router, prefix="/osm", tags=["OSM_temp_data"])
router.include_router(gpun_router, prefix="/gpun", tags=["GPUN_temp_data"])
router.include_router(npv_router, prefix="/npv", tags=["NPV_temp_data"])
router.include_router(npv_factor, prefix="/npv_factor", tags=["Npv_factor_temp_data"])
router.include_router(npv_fcf_router, prefix="/npv_fcf", tags=["NPV_FCF_temp_data"])
router.include_router(capex, prefix="/capex", tags=["Capex_temp_data"])
router.include_router(opex_router, prefix="/opex", tags=["Opex_temp_data"])
router.include_router(opkv_router, prefix="/opkv", tags=["OPKV_temp_data"])
router.include_router(
    project_percent_router,
    prefix="/project_percent",
    tags=["Project_percent_temp_data"],
)
router.include_router(timeline_router, prefix="/timeline", tags=["Timeline_temp_data"])
router.include_router(
    land_allotment_router, prefix="/land_allotment", tags=["Land_allotment_temp_data"]
)

router.include_router(
    gas_production_router, prefix="/gas_production", tags=["Gas_production_temp_data"]
)
router.include_router(mto_data_router, prefix="/mto-data", tags=["MTO_Data"])


router.include_router(
    monitoring_catalog_router,
    prefix="/monitoring_catalog",
    tags=["Monitoring_catalog_temp_data"],
)
router.include_router(positions_router, prefix="/positions", tags=["Positions"])
router.include_router(gantt_router, prefix="/scripts", tags=["Scripts"])
router.include_router(
    oil_production_router, prefix="/oil_production", tags=["Oil_production"]
)
router.include_router(messages_router, prefix="/messages", tags=["Messages"])
router.include_router(checklists_router, prefix="/checklists", tags=["Checklists"])
router.include_router(checkpoints_router, prefix="/checkpoints", tags=["Checkpoints"])
router.include_router(
    investment_projects_router,
    prefix="/investment_projects",
    tags=["InvestmentProjects"],
)
router.include_router(projects_router, prefix="/projects", tags=["Projects"])
router.include_router(news_router, prefix="/news", tags=["News"])
router.include_router(data_loader_router, prefix="/data_loader", tags=["DataLoader"])
router.include_router(
    well_pads_status_router, prefix="/well_pads_status", tags=["Well_pads_status"]
)
router.include_router(deviations_router, prefix="/deviations", tags=["Deviations"])
router.include_router(storage_router, prefix="/storage", tags=["Storage"])
router.include_router(parser_data_router, prefix="/parser_data", tags=["Parser_data"])
router.include_router(camunda_router, prefix="/camunda", tags=["Camunda"])
router.include_router(directions_router, prefix="/directions", tags=["Directions"])
router.include_router(
    problem_questions_router, prefix="/problem_questions", tags=["Problem_questions"]
)
router.include_router(
    mining_information_router, prefix="/mining_information", tags=["Mining_information"]
)
router.include_router(fa_parser_data_router, prefix="/parser_fa", tags=["Parser_FA"])
router.include_router(grr_parser_router, prefix="/grr", tags=["Parser_GRR"])
router.include_router(
    factor_analysis_router, prefix="/factor_analysis", tags=["Factor_analysis"]
)
router.include_router(serafima_menu_router, prefix="/serafima", tags=["Serafima_menu"])

__all__ = ["router"]
