<template>
  <div
    v-if="loadedMap"
    :class="b(true)"
    :style="{ height: mapHeight ?? '100%' }"
  >
    <div :class="b('map')">
      <slot name="map-inner" :open-marker="openMarker" />
      <yandex-map v-model="yaMap" :settings="options">
        <yandex-map-default-scheme-layer />
        <yandex-map-default-features-layer />
        <yandex-map-controls :settings="{ position: 'right' }">
          <yandex-map-zoom-control />
          <yandex-map-geolocation-control />
        </yandex-map-controls>
        <yandex-map-clusterer v-model="yaMapCluster" zoom-on-cluster-click>
          <yandex-map-marker
            v-for="marker in markers"
            :key="marker.id ?? `${marker.longitude},${marker.latitude}`"
            :settings="{
              coordinates: [marker.longitude || 0, marker.latitude || 0],
              onClick: () => onMarkerClicked(marker),
              zIndex: openMarker === marker.id ? 1 : 0,
              properties: {
                id: marker.id,
              },
            }"
            position="top-center left-center"
          >
            <div :class="b('marker-wrapper')">
              <slot name="marker" :marker="marker">
                <div
                  :class="b('map-pin', { active: openMarker === marker.id })"
                >
                  <SvgIcon
                    width="100%"
                    height="100%"
                    :class="b('map-pin-logo')"
                    name="logo"
                  />
                </div>
              </slot>
              <slot
                v-if="$slots.popup && openMarker === marker.id"
                name="popup"
                :marker="marker"
              />
            </div>
          </yandex-map-marker>

          <template #cluster="{ length, clusterer }">
            <slot name="cluster" :length="length" :clusterer="clusterer">
              <div :class="b('map-cluster')">
                {{ length }}
              </div>
            </slot>
          </template>
        </yandex-map-clusterer>
        <yandex-map-listener
          :settings="{
            onUpdate: throttleMapMoved,
            onResize: throttleMapMoved,
            onClick: logMapClick,
          }"
        />
      </yandex-map>
    </div>
    <div v-if="$slots.content" :class="b('content')">
      <slot name="content" :visible-markers="filteredMarkers" />
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends IStoreData">
import {
  createYmapsOptions,
  initYmaps,
  YandexMap,
  YandexMapClusterer,
  YandexMapControls,
  YandexMapDefaultFeaturesLayer,
  YandexMapDefaultSchemeLayer,
  YandexMapGeolocationControl,
  YandexMapListener,
  YandexMapMarker,
  YandexMapZoomControl,
} from 'vue-yandex-maps';
import type { YandexMapSettings } from 'vue-yandex-maps';
import throttle from 'lodash/throttle';
import type { DomEventHandler, LngLat, YMap } from '@yandex/ymaps3-types';
import {
  nextTick,
  onMounted,
  type PropType,
  ref,
  shallowRef,
  type UnwrapRef,
  watch,
} from 'vue';

import type { YMapClusterer } from '@yandex/ymaps3-types/packages/clusterer';
import { MapEvents } from './model';
import type { IStoreData } from '~/pages/product-id/components/list/model';
import { useStyle } from '~/shared/lib/style';
import { calculateDistance, getUserLocation } from '@/utils/useGeo';
import { SvgIcon } from '~/shared/ui/svg';

const props = defineProps({
  selectedItem: {
    type: Object as PropType<T | null>,
    default: () => null,
  },

  //   removeTabletPadding: {
  //     type: Boolean,
  //     default: false,
  //   },
  //   // по клику по карте рисуется маркер в этом месте
  markerByClick: {
    type: Boolean,
    default: false,
  },
  //   addressCords: {
  //     type: Array as PropType<number[]>,
  //     default: () => [],
  //   },
  mapHeight: {
    type: String,
    required: true,
  },
  markers: {
    type: Array as PropType<Array<T>>,
    required: true,
  },
});

const emit = defineEmits(Object.values(MapEvents));

const openMarker = ref<null | string>(null);
const loadedMap = ref(false);
const yaMap = shallowRef<null | YMap>(null);
const yaMapCluster = shallowRef<null | YMapClusterer>(null);
const clickedAddress = ref('');
const clickedCoords = ref<number[]>([37.617644, 55.755819]);
const yandexApiKey = 'a2af7a49-d832-4bcd-a03d-668291aa5e19';

