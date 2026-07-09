from enum import StrEnum


class Product(StrEnum):
    OIL_PRODUCTION = "oil_production"
    UVS_GC_INK_PRODUCTION = "uvs_gc_ink_production"
    CONDENSATE_PRODUCTION = "condensate_production"
    FLUID_PRODUCTION = "fluid_production"
    GAS_PRODUCTION = "gas_production"
    WATER_INJECTION = "water_injection"
    GAS_INJECTION = "gas_injection"
    GAS_UTILIZATION = "gas_utilization"
    INTRA_BUSH_WATER_INJECTION = "Intra-bush_water_injection"
