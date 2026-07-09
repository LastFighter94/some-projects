export interface City {
  cityId: string;
  name: string;
  decName: string;
  prefix?: string;
  storeCount: number;
}

export interface Region {
  regionId: string;
  name: string;
  decName: string;
  prefix: string;
  storeCount: number;
  cities: Array<City>;
}
