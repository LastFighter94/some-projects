import { apiCall, type ApiResponse, axios } from '@/app/api';
import type {
  CatalogDictResponse,
  CityDictResponse,
  CompanyDictResponse,
  CountryDictResponse,
  TextInfoResponse,
} from '~/entities/dictionary/model';

export default {
  getCatalogDict,
  getCountryDict,
  getCityDict,
  getCompanyDict,
  getTextInfo,
};

const dictionaryEndpoints = {
  getCatalogDict: () =>
    axios.get<ApiResponse<CatalogDictResponse>>(`/info/catalog/`),
  getCountryDict: () =>
    axios.get<ApiResponse<CountryDictResponse>>(`/info/countries/`),
  getCityDict: () => axios.get<ApiResponse<CityDictResponse>>(`/info/cities/`),
  getCompanyDict: () =>
    axios.get<ApiResponse<CompanyDictResponse>>(`/info/companies/`),
  getTextInfo: (str: string) =>
    axios.get<ApiResponse<TextInfoResponse>>(`/info/${str}/`),
};

async function getCatalogDict(): Promise<ApiResponse<CatalogDictResponse>> {
  return apiCall(() => dictionaryEndpoints.getCatalogDict());
}

async function getCountryDict(): Promise<CountryDictResponse> {
  return apiCall(() => dictionaryEndpoints.getCountryDict());
}

async function getCityDict(): Promise<ApiResponse<CityDictResponse>> {
  return apiCall(() => dictionaryEndpoints.getCityDict());
}

async function getCompanyDict(): Promise<CompanyDictResponse> {
  return apiCall(() => dictionaryEndpoints.getCompanyDict());
}

async function getTextInfo(str: string): Promise<TextInfoResponse> {
  return apiCall(() => dictionaryEndpoints.getTextInfo(str));
}
