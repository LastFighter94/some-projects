<template>
  <q-scroll-area style="width: 100%; height: 100%">
    <!-- <div class="text-h5 text-weight-medium q-ma-md flex row items-center">
      <q-btn
        dense
        flat
        icon="arrow_back"
        class="q-mr-md"
        size="md"
        @click="onBack"
      ></q-btn>
      <span>{{ props.memo.title }}</span>
    </div> -->
    <div class="q-ma-md q-pl-xl">
      <!-- SUBCAPTION -->
      <div class="text-caption q-my-sm">
        {{ props.memo.subtitle }}
      </div>
      <!-- LINK -->
      <div class="q-my-md">
        <q-btn
          color="accent"
          :href="props.memo.link"
          target="_blank"
          icon="launch"
          label="Открыть в конфлюенсе"
        ></q-btn>
      </div>
      <!-- CONTENT -->
      <div class="q-my-md full-width">
        <div class="text-h7 text-weight-semibold q-mt-lg q-my-md">
          Участники:
        </div>
        <div class="flex q-gutter-sm">
          <div
            v-for="member in members"
            :key="member"
            class="participant-item q-px-sm text-primary"
          >
            {{ member }}
          </div>
        </div>
        <div class="text-h7 text-weight-semibold q-mt-lg q-my-md">
          Обсуждали:
        </div>
        <span>
          {{ discussed }}
        </span>
        <div class="text-h7 text-weight-semibold q-mt-lg q-my-md">Решения:</div>
        <ConfluenceTable :rows="table" />
      </div>
    </div>
  </q-scroll-area>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IMemo } from './model';

const props = defineProps<{
  memo: IMemo;
}>();

const members = computed(() => {
  try {
    const sections = props.memo.members.split('||');
    const first = sections.findIndex((item) => item.includes('Участники:'));
    sections.splice(0, first + 1);
    const last = sections.findIndex((item) => item.includes('Обсуждали:'));
    sections.splice(last, sections.length - last);
    return sections;
  } catch (error) {
    return [];
  }
});

const discussed = computed(() => {
  try {
    const sections = props.memo.discuss.split('||');
    const idx = sections.findIndex((item) => item.includes('Обсуждали:'));
    let result = sections?.[idx + 1];
    result = result.includes('Решения') ? '' : result;
    return result;
  } catch (error) {
    return '';
  }
});

const table = computed(() => {
  try {
    let result = props.memo.table;
    result = result.replaceAll('``` || ', '');
    result = result.replaceAll(' || ```', '');
    const sections = result.split(' || ');
    return sections.map((item, idx) => ({
      id: idx + 1,
      row: item,
      task: item.split('-|-')?.[1]?.trim() ?? '',
      responsible: item.split('-|-')?.[2]?.trim() ?? '',
      deadline: item.split('-|-')?.[3]?.trim() ?? '',
      status: item.split('-|-')?.[4]?.trim() ?? '',
    }));
  } catch (error) {
    return [];
  }
});
</script>

<style scoped lang="scss">
.participant-item {
  background-color: rgba($primary, 0.05);
  border-radius: 99px;
}
</style>
