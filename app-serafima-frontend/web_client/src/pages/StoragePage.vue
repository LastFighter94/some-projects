<template>
  <q-page class="full-height">
    <div class="q-pa-md row">
      <div class="col-6 q-px-md">
        <ser-input v-model="key" dense debounced="300" />
      </div>
      <div class="col-6 q-px-md full-height flex items-center align-center">
        <div v-if="error" class="text-negative full-height">
          {{ error }}
        </div>

        <q-btn
          v-if="!error"
          icon="save"
          unelevated
          no-caps
          color="accent"
          label="Сохранить"
          @click="saveStore"
        />
      </div>
    </div>
    <div class="q-pa-md row">
      <div class="col-6">
        <q-scroll-area style="height: 800px">
          <pre style="font-size: 12px">{{ data }}</pre>
        </q-scroll-area>
      </div>
      <div class="col-6">
        <q-input
          v-model="dataStr"
          filled
          bg-color="gray-1"
          type="textarea"
          input-style="max-height: 800px; height: 800px"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useStorageStore } from 'stores/storageStore';

const storageStore = useStorageStore();

const key = ref('dashboard');
const data = ref<unknown>();
const error = ref<unknown | null>(null);

const dataStr = computed({
  get: () => JSON.stringify(data.value, null, 2),
  set: (val: string) => {
    try {
      data.value = JSON.parse(val);
      error.value = null;
    } catch (e) {
      error.value = e;
      console.error(e);
    }
  },
});

function saveStore() {
  try {
    JSON.parse(JSON.stringify(data.value));
    storageStore.save(key.value, data.value);
  } catch (e) {
    console.error(e);
  }
}

watch(
  key,
  async (newKey: string) => {
    if (newKey) {
      data.value = await storageStore.load(newKey);
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
