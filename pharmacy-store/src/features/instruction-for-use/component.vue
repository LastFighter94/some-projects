<template>
  <div :class="b(true)">
    <h2 :class="b('instruction-section-title')">
      {{ title }}
    </h2>

    <UiAccordion
      v-for="attribute in descAttributes"
      :key="attribute.code"
      :is-default-open="isDefaultOpen"
      :class="b('accordion')"
    >
      <template #header>
        {{ attribute.name }}
      </template>
      <div v-html="attribute.value" />
    </UiAccordion>
    <UiAccordion
      v-if="activeIngredientsWithRoute.length"
      :is-default-open="isDefaultOpen"
      :class="b('accordion')"
    >
      <template #header>
        {{ $t('product.ospPage.activeSubstance') }}
      </template>
      <template
        v-for="(ingredient, i) in activeIngredientsWithRoute"
        :key="i + ingredient.name"
      >
        <NuxtLink class="link" :to="ingredient.url">
          {{ ingredient.name }}
        </NuxtLink>
        <template v-if="i !== lastIngredientIndex">,</template>
      </template>
    </UiAccordion>
    <UiAccordion
      v-for="attribute in otherAttributes"
      :key="attribute.code"
      :is-default-open="isDefaultOpen"
      :class="b('accordion')"
    >
      <template #header>
        {{ attribute.name }}
      </template>
      <div v-html="attribute.value" />
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { UiAccordion } from '@/shared/ui/accordion';
import { useStyle } from '@/shared/lib/style.ts';
import {
  ProductActiveIngredient,
  ProductAttributeFromServer,
  ProductAttributeId,
} from '@/entities/product';
import { isPseudoMobile } from '@/shared/lib/browser';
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
  title: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('instruction');

const isDefaultOpen = ref(!isPseudoMobile());
const lastIngredientIndex = computed(() => props.activeIngredients.length - 1);

const activeIngredientsWithRoute = computed(() =>
  props.activeIngredients.map((item) => ({
    name: item.name,
    url: routerPath.mnnCatalog({ id: item.url || '' }),
  })),
);

const descAttributes = computed(() => {
  return props.attributes.filter(
    (attribute) => attribute.code === ProductAttributeId.PAGEINFO,
  );
});

const otherAttributes = computed(() => {
  return props.attributes.filter(
    (attribute) => attribute.code !== ProductAttributeId.PAGEINFO,
  );
});
</script>

<style scoped lang="scss">
$block: instruction;

.#{$block} {
  &__accordion {
    max-width: 100%;
  }

  &__instruction-section-title {
    @include fontBoldH4;
    margin-bottom: 10px;

    @include tablet {
      display: block;
      @include fontBoldH3;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__accordion {
      border-bottom: 1px solid color(grey-whisper);

      @include tablet {
        border-bottom: 0;
      }

      :deep(div.ui-accordion__header) {
        @include fontBoldRegular;
        line-height: 17.6px;

        @include tablet {
          @include fontBold18;
          line-height: 19.8px;
        }
      }
    }

    &__instruction-section-title {
      @include fontH4;
      line-height: normal;
      padding: 16px 10px;
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        @include fontMedH3;
        line-height: normal;
        padding: 28px 24px;
      }
    }
  }
}
</style>
