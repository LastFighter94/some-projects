<template>
  <div v-if="loadedMap" :class="b(true)" :style="{ height: mapHeight }">
    <div :class="b('map', { 'without-padding': removeTabletPadding })">
      <slot name="map-inner" :open-marker="openMarker" />

      <yandex-map v-model="yaMap" :settings="options" cursor-grab>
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
              coordinates: [marker.longitude, marker.latitude],
              onClick: () => onMarkerClicked(marker),
              zIndex: openMarker === marker.id ? 1 : 0,
              properties: {
                id: marker.id,
              },
            }"
            position="top-center left-center"
          >
            <slot
              v-if="$slots.popup && openMarker === marker.id"
              name="popup"
              :marker="marker"
            />

            <slot name="marker" :marker="marker">
              <div
                :class="b('map-pin', { active: openMarker === marker.id })"
                :style="getMarkerColor(marker)"
              >
                <PharmacyLogo
                  :class="b('map-pin-logo')"
                  :logo="marker?.brand?.logoUrl"
                />
              </div>
            </slot>
          </yandex-map-marker>

          <template #cluster="{ length, clusterer }">
            <slot name="cluster" :length="length" :clusterer="clusterer">
              <div :class="b('map-cluster')">
                {{ length }}
              </div>
            </slot>
          </template>
        </yandex-map-clusterer>

        <yandex-map-marker
          v-if="markerByClick && (addressCords.length || clickedAddress)"
          :settings="{
            coordinates: (addressCords.length
              ? addressCords
              : clickedCoords) as unknown as LngLat,
            zIndex: 99,
            properties: {
              id: 'clicked-marker',
            },
          }"
          position="top-center left-center"
        >
          <UiIcon
            v-if="isDefaultTheme"
            :name="IconName.MARKER_366"
            width="36"
            height="36"
            is-filled
            :class="b('icon')"
          />
          <UiIcon
            v-else
            :name="IconName.MARKER_GZ"
            width="36"
            height="36"
            is-filled
            :class="b('icon')"
          />
        </yandex-map-marker>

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

<script
  setup
  lang="ts"
  generic="T extends MapMarker & { brand?: PharmacyInfoItemBrand }"
>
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
import throttle from 'lodash/throttle';
import {
  BehaviorType,
  DomEventHandler,
  LngLat,
  LngLatBounds,
  YMap,
} from '@yandex/ymaps3-types';
import {
  computed,
  nextTick,
  onMounted,
  PropType,
  ref,
  shallowRef,
  UnwrapRef,
  watch,
} from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { YMapClusterer } from '@yandex/ymaps3-types/packages/clusterer';
import { MapEvents, MapMarker } from './model';
import { useStyle } from '@/shared/lib/style';
import { calculateDistance, getUserLocation } from '@/utils/useGeo';
import { isPseudoMobile } from '@/shared/lib/browser';
import { PharmacyInfoItemBrand } from '@/entities/product';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';
import { IconName, UiIcon } from '@/shared/ui/icon';

const props = defineProps({
  selectedItem: {
    type: Object as PropType<T | null>,
    default: () => null,
  },
  markers: {
    type: Array as PropType<Array<T>>,
    required: true,
  },
  mapHeight: {
    type: String,
    required: true,
  },
  removeTabletPadding: {
    type: Boolean,
    default: false,
  },
  // по клику по карте рисуется маркер в этом месте
  markerByClick: {
    type: Boolean,
    default: false,
  },
  addressCords: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
});

const { b } = useStyle('map-section');

const emit = defineEmits(Object.values(MapEvents));

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const openMarker = ref<null | string>(null);
const loadedMap = ref(false);
const yaMap = shallowRef<null | YMap>(null);
const yaMapCluster = shallowRef<null | YMapClusterer>(null);
const clickedAddress = ref('');
const clickedCoords = ref<number[]>([37.617644, 55.755819]);
const yandexApiKey = 'a2af7a49-d832-4bcd-a03d-668291aa5e19';

function getMarkerColor(marker: T) {
  const markerColorDefault = isDefaultTheme ? '#004b80' : '#00997b';
  const markerColorResult =
    (marker?.brand as PharmacyInfoItemBrand)?.markerColor || markerColorDefault;
  return {
    border: `2px solid ${markerColorResult}`,
  };
}

const BEHAVIORS_MOBILE = ['drag', 'pinchZoom', 'dblClick', 'multiTouch'] as (
  | BehaviorType
  | 'multiTouch'
)[];

const BEHAVIORS_DESKTOP: BehaviorType[] = [
  'drag',
  'pinchZoom',
  'dblClick',
  'mouseRotate',
  'scrollZoom',
  'mouseTilt',
];

const behaviors = computed(() => {
  return isPseudoMobile() ? BEHAVIORS_MOBILE : BEHAVIORS_DESKTOP;
});

const mapCenter = computed<LngLat>(() => {
  return [37.617644, 55.755819];
});

const options = ref<any>({
  location: {
    center: mapCenter.value,
    zoom: 9,
  },
  behaviors: behaviors.value,
});

const filteredMarkers = ref<T[]>(props.markers);

