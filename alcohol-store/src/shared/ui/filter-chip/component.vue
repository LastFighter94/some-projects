<template>
  <div :class="[b(), `ui-filter-chip--${variant}`]" @click="onToggle">
    <div :class="b('wrapper')">
      <p v-if="label" :class="b('text')">{{ label }}</p>
      <span v-if="count" :class="b('count')">{{ count }}</span>
    </div>
    <component :is="SvgIcons.remove" v-if="clear" :class="b('image')" />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { SvgIcons } from '~/shared/ui/svg/model';
import type { FilterChipTypes } from '~/shared/ui/filter-chip/model';
import { useStyle } from '~/shared/lib/style';

const props = defineProps({
  variant: {
    type: String as PropType<FilterChipTypes>,
    required: true,
  },
  count: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },

  /** * В правой части пояавится Х икон (для удаления) */
  clear: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['onToggleChip']);

function onToggle() {
  if (props.variant === 'filter-with-remove') return;

  if (props.variant === 'filter' || props.variant === 'remove-all') {
    emit('onToggleChip');
  }
}

const { b } = useStyle('ui-filter-chip');
</script>

<style scoped lang="scss">
$block: 'ui-filter-chip';

.#{$block} {
  background: color(white-tab);
  display: flex;
  align-items: center;
  width: max-content;
  gap: 8px;
  padding: 8px 12px;
  min-height: 22px;
  border-radius: 40px;
  transition: 0.3s;

  @include hover {
    background-color: color(ice-moon);
  }
  &__wrapper {
    display: flex;
    gap: 6px;
  }

  &__text {
    font-weight: 500;
    line-height: 140%;
  }

  &__image {
    cursor: pointer;
    width: 20px;
    min-width: 20px;
  }
}

.#{$block}--remove-all {
  @include hover {
    background-color: color(white-tab);
  }

  .#{$block}__text {
    color: color(amethyst-purple);
  }
}

.#{$block}--filter-with-remove {
  .#{$block}__text {
    color: color(dark-grey);
  }
}

.#{$block}--filter {
  .#{$block}__text {
    color: color(amethyst-purple);
  }
}
</style>