const options = ref<YandexMapSettings>({
  location: {
    center: [37.617644, 55.755819],
    zoom: 9,
  },
  behaviors: [
    'drag',
    'pinchZoom',
    'dblClick',
    'mouseRotate',
    'scrollZoom',
    'mouseTilt',
  ],
});

const filteredMarkers = ref<IStoreData[]>(
  props.markers as unknown as IStoreData[],
);

watch(
  () => props.selectedItem,
  (marker) => {
    const location = options.value.location as {
      center: [number, number];
      zoom: number;
    };
    if (marker && yaMap.value) {
      const markerTyped = marker as T;
      const offset = 0.003;
      yaMap.value.setLocation({
        center: [
          markerTyped.longitude || 37.617644,
          markerTyped.latitude || 55.755819 + offset,
        ],
        zoom: 15,
        duration: 800,
      });
    } else if (marker) {
      const markerTyped = marker as T;
      location.center = [
        markerTyped.longitude || 37.617644,
        markerTyped.latitude || 55.755819,
      ];
      location.zoom = 15;
    }
  },
  { deep: true },
);

watch(
  () => props.markers,
  () => {
    onMapMoved();
  },
);

// оставляем как есть, так как это не связано с SEO и необязательно в SSR оборачивать request
onMounted(() => {
  init();
});

async function init() {
  createYmapsOptions({
    apikey: yandexApiKey,
  });

  initYmaps()
    .then(async () => {
      loadedMap.value = true;

      filteredMarkers.value.map((marker: IStoreData) => {
        marker.distance = 0;
        return marker;
      });

      nextTick(() => {
        emit(MapEvents.ready);
      });

      // смасштабируем карту чтоб показать все маркеры
      // setTimeout(() => {
      //   if (yaMap.value) {
      //     if (
      //       props.selectedItem &&
      //       (props.selectedItem as T).longitude &&
      //       (props.selectedItem as T).latitude
      //     ) {
      //       yaMap.value.setLocation({
      //         center: [
      //           (props.selectedItem as T).longitude,
      //           (props.selectedItem as T).latitude,
      //         ],
      //         zoom: 15,
      //       });
      //     } else if (props.markers.length) {
      //       const bounds = calcBounds(props.markers);
      //       console.log('map bounds', bounds);
      //
      //       if (bounds) {
      //         yaMap.value.setLocation({
      //           bounds,
      //           duration: 500,
      //         });
      //       }
      //     }
      //   }
      // }, 500);

      const userLocation = await getUserLocation();

      if (userLocation) {
        filteredMarkers.value.map((marker: IStoreData) => {
          marker.distance = calculateDistance(
            userLocation?.latitude || 0,
            userLocation?.longitude || 0,
            marker.latitude || 0,
            marker.longitude || 0,
          );

          return marker;
        });
      }
    })
    // eslint-disable-next-line
    .catch(console.error);
}

const throttleMapMoved = throttle(
  () => {
    onMapMoved();
  },
  500,
  { leading: false },
);
//
// function openPopup(marker: MapMarker) {
//   if (!yaMap.value) {
//     return;
//   }
//
//   const offset = 0.0035;
//   yaMap.value.setLocation({
//     center: [marker.longitude, marker.latitude + offset],
//     zoom: 15,
//   });
//
//   setTimeout(() => {
//     openMarker.value = marker.id || '';
//   }, 0);
// }
//
// function closePopup() {
//   openMarker.value = null;
// }
//
function onMarkerClicked(marker: IStoreData) {
  if (!yaMap.value) {
    return;
  }

  emit(MapEvents.markerClicked, marker);

  setLocation(
    [marker.longitude || 37.617644, marker.latitude || 55.755819],
    15,
  );

  setTimeout(() => {
    openMarker.value = marker.id || '';
  }, 0);
}

