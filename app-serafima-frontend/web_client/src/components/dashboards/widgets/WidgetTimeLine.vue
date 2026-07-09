<template>
  <div class="q-mt-md full-width item-full-width">
    <q-img width="100%" fit="fill" :src="src" />
  </div>
</template>

<script setup lang="ts">
import { useMainStore } from 'src/stores/mainStore';
import { computed, ref } from 'vue';

defineProps<{
  title?: string;
}>();

const src = ref('/image/dashboards/widget-big.png');

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);

// 3 - ярактинское
// 5 - верхнетирское
// 9 - западно-ярактинское
if ([5, 9].includes(+projectId.value)) {
  src.value = '/image/dashboards/timeline5-9.jpg';
}

if (+projectId.value === 3) {
  src.value = '';
}
</script>

<style lang="scss"></style>
