<template>
  <div class="flex row no-wrap align-center" style="gap: 14px">
    <div>{{ col.label }}</div>

    <div class="flex column" v-if="!excludeHeadersArr.includes(col.name)">
      <q-icon
        name="arrow_upward"
        :color="sortColumnsStatuses[col.name] === 'up' ? 'accent' : 'black'"
        size="10px"
      />
      <q-icon
        name="arrow_downward"
        :color="sortColumnsStatuses[col.name] === 'down' ? 'accent' : 'black'"
        size="10px"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { SortColumnsStatuses } from 'src/common/sort';

defineProps<{
  sortColumnsStatuses: SortColumnsStatuses;
  col: {
    label: string;
    name: string;
  };
  excludeHeadersArr: string[];
}>();
</script>
