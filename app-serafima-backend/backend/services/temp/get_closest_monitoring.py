from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import MonitoringCatalogDataError
from models.temp.monitoring_catalog import MonitoringCatalogModel


def get_lower_monitoring_version(
    uow_manager: SyncUnitOfWorkManager,
    source_monitoring: str,
    parser_type: str = "opex",
    parser_type_id: int = None,
    invest_project_id: int = None,
):
    with uow_manager as uow:
        if "ТМ" in source_monitoring:
            monitoring_items_from_catalog = sorted(
                uow.monitoring_catalog.get_by_monitoring_cd(monitoring_cd="ТМ"),
                key=lambda x: x.monitoring_num,
                reverse=True,
            )
            target_monitoring = get_target_monitoring_id(
                monitoring_items_from_catalog,
                monitoring_cd="ТМ",
                source_monitoring=source_monitoring,
                uow_manager=uow_manager,
                parser_type=parser_type,
                parser_type_id=parser_type_id,
                invest_project_id=invest_project_id,
            )
            return [
                i for i in monitoring_items_from_catalog if i.id == target_monitoring
            ][0]

        elif "СД" in source_monitoring:
            monitoring_items_from_catalog = (
                uow.monitoring_catalog.get_by_monitoring_cd(monitoring_cd="СД"),
            )
            monitoring_ids_from_catalog = set(
                [i.id for i in monitoring_items_from_catalog[0]]
            )
            monitoring_ids_from_parser_db = set(
                get_monitoring_versions_from_parser_db(
                    uow_manager,
                    parser_type=parser_type,
                    parser_type_id=parser_type_id,
                    invest_project_id=invest_project_id,
                )
            )
            target_monitoring_ids = monitoring_ids_from_catalog.intersection(
                monitoring_ids_from_parser_db
            )
            if not target_monitoring_ids:
                target_monitoring = get_m_closest_monitoring(
                    uow_manager,
                    parser_type,
                    parser_type_id=parser_type_id,
                    invest_project_id=invest_project_id,
                    source_monitoring=source_monitoring,
                )
            else:
                target_monitoring = [
                    i
                    for i in monitoring_items_from_catalog[0]
                    if i.id in target_monitoring_ids
                ][0]
            return target_monitoring

        elif " М" in source_monitoring:
            target_monitoring = get_m_closest_monitoring(
                uow_manager,
                parser_type,
                parser_type_id=parser_type_id,
                invest_project_id=invest_project_id,
                source_monitoring=source_monitoring,
            )
            return target_monitoring


def get_m_closest_monitoring(
    uow_manager: SyncUnitOfWorkManager,
    parser_type: str,
    parser_type_id: int = None,
    invest_project_id: int = None,
    source_monitoring: str = None,
):
    source_monitoring_year = int(source_monitoring.split(" ")[0])
    with uow_manager as uow:
        monitoring_items = sorted(
            uow.monitoring_catalog.get_by_monitoring_cd(monitoring_cd="М"),
            key=lambda x: (x.monitoring_year, x.monitoring_num),
            reverse=True,
        )
        monitoring_items_cd = uow.monitoring_catalog.get_by_monitoring_cd(
            monitoring_cd="СД"
        )
        monitoring_items.extend(monitoring_items_cd)
        try:
            source_monitoring = [
                i.full_name
                for i in monitoring_items
                if i.monitoring_year == source_monitoring_year
            ][0]
        except IndexError:
            try:
                source_monitoring = [
                    i.full_name
                    for i in monitoring_items
                    if i.monitoring_year == source_monitoring_year + 1
                ][0]
            except IndexError:
                source_monitoring = [
                    i.full_name
                    for i in monitoring_items
                    if i.monitoring_year == source_monitoring_year - 1
                ][0]

        target_monitoring = get_target_monitoring_id(
            monitoring_items,
            monitoring_cd="М",
            source_monitoring=source_monitoring,
            uow_manager=uow_manager,
            parser_type=parser_type,
            parser_type_id=parser_type_id,
            invest_project_id=invest_project_id,
        )
        return [i for i in monitoring_items if i.id == target_monitoring][0]


