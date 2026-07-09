<template>
  <div :class="b(true)">
    <img
      v-if="getLogo"
      :style="{ width: `${width}px`, height: `${height}px` }"
      :src="getLogo"
      alt=""
    />
    <UiIcon
      v-else
      :name="isDefaultTheme ? IconName.BRAND_LOGO_366 : IconName.BRAND_LOGO_GZ"
      is-filled
      :width="width"
      :height="height"
    />
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme, apiMediaUrl },
} = useRuntimeConfig();

const props = defineProps({
  logo: {
    type: [String || undefined],
    default: '',
  },
  width: {
    type: String,
    default: '18',
  },
  height: {
    type: String,
    default: '18',
  },
});

const getLogo = computed(() => {
  if (!props.logo) {
    return null;
  }

  return `${apiMediaUrl}/${props.logo}`;
});

const { b } = useStyle('pharmacy-logo');
</script>

<style scoped lang="scss">
$block: 'pharmacy-logo';

.#{$block} {
}
</style>
