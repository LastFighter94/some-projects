<template>
  <div
    :class="b()"
    :style="{ gap: props.gap }"
    @mouseenter="show"
    @mouseleave="hide"
  >
    <slot name="body" />
    <div v-show="visible" :class="b('content')">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';

const props = withDefaults(defineProps<{ gap?: string }>(), {
  gap: '4px',
});

const visible = ref(false);

const show = () => {
  visible.value = true;
};

const hide = () => {
  visible.value = false;
};

const { b } = useStyle('header-dropdown');
</script>

<style scoped lang="scss">
$block: 'header-dropdown';

.#{$block} {
  position: relative;
  display: flex;
  align-items: center;

  &__content {
    position: absolute;
    right: 0;
    top: 20px;
  }
}
</style>
