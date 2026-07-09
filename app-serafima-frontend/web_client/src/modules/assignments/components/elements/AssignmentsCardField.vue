<template>
  <div class="row q-mb-xs">
    <div class="text-tertiary q-mr-sm">{{ props.label }}</div>
    <span class="text-primary">
      <slot>
        <template v-if="props.list?.length">
          <span class="q-mr-sm" v-for="user in props.list" :key="user.label">
            {{ user.label }}
            <q-tooltip class="font-size-12 text-weight-semibold">
              {{ user.tooltip }}
            </q-tooltip>
          </span>
        </template>
        <template v-else>
          {{ props.text }}
          <q-tooltip v-if="props.tooltip" class="text-weight-semibold">
            {{ props.tooltip }}
          </q-tooltip>
        </template>
      </slot>
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string;
  text?: string;
  tooltip?: string;
  list?: Array<{
    label: string;
    tooltip?: string;
  }>;
}>();
</script>

<style scoped lang="scss"></style>
