<template>
  <q-toolbar-title
    shrink
    class="text-h5 text-weight-medium flex flex-center cursor-pointer"
    :class="{ ' cursor-pointer': props.haveBack }"
    @click="emit('close')"
  >
    <!-- TITLE -->
    <template v-if="haveBack">
      <q-btn dense flat icon="arrow_back" class="q-mr-sm"></q-btn>
      <div :class="`title text-h${title?.length > 60 ? '6' : '5'}`">
        {{ title }}
      </div>
    </template>
    <template v-else>
      <div class="title">Серафима</div>
      <div class="q-px-xs text-tertiary">(Записи встреч)</div>
    </template>
    <q-space class="q-mx-lg" />
  </q-toolbar-title>

  <q-space />

  <slot name="actions"></slot>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  haveBack: boolean;
}>();

const emit = defineEmits(['close']);
</script>

<style scoped lang="scss">
.title {
  max-width: 60vw;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
