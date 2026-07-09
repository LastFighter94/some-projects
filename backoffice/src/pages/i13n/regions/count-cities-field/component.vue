<template>
  <div :class="b()">
    <div :class="b('link')" @click="isOpenDialog = !isOpenDialog">
      {{ citiesCount }}
    </div>

    <i13nRegionChangeCitiesModal
      v-if="isOpenDialog"
      v-model:visible="isOpenDialog"
      :row="row"
      @saved="onSaved"
    />
  </div>
</template>

<script setup lang="ts">
import { type PropType, ref, computed } from 'vue';
import { useStyle } from '@/utils/style.ts';
import type { RegionDto } from '@/api/generated/locale';
import { RegionCountCitiesFieldEvents } from '@/pages/i13n/regions/count-cities-field/model.ts';
import { i13nRegionChangeCitiesModal } from '@/pages/i13n/regions/count-cities-field/change-cities-modal';

const emit = defineEmits(Object.values(RegionCountCitiesFieldEvents));

const props = defineProps({
  row: {
    type: Object as PropType<RegionDto>,
    default: () => ({}),
  },
});

const { b } = useStyle('region-count-cities-field');

const citiesCount = computed(() => {
  return props.row.citiesIds?.length || 0;
});

const isOpenDialog = ref(false);

function onSaved(row: RegionDto) {
  emit(RegionCountCitiesFieldEvents.updateRow, row);
}
</script>

<style scoped lang="scss">
.region-count-cities-field {
  display: block;

  &__link {
    cursor: pointer;

    @include hover {
      color: color(primary-blue);
      text-decoration: underline;
    }
  }
}
</style>
