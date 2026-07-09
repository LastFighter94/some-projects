<template>
  <NuxtLink :to="link" :class="b()">
    <div :class="b('chip')">{{ label }}</div>
    <div :class="b('text', { card: isCard })">С коротким сроком годности</div>
    <UiIcon
      :name="IconName.ARROW_RIGHT_SMALL"
      :class="b('icon')"
      width="10"
      height="24"
    />
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { RouteLocationRaw } from 'vue-router';
import { useStyle } from '@/shared/lib/style';
import { formatCurrency } from '@/shared/lib/formatter';
import { UiIcon } from '@/shared/ui/icon';
import { IconName } from '@/shared/ui/icon/model.ts';

const { b } = useStyle('buy-cheaper');
const props = defineProps({
  amount: {
    type: Number,
    default: 0,
  },
  prefix: {
    type: String,
    default: 'от',
  },
  isCard: {
    type: Boolean,
    default: false,
  },
  link: {
    type: [String, Object] as PropType<RouteLocationRaw>,
    default: '',
  },
});

const label = computed(() => `${props.prefix} ${formatCurrency(props.amount)}`);
</script>

<style scoped lang="scss">
$block: 'buy-cheaper';

.#{$block} {
  display: flex;
  align-items: center;
  text-decoration: none;
  cursor: pointer;
  padding: 4px;
  background: color(light-orange);
  width: fit-content;

  @include small-desktop {
    padding: 0;
    background: none;
  }

  @include hover {
    .#{$block}__chip {
      background-color: color(orange-main);
    }
    .#{$block}__text {
      color: color(orange-txt);
    }
    .#{$block}__icon {
      color: color(orange-main);
    }
  }

  &__chip {
    @include fontMedCapture;
    background-color: color(cheaper);
    color: color(white-light);
    padding: 4px 6px;
    border-radius: 4px;
    flex-shrink: 0;
    margin-right: 4px;

    @include tablet {
      @include fontBoldSmall(1.16);
      border-radius: 2px;
    }
  }
  &__text {
    @include fontMedCapture;
    color: color(cheaper);

    @include tablet {
      @include fontMedSmall;
    }

    &--card {
      @include fontMedCapture;
      line-height: 20px;

      @include small-desktop {
        @include fontMedSmall;
        line-height: 12px;
        max-width: 100px;
      }
    }
  }
  &__icon {
    min-width: 10px;
    margin-left: 4px;
    color: color(cheaper);
  }
}
</style>
