from typing import Sequence

from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from exceptions.api import NPVPlanForecastDataError
from exceptions.api import NPVPlanForecastNotFound
from models.temp.npv_plan_forecast import NPVPlanForecastModel
from schemas.temp.npv_plan_forecast import NPVPlanForecastUpsert


class SyncNPVPlanForecastRepository:
    def __init__(self, session: Session):
        self.session = session

    def upsert_npv_plan_forecast(
        self, to_upsert_list: list[NPVPlanForecastUpsert]
    ) -> int:
        try:
            for npv in to_upsert_list:
                npv_approv = npv.npv_approv if npv.npv_approv is not None else "NULL"
                npv_accum = npv.npv_accum if npv.npv_accum is not None else "NULL"
                npv_approv_burn = (
                    npv.npv_approv_burn if npv.npv_approv_burn is not None else "NULL"
                )
                npv_approv_accum_burn = (
                    npv.npv_approv_accum_burn
                    if npv.npv_approv_accum_burn is not None
                    else "NULL"
                )
                npv_forecast = (
                    npv.npv_forecast if npv.npv_forecast is not None else "NULL"
                )
                npv_accum_forecast = (
                    npv.npv_accum_forecast
                    if npv.npv_accum_forecast is not None
                    else "NULL"
                )
                npv_forecast_burn = (
                    npv.npv_forecast_burn
                    if npv.npv_forecast_burn is not None
                    else "NULL"
                )
                npv_accum_forecast_burn = (
                    npv.npv_accum_forecast_burn
                    if npv.npv_accum_forecast_burn is not None
                    else "NULL"
                )
                query = f"""
                    INSERT INTO temp.npv_plan_forecast (year, product, npv_approv, npv_accum,
                    npv_approv_burn, npv_approv_accum_burn, npv_forecast, npv_accum_forecast,
                    npv_forecast_burn, npv_accum_forecast_burn, investment_project_id)
                    VALUES ({npv.year}, '{npv.product}', {npv_approv}, {npv_accum},
                    {npv_approv_burn}, {npv_approv_accum_burn}, {npv_forecast},
                    {npv_accum_forecast}, {npv_forecast_burn}, {npv_accum_forecast_burn},
                    {npv.investment_project.id})
                    ON CONFLICT (year, product, investment_project_id)
                    DO UPDATE SET
                    year = {npv.year},
                    product = '{npv.product}',
                    npv_approv = {npv_approv},
                    npv_accum = {npv_accum},
                    npv_approv_burn = {npv_approv_burn},
                    npv_approv_accum_burn = {npv_approv_accum_burn},
                    npv_forecast = {npv_forecast},
                    npv_accum_forecast = {npv_accum_forecast},
                    npv_forecast_burn = {npv_forecast_burn},
                    npv_accum_forecast_burn = {npv_accum_forecast_burn},
                    updated_at = NOW(),
                    investment_project_id = {npv.investment_project.id};
                """
                self.session.execute(text(query))
            self.session.commit()
        except Exception as exc:
            raise NPVPlanForecastDataError(str(exc))

        return len(to_upsert_list)

    def get_all_npv_plan_forecast(self) -> Sequence[NPVPlanForecastModel]:
        stmt = select(NPVPlanForecastModel).order_by(NPVPlanForecastModel.id)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_npv_plan_forecast_by_id(self, npv_id: int) -> NPVPlanForecastModel:
        stmt = (
            select(NPVPlanForecastModel)
            .where(NPVPlanForecastModel.id == npv_id)
            .order_by(NPVPlanForecastModel.id)
        )
        stmt = stmt.options(selectinload(NPVPlanForecastModel.investment_project))

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise NPVPlanForecastNotFound
        return obj
