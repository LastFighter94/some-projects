<template>
  <DashboardBox v-if="url" :title="props.title">
    <template #afterTitle>
      <q-btn
        v-if="buttonUrl"
        dense
        flat
        no-caps
        icon="open_in_new"
        size="13px"
        color="accent"
        label="Перейти в КГИС"
        target="_blank"
        :href="buttonUrl"
      ></q-btn>
    </template>
    <iframe
      ref="refFrame"
      width="100%"
      height="400px"
      seamless
      frameBorder="0"
      scrolling="no"
      :src="url"
    />
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  title: string;
  content?: {
    url: string;
    buttonUrl: string;
  };
}>();

function getCurrentItem() {
  if (props.content) {
    return props.content;
  }

  return null;
}

const url = computed(() => {
  const item = getCurrentItem();
  return item?.url;
});

const buttonUrl = computed(() => {
  const item = getCurrentItem();
  return item?.buttonUrl;
});
</script>

<style lang="scss"></style>
