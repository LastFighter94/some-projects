<template>
  <div
    :class="b({ shadow: isDrawShadow })"
  >
    <div :class="b('block')">
      <uiIcon
        :class="b('icon')"
        name="gradient-folder"
        :size="120"
        type="solid"
      />
    </div>

    <div :class="b('text')">
      {{ isNotFound ? $t('page.catalog-shared-template-page.notFound') : $t('page.catalog-shared-template-page.emptyText') }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';

defineProps({
  /**
   * Ничего не найдено
   */
  isNotFound: {
    type: Boolean,
    default: false,
  },

  /**
   * Нарисовать тень
   */
  isDrawShadow: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('empty-block');
</script>

<style scoped lang="scss">
.empty-block {
  background-color: color('white');
  height: 100%;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 0;

  &--shadow {
    box-shadow: 0 0 16px 0 color('black', 0.07);
  }

  &__block {
    width: 190px;
    height: 190px;
    border-radius: 100%;
    background-color: color('disabled');
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__icon {
    color: color('primary-blue')
  }

  &__text {
    @include fontBold16;

    margin-top: 24px;
  }
}
</style>
