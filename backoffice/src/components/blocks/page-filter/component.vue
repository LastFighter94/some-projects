<template>
  <div :class="b()">
    <div :class="b('title')">
      {{ title }}
    </div>
    <div :class="b('filter')">
      <formInput icon="search" :placeholder="placeholder" />
      <formButton>
        {{ $t('block.page-filter.show') }}
      </formButton>
      <formButton :view="FormButtonViews.secondary">
        {{ $t('block.page-filter.clear') }}
      </formButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { translate } from '@/utils/i18n.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';

defineProps({
  /**
   * Заголовок страницы
   */
  title: {
    type: String,
    required: true,
  },
  /**
   * Плейсхолдер для инпута
   */
  placeholder: {
    type: String,
    default: translate('block.page-filter.search'),
  },
});

const { b } = useStyle('block-page-filter');
</script>

<style scoped lang="scss">
.block-page-filter {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-column-gap: 24px;
  align-items: center;

  &__title {
    @include fontBold24
  }

  &__filter {
    display: grid;
    grid-template-columns: 1fr auto auto;
    grid-column-gap: 12px;
  }
}
</style>
