<template>
  <q-icon
    name="link"
    :color="form.url ? 'accent' : 'grey-5'"
    class="material-icons-outlined cursor-pointer"
    size="24px"
  >
    <q-tooltip>{{ form.url || 'Ссылка для карты' }}</q-tooltip>
  </q-icon>
  <q-icon
    name="smart_button"
    :color="form.buttonUrl ? 'accent' : 'grey-5'"
    class="material-icons-outlined cursor-pointer"
    size="24px"
  >
    <q-tooltip>{{ form.buttonUrl || 'Ссылка для кнопки перехода' }}</q-tooltip>
  </q-icon>
  <q-popup-edit
    v-model="form"
    cover
    buttons
    v-slot="scope"
    style="width: 600px"
  >
    <q-input
      v-model="scope.value.url"
      label="URL"
      dense
      outlined
      autofocus
      clearable
      color="accent"
      class="q-mb-md"
      @keyup.enter="scope.set"
    />
    <q-input
      v-model="scope.value.buttonUrl"
      label="Button URL"
      dense
      outlined
      clearable
      color="accent"
      class="q-mb-sm"
      @keyup.enter="scope.set"
    />
  </q-popup-edit>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: { url?: string; buttonUrl?: string };
}>();

const form = computed({
  get: () => ({
    url: props.modelValue.url ?? '',
    buttonUrl: props.modelValue.buttonUrl ?? '',
  }),
  set: (val) => emit('update:model-value', val),
});
</script>
