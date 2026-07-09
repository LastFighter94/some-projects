<template>
  <div :class="b()">
    <ui-icon
      name="exclamation-circle"
      :size="16"
      :class="b('icon')"
    />
    {{ text }}
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';

defineProps({
  text: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('form-error');
</script>

<style scoped lang="scss">
.form-error {
  margin-top: 4px;
  display: flex;
  grid-column-gap: 5px;
  font-size: 12px;
  line-height: 12px;
  color: color(secondary-red);

  &__icon {
    position: relative;
    top: -2px;
    width: 16px;
    height: 16px;
  }
}
</style>
