export type MetroByRegionResponseData = IMetro[];

export interface IMetro {
  code: number;
  name: string;
  color: string;
  latitude: number;
  longitude: number;
  regionsIds: string[];
  storesIds: string[];
  activity?: boolean;
  id: string;
  createdAt: string;
  modifiedAt: string;
  distance?: number;
  prefix?: string;
}
