import { RouteLocationRaw } from 'vue-router';

export enum BrandProductCodes {
  EUCERIN_NEW = 'eucerin-new',
  EUCERIN_BEST = 'eucerin-best',
  VICHY_NEW = 'vichy-new',
  VICHY_HITS = 'vichy-hits',
  DERMAKOSMETIKA_NEW = 'dermakosmetika-new',
  DERMAKOSMETIKA_HITS = 'dermakosmetika-hits',
  LA_ROCHE_POSAY_NEW = 'la-roche-posay-new',
  LA_ROCHE_POSAY_HITS = 'la-roche-posay-hits',
  BRAINMAX = 'brainmax',
  EVALAR_LAB = 'evalar-lab',
  NUTRICIA_HITS = 'nutricia-hits',
  NICORETTE_FIRST_SECTION = 'nicorette-first-section',
  NICORETTE_SECOND_SECTION = 'nicorette-second-section',
  VITA_MARKET_GOOD_DEALS = 'vita-market-good-deals',
  VITA_MARKET_HITS = 'vita-market-hits',
  PRIZAPORE = 'prizapore',
  PRIDIAREE = 'pridiaree',
  PRIGAZOOBRAZOVANII = 'prigazoobrazovanii',
  POSOVETUDERMATOLOGA_CLEANSING = 'posovetudermatologa.cleansing',
  POSOVETUDERMATOLOGA_ASSETS = 'posovetudermatologa.assets',
  POSOVETUDERMATOLOGA_PIGMENTATION = 'posovetudermatologa.pigmentation',
  POSOVETUDERMATOLOGA_FLU_FACE_DER = 'posovetudermatologa.flu-face-der',
  POSOVETUDERMATOLOGA_CREAM_FACE = 'posovetudermatologa.cream-face',
  POSOVETUDERMATOLOGA_GEL_FACE_DER = 'posovetudermatologa.gel-face-der',
  POSOVETUDERMATOLOGA_GEL_BODY_DER = 'posovetudermatologa.gel-body-der',
  POSOVETUDERMATOLOGA_OIL_BODY_DER = 'posovetudermatologa.oil-body-der',
  POSOVETUDERMATOLOGA_OIL_HAIR_DER = 'posovetudermatologa.oil-hair-der',
  POSOVETUDERMATOLOGA_MILK_FACE_DER = 'posovetudermatologa.milk-face-der',
  POSOVETUDERMATOLOGA_MILK_BODY_DER = 'posovetudermatologa.milk-body-der',
  POSOVETUDERMATOLOGA_SPR_BODY_DER = 'posovetudermatologa.spr-body-der',
  POSOVETUDERMATOLOGA_SPR_FACE_DER = 'posovetudermatologa.spr-face-der',
  DLYA_DESEN = 'dlyadesen',
  PROVITAL_ENERGY = 'provital-energy',
  PROVITAL_ENERGY_TUBE = 'provital-energy-tube',
  OT_PROSTUDY = 'jnj-ot-prostudy',
  OT_PROSTUDY_SIMPTOM = 'jnj-pri-simptomah-prostudy',
  OT_PROSTUDY_KASHL = 'jnj-pri-kashle',
  OT_PROSTUDY_NASMORK = 'jnj-pri-nasmorke',
  OT_PROSTUDY_GORLO = 'jnj-pri-boli-v-gorle',
  ARTRA = 'nijnefarm-artra-niko-vitrum',
  KONTAKTNYE_LINZI_POPULAR = 'kontaktnye-linzi-popular',
  KONTAKTNYE_LINZI_SOLUTIONS = 'kontaktnye-linzi-solutions',
}

export interface SliderItems {
  image: string;
  link: RouteLocationRaw;
  text?: string;
}
