<template>
  <div :class="b(true, { active: activeToggle })" @click="clicked">
    <div :class="b('toggle', { active: activeToggle })" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';

const props = defineProps({
  toggle: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits<{ (e: 'changeToggle', toggle: boolean): void }>();

const activeToggle = ref(props.toggle);

function clicked() {
  activeToggle.value = !activeToggle.value;
  emit('changeToggle', activeToggle.value);
}

const { b } = useStyle('toggle-switcher');
</script>

<style scoped lang="scss">
$block: 'toggle-switcher';

.#{$block} {
  position: relative;
  width: 48px;
  height: 24px;
  background: color(grey-whisper);
  border-radius: 12px;
  transition: 0.3s;
  @include hover;

  &--active {
    background: color(primary);
  }

  &__toggle {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 20px;
    height: 20px;
    background: color(white-light);
    border-radius: 50%;
    transition: left 0.3s;

    &--active {
      left: 26px;
      right: 15px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
