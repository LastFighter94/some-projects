export interface IPickupAvailabilityType {
  text: string;
  value: string;
}

interface ISubwayData {
  code: number;
  color: string;
  name: string;
}

export interface IStoreData {
  id?: string;
  name?: string;
  address: string;
  latitude?: number;
  longitude?: number;
  locationId?: number;
  pickupAvailability?: IPickupAvailabilityType[];
  stock: {
    customer: number;
  };
  subway: ISubwayData;
  brand: { id: number; name: string };
  distance?: number;
}