function setLocation(coordinates: LngLat, zoom?: number) {
  const map = yaMap.value;
  if (!map) {
    return;
  }

  const currentZoom = zoom || map.zoom;

  map.setLocation({ center: coordinates, zoom: currentZoom, duration: 500 });
}
//
function onMapMoved() {
  const bounds = yaMap.value?.bounds || [];

  if (!bounds.length) {
    return;
  }

  filteredMarkers.value = props.markers.filter((marker) =>
    isInsideSquare(
      [marker.longitude || 0, marker.latitude || 0],
      bounds[0] as LngLat,
      bounds[1] as LngLat,
    ),
  ) as UnwrapRef<T[]>;

  emit(MapEvents.visibleMarkersUpdate, filteredMarkers.value);
}
//
function isInsideSquare(point: LngLat, northWest: LngLat, southEast: LngLat) {
  return Boolean(
    point[1] > southEast[1] &&
      point[1] < northWest[1] &&
      point[0] < southEast[0] &&
      point[0] > northWest[0],
  );
}
//
// function calcBounds(markers: Array<MapMarker>): LngLatBounds | null {
//   const lats: Array<number> = [];
//   const lngs: Array<number> = [];
//
//   (markers || []).forEach((marker) => {
//     if (marker.latitude && marker.latitude > 0) {
//       lats.push(marker.latitude);
//     }
//
//     if (marker.longitude && marker.longitude > 0) {
//       lngs.push(marker.longitude);
//     }
//   });
//
//   if (!lats.length || !lngs.length) {
//     return null;
//   }
//
//   const minlat = Math.min.apply(null, lats);
//   const maxlat = Math.max.apply(null, lats);
//   const minlng = Math.min.apply(null, lngs);
//   const maxlng = Math.max.apply(null, lngs);
//
//   if (
//     parseInt(String(minlat), 10) < 0 ||
//     parseInt(String(maxlat), 10) < 0 ||
//     parseInt(String(minlng), 10) < 0 ||
//     parseInt(String(maxlng), 10) < 0
//   ) {
//     return null;
//   }
//
//   return [
//     [minlng, minlat],
//     [maxlng, maxlat],
//   ] as LngLatBounds;
// }
//
const logMapClick: DomEventHandler = (object, event) => {
  // если на карте нужно рисовать маркер по клику на карту
  if (props.markerByClick) {
    getAddressByCoordinates([
      event.coordinates[0] || 0,
      event.coordinates[1] || 0,
    ]);
    clickedCoords.value = [event.coordinates[0], event.coordinates[1]];
  }
};

async function getAddressByCoordinates(coordinates: [number, number]) {
  const [longitude, latitude] = coordinates;
  const response = await fetch(
    `https://geocode-maps.yandex.ru/1.x/?apikey=${yandexApiKey}&geocode=${longitude},${latitude}&format=json`,
  );

  if (!response.ok) {
    // eslint-disable-next-line no-console
    console.log('Ошибка при получении адреса');
  }
  const data = await response.json();

  clickedAddress.value =
    data?.response?.GeoObjectCollection?.featureMember[0]?.GeoObject?.name ||
    '';

  emit(MapEvents.mapClicked, clickedAddress.value);
}

const { b } = useStyle('map-section');
</script>

<style scoped lang="scss">
$block: 'map-section';
.#{$block} {
  display: flex;
  justify-content: space-between;

  :deep(.ymaps3x0--map) {
    width: 100% !important;
  }

  &__map-cluster {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    border-radius: 100%;
    cursor: pointer;
    background-color: color(amethyst-purple);
    color: color(white);
    font-size: 18px;
    font-weight: 700;
    line-height: 140%;
  }

  &__map-pin-logo {
    width: 100%;
    height: 100%;
    cursor: pointer;
    max-width: unset;
    border-radius: 50%;
    transform: rotate(45deg);
  }

  &__content {
    display: none;

    @include scrollbar;

    @include small-desktop {
      display: block;
      padding: 8px;
      background: color(grey-concrete);
      max-width: 430px;
      width: 100%;
    }

    & * + * {
      margin-top: 8px;
    }
  }

  &__map {
    width: 100%;
    position: relative;
    border-radius: 16px;
    overflow: hidden;
  }

  &__marker-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0;
  }

  &__map-pin {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 32px;
    height: 32px;
    background-color: color(amethyst-purple);
    border-radius: 50% 50% 50% 0;
    border: 2px solid color(white);
    transform: rotate(-45deg);
    position: relative;
    padding: 4px;
    flex-shrink: 0;

    &--active {
      background-color: color(bluebell);
    }
  }

  &__map-pin-logo {
    cursor: pointer;
    max-width: unset;
    border-radius: 50%;
    transform: rotate(45deg);
  }

  &__map {
    &--without-padding {
      @include tablet {
        padding: 0;
      }
    }
  }
}
</style>
