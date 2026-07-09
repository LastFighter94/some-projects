<template>
  <!-- EXPIRED -->
  <div v-if="name === 'expired'" class="relative-position size-24">
    <q-icon name="error_outline" color="tertiary" size="24px"></q-icon>
    <div
      class="absolute bg-negative"
      style="
        top: 0;
        right: 1px;
        width: 10px;
        height: 10px;
        border-radius: 10px;
        border: 3px solid white;
      "
    />
    <AsideTooltip label="Контрольный срок поручения истек" />
  </div>

  <!-- URGENT -->
  <div v-if="name === 'urgent'" class="relative-position size-24">
    <q-icon name="error_outline" color="tertiary" size="24px"></q-icon>
    <AsideTooltip label="Срочное поручение" />
  </div>

  <!-- DELEGATED -->
  <div v-if="name === 'delegated'" class="relative-position size-24">
    <q-icon name="play_circle_outline" color="tertiary" size="24px"></q-icon>
    <AsideTooltip label="Поручение делегировано" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: 'expired' | 'urgent' | 'delegated';
}>();
</script>

<style scoped lang="scss">
.size-24 {
  width: 24px;
  height: 24px;
}
</style>
