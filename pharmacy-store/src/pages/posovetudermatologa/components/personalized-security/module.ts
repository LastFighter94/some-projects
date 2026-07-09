import { BrandProductCodes } from '@/entities/brand-products/model';

export interface PersonalizedSecurityCardOption {
  id: number;
  text: string;
  zonesIds?: number[];
}

export enum PersonalizedSecurityCardOptionEnum {
  TEXTURE = 'ТЕКСТУРА',
  USAGE_AREA = 'ЗОНА ПРИМЕНЕНИЯ',
}

export type PersonalizedSecurityCardOptionType = 'ТЕКСТУРА' | 'ЗОНА ПРИМЕНЕНИЯ';

const TEXTURES = {
  CREAM: 'крем',
  SPRAY: 'спрей',
  GEL: 'гель',
  FLUID: 'флюид',
  MILK: 'молочко',
  OIL: 'масло',
} as const;

const AREAS = {
  FACE: 'лицо',
  BODY: 'тело',
  HAIR_ENDS: 'кончики волос',
} as const;

export type Texture = (typeof TEXTURES)[keyof typeof TEXTURES];
export type Area = (typeof AREAS)[keyof typeof AREAS];

export const PRODUCT_CODES_MAP: Record<
  Texture,
  Partial<Record<Area, string>>
> = {
  [TEXTURES.CREAM]: {
    [AREAS.FACE]: BrandProductCodes.POSOVETUDERMATOLOGA_CREAM_FACE,
  },
  [TEXTURES.MILK]: {
    [AREAS.BODY]: BrandProductCodes.POSOVETUDERMATOLOGA_MILK_BODY_DER,
    [AREAS.FACE]: BrandProductCodes.POSOVETUDERMATOLOGA_MILK_FACE_DER,
  },
  [TEXTURES.OIL]: {
    [AREAS.HAIR_ENDS]: BrandProductCodes.POSOVETUDERMATOLOGA_OIL_HAIR_DER,
    [AREAS.BODY]: BrandProductCodes.POSOVETUDERMATOLOGA_OIL_BODY_DER,
  },
  [TEXTURES.SPRAY]: {
    [AREAS.BODY]: BrandProductCodes.POSOVETUDERMATOLOGA_SPR_BODY_DER,
    [AREAS.FACE]: BrandProductCodes.POSOVETUDERMATOLOGA_SPR_FACE_DER,
  },
  [TEXTURES.GEL]: {
    [AREAS.BODY]: BrandProductCodes.POSOVETUDERMATOLOGA_GEL_BODY_DER,
    [AREAS.FACE]: BrandProductCodes.POSOVETUDERMATOLOGA_GEL_FACE_DER,
  },
  [TEXTURES.FLUID]: {
    [AREAS.FACE]: BrandProductCodes.POSOVETUDERMATOLOGA_FLU_FACE_DER,
  },
};
