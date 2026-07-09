<template>
  <q-select
    v-model="monitoringValue"
    dense
    outlined
    color="accent"
    class="q-mx-sm"
    :disable="!mainStore.monitoringList.length"
    :options="props.options ?? mainStore.getSortedMonitoringList"
  />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useMainStore } from 'src/stores/mainStore';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  modelValue: string | undefined;
  options?: string[];
}>();

const mainStore = useMainStore();

const monitoringValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

onMounted(async () => {
  await mainStore.loadMonitoringList();
});
</script>

<style scoped lang="scss"></style>
