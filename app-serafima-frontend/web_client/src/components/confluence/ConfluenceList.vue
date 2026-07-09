<template>
  <q-scroll-area style="width: 100%; height: 100%">
    <q-list class="q-my-md">
      <q-item
        v-for="item in list"
        :key="item.link"
        clickable
        v-ripple
        active-class="text-white text-bold bg-accent"
        @click="onSelectProject(item)"
      >
        <q-item-section avatar>
          <q-icon color="tertiary" name="article" />
        </q-item-section>
        <q-item-section>
          <q-item-label class="text-weight-medium">{{
            item.title
          }}</q-item-label>
          <q-item-label caption>{{ item.subtitle }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-scroll-area>
</template>

<script setup lang="ts">
import { IMemo } from './model';

const emit = defineEmits(['select']);

defineProps<{
  list: Array<IMemo>;
}>();

function onSelectProject(item: IMemo): void {
  emit('select', item);
}
</script>

<style scoped lang="scss">
.q-item__section--avatar {
  min-width: 20px;
}
</style>
