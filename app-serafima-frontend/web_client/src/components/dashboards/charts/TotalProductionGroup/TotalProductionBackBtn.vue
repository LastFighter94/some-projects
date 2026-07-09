<template>
  <q-btn
    :style="{
      position: 'absolute',
      top: '-36px',
      left: '4px',
      zIndex: 10,
    }"
    color="secondary"
    icon="arrow_back"
    size="sm"
    round
    flat
    @click="$emit('click')"
  />
</template>

<script setup lang="ts"></script>

<style scoped lang="scss"></style>
