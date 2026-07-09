<template>
  <UiChip :style="customStyle">
    <div
      v-if="image"
      :class="b('img-container')"
      itemprop="image"
      itemtype="http://schema.org/ImageObject"
    >
      <img
        :src="image"
        :class="b('img', true)"
        alt="icon"
        loading="lazy"
        itemprop="contentUrl"
      />
    </div>
    <span v-if="data.name" :class="b('text', true)">{{ data.name }}</span>
  </UiChip>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { UiChip } from '@/shared/ui/chip';
import { LabelDto } from '@/entities/product';
import { ImageFormatFromServer } from '@/app/api';
import { useStyle } from '@/shared/lib/style.ts';

const { b } = useStyle('custom-chip');
const {
  public: { apiMediaUrl },
} = useRuntimeConfig();

const props = defineProps({
  data: {
    type: Object as PropType<LabelDto>,
    required: true,
  },
});

const customStyle = computed(() => {
  const style: { [key: string]: string } = {};

  if (props.data) {
    if (props.data.colorBackground) {
      style.background = props.data.colorBackground;
    }
    if (props.data.colorText) {
      style.color = props.data.colorText;
    }
  }

  return style;
});

const image = computed<string>(() => {
  const { file } = props.data || {};
  const imgType = ImageFormatFromServer.ORIGINAL;

  return file && imgType in file && file[imgType]
    ? `${apiMediaUrl}/${file[imgType]}`
    : '';
});
</script>

<style scoped lang="scss">
$block: 'custom-chip';

.#{$block} {
  &__text {
    &--theme--366 {
      @include fontBoldSmall;
    }
    &--theme--gz {
      @include fontSmall;
    }
    word-break: break-word;
    text-align: center;
  }
  &__img-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 18px;
    min-width: 18px;
    height: 18px;
    margin-right: 4px;
  }
  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}
</style>
