<template>
  <div class="loading-wrapper">
    <q-spinner-grid color="accent" size="40px" />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.loading-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  min-height: 200px;
  z-index: 100;

  background-color: #ffffffcc;

  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
