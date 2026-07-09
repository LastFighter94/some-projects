<template>
  <div :class="b()">
    <UiContainer with-paddings>
      <HeadSectionBrands :category-name="'Бренды'" :brands-count="120" />

      <div :class="b('search-block')">
        <UiSearch
          :class="b('search-input')"
          :model-value="searchValue"
          placeholder="Например, красное сухое вино"
        />

        <UiButton
          :class="b('search-btn')"
          :icon="'search'"
          :name="'Поиск'"
          :size="BtnSizes['52px']"
        />
      </div>

      <div :class="b('brands-alphabet-options')">
        <span
          :class="
            b('alphabet-item', { active: active.includes('all'), all: true })
          "
          @click="setActive('all')"
        >
          Все
        </span>

        <div>
          <div
            v-for="group in [latinLetters, cyrillicLetters]"
            :key="group[0]"
            :class="b('alphabet-group')"
          >
            <span
              v-for="letter in group"
              :key="letter"
              :class="
                b('alphabet-item', {
                  active: active.includes(letter) || active.includes('all'),
                })
              "
              @click="setActive(letter)"
            >
              {{ letter }}
            </span>
          </div>
        </div>
      </div>

      <h3 :class="b('popular-brands-title')">Популярные бренды</h3>

      <div :class="b('brands-slider-wrapper')">
        <BrandsSlider />
      </div>

      <div :class="b('options', { brandsMobileView: true })">
        <img
          v-for="(brand, index) in brands"
          :key="index"
          :src="brand.imageUrl"
          alt="test alt"
          :class="b('brand-img-mobile')"
        />
      </div>

      <OptionsHeader
        v-if="options"
        :options="options"
        :active-option="activeOption"
        @update:active-option="updateActiveOption"
      />

      <div :class="b('brands-content', { desktop: true })">
        <div
          v-for="(brandsArr, letter) in groupedBrands"
          :key="letter"
          :class="b('brand-section', { isLastLetter: lastLetter === letter })"
        >
          <h2 :class="b('brand-letter')">{{ letter }}</h2>

          <div :class="b('brand-list')">
            <div
              v-for="(column, columnIndex) in splitIntoColumns(brandsArr)"
              :key="columnIndex"
              :class="b('brand-column')"
            >
              <div
                v-for="brand in column"
                :key="brand"
                :class="b('brand-item')"
              >
                {{ brand }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div :class="b('brands-content', { mobile: true })">
        <div
          v-for="(brandsArr, letter) in groupedBrands"
          :key="letter"
          :class="b('brand-section', { isLastLetter: lastLetter === letter })"
        >
          <h2 :class="b('brand-letter')">{{ letter }}</h2>

          <div
            v-for="(column, columnIndex) in splitIntoColumns(brandsArr)"
            :key="columnIndex"
            :class="b('brand-column')"
          >
            <div v-for="brand in column" :key="brand" :class="b('brand-item')">
              {{ brand }}
            </div>
          </div>
        </div>
      </div>

      <ArticlesBlock
        :id="3"
        :button-text="'Смотреть все статьи'"
        :name="'Статьи'"
        :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
        :items="articles || []"
      />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData } from 'nuxt/app';

import { UiContainer } from '~/shared/ui/blocks/container';
import { HeadSectionBrands } from '~/pages/brands/components/head-section';
import { BrandsSlider } from '~/pages/brands/components/brands-slider';
import { UiButton } from '~/shared/ui/ui-button/button';

import { useStyle } from '~/shared/lib/style';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { ArticlesBlock } from '~/features/articles-block';
import Brand from '~/assets/images/main/popular-brands/logo-ararat.png';
import { OptionsHeader } from '~/features/options';
import { type ArticleItemData } from '~/entities/article/model';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';

interface BrandGroup {
  [key: string]: string[];
}

const active = ref<string[]>(['all']);
const articles = ref<ArticleItemData[]>([]);

const latinLetters = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
const cyrillicLetters = Array.from(
  { length: 32 }, // 32 буквы от А до Я
  (_, i) => String.fromCharCode(1040 + i),
);

function setActive(letter: string) {
  if (letter === 'all') {
    active.value = active.value.includes('all') ? [] : ['all'];
  } else {
    if (active.value.includes('all')) {
      active.value = [];
    }

    // Toggle the clicked letter
    if (active.value.includes(letter)) {
      active.value = active.value.filter((i) => i !== letter);
    } else {
      active.value.push(letter);
    }
  }
}

async function initArticle() {
  const { data } = await useAsyncData('getArticleListForMainPage', () =>
    articleApi.getList({
      page: 1,
      size: MAX_NUM_ARTICLES_IN_SLIDER,
    }),
  );
  const serverData = data.value;

  if (serverData) {
    articles.value = serverData.list;
  }
}

await initArticle();

/** Разбивает массив брендов на подмассивы по 8 элементов */
const splitIntoColumns = (arr: string[], chunkSize = 8): string[][] => {
  const result: string[][] = [];
  for (let i = 0; i < arr.length; i += chunkSize) {
    result.push(arr.slice(i, i + chunkSize));
  }
  return result;
};

