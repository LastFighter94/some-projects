<template>
  <div :class="b()">
    <p :class="b('title')">Подобрать рецепты</p>

    <div :class="b('select-tabs')">
      <div
        v-for="section in sections"
        :key="section.key"
        :class="b('select')"
        @click="toggleDropdown(section.key)"
      >
        <p :class="b('select-value')">
          {{ section.title }}
          <span :class="b('purple')">{{ getSelectedText(section.key) }}</span>
        </p>

        <SvgIcon
          :class="b('arrow-icon', { open: openedSection === section.key })"
          name="arrowRight"
        />

        <div
          v-if="openedSection === section.key"
          :class="b('section-drop-down')"
          @click.stop
        >
          <UiSearch
            v-if="section.options.length > 15"
            v-model="searchValues[section.key]"
            :class="b('search')"
            placeholder="Быстрый поиск"
            is-thin
          />

          <template v-if="filteredOptions(section).length">
            <div
              v-for="option in filteredOptions(section)"
              :key="option.value"
              :class="b('drop-down-row')"
            >
              <UiCheckbox
                :label="option.label"
                :value="selectedValues[section.key].includes(option.label)"
                @update:value="toggleOption(section.key, option.label)"
              />
            </div>
          </template>

          <p v-else :class="b('not-found')">Ничего не найдено</p>
        </div>
      </div>
    </div>

    <div :class="b('select-tabs-mobile')" @click="isModalOpened = true">
      <SvgIcon :class="b('filter-icon')" name="filter" />
      <p :class="b('text')">Подобрать рецепты</p>
    </div>

    <div v-if="isModalOpened" :class="b('modal-dialog')">
      <ArticleIngredientModal
        :selected-section="selectedSection"
        @close="isModalOpened = false"
        @show-more="isAllRecipes = true"
      />
    </div>

    <div v-if="isAllRecipes" :class="b('all-recipes')">
      <ArticleAllRecipesCurtain @close="isAllRecipes = false" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { ArticleIngredientModal } from '~/pages/article/components/ingredient-modal';
import { ArticleAllRecipesCurtain } from '~/pages/article/components/all-recipes-curtain';
import { useStyle } from '~/shared/lib/style';
import { sections } from '~/pages/article/components/pick-recipes/model';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { UiCheckbox } from '~/shared/ui/checkbox';

const isModalOpened = ref(false);
const isAllRecipes = ref(false);
const selectedSection = ref<(typeof sections)[number] | null>(null);
const openedSection = ref<string | null>(null);

const searchValues = reactive<Record<string, string>>(
  sections.reduce(
    (acc, section) => {
      acc[section.key] = '';
      return acc;
    },
    {} as Record<string, string>,
  ),
);

const selectedValues = reactive<Record<string, string[]>>(
  sections.reduce(
    (acc, section) => {
      acc[section.key] = [];
      return acc;
    },
    {} as Record<string, string[]>,
  ),
);

function toggleDropdown(key: string) {
  openedSection.value = openedSection.value === key ? null : key;
}

function filteredOptions(section: (typeof sections)[number]) {
  const query = searchValues[section.key].toLowerCase();
  if (!query) return section.options;
  return section.options.filter((option) =>
    option.label.toLowerCase().includes(query),
  );
}

function toggleOption(sectionKey: string, value: string) {
  const list = selectedValues[sectionKey];
  const index = list.indexOf(value);
  if (index !== -1) {
    list.splice(index, 1);
  } else {
    list.push(value);
  }
}

function getSelectedText(sectionKey: string) {
  const selected = selectedValues[sectionKey];
  if (selected.length === 0) return '';
  if (selected.length === 1) return `: ${selected[0]}`;
  return `: ${selected[0]}, +${selected.length - 1}`;
}

const { b } = useStyle('calculator-pick-recipes');
</script>

<style scoped lang="scss">
$block: 'calculator-pick-recipes';

.#{$block} {
  margin-top: 28px;

  &__title {
    display: none;
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      display: block;
    }
  }

  &__select-tabs {
    display: none;
    margin-top: 12px;
    width: 100%;
    align-items: center;
    gap: 16px;

    @include small-desktop {
      display: flex;
    }
  }

  &__select {
    position: relative;
    width: 100%;
    max-width: 308px;
    background-color: color(light-grey);
    padding: 11px 16px;
    border-radius: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;

    cursor: pointer;
    transition: background-color 0.2s;

    @include hover {
      background-color: color(ghost-lavender);
    }
  }

  &__select-value {
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }

  &__purple {
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }

  &__search {
    width: 100%;
  }

  &__arrow-icon {
    transform: rotate(90deg);
    transition: transform 0.2s ease;

    &--open {
      transform: rotate(-90deg);
    }
  }

  &__section-drop-down {
    position: absolute;
    top: 45px;
    left: 0;
    z-index: 10;
    width: 100%;
    max-height: 251px;
    padding: 16px 20px;
    background-color: color(white);
    border-radius: 16px;
    box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: scroll;
  }

  &__drop-down-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__select-tabs-mobile {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 10px 12px;
    background-color: color(white-tab);
    border-radius: 40px;

    @include small-desktop {
      display: none;
    }
  }

  &__text,
  &__filter-icon {
    color: color(shadow-plum);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__modal-dialog,
  &__all-recipes {
    width: 100%;
    height: 100%;
    position: fixed;
    inset: 0;
    z-index: 10001;
    overflow-y: auto;
    padding: 0 16px;
    background-color: color(white);

    @include small-desktop {
      display: none;
    }
  }

  &__not-found {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }
}
</style>
