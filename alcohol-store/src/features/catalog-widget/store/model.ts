import type { FacetDtoTypeEnum } from '~/entities/catalog/model';
import type { BannerFromServer } from '~/entities/banner';

// -----------------
// FACET. UPDATE
// -----------------

interface DefaultFacet<T extends FacetDtoTypeEnum> {
  type: T;
}

interface UpdateStringFacet
  extends DefaultFacet<typeof FacetDtoTypeEnum.String> {
  code: string;
  value: string;
  checked: boolean;
  index: { attribute: number; value: number };
}

interface UpdateNumberFacet
  extends DefaultFacet<typeof FacetDtoTypeEnum.Number> {
  code: string;
  value: number;
  postfix?: string;
}

export type UpdatedCatalogWidgetFacet = UpdateStringFacet | UpdateNumberFacet;

// -----------------
// FACET. CLEAR
// -----------------

interface ClearStringFacet
  extends DefaultFacet<typeof FacetDtoTypeEnum.String> {
  code: string;
  attributeIndex: number;
  nameValue?: string;
}

interface ClearNumberFacet
  extends DefaultFacet<typeof FacetDtoTypeEnum.Number> {
  code: string;
  postfix?: string;
}

export type ClearedCatalogWidgetFacet = ClearStringFacet | ClearNumberFacet;

// -----------------
// POPUP
// -----------------

interface DefaultSetPopup<T extends boolean> {
  show: T;
}

interface ShowMobileFiltersPopup extends DefaultSetPopup<true> {
  params: MobileFilterDetailPopup;
}

export interface MobileFilterDetailPopup {
  facetIndex: number;
  attributeIndex: number;
}

export type SetMobileFilterDetailPopup =
  | ShowMobileFiltersPopup
  | DefaultSetPopup<false>;

interface ShowMobileOptionsPopup extends DefaultSetPopup<true> {
  params: MobileOptionsPopup;
}

export interface MobileOptionsPopup {
  name: string;
  options: { value: string; label: string }[];
}

export type SetMobileOptionsPopup =
  | ShowMobileOptionsPopup
  | DefaultSetPopup<false>;

// -----------------
// BANNER
// -----------------

export type CatalogActiveBanners = { [key: number]: BannerFromServer };
