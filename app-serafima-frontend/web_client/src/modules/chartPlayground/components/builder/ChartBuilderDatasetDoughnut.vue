<template>
  <div>
    <div class="q-gutter-sm">
      <!-- <q-checkbox
        :v-model="dataset.total"
        color="tertiary"
        label="Отображать итоги"
      /> -->
    </div>
  </div>
</template>

<script setup lang="ts">
// import { computed } from 'vue';
import { DatasetSettings } from 'src/modules/chartPlayground/types';

// const props =
defineProps<{
  dataset: DatasetSettings;
}>();

// const emit = defineEmits(['update:dataset']);

// const dataset = computed({
//   get: () => props.dataset,
//   set: (value) => emit('update:dataset', value),
// });
</script>

<style scoped lang="scss"></style>
