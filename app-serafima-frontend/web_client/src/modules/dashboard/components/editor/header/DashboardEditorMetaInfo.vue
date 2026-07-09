<template>
  <q-tooltip
    v-if="metaInfo"
    class="bg-navbar"
    anchor="bottom middle"
    self="top middle"
  >
    <div>Логин: {{ metaInfo.login }}</div>
    <div>Email: {{ metaInfo.email }}</div>
    <div>Имя: {{ metaInfo.updated_by }}</div>
    <div>Дата: {{ metaInfo.date }}</div>
  </q-tooltip>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { DashboardMeta } from 'src/modules/dashboard/types';
import dayjs from 'dayjs';

type ComputedMeta = DashboardMeta & { date: string };

const props = defineProps<{
  meta: DashboardMeta | null;
}>();

const metaInfo = computed<ComputedMeta | null>(() => {
  if (!props.meta) return null;

  const date = dayjs
    .unix(Number(props.meta.updated_at))
    .format('DD.MM.YYYY HH:mm');

  return {
    ...props?.meta,
    date,
  };
});
</script>

<style scoped lang="scss"></style>
