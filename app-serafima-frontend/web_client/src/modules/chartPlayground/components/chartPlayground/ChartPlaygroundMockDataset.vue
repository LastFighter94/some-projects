<template>
  <div>
    <q-btn-group outline>
      <q-btn
        v-for="(dataset, idx) in mockDatasets"
        :key="idx"
        :outline="JSON.stringify(dataRaw) !== JSON.stringify(dataset)"
        color="tertiary"
        class="q-px-md font-size-13"
        dense
        :label="`dataset ${idx + 1}`"
        @click="dataRaw = dataset"
      />
    </q-btn-group>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { CustomizeChartData } from 'src/modules/chartPlayground/types';
import {
  dataset1,
  dataset2,
  dataset3,
  dataset4,
} from 'src/modules/chartPlayground/mock/mockData';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: CustomizeChartData[];
}>();

const mockDatasets = [dataset1, dataset2, dataset3, dataset4] as Array<
  CustomizeChartData[]
>;

const dataRaw = computed<CustomizeChartData[]>({
  get: () => props.modelValue,
  set: (value: CustomizeChartData[]) => emit('update:model-value', value),
});

onMounted(() => {
  dataRaw.value = dataset4 as CustomizeChartData[];
});
</script>

<style scoped lang="scss"></style>
