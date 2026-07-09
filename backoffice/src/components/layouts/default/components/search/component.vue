<template>
  <div :class="b()">
    <formInput
      icon="search"
      :placeholder="$t('menu.sectionsSearch')"
      data-selenium-id="search-input"
      :class="b('input')"
      v-model:value="localSearch"
      @update:value="emitUpdateSearch"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';

const localSearch = ref('');

function emitUpdateSearch(value: string) {
  emit('search', value);
}

const emit = defineEmits(['search']);
const { b } = useStyle('default-layout-menu-search');
</script>

<style scoped lang="scss">
$block: default-layout-menu-search;

.#{$block} {
  margin-bottom: 10px;

  &__input {
    width: 96%;
  }

  :deep(.form-input__inner) {
    border: none;
  }

  :deep(.form-input__input) {
    @include font12;
    height: 30px;
    background: color('white', 0.07);
    color: color('white');
  }

  :deep(.form-input--is-focused .form-input__icon) {
    color: color(secondary);
  }
}

</style>
