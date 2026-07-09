<template>
  <div class="flex flex-center">
    <div class="wrapper-switcher-entries">
      <q-btn-toggle
        :modelValue="modelValue"
        :options="[
          { label: '', value: 'task', slot: 'task' },
          { label: '', value: 'message', slot: 'message' },
        ]"
        toggle-color="primary"
        class="custom-btn"
        flat
        text-color="secondary"
        toggle-text-color="primary"
        @update:model-value="select"
      >
        <template v-slot:task>
          <span class="q-pr-xs">Поручения</span>
          <CountBadge
            v-if="countTask >= 0"
            :count="countTask"
            :color="countTask ? 'negative' : 'secondary'"
          />
        </template>
        <template v-slot:message>
          <span class="q-pr-xs">Сообщения</span>
          <CountBadge
            v-if="countMsg >= 0"
            :count="countMsg"
            :color="countMsg ? 'negative' : 'secondary'"
          />
        </template>
      </q-btn-toggle>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['update:modelValue']);
defineProps<{
  modelValue: string;
  countMsg: number;
  countTask: number;
}>();

function select(event: string) {
  emit('update:modelValue', event);
}
</script>

<style lang="scss">
.wrapper-switcher-entries {
  border-radius: 12px;
  background-color: rgba($primary, 0.05);
  padding: 4px;
  width: 100%;
  .q-btn-group {
    width: 100%;
  }

  .q-btn {
    width: 50%;
    text-transform: none !important;
    .q-focus-helper {
      border-radius: 8px;
    }
  }
  .q-btn[aria-pressed='true'] {
    background-color: $bg;
    border-radius: 8px;

    &:hover {
      .q-focus-helper {
        background-color: $bg;
      }
    }
  }
}
</style>

<style scoped lang="scss">
.custom-btn {
  border-radius: 8px;
  .q-btn {
    text-transform: none !important;
  }
}
</style>
