<template>
  <DialogWindow :title="title" @close="emit('close')">
    <div class="q-mt-auto q-pb-md">
      <GridLoader v-if="isLoading" />
      <q-form
        :disabled="isLoading ? 'disabled' : undefined"
        class="q-gutter-md"
        @submit="onSubmit"
      >
        <q-select
          outlined
          v-model="checkpoint"
          :options="checkpoints"
          option-label="name"
          option-value="id"
          emit-value
          map-options
          label="Чек-поинт"
        />
        <q-file outlined v-model="file" name="file" label="Файл" color="accent">
          <template v-slot:prepend>
            <q-icon name="attach_file" />
          </template>
          <template v-slot:append v-if="file">
            <q-icon
              name="close"
              color="tertiary"
              class="cursor-pointer"
              size="18px"
              @click.stop.prevent="file = null"
            />
          </template>
        </q-file>

        <div class="">
          <q-btn
            color="accent"
            unelevated
            padding="10px 48px"
            size="14px"
            class="full-width"
            type="submit"
          >
            <span style="text-transform: none">Отправить</span>
          </q-btn>
        </div>
      </q-form>
    </div>
  </DialogWindow>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { ProjectCard } from 'src/api/models';
import { useNotify } from 'src/composables/useNotify';
import {
  uploadCheckpointFile,
  fetchChecklists,
  fetchCheckpoints,
} from 'src/api/checklist/api';
import { Checklist, Checkpoint } from 'src/api/checklist/models';
import { getGatesName } from 'src/components/kanban/dataHandler';

const emit = defineEmits(['close', 'open']);

const props = defineProps<{
  card: ProjectCard;
}>();

const { notifyError, notifySuccess } = useNotify();

const gateNumber = computed(() => +props.card.gate - 1);

const title = computed(
  () => `Закрытие гейта ${getGatesName(gateNumber.value)}`,
);

const isLoading = ref(true);
const file = ref(null);
const checkpoint = ref<number>();
const checkpoints = ref<Checkpoint[]>([]);

async function onSubmit() {
  if (!file.value || !checkpoint.value) {
    return;
  }

  isLoading.value = true;
  try {
    const projectID = Number.parseInt(props.card.id, 10);
    const checkpointID = checkpoint.value;
    const formData = new FormData();
    formData.append('file', file.value);
    await uploadCheckpointFile(projectID, checkpointID, formData);

    notifySuccess('Файл загружен');
  } catch (error) {
    notifyError(error, 'Ошибка отправки файла');
  } finally {
    isLoading.value = false;
    file.value = null;
  }
}

async function getActiveChecklists() {
  let checklists: Checklist[] = [];
  try {
    isLoading.value = true;
    const response = await fetchChecklists();
    checklists = response?.checklists ?? [];
  } catch (error) {
    notifyError(error, 'Ошибка получения чек-листов');
  } finally {
    isLoading.value = false;
  }

  return checklists?.find(
    (el) => el.state === 'active' && el.gate === props.card.gate,
  );
}

async function getCheckpoints(checklistId: number) {
  try {
    isLoading.value = true;
    const response = await fetchCheckpoints(checklistId);
    checkpoints.value = response?.checkpoints ?? [];
  } catch (error) {
    notifyError(error, 'Ошибка получения чек-поинтов');
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  const checklist = await getActiveChecklists();
  if (checklist?.id) {
    await getCheckpoints(checklist.id);
  }
});
</script>

<style scoped lang="scss"></style>
