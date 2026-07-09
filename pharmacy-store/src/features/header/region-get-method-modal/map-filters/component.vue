<template>
  <div :class="b(true)">
    <FormCheckbox
      :value="workNow"
      label="Работает сейчас"
      @update:value="emitChangeWorkNow"
    />
    <FormCheckbox
      :value="aroundClock"
      label="Круглосуточно"
      @update:value="emitChangeAroundClock"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { FormCheckbox } from '@/shared/ui/form/checkbox';

defineProps({
  aroundClock: {
    type: Boolean,
    default: false,
  },
  workNow: {
    type: Boolean,
    default: false,
  },
});

function emitChangeWorkNow(value: boolean) {
  emit('change-work-now', value);
}

function emitChangeAroundClock(value: boolean) {
  emit('change-around-clock', value);
}

const emit = defineEmits(['change-work-now', 'change-around-clock']);

const { b } = useStyle('map-filters');
</script>

<style scoped lang="scss">
$block: map-filters;

.#{$block} {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 24px;
  border-bottom: 1px solid color('grey-concrete');
  width: calc(100% - 20px);
  padding: 0 10px 9px 10px;
  margin: 0 auto 16px auto;

  @include tablet {
    position: absolute;
    top: 18px;
    left: 20px;
    border: none;
    padding: 0;
    width: fit-content;
  }

  :deep(.ui-checkbox__icon) {
    margin-top: 0;
  }

  :deep(.ui-checkbox) {
    display: flex;
    align-items: center;
  }
}
</style>
