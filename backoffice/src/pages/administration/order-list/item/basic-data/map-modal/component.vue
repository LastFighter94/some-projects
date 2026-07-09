<template>
  <modalDialog
    max-width="1132px"
    :title="$t('page.order-list-item.basicData.mapAddress')"
    v-model:visible="localVisible"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b()">
      <formInput :class="b('input')" placeholder="Поиск на карте" />

      <!--      <YandexMap-->
      <!--        v-model="map"-->
      <!--        height="550px"-->
      <!--        :settings="options"-->
      <!--      />-->
      <div :class="b('map-container')" ref="mapRef" />
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref } from 'vue';
import { HistoryModalEvents, MapModalData } from './model';
import { modalDialog } from '@/components/modal/dialog';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';

const emit = defineEmits(Object.values(HistoryModalEvents));

const { b } = useStyle('map-modal');

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },

  data: {
    type: Object as PropType<MapModalData>,
    default: () => {},
  },
});

const localVisible = ref(props.visible);
const mapRef = ref<HTMLDivElement | null>(null);

onMounted(() => {
  const yaScript = document.querySelector('#api-maps-yandex-ru');

  if (yaScript) {
    setTimeout(() => {
      initMap();
    }, 500);
    return;
  }

  const script = document.createElement('script');
  script.setAttribute('src', 'https://api-maps.yandex.ru/2.1/?apikey=1023a0de-1b50-4a71-8563-bce6eb517c63&lang=ru_RU');
  script.setAttribute('id', 'api-maps-yandex-ru');
  script.onload = async () => {
    // eslint-disable-next-line
    ymaps.ready(initMap);
  };
  document.head.appendChild(script);
});

async function initMap() {
  const myMap = new ymaps.Map(mapRef.value, {
    center: [props.data.latitude, props.data.longitude],
    zoom: 18,
    controls: ['zoomControl'],
  });

  const myPlacemark2 = new ymaps.Placemark(myMap.getCenter(), {
    // Свойства.
    hintContent: props.data.label,
  }, {
    // Опции.
    // Своё изображение иконки метки.
    iconImageHref: '/images/location-marker.svg',
    // Размеры метки.
    iconImageSize: [48, 48],
    // Смещение левого верхнего угла иконки относительно
    // её "ножки" (точки привязки).
    iconImageOffset: [-24, -48],
    iconLayout: 'default#image',
  });
  myMap.geoObjects.add(myPlacemark2);
}

function emitVisibleDialog(value: boolean) {
  emit(HistoryModalEvents.updateVisible, value);
}
</script>

<style scoped lang="scss">
.map-modal {
  &__input {
    width: 400px;
    margin-bottom: 20px;
  }

  &__map-container {
    height: 546px;
    background-color: #e5e5e5;
  }
}
</style>
