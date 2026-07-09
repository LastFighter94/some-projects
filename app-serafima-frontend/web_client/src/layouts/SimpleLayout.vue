<template>
  <q-layout view="lHh lpR fFf">
    <q-page-container>
      <div class="row page-height">
        <div class="col page-height">
          <router-view />
        </div>
      </div>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
defineOptions({
  name: 'SimpleLayout',
});
</script>

<style scoped lang="scss"></style>
