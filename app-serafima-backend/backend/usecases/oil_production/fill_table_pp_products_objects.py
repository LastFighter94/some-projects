from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy import Sequence
from sqlalchemy.orm import Session

from enums.pp_product import Product
from models.oil_production.pp_products import PPProductsModel
from models.projects.investment_projects import InvestmentProjectModel


AYANSK_ZAPAD_UN = "Развитие Аянского (Западного) УН"
AYANSK_UN = "Развитие Аянского УН"
BOLSHETIR_UN = "Развитие Большетирского УН"
VERKHTIR_UN = "Развитие Верхнетирского УН"
DANILOVSK_UN = "Развитие Даниловского УН"
ZAPAD_YARAKT_UN = "Развитие Западно-Ярактинского УН"
MARKOV_UN = "Развитие Марковского УН"
MIRNINSK_UN = "Развитие Мирнинского УН"
YARAKT_UN = "Развитие Ярактинского УН"
ZAPAD_AYANSK_UN = "Развитие Западно-Аянского УН"
KIY_UN = "Развитие Кийского УН"
ZAPAD_AYANSK_UN_2 = "Развитие Аянского (Западного) УН"


OIL_PRODUCTION = {
    YARAKT_UN: [61],
    DANILOVSK_UN: [73],
    MARKOV_UN: [76],
    BOLSHETIR_UN: [79],
    VERKHTIR_UN: [88],
    ZAPAD_AYANSK_UN: [91],
    KIY_UN: [94],
    AYANSK_ZAPAD_UN: [103],
    MIRNINSK_UN: [106],
    ZAPAD_YARAKT_UN: [85, 100],
}

UVS_GC_INK_PRODUCTION = {
    YARAKT_UN: [10],
    DANILOVSK_UN: [22],
    MARKOV_UN: [25],
    BOLSHETIR_UN: [28],
    VERKHTIR_UN: [37],
    ZAPAD_AYANSK_UN: [40],
    KIY_UN: [43],
    AYANSK_ZAPAD_UN: [52],
    MIRNINSK_UN: [55],
    ZAPAD_YARAKT_UN: [34, 49],
}

CONDENSATE_PRODUCTION = {
    YARAKT_UN: [112],
    MARKOV_UN: [130],
    ZAPAD_AYANSK_UN: [142],
    KIY_UN: [148],
    AYANSK_ZAPAD_UN: [154],
}

FLUID_PRODUCTION = {
    YARAKT_UN: [184],
    DANILOVSK_UN: [196],
    MARKOV_UN: [199],
    BOLSHETIR_UN: [202],
    VERKHTIR_UN: [211],
    ZAPAD_AYANSK_UN: [214],
    KIY_UN: [217],
    AYANSK_ZAPAD_UN: [226],
    MIRNINSK_UN: [229],
    ZAPAD_YARAKT_UN: [208, 223],
}

GAS_PRODUCTION = {
    YARAKT_UN: [379],
    DANILOVSK_UN: [391],
    MARKOV_UN: [394],
    BOLSHETIR_UN: [397],
    VERKHTIR_UN: [406],
    ZAPAD_AYANSK_UN: [409],
    KIY_UN: [412],
    AYANSK_ZAPAD_UN: [421],
    MIRNINSK_UN: [424],
    ZAPAD_YARAKT_UN: [403, 418],
}

WATER_INJECTION = {
    YARAKT_UN: [514],
    DANILOVSK_UN: [541],
    MARKOV_UN: [550],
    BOLSHETIR_UN: [556],
    VERKHTIR_UN: [571],
    ZAPAD_AYANSK_UN: [577],
    KIY_UN: [583],
    AYANSK_ZAPAD_UN: [592],
    MIRNINSK_UN: [598],
    ZAPAD_YARAKT_UN: [562, 586],
}

GAS_INJECTION = {
    YARAKT_UN: [607],
    MARKOV_UN: [550],
    BOLSHETIR_UN: [556],
    VERKHTIR_UN: [622],
    ZAPAD_AYANSK_UN: [577],
    KIY_UN: [625],
    AYANSK_ZAPAD_UN: [634],
}

GAS_UTILIZATION = {
    YARAKT_UN: [647],
    DANILOVSK_UN: [652],
    VERKHTIR_UN: [815],
    ZAPAD_AYANSK_UN_2: [816],
    MIRNINSK_UN: [835],
    ZAPAD_YARAKT_UN: [651],
}

INTRA_BUSH_WATER_INJECTION = {
    YARAKT_UN: [526, 538],
    DANILOVSK_UN: [547],
    MARKOV_UN: [553],
    BOLSHETIR_UN: [559],
    VERKHTIR_UN: [574],
    ZAPAD_AYANSK_UN: [580],
    KIY_UN: [589],
    AYANSK_ZAPAD_UN: [595],
    MIRNINSK_UN: [601],
    ZAPAD_YARAKT_UN: [568, 660],
}


PRODUCT_TO_OBJECT_IDS = {
    Product.OIL_PRODUCTION: OIL_PRODUCTION,
    Product.UVS_GC_INK_PRODUCTION: UVS_GC_INK_PRODUCTION,
    Product.CONDENSATE_PRODUCTION: CONDENSATE_PRODUCTION,
    Product.FLUID_PRODUCTION: FLUID_PRODUCTION,
    Product.GAS_PRODUCTION: GAS_PRODUCTION,
    Product.WATER_INJECTION: WATER_INJECTION,
    Product.GAS_INJECTION: GAS_INJECTION,
    Product.GAS_UTILIZATION: GAS_UTILIZATION,
    Product.INTRA_BUSH_WATER_INJECTION: INTRA_BUSH_WATER_INJECTION,
}


@dataclass
class FillTablePPProductsObjectsUseCase:
    session: Session

    def __call__(self):
        exists_pp_products = self.get_all_exists_pp_products()

        uniq_exists_pp_products = {
            (obj.product, obj.object_id, obj.investment_project_id)
            for obj in exists_pp_products
        }

        for product_enum, object_mapping in PRODUCT_TO_OBJECT_IDS.items():
            for project_name, object_ids in object_mapping.items():
                investment_project = self.get_investment_project(project_name)

                if investment_project is None:
                    continue

                object_id_str = ", ".join(map(str, object_ids))

                uniq_key = (product_enum.value, object_id_str, investment_project.id)

                if uniq_key in uniq_exists_pp_products:
                    continue

                new_product = PPProductsModel(
                    product=product_enum.value,
                    object_id=object_id_str,
                    investment_project_id=investment_project.id,
                )
                self.session.add(new_product)

        self.session.commit()

    def get_all_exists_pp_products(self) -> Sequence[PPProductsModel]:
        stmt = select(PPProductsModel)
        objs = self.session.scalars(stmt).all()
        return objs

    def get_investment_project(
        self, project_name: str
    ) -> InvestmentProjectModel | None:
        stmt = select(InvestmentProjectModel).where(
            InvestmentProjectModel.name == project_name
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj
