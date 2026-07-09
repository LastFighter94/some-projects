<template>
  <q-page class="full-height">
    <!-- Было -->
    <div class="q-my-md">
      <GanttCoreRange v-model="rangeValue" />
    </div>
    <!-- стало -->
    <div class="q-my-md">
      <!-- <GanttCoreRange2 v-model="rangeValue" /> -->
      <ser-range-select v-model="rangeValue" />
    </div>
    <!-- прообраз -->
    <q-date
      v-model="rangeValue"
      range
      minimal
      color="secondary"
      default-view="Years"
      flat
    >
    </q-date>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const rangeValue = ref({ from: '', to: '' });
</script>

<style scoped lang="scss"></style>
