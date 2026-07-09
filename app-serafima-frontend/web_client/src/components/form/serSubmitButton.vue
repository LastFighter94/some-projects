<template>
  <q-btn
    color="accent"
    unelevated
    no-caps
    padding="10px 48px"
    size="14px"
    style="border-radius: 8px; width: 100%"
    type="submit"
    :label="label"
    :disable="disabled"
    :loading="loading"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    disabled?: boolean;
    loading?: boolean;
    label?: string;
  }>(),
  {
    disabled: false,
    loading: false,
    label: 'Отправить',
  },
);
</script>
