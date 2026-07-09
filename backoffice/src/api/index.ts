import axios from 'axios';
import axiosInstance from '@/api/api-settings.ts';
import {
  // AdminControllerApi,
  BaseStoreControllerApi,
  CityControllerApi,
  CountryControllerApi,
  LanguageControllerApi,
  LocaleControllerApi,
  LocalizationControllerApi,
  MetroControllerApi,
  PriceControllerApi,
  RegionControllerApi,
  StoreControllerApi,
  StoreTypeControllerApi,
  NsiUnitMeasureControllerApi,
  NsiReleaseFormControllerApi,
  NsiManufacturerControllerApi,
  NsiLabelControllerApi,
  NsiFontsControllerApi,
  NsiExternalSystemControllerApi,
  NsiBrandControllerApi,
  NsiActiveIngredientControllerApi,
  LegalEntityControllerApi,
  ScheduleControllerApi,
  StorehouseBrandControllerApi,
} from '@/api/generated/locale';

import {
  AuthControllerApi,
  UserControllerApi,
  RoleControllerApi,
} from '@/api/generated/auth';

import {
  CategoryControllerApi,
  CategorySearchControllerApi,
} from '@/api/generated/category';

import {
  CategoryAttributeGroupControllerApi,
  ProductControllerApi,
  AttributeControllerApi,
  AttributeGroupControllerApi,
  AbstractProductControllerApi,
  DictionaryControllerApi,
  UnionProductControllerApi,
  CategorySeoFacetControllerApi,
  SeoFacetControllerApi, KeywordControllerApi,
} from '@/api/generated/product';

import {
  MediaControllerApi,
  CdnControllerApi,
  GroupControllerApi,
  ViewGroupControllerApi,
} from '@/api/generated/multimedia';

import {
  LinkControllerApi,
  LinkTypeControllerApi,
} from '@/api/generated/link';

import {
  SettingCancelReasonControllerApi,
  SettingNumberControllerApi,
  SettingExtensionControllerApi,
  SettingStatusControllerApi,
  SettingStatusModelControllerApi,
  OrderSearchControllerApi,
  OrderActionControllerApi,
  OrderCommentsControllerApi,
} from '@/api/generated/oms';

import {
  PaymentGateControllerApi,
  InvoiceControllerApi,
} from '@/api/generated/payment';

import {
  NewsControllerApi,
  ArticleControllerApi,
  PromotionControllerApi,
  BannerSlotControllerApi,
  BannerControllerApi,
  PlacementTabControllerApi,
  ProductCollectionControllerApi,
  SearchHintManagementApi,
  SearchQueryManagementApi,
  TopCategoryProductControllerApi,
  ProductCardProtectionApi,
} from '@/api/generated/cms';

import {
  AdminControllerApi,
} from '@/api/generated/userAuth';
import {
  AdminSynonymControllerApi,
  AdminSuggestionControllerApi,
} from '@/api/generated/productSearch';
import {
  FeatureToggleControllerApi,
} from '@/api/generated/featureToggle';

