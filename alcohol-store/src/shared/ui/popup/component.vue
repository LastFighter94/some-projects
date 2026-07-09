<template>
  <div v-if="isVisible" :class="[b(), `ui-popup--${variant}`]">
    <div :class="b('heading')">
      <p :class="b('title')">{{ title }}</p>
      <div :class="b('icon-container')">
        <component :is="SvgIcons.exit" :class="b('icon')" @click="onClose" />
      </div>
    </div>
    <p v-if="text" :class="b('text')">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcons } from '~/shared/ui/svg/model';
import { useStyle } from '~/shared/lib/style';

type PopupVariant = 'default' | 'compact';

withDefaults(
  defineProps<{
    title: string;
    text?: string;
    variant?: PopupVariant;
  }>(),
  {
    variant: 'default',
    text: undefined,
  },
);

const isVisible = ref(true);

function onClose() {
  isVisible.value = false;
}

const { b } = useStyle('ui-popup');
</script>

<style scoped lang="scss">
$block: 'ui-popup';

.#{$block} {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 20px 20px 16px 20px;
  border-radius: 24px 24px 0 0;
  background-color: color(white);

  @include small-desktop {
    max-width: 460px;
    padding: 24px 24px 20px 24px;
  }

  &__heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__icon-container {
    width: 20px;
    height: 20px;

    @include small-desktop {
      width: 24px;
      height: 24px;
    }
  }

  &__icon {
    cursor: pointer;
    background-color: white;
    width: 20px;
    height: 20px;

    @include small-desktop {
      width: 24px;
      height: 24px;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    margin-top: 8px;

    @include small-desktop {
      font-size: 16px;
      margin-top: 12px;
    }
  }

  &--compact {
    padding: 20px 20px 8px 20px;

    @include small-desktop {
      padding: 24px 24px 12px 24px;

      .#{$block}__text {
        margin-top: 12px;
      }
    }
  }
}
</style>
