// import { BehaviorType, LngLat } from '@yandex/ymaps3-types';
// type AdditionalBehaviorType = 'multiTouch' | 'pinchZoom';

export enum MapEvents {
  ready = 'ready',
  onBoundes = 'on-boundes',
  markerClicked = 'marker-clicked',
  visibleMarkersUpdate = 'update:visible-markers',
  mapClicked = 'map-clicked',
}

// export interface MapOptions {
//   location: {
//     center: LngLat;
//     zoom: number;
//   };
//   behaviors: Array<BehaviorType | AdditionalBehaviorType>;
// }

export interface MapMarker {
  id?: string;
  latitude: number;
  longitude: number;
  icon?: string;
  distance?: number;
}
