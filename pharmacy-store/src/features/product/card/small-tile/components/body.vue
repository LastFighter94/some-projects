<template>
  <div :class="b(true, { 'checkout-recommended': isCheckoutRecommended })">
    <div v-if="title" :class="b('title')">
      <NuxtLink
        v-if="link"
        :to="link"
        :class="b('link')"
        @click="$emit('click-on-link')"
      >
        {{ title }}
      </NuxtLink>
      <template v-else>{{ title }}</template>
    </div>
    <div v-if="list?.length" :class="b('list')">
      <div :class="b('list-value')">
        {{ listInOrder }}
      </div>
      <div :class="b('list-value')">{{ lastValue }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { RouteLocationRaw } from 'vue-router';
import { useStyle } from '@/shared/lib/style.ts';

const { b } = useStyle('product-card-body');

const props = defineProps({
  link: {
    type: [String, Object] as PropType<RouteLocationRaw>,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  list: {
    type: Array as PropType<{ name: string; value: string }[]>,
    default: () => [],
  },
  isCheckoutRecommended: {
    type: Boolean,
    default: false,
  },
});
defineEmits(['click-on-link']);

const listInOrder = computed(() =>
  props.list
    .slice(0, -1)
    .map((item) => item.value)
    .join(', '),
);
const lastValue = computed(() =>
  props.list.length ? props.list[props.list.length - 1].value : '',
);
</script>

<style scoped lang="scss">
$block: 'product-card-body';

.#{$block} {
  @include fontCapture;

  &--checkout-recommended {
    .#{$block} {
      &__link {
        @include fontSmall;
        @include tablet {
          @include fontCapture;
        }
      }
      &__title {
        -webkit-line-clamp: 2 !important;
        height: auto !important;
      }
    }
  }

  &__link {
    color: color(black-dark);
    text-decoration: none;
    transition: 0.3s ease;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 8px;
    color: color(grey-dim);
  }

  &__list-value {
    word-break: break-word;
  }
}
.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontCapture;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      text-overflow: ellipsis;
      max-height: 72px;
      overflow: hidden;

      @include small-desktop {
        @include fontRegular;
      }
    }
    &__link {
      @include hover {
        color: color(secondary);
      }
    }
    &__list {
      @include fontSmall;

      @include small-desktop {
        @include fontCapture;
      }
    }
  }
}
.#{$block}--theme--gz {
  .#{$block} {
    &__link {
      @include hover {
        color: color(primary);
      }
    }
    &__title {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      text-overflow: ellipsis;
      height: 60px;
      overflow: hidden;
    }
  }
}
</style>
