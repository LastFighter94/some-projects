<template>
  <q-icon
    :name="icon"
    :color="modelValue ? activeColor || 'accent' : 'grey-5'"
    class="material-icons-outlined cursor-pointer"
    :size="size ?? '18px'"
  >
    <q-tooltip v-if="computedValue || placeholder">
      {{ computedValue || placeholder }}
    </q-tooltip>
  </q-icon>
  <span v-if="text" class="q-pl-xs text-label cursor-pointer">{{ text }}</span>
  <q-popup-edit v-model="computedValue" cover buttons v-slot="scope">
    <q-select
      v-if="props.options"
      v-model="scope.value"
      dense
      outlined
      autofocus
      clearable
      color="accent"
      emit-value
      map-options
      style="width: 400px"
      :options="props.options"
      @keyup.enter="scope.set"
    />
    <q-input
      v-else
      v-model="scope.value"
      dense
      outlined
      autofocus
      color="accent"
      style="width: 500px"
      @keyup.enter="scope.set"
    />
  </q-popup-edit>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  modelValue?: string | null;
  icon: string;
  activeColor?: string;
  options?: { label: string; value: string }[];
  placeholder?: string;
  size?: string;
  text?: string;
}>();

const computedValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});
</script>

<style scoped lang="scss">
.text-label {
  font-size: 10px;
}
</style>
