import { THEME } from '@/shared/lib/theme';

export enum ProductLinkType {
  ANALOGS = 'Analogs',
  UPSELLING = 'Upselling',
}
export enum ProductPageType {
  CATEGORY = 'CATEGORY',
  PRODUCT = 'PRODUCT',
  PRODUCT_UNION = 'PRODUCT_UNION',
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
  PAGEINFO = 'pageInfo',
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
  MIN_AGE_FROM = 'minimum-age-from',
  WEIGHT = 'weight',
  PHARMACOTHERAPY_GROUP = 'pharmacotherapy_group',
  VOLUME = 'volume',
  VOLUME_TOVARA = 'volume_tovara',
  WEIGHT_TOVARA = 'weight_tovara',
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

export type ProductStockTypeObject = { type: ProductExpirationDateType };

export type ProductStockType =
  | ProductExpirationDateType
  | ProductStockTypeObject;

export enum prescriptions {
  YES = 'да',
  NO = 'нет',
}
export const ProductExpirationDate: {
  [key in ProductExpirationDateType]: string;
} = {
  [ProductExpirationDateType.DIS_45]: 'от 4 до 6 мес.',
  [ProductExpirationDateType.DIS_23]: 'от 2 до 4 мес.',
  [ProductExpirationDateType.DIS_11]: 'до 2 мес.',
  [ProductExpirationDateType.CUSTOMER]: 'от 6 месяцев',
};
export const ProductExpirationDateForCheckout: {
  [key in ProductExpirationDateType]: string;
} = {
  [ProductExpirationDateType.DIS_45]: 'от 4 до 6 мес.',
  [ProductExpirationDateType.DIS_23]: 'от 2 до 4 мес.',
  [ProductExpirationDateType.DIS_11]: 'до 2 мес.',
  [ProductExpirationDateType.CUSTOMER]: 'Длительный срок годности',
};
export const attributesForAlphabeticalSorting = [
  ProductAttributeId.MANUFACTURER,
  ProductAttributeId.MANUFACTURER_COUNTRY,
  ProductAttributeId.TASTE,
];
export const attributeSortOrder = [
  ProductAttributeId.PAGEINFO,
  ProductAttributeId.COMPOUND,
  ProductAttributeId.FORM,
  ProductAttributeId.FARM_EFFECT,
  ProductAttributeId.PHARMACOKINETICS,
  ProductAttributeId.READINGS,
  ProductAttributeId.CONTRAINDICATIONS,
  ProductAttributeId.PRECAUTION,
  ProductAttributeId.PREGNANCY,
  ProductAttributeId.APPLICATIONS,
  ProductAttributeId.SIDE_EFFECTS,
  ProductAttributeId.OVERDOSE,
  ProductAttributeId.INTERACTION_WITH_OTHER_DRUGS,
  ProductAttributeId.SPECIAL_NOTES,
  ProductAttributeId.STORAGE,
  ProductAttributeId.EXPIRATION_DATE,
];
export const attributeKeysByGroup = {
  [THEME.THIRTY_SIX_SIX]: {
    main: [
      ProductAttributeId.FORM,
      ProductAttributeId.MANUFACTURER,
      ProductAttributeId.MANUFACTURER_COUNTRY,
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.ON_PRESCRIPTION,
      ProductAttributeId.RELEASE_PROCEDURE,
    ],
    specification: [
      ProductAttributeId.FORM,
      ProductAttributeId.RELEASE_PROCEDURE,
      ProductAttributeId.ON_PRESCRIPTION,
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.DOSAGE_ACTIVE_INGREDIENT,
      ProductAttributeId.QUANTITY,
      ProductAttributeId.TASTE,
      ProductAttributeId.KLP,
    ],
    instruction: [
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.FORM,
      ProductAttributeId.COMPOUND,
    ],
    warnings: [
      ProductAttributeId.APPLICATION_BY_CHILD,
      ProductAttributeId.USE_IN_CHRONIC_DISEASES,
      ProductAttributeId.DRIVE,
      ProductAttributeId.PRECAUTIONARYMEASURES,
      ProductAttributeId.STORAGE,
      ProductAttributeId.MIN_TEMPERATURE,
      ProductAttributeId.MAX_TEMPERATURE,
    ],
  },
  [THEME.GZ]: {
    main: [
      ProductAttributeId.MANUFACTURER,
      ProductAttributeId.MANUFACTURER_COUNTRY,
      ProductAttributeId.FORM,
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.ON_PRESCRIPTION,
      ProductAttributeId.RELEASE_PROCEDURE,
    ],
    specification: [
      ProductAttributeId.MIN_AGE_FROM,
      ProductAttributeId.MAX_TEMPERATURE,
      ProductAttributeId.STORAGE,
      ProductAttributeId.FORM,
      ProductAttributeId.WEIGHT_TOVARA,
      ProductAttributeId.MANUFACTURER_COUNTRY,
      ProductAttributeId.ON_PRESCRIPTION,
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.SCOPE_APPLICATION,
      ProductAttributeId.PHARMACOTHERAPY_GROUP,
      ProductAttributeId.EXPIRATION_DATE,
      ProductAttributeId.QUANTITY,
      ProductAttributeId.VOLUME_TOVARA,
      ProductAttributeId.DOSAGE_ACTIVE_INGREDIENT,
    ],
    instruction: [
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.COMPOUND,
      ProductAttributeId.FORM,
    ],
    warnings: [
      ProductAttributeId.APPLICATION_BY_CHILD,
      ProductAttributeId.USE_IN_CHRONIC_DISEASES,
      ProductAttributeId.DRIVE,
      ProductAttributeId.PRECAUTIONARYMEASURES,
      ProductAttributeId.STORAGE,
      ProductAttributeId.MIN_TEMPERATURE,
      ProductAttributeId.MAX_TEMPERATURE,
    ],
  },
  [THEME.LOT]: {
    main: [
      ProductAttributeId.FORM,
      ProductAttributeId.MANUFACTURER,
      ProductAttributeId.MANUFACTURER_COUNTRY,
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.ON_PRESCRIPTION,
      ProductAttributeId.RELEASE_PROCEDURE,
    ],
    specification: [
      ProductAttributeId.FORM,
      ProductAttributeId.RELEASE_PROCEDURE,
      ProductAttributeId.ON_PRESCRIPTION,
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.DOSAGE_ACTIVE_INGREDIENT,
      ProductAttributeId.QUANTITY,
      ProductAttributeId.TASTE,
      ProductAttributeId.KLP,
    ],
    instruction: [
      ProductAttributeId.ACTIVE_SUBSTANCE,
      ProductAttributeId.FORM,
      ProductAttributeId.COMPOUND,
    ],
    warnings: [
      ProductAttributeId.APPLICATION_BY_CHILD,
      ProductAttributeId.USE_IN_CHRONIC_DISEASES,
      ProductAttributeId.DRIVE,
      ProductAttributeId.PRECAUTIONARYMEASURES,
      ProductAttributeId.STORAGE,
      ProductAttributeId.MIN_TEMPERATURE,
      ProductAttributeId.MAX_TEMPERATURE,
    ],
  },
};
export const VideoLinkDtoSourceEnum = {
  Rutube: 'RUTUBE',
  Youtube: 'YOUTUBE',
} as const;

export type VideoLinkDtoSourceEnum =
  (typeof VideoLinkDtoSourceEnum)[keyof typeof VideoLinkDtoSourceEnum];

export const ThemeAttrsLabels: Record<
  THEME,
  Partial<Record<ProductAttributeId, string>>
> = {
  [THEME.THIRTY_SIX_SIX]: {},
  [THEME.LOT]: {},
  [THEME.GZ]: {
    [ProductAttributeId.FORM]: 'Форма выпуска',
    [ProductAttributeId.MANUFACTURER_COUNTRY]: 'Страна происхождения',
    [ProductAttributeId.PHARMACOTHERAPY_GROUP]: 'Фармакологическая группа',
  },
};
