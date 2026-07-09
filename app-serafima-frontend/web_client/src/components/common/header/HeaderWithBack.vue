<template>
  <q-toolbar-title
    shrink
    class="text-h5 text-weight-medium flex flex-center cursor-pointer"
    :class="{ ' cursor-pointer': props.haveBack }"
    @click="emit('clickBack')"
  >
    <!-- TITLE -->
    <template v-if="haveBack">
      <q-btn dense flat icon="arrow_back" class="q-mr-sm"></q-btn>
      <div :class="`title text-h${title?.length > 60 ? '6' : '5'}`">
        {{ title }}
      </div>
    </template>
    <template v-else>
      <div class="title">{{ title || `Серафима` }}</div>
      <div class="q-px-xs text-tertiary">{{ subtitle }}</div>
    </template>
    <q-space class="q-mx-lg" />
  </q-toolbar-title>

  <slot name="filters"></slot>

  <q-space />

  <slot name="actions"></slot>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  subtitle?: string;
  haveBack?: boolean;
  hasFilters?: boolean;
}>();

const emit = defineEmits(['clickBack']);
</script>

<style scoped lang="scss">
.title {
  max-width: 60vw;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
