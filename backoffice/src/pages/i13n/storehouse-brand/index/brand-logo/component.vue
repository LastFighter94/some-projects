<template>
  <div :class="b()">
    <img v-if="image" :src="image" :class="b('image')" alt="" />

    <uiIcon v-else name="no-image" :size="45" />
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { useMultimedia } from '@/composables/multimedia';
import { StorehouseBrand } from '@/api/generated/locale';

const { b } = useStyle('brand-logo');

const multimedia = useMultimedia();

const props = defineProps({
  row: {
    type: Object as PropType<StorehouseBrand>,
    default: () => ({}),
  },
});

const image = computed(() => {
  const { logoUrl } = props.row;

  return logoUrl ? multimedia.getSrc(logoUrl) : null;
});
</script>

<style scoped lang="scss">
.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 100%;
  overflow: hidden;
  align-items: center;
  display: flex;

  &__image {
    display: block;
    height: 100%;
    object-fit: contain;
    width: 100%;
  }
}
</style>
