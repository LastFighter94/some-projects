export enum ProductLinkType {
  ANALOGS = 'Analogs',
  UPSELLING = 'Upselling',
}

export enum ProductPageType {
  CATEGORY = 'CATEGORY',
  PRODUCT = 'PRODUCT',
  PRODUCT_UNION = 'PRODUCT_UNION',
}

export enum ProductImageSizes {
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  ORIGINAL = 'ORIGINAL',
}

export enum ProductExpirationDateType {
  DIS_45 = 'dis45',
  DIS_23 = 'dis23',
  DIS_11 = 'dis11',
  CUSTOMER = 'customer',
}

export enum ProductAttributeId {
  MANUFACTURER = 'manufacturer',
  MANUFACTURER_COUNTRY = 'country',
  ACTIVE_SUBSTANCE = 'activeingredient',
  READINGS = 'directions',
  CONTRAINDICATIONS = 'contraindications',
  APPLICATIONS = 'dosage',
  SIDE_EFFECTS = 'sideeffect',
  ON_PRESCRIPTION = 'prescription',
  FORM = 'productform',
  PREGNANCY = 'pregnancywarnings',
  FARM_EFFECT = 'pharmacologiceffect',
  SPECIAL_NOTES = 'cautions',
  CONCERNS = 'description',
  INTERACTION_WITH_OTHER_DRUGS = 'interactionwithothers',
  PHARMACOKINETICS = 'pharmocokinetics',
  COMPOUND = 'ingredients',
  OVERDOSE = 'overdose',
  BARCODES = 'barcodes',
  BRAND = 'brand',
  PRECAUTION = 'precautionarymeasures',
  STORAGE = 'storage',
  EXPIRATION_DATE = 'expirationdate',
  TASTE = 'taste',
  SCOPE_APPLICATION = 'scopeapplication',
  QUANTITY = 'quantity',
  DOSAGE_ACTIVE_INGREDIENT = 'dosageactiveingredient',
  RELEASE_PROCEDURE = 'poryadok_otpuska',
  PROMO = 'promo',
  SHELF_LIFE_AFTER_OPENING = 'shelf_life_after_opening',
  KLP = 'klp',
  PRODUCT_TYPE = 'product-type',
  APPLICATION_BY_CHILD = 'application+by+children',
  USE_IN_CHRONIC_DISEASES = 'use+in+chronic+diseases',
  DRIVE = 'drive',
  PRECAUTIONARYMEASURES = 'precautionarymeasures',
  MIN_TEMPERATURE = 'min-temperature',
  MAX_TEMPERATURE = 'max-temperature',
}

export type ProductStockTypeObject = { type: ProductExpirationDateType };

export type ProductStockType =
  | ProductExpirationDateType
  | ProductStockTypeObject;

export const VideoLinkDtoSourceEnum = {
  Rutube: 'RUTUBE',
  Youtube: 'YOUTUBE',
} as const;

export type VideoLinkDtoSourceEnum =
  (typeof VideoLinkDtoSourceEnum)[keyof typeof VideoLinkDtoSourceEnum];
