<template>
  <q-dialog v-model:model-value="isShow" persistent>
    <q-card :style="contentStyle">
      <q-card-section class="row items-center no-wrap">
        <slot name="avatar">
          <q-avatar
            :icon="icon"
            color="white"
            :text-color="colorIcon"
            size="80px"
          />
        </slot>
        <span v-if="title || $slots.title" :class="`text-h6 text-primary`">
          <slot name="title">
            {{ title }}
          </slot>
        </span>
      </q-card-section>
      <q-card-section v-if="subtitle" class="row items-center q-pt-none">
        <span class="text-h7 text-primary">
          <slot name="subtitle">
            {{ subtitle }}
          </slot>
        </span>
      </q-card-section>
      <q-card-section class="row items-center q-pt-none">
        <span class="text-secondary">
          <slot name="message">
            {{ message }}
          </slot>
        </span>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn
          unelevated
          :label="labelConfirm"
          :color="colorConfirm"
          class="q-mr-sm"
          style="padding-left: 20px; padding-right: 20px"
          @click="onConfirm"
        />
        <q-btn
          unelevated
          :label="labelCancel"
          color="secondary"
          style="padding-left: 20px; padding-right: 20px"
          @click="onCancel"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['cancel', 'confirm', 'close']);

const props = withDefaults(
  defineProps<{
    show: boolean;
    icon?: string;
    title?: string;
    subtitle?: string;
    message?: string;
    labelConfirm: string;
    labelCancel?: string;
    type?: 'info' | 'warning' | 'danger';
    contentStyle?: unknown;
  }>(),
  {
    icon: 'warning_amber',
    labelCancel: 'Отмена',
    type: 'warning',
  },
);

const isShow = computed({
  get: () => props.show,
  set: (value: boolean) => {
    if (!value) {
      emit('close');
    }
  },
});

const colorIcon = computed(() => {
  const mapTypeColor = {
    info: 'secondary',
    warning: 'secondary',
    danger: 'negative',
  };
  return mapTypeColor[props.type] ?? 'primary';
});

const colorConfirm = computed(() => {
  const mapTypeColor = {
    info: 'accent',
    warning: 'accent',
    danger: 'negative',
  };
  return mapTypeColor[props.type] ?? 'primary';
});

function onConfirm() {
  emit('confirm');
  emit('close');
}
function onCancel() {
  emit('cancel');
  emit('close');
}
</script>

<style scoped lang="scss"></style>
