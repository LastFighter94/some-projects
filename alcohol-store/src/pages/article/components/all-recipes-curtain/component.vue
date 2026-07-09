<template>
  <div :class="b()">
    <div :class="b('head')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="bigArrowRight"
        width="24"
        height="24"
        @click="onClose"
      />
      <p :class="b('title')">
        Ингредиенты
        <span v-if="selectedOptions.length > 0" :class="b('count')">
          {{ selectedOptions.length }}
        </span>
      </p>
    </div>

    <UiSearch
      v-model="search"
      :class="b('search')"
      placeholder="Быстрый поиск"
      is-thin
    />

    <div
      v-for="item in filteredIngredients"
      :key="item.value"
      :class="b('drop-down-row')"
    >
      <UiCheckbox
        :value="selectedOptions.includes(item.value)"
        :label="item.label"
        :name="item.value"
        @update:value="onToggle(item.value, $event)"
      />
    </div>

    <div :class="b('bottom')">
      <template v-if="hasSelected">
        <UiButton
          :class="b('button')"
          :name="`Показать ${selectedOptions.length} рецептов`"
          :size="BtnSizes.VerySlim"
        />
        <p :class="b('remove')" @click="resetFilters">Сбросить фильтры</p>
      </template>

      <template v-else>
        <UiButton
          :class="b('button-show-all')"
          name="Смотреть все рецепты"
          :size="BtnSizes.VerySlim"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { UiCheckbox } from '~/shared/ui/checkbox';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import {
  ingredientsOptions,
  type IOptionsData,
} from '~/pages/article/components/pick-recipes/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['close']);

const search = ref('');
const selectedOptions = ref<string[]>([]);

const filteredIngredients = computed<IOptionsData[]>(() => {
  if (!search.value.trim()) return ingredientsOptions;
  return ingredientsOptions.filter((item) =>
    item.label.toLowerCase().includes(search.value.toLowerCase()),
  );
});

const hasSelected = computed(() => selectedOptions.value.length > 0);

function resetFilters() {
  selectedOptions.value = [];
}

function onToggle(value: string, checked: boolean) {
  if (checked) {
    if (!selectedOptions.value.includes(value)) {
      selectedOptions.value.push(value);
    }
  } else {
    selectedOptions.value = selectedOptions.value.filter(
      (val) => val !== value,
    );
  }
}

function onClose() {
  emits('close');
}

const { b } = useStyle('article-all-recipes');
</script>

<style scoped lang="scss">
$block: 'article-all-recipes';

.#{$block} {
  position: relative;
  @include small-desktop {
    display: none;
  }

  &__head {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  &__arrow-icon {
    position: absolute;
    top: 15px;
    left: 0;
    transform: rotate(180deg);
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 8px;
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;
  }

  &__count {
    padding: 2px 6px;
    background-color: color(amethyst-purple);
    border-radius: 4px;
    color: color(white);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }

  &__drop-down-row {
    padding: 14px 0;
    border-bottom: 1px solid color(grey-line);
  }

  &__bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    width: 100%;
    padding: 24px 20px 20px 20px;
    background-color: color(white);
    position: sticky;
    bottom: 0;
    left: 0;
  }

  &__button,
  &__button-show-all {
    width: 100%;
    height: 46px;
  }

  &__remove {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }
}
</style>