watch(
  () => props.selectedItem,
  (marker) => {
    if (marker) {
      options.value.location.center = [
        (marker as T).longitude,
        (marker as T).latitude,
      ];
      options.value.location.zoom = 15;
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

      // получение тек позиции сделаем позже (так как может занимать время)
      filteredMarkers.value.map((marker: MapMarker) => {
        marker.distance = 0;
        return marker;
      });

      nextTick(() => {
        emit(MapEvents.ready);
      });

      // смасштабируем карту чтоб показать все маркеры
      setTimeout(() => {
        if (yaMap.value) {
          if (
            props.selectedItem &&
            (props.selectedItem as T).longitude &&
            (props.selectedItem as T).latitude
          ) {
            yaMap.value.setLocation({
              center: [
                (props.selectedItem as T).longitude,
                (props.selectedItem as T).latitude,
              ],
              zoom: 15,
            });
          } else if (props.markers.length) {
            const bounds = calcBounds(props.markers);
            console.log('map bounds', bounds);

            if (bounds) {
              yaMap.value.setLocation({
                bounds,
                duration: 500,
              });
            }
          }
        }
      }, 500);

      const userLocation = await getUserLocation();

      if (userLocation) {
        filteredMarkers.value.map((marker: MapMarker) => {
          marker.distance = calculateDistance(
            userLocation?.latitude || 0,
            userLocation?.longitude || 0,
            marker.latitude,
            marker.longitude,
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

function openPopup(marker: MapMarker) {
  if (!yaMap.value) {
    return;
  }

  const offset = 0.0035;
  yaMap.value.setLocation({
    center: [marker.longitude, marker.latitude + offset],
    zoom: 15,
  });

  setTimeout(() => {
    openMarker.value = marker.id || '';
  }, 0);
}

function closePopup() {
  openMarker.value = null;
}

function onMarkerClicked(marker: MapMarker) {
  if (!yaMap.value) {
    return;
  }

  emit(MapEvents.markerClicked, marker);

  setLocation([marker.longitude, marker.latitude]);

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

function onMapMoved() {
  const bounds = yaMap.value?.bounds || [];

  if (!bounds.length) {
    return;
  }

  nextTick(() => {
    filteredMarkers.value = props.markers.filter((marker) =>
      isInsideSquare(
        [marker.longitude, marker.latitude],
        bounds[0] as LngLat,
        bounds[1] as LngLat,
      ),
    ) as UnwrapRef<T[]>;

    emit(MapEvents.visibleMarkersUpdate, filteredMarkers.value);
  });
}

function isInsideSquare(point: LngLat, northWest: LngLat, southEast: LngLat) {
  return Boolean(
    point[1] > southEast[1] &&
      point[1] < northWest[1] &&
      point[0] < southEast[0] &&
      point[0] > northWest[0],
  );
}

function calcBounds(markers: Array<MapMarker>): LngLatBounds | null {
  const lats: Array<number> = [];
  const lngs: Array<number> = [];

  (markers || []).forEach((marker) => {
    if (marker.latitude && marker.latitude > 0) {
      lats.push(marker.latitude);
    }

    if (marker.longitude && marker.longitude > 0) {
      lngs.push(marker.longitude);
    }
  });

  if (!lats.length || !lngs.length) {
    return null;
  }

  const minlat = Math.min.apply(null, lats);
  const maxlat = Math.max.apply(null, lats);
  const minlng = Math.min.apply(null, lngs);
  const maxlng = Math.max.apply(null, lngs);

  if (
    parseInt(String(minlat), 10) < 0 ||
    parseInt(String(maxlat), 10) < 0 ||
    parseInt(String(minlng), 10) < 0 ||
    parseInt(String(maxlng), 10) < 0
  ) {
    return null;
  }

  return [
    [minlng, minlat],
    [maxlng, maxlat],
  ] as LngLatBounds;
}

const logMapClick: DomEventHandler = (object, event) => {
  // если на карте нужно рисовать маркер по клику на карту
  if (props.markerByClick) {
    getAddressByCoordinates([event.coordinates[0], event.coordinates[1]]);
    clickedCoords.value = [event.coordinates[0], event.coordinates[1]];
  }
};

async function getAddressByCoordinates(coordinates: [number, number]) {
  const [longitude, latitude] = coordinates;
  const response = await fetch(
    `https://geocode-maps.yandex.ru/1.x/?apikey=${yandexApiKey}&geocode=${longitude},${latitude}&format=json`,
  );

  if (!response.ok) {
    console.log('Ошибка при получении адреса');
  }
  const data = await response.json();

  clickedAddress.value =
    data?.response?.GeoObjectCollection?.featureMember[0]?.GeoObject?.name ||
    '';

  emit(MapEvents.mapClicked, clickedAddress.value);
}

defineExpose({ setLocation, closePopup, openPopup, init });
</script>

<style scoped lang="scss">
$block: map-section;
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
    font-size: 14px;
  }

  &__map-pin-logo {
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
    padding: 10px;
  }

  &__map-pin {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 32px;
    height: 32px;
    background-color: white;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    position: relative;

    &--active {
      background-color: color(primary);
    }
  }

  &__map {
    &--without-padding {
      @include tablet {
        padding: 0;
      }
    }
  }
}

.#{$block}--theme--gz {
  height: 400px;
  margin-top: 24px;

  @include tablet {
    height: 450px;
  }

  .#{$block} {
    &__map-cluster {
      border: 1.5px solid color(primary);
      outline: 1.5px solid color(primary);
      background: color(white-light);
      font-size: 14px;
      font-weight: 800;
    }
  }
}

.#{$block}--theme--366 {
  margin-top: 16px;
  height: 400px;

  @include tablet {
    height: 450px;
  }

  .#{$block} {
    &__map-cluster {
      border: 3px solid color(white-light);
      background: color(primary);
      color: color(white-light);
    }
  }
}
</style>
