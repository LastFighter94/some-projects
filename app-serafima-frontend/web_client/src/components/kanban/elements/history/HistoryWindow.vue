<template>
  <DialogWindow title="История" @close="emit('close')">
    <GridLoader v-if="isLoading" />
    <div v-else class="q-px-none q-py-sm full-height">
      <q-scroll-area style="width: 100%; height: 100%">
        <div v-for="(item, idx) in history" :key="item.id">
          <HistoryListItem :item="item" :expanded="idx === 0" />
        </div>
        <NoneEntries v-if="!history.length" class="q-mt-xl">
          Данных не найдено
        </NoneEntries>
      </q-scroll-area>
    </div>
  </DialogWindow>
</template>

<script setup lang="ts">
import { fetchGatesHistory } from 'src/api/checklist/api';
import { GatesHistory } from 'src/api/checklist/models';
import { ProjectCard } from 'src/api/models';
import { ref, onMounted } from 'vue';

const emit = defineEmits(['close', 'open']);

const props = defineProps<{
  card: ProjectCard;
}>();

const isLoading = ref(true);
const history = ref<GatesHistory[]>([]);

async function fetchData() {
  isLoading.value = true;
  try {
    const response = await fetchGatesHistory(+props.card.id);
    history.value = response.gates_history ?? [];
    history.value.sort((a, b) => (b?.gate > a?.gate ? 1 : -1));
  } catch (fetchError) {
    console.log(fetchError);
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  await fetchData();
});
</script>