// Пример входных данных — может быть получено из API или props
const brandsArr: BrandGroup = {
  '0-9': ['4 Воды', '5 Осеп'],
  A: [
    'A. de Fussigny',
    'A.E. Dor',
    'A301',
    'ABK6',
    'Abrau',
    'Abrikon',
    'Agsu',
    'Argamak',
    'Armenia Wine',
    'Avshar Wine Factory',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
    'Az-Granata',
  ],
  B: [
    'Bauduri',
    'Bache-Gabrielsen',
    'Badikube',
    'Bagrat Group',
    'Banketnyj',
    'Baron Otard',
    'Boulard',
    'Bowen',
    'Busnel',
  ],
  C: [
    'Calvados Morin',
    'Camus',
    'Cardenal Mendoza',
    'Carlos I',
    'Chateau de Lacquy',
    'Chabot',
    'Courvoisier',
    'Croizet',
  ],
};

const lastLetter = Object.keys(brandsArr).sort().at(-1);

// Можно сгруппировать или модифицировать данные здесь, если нужно
const groupedBrands = computed(() => brandsArr);

const brands = [
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
  { imageUrl: Brand },
];

const options = [
  'Все',
  'Войдка',
  'Коньяк',
  'Виски',
  'Бренди',
  'Ром',
  'Текила',
  'Вино игристое',
  'Вино',
];

const activeOption = ref<string>(options?.[0] ?? '');

function updateActiveOption(newOption: string) {
  activeOption.value = newOption;
}

const { b } = useStyle('brands-page');

const searchValue = ref('');
</script>

<style scoped lang="scss">
$block: 'brands-page';

.#{$block} {
  &__search-block {
    display: flex;
    gap: 4px;
  }

  &__search-input {
    width: 640px;
  }

  &__search-btn {
    color: color('white');
    height: 53px;
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__options {
    margin-bottom: 28px;
    display: flex;
    gap: 5px;
    max-width: 100%;
    overflow: auto;

    // для скрытия скролла
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */

    ::-webkit-scrollbar {
      display: none; /* Chrome, Safari */
    }

    &--brandsMobileView {
      gap: 16px;
      margin-bottom: 40px;

      @include tablet {
        display: none;
      }
    }
  }

  &__option {
    display: flex;
    height: 42px;
    padding: 10px 20px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    border-radius: 40px;
    background-color: color('white-tab');
    white-space: nowrap;

    @include tablet {
      font-size: 14px;
    }

    &--active {
      background-color: color('grey-tab');
      color: color('white');
    }
  }

  &__brand-img-mobile {
    padding: 4px 10px;
    width: 80px;
    height: 46px;
  }

  &__brands-alphabet-options {
    display: flex;
    margin: 20px 0 28px 0;
    gap: 12px;
    align-items: start;
    overflow: auto;
    // для скрытия скролла
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */

    ::-webkit-scrollbar {
      display: none; /* Chrome, Safari */
    }

    @include tablet {
      gap: 27px;
      margin: 20px 0 44px 0;
    }
  }

  &__alphabet-group {
    display: flex;
    gap: 6px;
    margin-bottom: 8px;

    @include tablet {
      gap: 16px;
    }
  }

  &__alphabet-item {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    font-style: normal;
    line-height: 130%; /* 18.2px */
    color: color('dark-grey');
    font-weight: 600;
    padding: 4px 6px;
    border-radius: 40px;
    width: 38px;
    background-color: color('white-tab');

    @include hover {
      color: color('bluebell');
    }

    @include tablet {
      width: auto;
      padding: 0;
      border-radius: 0;
      background-color: color('white');
    }

    &--active {
      color: color('text-pr');
    }

    &--all {
      background-color: color('grey-tab');
      color: color('white');
      justify-content: center;
      align-items: center;
      border-radius: 40px;
      padding: 4px 6px;

      @include hover {
        color: color('white');
      }

      @include tablet {
        padding: 4px 12px;
      }
    }

    @include tablet {
      font-size: 18px;
      font-style: normal;
      line-height: 140%; /* 25.2px */
    }
  }

  &__popular-brands-title {
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    margin-bottom: 16px;

    @include tablet {
      font-size: 24px;
      margin-bottom: 28px;
    }
  }

  &__brands-slider-wrapper {
    display: none;

    @include tablet {
      display: block;
      margin-bottom: 80px;
    }
  }

  &__brands-content {
    flex-direction: column;
    gap: 2rem;
    margin-bottom: 40px;

    @include tablet {
      margin: 80px 0;
    }

    &--dekstop {
      display: none;
      @include tablet {
        display: flex;
      }
    }

    &--mobile {
      @include tablet {
        display: none;
      }
    }
  }

  &__brand-section {
    border-bottom: 1px solid #ddd;
    padding-bottom: 24px;
    margin-bottom: 24px;

    @include tablet {
      padding-bottom: 40px;
      margin-bottom: 40px;
    }

    &--isLastLetter {
      border-bottom: none;
    }
  }

  /* Заголовок секции */
  &__brand-letter {
    font-weight: 600;
    font-size: 1.2rem;
    padding-bottom: 0.25rem;
    margin-bottom: 0.5rem;

    @include tablet {
      position: absolute;
    }
  }

  /* Список брендов */
  &__brand-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 0.5rem 1rem;

    @include tablet {
      margin-left: 200px;
    }
  }

  &__brand-column {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__brand-item {
    font-size: 0.95rem;
    display: flex;
  }
}
</style>
