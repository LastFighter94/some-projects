<template>
  <div
    class="ellipsis-2-lines"
    style="max-width: 100%; padding: 4px; max-height: 40px"
  >
    {{ displayedString }}
  </div>

  <q-tooltip
    anchor="top middle"
    self="center left"
    class="bg-tooltip text-white"
    style="font-size: 13px"
  >
    <span v-html="props.stringInfo.tooltipStr" />
  </q-tooltip>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { StringInfo } from 'components/calendar/models';

const props = defineProps<{
  stringInfo: StringInfo;
}>();

// Вычисляемая строка для отображения
const displayedString = computed(() => props.stringInfo.cellStr);
</script>
