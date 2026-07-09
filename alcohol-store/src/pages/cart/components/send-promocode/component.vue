<template>
  <Transition name="slide-fade">
    <div v-if="show" :class="b()">
      <UiInput
        :class="b('input')"
        :model-value="modelValue"
        input-type="text"
        placeholder="Ввести промокод"
        variant="primary"
        :error="error"
        @update:model-value="onUpdate"
        @keydown.enter="onAccept"
      />
      <UiButton
        :class="b('accept-button')"
        name="Применить"
        :color="BtnColors.GhostLavender"
        :size="BtnSizes.Large"
        @click="onAccept"
      />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiInput } from '~/shared/ui/ui-input/input';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';

withDefaults(
  defineProps<{
    show: boolean;
    modelValue: string;
    error?: string;
  }>(),
  {
    show: false,
    modelValue: '',
    error: '',
  },
);

const emit = defineEmits<{
  (e: 'update:modelValue', v: string): void;
  /** Пользователь нажал «Применить» или Enter */
  (e: 'accept'): void;
}>();

const { b } = useStyle('send-promocode');

function onUpdate(v: string) {
  emit('update:modelValue', v);
}

function onAccept() {
  emit('accept');
}
</script>

<style scoped lang="scss">
$block: 'send-promocode';

.#{$block} {
  width: 100%;
  display: flex;
  gap: 8px;
  margin-top: 12px;

  @include tablet {
    margin-top: 13px;
  }

  &__accept-button {
    max-width: 134px !important;

    @include tablet {
      max-width: 145px !important;
    }
  }
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  max-height: 0;
  opacity: 0;
}
.slide-fade-enter-to,
.slide-fade-leave-from {
  max-height: 200px;
  opacity: 1;
}
</style>
