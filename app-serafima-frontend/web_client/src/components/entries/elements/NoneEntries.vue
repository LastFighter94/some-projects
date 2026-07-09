<template>
  <div class="none">
    <div class="none-icon">
      <q-icon name="error_outline" color="tertiary" size="sm"></q-icon>
    </div>
    <span class="text-tertiary"><slot></slot></span>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.none {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;

  .none-icon {
    display: inline-block;
    background-color: $border;
    padding: 16px;
    border-radius: 999px;
    margin-bottom: 32px;
  }
  span {
    font-size: 14px;
    font-weight: 500;
  }
}
</style>
