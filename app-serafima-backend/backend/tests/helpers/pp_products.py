from models.oil_production.pp_products import PPProductsModel


def check_pp_products_objects_response_list(
    response_list: list[dict], objs_from_db: list[PPProductsModel]
):
    assert len(response_list) == len(objs_from_db)

    objs_from_db = sorted(
        objs_from_db, key=lambda x: (x.investment_project_id, x.product, x.object_id)
    )
    response_list = sorted(
        response_list,
        key=lambda x: (x["investment_project"]["id"], x["product"], x["object_id"]),
    )

    for obj_from_db, response_item in zip(objs_from_db, response_list):
        assert obj_from_db.product == response_item["product"]
        assert obj_from_db.object_id == response_item["object_id"]
        assert (
            obj_from_db.investment_project_id
            == response_item["investment_project"]["id"]
        )
