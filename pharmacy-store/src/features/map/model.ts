import { MapMarker } from '@/shared/ui/map/model';
import { PharmacyStock, ServerCheckoutPharmacyInfo } from '@/entities/checkout';

export interface FeatureMapPharmacy extends MapMarker {
  is24Hour?: boolean;
  workTime?: string;
  stock?: PharmacyStock | ServerCheckoutPharmacyInfo['stocks'];
  stockCount?: number;
  stockCountToday?: number;
}

export enum FeatureMapView {
  DEFAULT = 'default',
  SECONDARY = 'secondary',
}

export enum FeatureMapEvents {
  markerClicked = 'marker-clicked',
  ready = 'ready',
}
