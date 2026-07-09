<template>
  <DialogWindow :title="title" @close="emit('close')">
    <div class="q-mt-auto q-pb-md">
      <q-form @submit="onSubmit" @reset="onReset" class="q-gutter-md">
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
import { ref, computed } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { useMainStore } from 'src/stores/mainStore';
import { sendFilesGateOne } from 'src/api/api';

const store = useMainStore();
const { notifyError, notifySuccess } = useNotify();

const emit = defineEmits(['close', 'open']);

const title = computed(() => 'Завершение предпроектной проработки');

const isLoading = ref(false);
const file = ref(null);

function onReset() {
  file.value = null;
}

async function onSubmit() {
  if (!store.investmentProjectId || !file.value) {
    return;
  }

  isLoading.value = true;
  try {
    const formData = new FormData();
    formData.append('file', file.value);
    await sendFilesGateOne(store.investmentProjectId, formData);
    notifySuccess('Файл загружен');
  } catch (error) {
    notifyError(error, 'Ошибка отправки файла');
  } finally {
    isLoading.value = false;
    onReset();
  }
}
</script>

<style scoped lang="scss"></style>
