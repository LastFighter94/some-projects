import type { City, Region } from '~/entities/city';

export interface CityAlphabetGroup {
  letter: string;
  cities: City[];
}

export type CitySearchResult = City & { highlightedName: string | null };

export interface CityRegionPair {
  city: City;
  region: Region;
}
