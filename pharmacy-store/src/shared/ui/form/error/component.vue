<template>
  <div :class="b()">
    {{ text }}
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';

defineProps({
  text: {
    type: String as PropType<string | Ref<string>>,
    default: '',
  },
});

const { b } = useStyle('form-error');
</script>

<style scoped lang="scss">
.form-error {
  margin-top: 4px;
  // margin-left: 16px;
  display: flex;
  grid-column-gap: 5px;
  font-size: 12px;
  line-height: 16px;
  color: color(lava);
}
</style>