export default {
  getCancelToken: () => axios.CancelToken.source(),
  locale: {
    // admin: new AdminControllerApi(undefined, undefined, axiosInstance),
    baseStore: new BaseStoreControllerApi(undefined, undefined, axiosInstance),
    city: new CityControllerApi(undefined, undefined, axiosInstance),
    countries: new CountryControllerApi(undefined, undefined, axiosInstance),
    language: new LanguageControllerApi(undefined, undefined, axiosInstance),
    locale: new LocaleControllerApi(undefined, undefined, axiosInstance),
    localization: new LocalizationControllerApi(undefined, undefined, axiosInstance),
    metro: new MetroControllerApi(undefined, undefined, axiosInstance),
    price: new PriceControllerApi(undefined, undefined, axiosInstance),
    region: new RegionControllerApi(undefined, undefined, axiosInstance),
    store: new StoreControllerApi(undefined, undefined, axiosInstance),
    storeType: new StoreTypeControllerApi(undefined, undefined, axiosInstance),
    unitMeasure: new NsiUnitMeasureControllerApi(undefined, undefined, axiosInstance),
    releaseForm: new NsiReleaseFormControllerApi(undefined, undefined, axiosInstance),
    manufacturer: new NsiManufacturerControllerApi(undefined, undefined, axiosInstance),
    label: new NsiLabelControllerApi(undefined, undefined, axiosInstance),
    fonts: new NsiFontsControllerApi(undefined, undefined, axiosInstance),
    externalSystem: new NsiExternalSystemControllerApi(undefined, undefined, axiosInstance),
    brands: new NsiBrandControllerApi(undefined, undefined, axiosInstance),
    activeIngredient: new NsiActiveIngredientControllerApi(undefined, undefined, axiosInstance),
    legalEntites: new LegalEntityControllerApi(undefined, undefined, axiosInstance),
    schedule: new ScheduleControllerApi(undefined, undefined, axiosInstance),
    storehouseBrand: new StorehouseBrandControllerApi(undefined, undefined, axiosInstance),
  },
  auth: {
    auth: new AuthControllerApi(undefined, undefined, axiosInstance),
    user: new UserControllerApi(undefined, undefined, axiosInstance),
    role: new RoleControllerApi(undefined, undefined, axiosInstance),
  },
  category: {
    category: new CategoryControllerApi(undefined, undefined, axiosInstance),
    categorySearch: new CategorySearchControllerApi(undefined, undefined, axiosInstance),
  },
  product: {
    categoryAttributeGroup: new CategoryAttributeGroupControllerApi(undefined, undefined, axiosInstance),
    product: new ProductControllerApi(undefined, undefined, axiosInstance),
    attribute: new AttributeControllerApi(undefined, undefined, axiosInstance),
    attributeGroup: new AttributeGroupControllerApi(undefined, undefined, axiosInstance),
    abstractProduct: new AbstractProductControllerApi(undefined, undefined, axiosInstance),
    dictionary: new DictionaryControllerApi(undefined, undefined, axiosInstance),
    union: new UnionProductControllerApi(undefined, undefined, axiosInstance),
    categorySeoFacet: new CategorySeoFacetControllerApi(undefined, undefined, axiosInstance),
    seoFacet: new SeoFacetControllerApi(undefined, undefined, axiosInstance),
    keywords: new KeywordControllerApi(undefined, undefined, axiosInstance),
  },
  productSearch: {
    suggestion: new AdminSuggestionControllerApi(undefined, undefined, axiosInstance),
    synonym: new AdminSynonymControllerApi(undefined, undefined, axiosInstance),
  },
  multimedia: {
    media: new MediaControllerApi(undefined, undefined, axiosInstance),
    cdn: new CdnControllerApi(undefined, undefined, axiosInstance),
    group: new GroupControllerApi(undefined, undefined, axiosInstance),
    viewGroupController: new ViewGroupControllerApi(undefined, undefined, axiosInstance),
  },
  link: {
    link: new LinkControllerApi(undefined, undefined, axiosInstance),
    type: new LinkTypeControllerApi(undefined, undefined, axiosInstance),
  },
  administration: {
    number: new SettingNumberControllerApi(undefined, undefined, axiosInstance),
    cancel: new SettingCancelReasonControllerApi(undefined, undefined, axiosInstance),
    extension: new SettingExtensionControllerApi(undefined, undefined, axiosInstance),
    status: new SettingStatusControllerApi(undefined, undefined, axiosInstance),
    orderSearch: new OrderSearchControllerApi(undefined, undefined, axiosInstance),
    orderAction: new OrderActionControllerApi(undefined, undefined, axiosInstance),
    statusModel: new SettingStatusModelControllerApi(undefined, undefined, axiosInstance),
    orderComments: new OrderCommentsControllerApi(undefined, undefined, axiosInstance),
  },
  payment: {
    paymentGate: new PaymentGateControllerApi(undefined, undefined, axiosInstance),
    invoce: new InvoiceControllerApi(undefined, undefined, axiosInstance),
  },
  cms: {
    news: new NewsControllerApi(undefined, undefined, axiosInstance),
    articles: new ArticleControllerApi(undefined, undefined, axiosInstance),
    bannerSlots: new BannerSlotControllerApi(undefined, undefined, axiosInstance),
    banners: new BannerControllerApi(undefined, undefined, axiosInstance),
    promotions: new PromotionControllerApi(undefined, undefined, axiosInstance),
    placementTabs: new PlacementTabControllerApi(undefined, undefined, axiosInstance),
    productCollection: new ProductCollectionControllerApi(undefined, undefined, axiosInstance),
    searchHint: new SearchHintManagementApi(undefined, undefined, axiosInstance),
    searchQuery: new SearchQueryManagementApi(undefined, undefined, axiosInstance),
    topCategoryProduct: new TopCategoryProductControllerApi(undefined, undefined, axiosInstance),
    productCardProtection: new ProductCardProtectionApi(undefined, undefined, axiosInstance),
  },
  userAuth: {
    admin: new AdminControllerApi(undefined, undefined, axiosInstance),
  },
  featureToggle: {
    features: new FeatureToggleControllerApi(undefined, undefined, axiosInstance),
  },
};
