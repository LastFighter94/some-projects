<template>
  <q-btn dense flat color="white" @click="dialog = !dialog">
    <q-icon
      name="settings_applications"
      color="tertiary"
      class="material-icons-outlined"
      size="36px"
    />
  </q-btn>

  <q-dialog v-model="dialog" position="right">
    <q-card class="q-pa-xs" style="width: 350px">
      <q-card-section class="">
        <span class="text-h6 text-weight-bold">Настройки графика</span>

        <q-space />

        <div class="q-mt-md">
          <div class="text-weight-medium text-secondary">
            Представление графика
          </div>
          <div class="q-gutter-sm">
            <q-radio v-model="view" val="1bar" label="Один бар" />
            <q-radio v-model="view" val="2bars" label="Два бара" />
          </div>
        </div>

        <q-space />

        <div class="q-mt-md flex justify-end">
          <q-btn label="Применить" unelevated color="accent" @click="onSave" />
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { SerafimaGanttSettingsType } from 'src/components/serafimaGantt/models';

const emit = defineEmits(['update:settings']);

const props = defineProps<{
  settings: SerafimaGanttSettingsType;
}>();

const dialog = ref(false);
const view = ref(props.settings.view);

function onSave() {
  emit('update:settings', {
    view: view.value,
  });
  dialog.value = false;
}

watch(
  () => props.settings,
  () => {
    view.value = props.settings.view;
  },
);
</script>

<style scoped lang="scss"></style>
