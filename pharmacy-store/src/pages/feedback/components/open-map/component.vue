<template>
  <div :class="b(true)">
    <div :class="b('wrapper')">
      <h2 v-if="label" :class="b('label', { required })">{{ label }}</h2>
      <div :class="b('content')" @click="emit('openMap')">Открыть карту</div>
    </div>
    <h2 v-if="additionalLabel" :class="[b('label'), b('additional-label')]">
      {{ additionalLabel }}
    </h2>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

const emit = defineEmits(['openMap']);

defineProps({
  label: {
    type: String,
    default: '',
  },
  additionalLabel: {
    type: String,
    default: '',
  },
  required: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('feedback-open-map');
</script>

<style lang="scss" scoped>
$block: 'feedback-open-map';

.#{$block} {
  @include tablet {
    display: flex;
    gap: 15px;
  }

  &__wrapper {
    width: 100%;

    @include tablet {
      max-width: 337px;
    }
  }

  &__label {
    @include fontCapture;
    margin-bottom: 5px;
    color: color(mine-shaft);

    @include tablet {
      @include fontRegular;
    }
  }

  &__label--required {
    &:after {
      content: '*';
      margin-left: 4px;
      color: color(lava);
    }
  }

  &__additional-label {
    @include tablet {
      margin-top: 25px;
      line-height: 22px;
    }
  }

  &__content {
    display: block;
    border: 1px solid color(grey-light-silver);
    line-height: 40px;
    text-align: center;
    font-size: 14px;
    font-weight: 700;
    color: color(black-dark);
    cursor: pointer;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__clear {
      color: #e84c04;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
