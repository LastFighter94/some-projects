<template>
  <q-menu auto-close>
    <q-item
      v-for="item in props.items"
      :key="item"
      clickable
      class="my-menu-item"
      @click="emit('select', item)"
    >
      <q-item-section>{{ item }}</q-item-section>
    </q-item>
  </q-menu>
</template>

<script setup lang="ts">
const emit = defineEmits(['select']);

const props = defineProps<{
  items: string[];
}>();
</script>

<style scoped lang="scss">
.my-menu-item {
  color: $tertiary;
  font-size: 13px;
  user-select: none;
  &:hover {
    color: $accent;
    background-color: #ffffff1a;
  }
}
</style>
