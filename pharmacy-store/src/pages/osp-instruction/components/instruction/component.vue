<template>
  <div :class="b(true)">
    <template v-if="activeIngredientsWithRoute">
      <div :class="b('h4')">
        {{ $t('product.ospPage.activeSubstance') }}
      </div>
      <div :class="b('text')">
        <template
          v-for="(ingredient, i) in activeIngredientsWithRoute"
          :key="i + ingredient.name"
        >
          <NuxtLink class="link" :to="ingredient.url">
            {{ ingredient.name }}
          </NuxtLink>
          <template v-if="i !== lastIngredientIndex">,</template>
        </template>
      </div>
    </template>
    <template v-for="attribute in attributes" :key="attribute.code">
      <div :class="b('h4')">
        {{ attribute.name }}
      </div>
      <div :class="b('text')" v-html="attribute.value" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import {
  ProductActiveIngredient,
  ProductAttributeFromServer,
} from '@/entities/product';
import { routerPath } from '@/router';

const props = defineProps({
  attributes: {
    type: Array as PropType<ProductAttributeFromServer[]>,
    default: () => [],
  },
  activeIngredients: {
    type: Array as PropType<ProductActiveIngredient[]>,
    default: () => [],
  },
});

const { b } = useStyle('instruction');

const lastIngredientIndex = computed(() => props.activeIngredients.length - 1);
const activeIngredientsWithRoute = computed(() =>
  props.activeIngredients.map((item) => ({
    name: item.name,
    url: routerPath.mnnCatalog({ id: item.url || '' }),
  })),
);
</script>

<style scoped lang="scss">
$block: instruction;

.#{$block}--theme--gz {
  .#{$block} {
    &__h3 {
      @include fontMedH3;
      display: block;
      margin: 8px 0;
    }

    &__h4 {
      @include fontBoldRegular;
      display: block;
      margin: 8px 0;
    }

    &__text {
      @include fontRegular;
      margin-bottom: 10px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__h3 {
      @include fontH2;
      display: block;
      margin: 24px 0;
    }

    &__h4 {
      @include fontBoldRegular;
      display: block;
    }

    &__text {
      @include fontRegular;
      margin-bottom: 24px;
    }
  }
}
</style>
