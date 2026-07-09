<template>
  <div :class="b(true)">
    <UiIcon width="24" height="24" :name="icon" :class="b('icon')" />
    <p :class="b('text')">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';

defineProps({
  text: {
    type: String,
    default: 'В моей аптеке',
  },
  icon: {
    type: String as PropType<IconName>,
    default: 'location',
  },
});

const { b } = useStyle('product-label');
</script>

<style scoped lang="scss">
$block: 'product-label';

.#{$block} {
  display: flex;
  align-items: center;
  column-gap: 2px;
}

.#{$block}--theme--366 {
  .#{$block} {
    &__text {
      color: color(green-txt);
      font-weight: 400;
    }

    &__icon {
      color: color(shamrock);
      width: 24px;
      height: 24px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__text {
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
      color: color(primary);
    }

    &__icon {
      color: color(primary);
    }
  }
}
</style>
