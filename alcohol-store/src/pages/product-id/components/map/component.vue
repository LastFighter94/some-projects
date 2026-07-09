<template>
  <div :class="b()">
    <MapFilters
      v-if="!props.noFilters"
      v-model:is-take-today="isTakeToday"
      v-model:is-take-later="isTakeLater"
      v-model:is-all-in-stock="isAllInStock"
      :class="b('filters')"
    />
    <UiMap
      :class="b('map-component', { loading: !isReadyMap })"
      map-height="100%"
      :markers="markers || []"
      :selected-item="selectedStore"
      @ready="mapReady"
      @marker-clicked="$emit('marker-clicked', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiMap } from '~/shared/ui/map';
import { MapFilters } from '~/features/map/map-filters';
import { useStyle } from '~/shared/lib/style';
import type { IStoreData } from '~/pages/product-id/components/list/model';

const props = defineProps<{
  markers?: IStoreData[];
  selectedStore?: IStoreData | null;
  noFilters?: boolean;
}>();

defineEmits<{
  'marker-clicked': [marker: IStoreData];
}>();
const isTakeToday = ref(false);
const isTakeLater = ref(false);
const isAllInStock = ref(false);

const isReadyMap = ref(false);

const mapReady = () => {
  isReadyMap.value = true;
};

const { b } = useStyle('product-map');
</script>

<style scoped lang="scss">
$block: 'product-map';

.#{$block} {
  position: relative;
  margin-top: 16px;
  overflow: hidden;
  border-radius: 16px;
  height: 500px;

  @include tablet {
    margin-top: 28px;
  }

  &__filters {
    position: absolute;
    z-index: 1;
    margin: 10px;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
