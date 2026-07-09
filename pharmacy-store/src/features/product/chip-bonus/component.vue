<template>
  <UiChip :class="b(true)">
    <UiIcon
      v-if="isDefaultTheme"
      :class="b('icon')"
      :name="IconName.PLUS"
      type="solid"
      width="20"
      height="18"
    />
    {{ label }}
  </UiChip>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed, PropType } from 'vue';
import { BONUS_LOCALE } from '@/shared/config';
import { useStyle } from '@/shared/lib/style.ts';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { UiChip } from '@/shared/ui/chip';
import { ProductChipBonusCaption } from './model.ts';
import { formatDecimal } from '@/shared/lib/formatter';
import { IconName, UiIcon } from '@/shared/ui/icon';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-chip-bonus');
const props = defineProps({
  value: {
    type: Number,
    required: true,
  },
  caption: {
    type: Object as PropType<ProductChipBonusCaption | null>,
    default: () => null,
  },
});

let userCaption = props.caption;

if (!userCaption && !isDefaultTheme) {
  userCaption = {
    show: true,
    words: BONUS_LOCALE,
  };
}

const label = computed<string>(() => {
  let text = `+${formatDecimal(props.value)}`;

  if (userCaption && userCaption.show && userCaption.words?.length) {
    text += ` ${declensionOfNum(props.value, userCaption.words)}`;
  }

  return text;
});
</script>

<style scoped lang="scss">
.product-chip-bonus {
  &--theme--366 {
    @include fontBoldSmall(1);
    height: 23px;
    padding: 0 4px 0 2px;
    background-color: color(primary);
    color: color(white-light);
    border-radius: 2px;

    @include small-tablet {
      @include fontBoldCapture;
    }
  }
  &--theme--gz {
    @include fontMedSmall;
    padding: 0 6px;
    background-color: color(denim);
    color: color(white-light);
  }

  &__icon {
    padding: 4px;
  }
}
</style>