def get_target_monitoring_id(
    source_monitoring_items: list[MonitoringCatalogModel],
    monitoring_cd: str,
    source_monitoring: str,
    uow_manager: SyncUnitOfWorkManager,
    parser_type: str = "opex",
    parser_type_id: int = None,
    invest_project_id: int = None,
):
    monitoring_items = source_monitoring_items
    try:
        source_monitoring_num = int(source_monitoring.split("-")[1])
        source_monitoring_year = int(source_monitoring.split(" ")[0])
    except Exception:
        raise MonitoringCatalogDataError

    versions_from_catalog = set([i.id for i in monitoring_items])

    monitoring_versions_from_parser_db = None
    monitoring_items_from_another_year = None
    match parser_type:
        case "opex":
            monitoring_versions_from_parser_db = get_monitoring_versions_from_parser_db(
                uow_manager,
                parser_type_id=parser_type_id,
                invest_project_id=invest_project_id,
                parser_type="opex",
            )

        case "gpun":
            monitoring_versions_from_parser_db = get_monitoring_versions_from_parser_db(
                uow_manager,
                parser_type_id=parser_type_id,
                invest_project_id=invest_project_id,
                parser_type="gpun",
            )
    target_versions = versions_from_catalog.intersection(
        monitoring_versions_from_parser_db
    )

    monitoring_items = sorted(
        [
            i
            for i in monitoring_items
            if i.id in target_versions and i.monitoring_year == source_monitoring_year
        ],
        key=lambda x: x.monitoring_num,
        reverse=False,
    )

    if not monitoring_items:
        monitoring_items_from_another_year = get_another_year_target_monitoring(
            uow_manager,
            monitoring_cd,
            target_monitoring_year=source_monitoring_year - 1,
        )

        if not monitoring_items_from_another_year:
            monitoring_items_from_another_year = get_another_year_target_monitoring(
                uow_manager,
                monitoring_cd,
                target_monitoring_year=source_monitoring_year + 1,
            )

        monitoring_ids_from_another_year = set(
            i.id for i in monitoring_items_from_another_year
        )
        target_versions = monitoring_ids_from_another_year.intersection(
            monitoring_versions_from_parser_db
        )
        monitoring_items = sorted(
            [
                i
                for i in monitoring_items_from_another_year
                if i.id in target_versions and i.monitoring_cd == "ТМ"
            ],
            key=lambda x: x.monitoring_num,
            reverse=False,
        )

        if " М" in source_monitoring or " СД" in source_monitoring:
            monitoring_items_cd = [
                i for i in monitoring_items_from_another_year if i.monitoring_cd == "СД"
            ]
            monitoring_items = sorted(
                [
                    i
                    for i in monitoring_items_from_another_year
                    if i.id in target_versions and i.monitoring_cd == "М"
                ],
                key=lambda x: x.monitoring_num,
                reverse=False,
            )
            monitoring_items.extend(monitoring_items_cd)

    if not monitoring_items:
        if monitoring_items_from_another_year:
            monitoring_items = monitoring_items_from_another_year
        else:
            monitoring_items = source_monitoring_items
    target_monitoring_id = get_target_monitoring_id_by_year(
        source_monitoring_num, source_monitoring_year, monitoring_items
    )
    if not target_monitoring_id:
        raise MonitoringCatalogDataError
    return target_monitoring_id


def get_monitoring_versions_from_parser_db(
    uow_manager: SyncUnitOfWorkManager,
    parser_type: str,
    parser_type_id: int = None,
    invest_project_id: int = None,
):
    with uow_manager as uow:
        match parser_type:
            case "opex":
                monitoring_versions_from_parser_db = set(
                    [i.monitoring_id for i in uow.opex.get_all()]
                )
            case "gpun":
                monitoring_versions_from_parser_db = set(
                    [
                        i.monitoring_id
                        for i in uow.parser_data.get_parser_data(
                            parser_type_id=parser_type_id,
                            invest_project_id=invest_project_id,
                        )
                    ]
                )
    return monitoring_versions_from_parser_db


def get_target_monitoring_id_by_year(
    source_monitoring_num: int,
    source_monitoring_year: int,
    monitoring_items: list[MonitoringCatalogModel],
):
    target_monitoring_id = None
    if (
        (
            source_monitoring_num
            > max(
                [i.monitoring_num if i.monitoring_num else 0 for i in monitoring_items]
            )
            and source_monitoring_year == monitoring_items[0].monitoring_year
        )
        or source_monitoring_num
        <= max([i.monitoring_num if i.monitoring_num else 0 for i in monitoring_items])
        and source_monitoring_year != monitoring_items[0].monitoring_year
    ):
        target_monitoring_id = monitoring_items[-1].id

    elif (
        (
            source_monitoring_num
            <= max(
                [i.monitoring_num if i.monitoring_num else 0 for i in monitoring_items]
            )
            and source_monitoring_year == monitoring_items[0].monitoring_year
        )
        or source_monitoring_num
        > max([i.monitoring_num if i.monitoring_num else 0 for i in monitoring_items])
        and source_monitoring_year != monitoring_items[-1].monitoring_year
    ):
        target_monitoring_id = monitoring_items[0].id
    return target_monitoring_id


def get_another_year_target_monitoring(
    uow_manager: SyncUnitOfWorkManager, monitoring_cd: str, target_monitoring_year: int
):
    if monitoring_cd == "М" or monitoring_cd == "СД":
        category = "business_plan"
    else:
        category = "monitoring"
    with uow_manager as uow:
        match category:
            case "business_plan":
                monitoring_items = uow.monitoring_catalog.get_all(
                    category="business_plan"
                )
            case "monitoring":
                monitoring_items = uow.monitoring_catalog.get_all(category="monitoring")
    if monitoring_cd == "М" or monitoring_cd == "СД":
        monitoring_items_m = sorted(
            list(
                set(
                    [
                        i
                        for i in monitoring_items
                        if i.monitoring_year == target_monitoring_year
                        and " М" in i.full_name
                    ]
                )
            ),
            key=lambda x: x.monitoring_num,
            reverse=False,
        )
        monitoring_items_m.extend(
            [
                i
                for i in monitoring_items
                if i.monitoring_year == target_monitoring_year and " СД" in i.full_name
            ]
        )
    else:
        monitoring_items = sorted(
            list(
                set(
                    [
                        i
                        for i in monitoring_items
                        if i.monitoring_year == target_monitoring_year
                    ]
                )
            ),
            key=lambda x: x.monitoring_num,
            reverse=False,
        )
    return monitoring_items
