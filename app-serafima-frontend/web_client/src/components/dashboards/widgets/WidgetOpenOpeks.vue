<template>
  <DashboardBox :title="title">
    <div
      class="button-widget-container bg-white full-width flex flex-center column"
      style="height: 400px"
    >
      <template v-if="![9, 5, 3].includes(projectId)">
        <q-btn
          noCaps
          unelevated
          size="lg"
          class="q-ma-lg btn-widget"
          label="CAPEX"
          @click="$emit('open', 'capex')"
        />
        <q-btn
          noCaps
          unelevated
          size="lg"
          class="q-ma-lg btn-widget"
          label="OPEX"
          @click="$emit('open', 'opeks')"
        />
      </template>

      <template v-else>
        <q-btn
          v-for="(item, index) in namesArr"
          :key="index"
          noCaps
          unelevated
          size="lg"
          style="font-size: 18px"
          class="btn-widget"
          target="_blank"
          :label="item.name"
          :href="item.url"
        />
      </template>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { useMainStore } from 'stores/mainStore';
import { computed } from 'vue';

defineProps<{
  title?: string;
}>();

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);

interface Name {
  name: string;
  url: string | undefined;
  tab?: string | undefined;
}

let namesArr: Name[] = [];

// Западно-Ярактинске
if (projectId.value === 9) {
  namesArr = [
    { name: 'CAPEX', url: 'https://disk.yandex.ru/d/wvZRMrAJz4bw4w' },
    {
      name: 'OPEX',
      url: '',
    },
  ];
}

// Верхнетирское
if (projectId.value === 5) {
  namesArr = [
    { name: 'CAPEX', url: 'https://disk.yandex.ru/d/UUNu_wgkW70Rww' },
    {
      name: 'OPEX',
      url: '',
    },
  ];
}

// Ярактинское
if (projectId.value === 3) {
  namesArr = [
    { name: 'CAPEX', url: 'https://disk.yandex.ru/d/MNtgOPVu7zSE7A' },
    {
      name: 'OPEX',
      url: '',
    },
  ];
}
</script>

<style scoped lang="scss">
.button-widget-container {
  border: 1px solid $stroke;
  border-top: none;
}

.btn-widget {
  width: 250px;
  background-color: $border;
  border: 2px solid $stroke;
  color: $tertiary;
  border-radius: 10px;
  &:hover {
    background-color: rgba(108, 134, 158, 0.1);
  }
}
</style>
