<template>
  <div :class="b()">
    <p :class="b('title')">
      Подобрать рецепты
      <SvgIcon :class="b('exit-icon')" name="exit" @click="onClose" />
    </p>

    <template v-for="section in sections" :key="section.key">
      <div :class="b('section')">
        <p :class="b('sub-title')">{{ section.title }}</p>

        <div :class="b('filter-tabs')">
          <UiTabFilter
            v-for="item in section.options.slice(0, 5)"
            :key="item.value"
            :text="item.label"
            :selected="isSelected(section.key, item.value)"
            @update:selected="(val) => onToggle(section.key, item.value, val)"
          />
        </div>

        <p
          v-if="section.options.length > 5"
          :class="b('show-more')"
          @click="onShowMore"
        >
          Смотреть все
        </p>
      </div>
    </template>

    <div :class="b('button-wrapper')">
      <UiButton
        :class="b('button')"
        name="Смотреть все рецепты"
        :size="BtnSizes.VerySlim"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { UiTabFilter } from '~/shared/ui/tab-filter';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { sections } from '~/pages/article/components/pick-recipes/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['show-more', 'close']);

const selectedTabs = ref<Record<string, string[]>>({});

function onToggle(sectionKey: string, value: string, isSelected: boolean) {
  const current = selectedTabs.value[sectionKey] || [];

  if (isSelected) {
    selectedTabs.value[sectionKey] = [...current, value];
  } else {
    selectedTabs.value[sectionKey] = current.filter((v) => v !== value);
  }
}

function isSelected(sectionKey: string, value: string): boolean {
  return selectedTabs.value[sectionKey]?.includes(value) ?? false;
}

function onShowMore() {
  emits('show-more');
}

function onClose() {
  emits('close');
}

const { b } = useStyle('ingredient-modal');
</script>

<style scoped lang="scss">
$block: 'ingredient-modal';

.#{$block} {
  &__title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;
    padding-top: 16px;
  }

  &__sub-title {
    margin-top: 32px;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
  }

  &__filter-tabs {
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  &__show-more {
    margin-top: 16px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.2s;
  }

  &__button-wrapper {
    width: 100%;
    padding: 24px 4px;
    background-color: color(white);
    position: sticky;
    bottom: 0;
    left: 0;
    z-index: 10001;
  }

  &__button {
    width: 100%;
    height: 46px;
  }
}
</style>
