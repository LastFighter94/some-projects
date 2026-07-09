from enum import StrEnum


class ProjectType(StrEnum):
    WELL_PAD = "well_pad"
    OIL_GAS_PIPELINE = "oil_gas_pipeline"
    STORAGE_PARK = "storage_park"
    BUOS = "BUOS"
    PSP = "PSP"
    OTHER = "other"
