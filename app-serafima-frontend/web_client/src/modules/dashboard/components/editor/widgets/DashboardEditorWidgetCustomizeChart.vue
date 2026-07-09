<template>
  <q-icon
    name="auto_graph"
    :color="payload?.url ? 'accent' : 'grey-5'"
    class="material-icons-outlined cursor-pointer q-pa-sm"
    size="24px"
    @click="showDialog = true"
  >
    <q-tooltip>{{ 'Таблица ссылкок' }}</q-tooltip>
  </q-icon>

  <q-dialog v-model="showDialog" persistent backdrop-filter="blur(4px)">
    <q-card class="widget-custom-chart-popup-edit">
      <q-card-section class="widget-custom-chart-body">
        <ChartCustomizeBuilder v-model="payload" />
      </q-card-section>

      <q-card-actions align="right" class="widget-custom-chart-actions">
        <q-btn flat label="Закрыть" color="accent" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import type { TCustomizeChart } from 'src/modules/chartPlayground';
import { computed, ref } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: {
    payload: TCustomizeChart;
  };
}>();

const showDialog = ref(false);

const payload = computed({
  get: () => props.modelValue.payload ?? null,
  set: (val) => emit('update:model-value', { payload: val }),
});
</script>

<style lang="scss">
.widget-custom-chart-popup-edit {
  width: 96vw !important;
  max-width: 1600px !important;
  height: 96vh !important;
  max-height: 96vh;
  background-color: white;
  display: block;

  .widget-custom-chart-body {
    height: calc(100% - 60px);
    overflow-y: hidden;
    background-color: whitesmoke;
  }

  .widget-custom-chart-actions {
    height: 60px;
  }
}
</style>
