<template>
  <div class="full-height">
    <q-tabs
      v-model="tab"
      class="bg-white text-tertiary"
      active-color="accent"
      indicator-color="accent"
      align="justify"
    >
      <q-tab name="deviation" label="Мои задачи" no-caps />
      <q-tab name="messages" label="Мои сообщения" no-caps />
      <q-tab name="assignments" label="Мои поручения" no-caps />
      <q-tab name="camunda" label="Поручения из камунды" no-caps />
    </q-tabs>

    <q-tab-panels
      :class="{ 'full-size-panel': tab === 'camunda' }"
      v-model="tab"
      animated
      keep-alive
    >
      <q-tab-panel name="deviation">
        <slot name="deviation" />
      </q-tab-panel>

      <q-tab-panel name="messages">
        <slot name="messages" />
      </q-tab-panel>

      <q-tab-panel name="assignments">
        <slot name="assignments" />
      </q-tab-panel>

      <q-tab-panel name="camunda" class="full-height">
        <slot name="camunda" />
      </q-tab-panel>
    </q-tab-panels>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue';

const props = defineProps<{ tabName?: string }>();

const emit = defineEmits(['update:tabName']);

const defaultTabName = 'deviation';

const tab = computed<string>({
  get: () => props.tabName ?? defaultTabName,
  set: (value) => emit('update:tabName', value),
});

onMounted(() => {
  tab.value = props.tabName || defaultTabName;
});
</script>

<style scoped lang="scss">
.full-size-panel {
  height: calc(100% - 48px);
}
</style>
