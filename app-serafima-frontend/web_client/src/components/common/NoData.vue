<template>
  <div class="q-pa-lg column items-center">
    <div class="text-center text-h6 q-mb-md text-tertiary">
      {{ props.label || 'Данные не найдены' }}
    </div>
    <div class="flex-center column q-gutter-md">
      <q-btn
        v-if="props.noMain !== true"
        unelevated
        no-caps
        icon="home"
        class="back-btn bg-grey-2"
        label="На главную"
        @click="router.push('/')"
      />
      <q-btn
        v-if="props.back"
        unelevated
        no-caps
        icon="arrow_back"
        class="back-btn bg-grey-2"
        label="Назад"
        @click="router.back"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const props = defineProps<{
  label?: string;
  back?: boolean;
  noMain?: boolean;
}>();

const router = useRouter();
</script>

<style scoped lang="scss">
.back-btn {
  // width: 160px;
  padding: 0 20px;
  color: $accent;
  &:hover {
    background-color: #ffffff1a !important;
  }
}
</style>
