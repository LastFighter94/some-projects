<template>
  <div :class="b(true)" :style="customStyle">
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
    <UiIcon
      v-else
      width="24"
      height="24"
      :name="IconName.PRESCRIPTION"
      :class="b('icon')"
    />
    <p :class="b('text')">{{ chip.name }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { LabelDto } from '@/entities/product';
import { ImageFormatFromServer } from '@/app/api';

const { b } = useStyle('product-prescription');
const {
  public: { apiMediaUrl },
} = useRuntimeConfig();

const props = defineProps({
  chip: {
    type: Object as PropType<LabelDto>,
    required: true,
  },
});

const customStyle = computed(() => {
  const style: { [key: string]: string } = {};
  const { chip } = props;

  if (chip) {
    if (chip.colorBackground) {
      style.background = chip.colorBackground;
    }
    if (chip.colorText) {
      style.color = chip.colorText;
    }
  }

  return style;
});

const image = computed<string>(() => {
  const { file } = props.chip || {};
  const imgType = ImageFormatFromServer.ORIGINAL;

  return file && imgType in file && file[imgType]
    ? `${apiMediaUrl}/${file[imgType]}`
    : '';
});
</script>

<style scoped lang="scss">
$block: product-prescription;

.#{$block} {
  display: flex;
  padding: 4px 8px 4px 4px;
  align-items: center;
  gap: 2px;
  border-radius: 4px;
  max-width: 200px;
  width: max-content;
  color: color(mine-shaft);

  @include small-desktop {
    gap: 4px;
  }

  &__text {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0.2px;
  }

  &__img-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    min-width: 24px;
    height: 24px;
  }
  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.#{$block}--theme--gz {
  &.#{$block} {
    background: #ffe68f;
  }
}

.#{$block}--theme--366 {
  &.#{$block} {
    background-color: #fdd0e4;
  }
}
</style>
