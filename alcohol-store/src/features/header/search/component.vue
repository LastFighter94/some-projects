<template>
  <div :class="b(true)">
    <form :class="b('search-input-container')" @submit="onSearch">
      <input
        :value="modelValue"
        type="text"
        name="search"
        placeholder="Например, красное сухое вино"
        :class="b('search-input')"
        autocomplete="off"
        required
        @keydown.enter="onSearch"
        @input="onChangeSearchValue"
      />
      <img
        v-if="modelValue"
        :src="exit"
        alt="exit icon"
        :class="b('remove-input')"
        @click="onClearSearchValue()"
      />
      <button type="submit" :class="b('search-right')">
        <img :src="searchLogo" alt="Поиск" :class="b('search-icon')" />
        <p :class="b('search-text')">Поиск</p>
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import searchLogo from '~/assets/icons/search-icon.svg';
import exit from '~/assets/icons/exit.svg';

const { b } = useStyle('header-search');

const model = defineModel<string>();
const emit = defineEmits<{ (e: 'search'): void }>();

function onChangeSearchValue(event: InputEvent) {
  model.value = (event.target as HTMLInputElement).value;
}

function onClearSearchValue() {
  model.value = '';
}

function onSearch(e: KeyboardEvent | SubmitEvent) {
  e.preventDefault();
  emit('search');
}
</script>

<style scoped lang="scss">
$block: 'header-search';

.#{$block} {
  display: none;
  width: 100%;

  @include small-desktop {
    display: block;
  }

  &__search {
    width: 100%;
  }

  &__search-input {
    width: 100%;
    padding: 11px 16px;
    border-radius: 24px;
    font-size: 16px;
    cursor: text;
    border: 1px solid color(grey-line);

    &-container {
      position: relative;
      display: flex;
    }

    &:focus-visible {
      outline: 1px solid color(grey-line);
    }
  }

  &__remove-input {
    position: absolute;
    right: 130px;
    top: 10px;
    cursor: pointer;
  }

  &__search-right {
    font-family: 'Manrope', sans-serif;
    display: flex;
    position: absolute;
    right: 0;
    top: 0;
    max-width: 113px;
    padding: 10px 20px;
    gap: 8px;
    border-radius: 40px;
    background-color: color(amethyst-purple);
    color: color(white);
    font-size: 16px;
    cursor: pointer;
    outline: none;
    border: 0;
  }

  &__search-text {
    font-weight: 600;
  }
}
</style>
