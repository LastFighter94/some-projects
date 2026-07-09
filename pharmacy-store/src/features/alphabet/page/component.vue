<template>
  <div v-if="data" :class="b(true)">
    <div :class="b('header')">
      <h2 v-if="title" :class="b('title')">{{ title }}</h2>
      <FormInput
        :value="searchValue"
        :placeholder="searchPlaceholder"
        :class="b('search')"
        search-right
        variant="small-search"
        :show-icon-clear="false"
        @update:value="updateSearch"
      />
    </div>
    <UiAlphabet
      :list="data.panel"
      :show-numbers="hasProductsWithNumbers"
      :active-section="activeSection"
      show-all
      @update-selected-section="updateActiveSection"
    />
    <template
      v-if="searchValue && activeSection === AlphabetSectionType.SEARCH"
    >
      <UiAlphabeticalLetter
        v-for="(section, i) in filteredSections"
        :key="`search_${i}_${section.letter}`"
        :value="section"
        one-line
      />
    </template>
    <template v-else>
      <UiAlphabeticalLetter
        v-if="hasProductsWithNumbers"
        v-show="showAll || activeSection === AlphabetSectionType.NUMBER"
        :value="sectionWithNumbers"
      />
      <UiAlphabeticalLetter
        v-for="(section, i) in data.sections"
        v-show="
          showAll ||
          activeSection === section.letter ||
          (activeSection === AlphabetSectionType.ENG &&
            /^[A-Z]/.test(section.letter)) ||
          (activeSection === AlphabetSectionType.RUS &&
            /^[А-ЯЁ]/.test(section.letter))
        "
        :key="i + section.letter"
        :value="section"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  AlphabetSectionType,
  AlphabetSectionTypeProp,
  UiAlphabet,
} from '@/shared/ui/alphabet';
import {
  AlphabetLetterSection,
  UiAlphabeticalLetter,
} from '@/shared/ui/alphabetical-letter';
import { useStyle } from '@/shared/lib/style.ts';
import { AlphabetPage } from '@/entities/alphabet';
import { FormInput } from '@/shared/ui/form/input';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  data: {
    type: Object as PropType<AlphabetPage | null>,
    default: () => null,
  },
  searchPlaceholder: {
    type: String,
    default: '',
  },
});

const { t } = useI18n();
const numSectionTitle = t('ui.alphabet.number');
const activeSection = ref<AlphabetSectionTypeProp>(AlphabetSectionType.ALL);
const searchValue = ref('');
const hasProductsWithNumbers = computed<boolean>(
  () => !!props.data?.productsWithNumbers.length,
);
const sectionWithNumbers = computed<AlphabetLetterSection>(() => ({
  letter: numSectionTitle,
  products: props.data?.productsWithNumbers || [],
}));
const showAll = computed<boolean>(
  () => activeSection.value === AlphabetSectionType.ALL,
);
const filteredSections = computed(() => {
  const searchTerm = searchValue.value.toLowerCase();

  const sectionsFiltered = (props.data?.sections || [])
    .map(
      (section) =>
        ({
          letter: section.letter,
          products: section.products.filter((product) =>
            product.name.toLowerCase().includes(searchTerm),
          ),
        }) satisfies AlphabetLetterSection,
    )
    .filter((section) => section.products.length > 0);

  const numbersFiltered = (props.data?.productsWithNumbers || []).filter(
    (product) => product.name.toLowerCase().includes(searchTerm),
  );

  return numbersFiltered.length
    ? [
        ...sectionsFiltered,
        { letter: numSectionTitle, products: numbersFiltered },
      ]
    : sectionsFiltered;
});

function updateActiveSection(sectionType: AlphabetSectionTypeProp) {
  activeSection.value = sectionType;
}

function updateSearch(value: string) {
  searchValue.value = value;

  if (!value) {
    activeSection.value = AlphabetSectionType.ALL;
  } else if (activeSection.value !== AlphabetSectionType.SEARCH) {
    activeSection.value = AlphabetSectionType.SEARCH;
  }
}

const { b } = useStyle('alphabet-page');
</script>

<style scoped lang="scss">
$block: 'alphabet-page';

.#{$block} {
  @include tablet {
    margin-bottom: 50px;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  &__search {
    max-width: 380px;
  }

  &__title {
    font-size: 22px;
    line-height: 30px;
    font-weight: 500;

    @include tablet {
      font-size: 28px;
    }
  }

  &__search {
    display: none;

    @include tablet {
      display: block;
    }
  }
}

.#{$block}--theme--gz {
  border-top: 1px solid color(grey-concrete);
  border-bottom: 1px solid color(grey-concrete);

  @include tablet {
    margin: 0 -20px;
    padding: 0 20px;
  }

  @include small-desktop {
    margin: 0;
    padding: 0;
    border: 1px solid color(grey-concrete);
  }

  .#{$block} {
    &__header {
      @include tablet {
        padding-right: 20px;
      }
    }

    &__title {
      padding: 15px 10px;

      @include tablet {
        padding: 20px 0;
      }

      @include small-desktop {
        font-size: 28px;
        padding: 20px 0 20px 20px;
      }

      @include desktop {
        font-size: 34px;
      }
    }
  }
}

.#{$block}--theme--366 {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  .#{$block} {
    &__header {
      padding: 15px;

      @include desktop {
        padding: 20px 15px;
        margin-bottom: 20px;
      }
    }
    &__title {
      @include tablet {
        font-size: 28px;
      }

      @include desktop {
        font-size: 36px;
        line-height: normal;
      }
    }
  }
}
</style>
