<template>
  <div :class="b()">
    <h2 :class="b('title')">{{ hoveredItemData.name }}</h2>
    <div :class="b('main-block')">
      <div :class="b('wrapper')" class="scrollbar">
        <h3 :class="b('see-all-products')">Смотреть все товары</h3>
        <div
          v-for="category in categories"
          :key="category.title"
          :class="b('wrapper-block')"
        >
          <h3 :class="b('wrapper-block-title')">{{ category.title }}</h3>
          <div :class="b('wrapper-block-links')">
            <!-- учесть то что если ссылка brands - то отправляем не на страницу каталога и категорий -->
            <NuxtLink
              v-for="{ text, categoryName } in getCategoryLinks(
                category.links,
                category.expanded,
              )"
              :key="categoryName"
              :to="categoryName"
              :class="b('wrapper-block-link')"
            >
              <!--              :to="{-->
              <!--                name: routerName.CATALOG_BY_CATEGORY,-->
              <!--                params: { id: normalizeCategoryName(categoryName) },-->
              <!--              }"-->
              {{ text }}
            </NuxtLink>

            <!--            <p-->
            <!--              v-if="category.links.length > 3"-->
            <!--              :class="b('wrapper-block-more')"-->
            <!--              @click="category.expanded = !category.expanded"-->
            <!--            >-->
            <!--              {{ category.expanded ? 'Скрыть' : 'Еще' }}-->
            <!--            </p>-->
          </div>
        </div>
      </div>
      <!-- вопрос к аналитике - откуда брать баннеры? -->
      <div :class="b('gallery')">
        <img :class="b('image')" :src="CatalogImage" alt="" />
        <img :class="b('image')" :src="CatalogImage" alt="" />
        <img :class="b('image')" :src="CatalogImage" alt="" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import CatalogImage from '~/assets/images/catalog/catalog.png';
import {
  type CatalogCategoriesLinks,
  type CatalogMenuItemByHands,
} from '~/features/header/catalog-desktop';
// import { routerName } from '~/router';

const props = defineProps<{
  hoveredItemData: CatalogMenuItemByHands;
}>();

const categories = computed(
  () =>
    props.hoveredItemData.categories.map((cat) => ({ ...cat, expanded: true })),
  // expanded === false && будет со "скрыть + еще"
);

// если будем отображать urls в соответствии с действующей на текущий момент схемой
// копированные ссылки с ws действующего могут содержать /, и прочее, функция ниже
// костыль заглушка, в случае отображения по действующей схеме route
// const normalizeCategoryName = (categoryName: string) => {
//   return ['?', '.', '=', '/'].some((i) => categoryName.includes(i))
//     ? props.hoveredItemData.text
//     : categoryName;
// };

// пока оставляю эту функцию, может быть потребуется логика expand-hide
function getCategoryLinks(links: CatalogCategoriesLinks[], expanded: boolean) {
  return expanded || links.length <= 5 ? links : links.slice(0, 5);
}

const { b } = useStyle('header-catalog-content');
</script>

<style scoped lang="scss">
$block: 'header-catalog-content';

.#{$block} {
  display: none;

  @include small-desktop {
    display: block;
    background-color: color(white);
    width: 100%;
    height: 100%;
    padding: 32px 24px 12px 24px;
    border-bottom-right-radius: 20px;
    overflow: auto;
  }

  &__title {
    padding: 0 10px;
    font-weight: 700;
    font-size: 24px;
    line-height: 120%;
    margin-bottom: 24px;
  }

  &__see-all-products {
    padding: 0 12px;
    font-weight: 600;
    line-height: 140%;
    font-size: 16px;
    color: color(amethyst-purple);
    cursor: pointer;
    margin-bottom: 20px;
  }

  &__main-block {
    @include small-desktop {
      display: flex;
      flex-direction: column-reverse;
    }

    @include desktop {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  &__image {
    @include small-desktop {
      max-width: 33%;
    }

    @include desktop {
      max-width: 325px;
    }
  }

  &__wrapper {
    width: 100%;

    column-count: 3;
    column-gap: 29px;

    &-block {
      break-inside: avoid;
      margin-bottom: 20px;

      &-title {
        font-weight: 600;
        font-size: 16px;
        line-height: 140%;
        color: color(dark-grey);
        padding: 0 12px;
        margin-bottom: 10px;
      }

      &-links {
        display: flex;
        flex-direction: column;
      }

      &-link {
        padding: 7px 12px;
        font-weight: 500;
        line-height: 140%;
        color: color(text-pr);
        cursor: pointer;
        transition: 0.3s;
        text-decoration: none;

        @include hover {
          color: color(bluebell);
          background-color: color(lite-violet-low);
          border-radius: 16px;
        }
      }

      &-more {
        color: color(amethyst-purple);
        padding: 7px 12px;
        cursor: pointer;
        font-weight: 600;
        line-height: 140%;
      }
    }
  }

  &__gallery {
    @include small-desktop {
      display: flex;
      gap: 8px;
      margin-bottom: 24px;
    }

    @include desktop {
      margin-bottom: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  }
}
</style>
