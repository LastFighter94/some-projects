<template>
  <div v-if="seoFacetsWithLink?.length" :class="b(true)">
    <h2 :class="b('title')">Свойства</h2>
    <div :class="b('wrapper')">
      <div
        v-for="facetSection in seoFacetsWithLink"
        :key="facetSection.code"
        :class="b('wrapper-item')"
      >
        <h2 :class="b('wrapper-item-title')">{{ facetSection.name }}</h2>
        <div :class="b('wrapper-item-chips')">
          <template
            v-for="facet in facetSection.values"
            :key="facet.name + facetSection.code"
          >
            <NuxtLink v-if="facet.link" :to="facet.link">
              <ProductChip
                :type="ProductChipType.GREY_OUTLINE"
                :label="facet.name"
              />
            </NuxtLink>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { ProductSeoFacet, ProductSeoFacetValue } from '@/entities/product';
import { routerPathContext } from '@/router';

const props = defineProps({
  data: {
    type: Array as PropType<ProductSeoFacet[]>,
    default: () => [],
  },
});

const routeCategory = routerPathContext().categoryId;

const mapValue = (val: ProductSeoFacetValue) => ({
  ...val,
  link: routeCategory({
    id: val.route.url,
    seo: val.route.seo,
  }),
});

const mapSeoFacet = (seoFacet: ProductSeoFacet) => ({
  ...seoFacet,
  values: seoFacet.values.map(mapValue),
});

const seoFacetsWithLink = computed(() => (props.data || []).map(mapSeoFacet));

const { b } = useStyle('product-description-properties');
</script>

<style scoped lang="scss">
$block: product-description-properties;

.#{$block} {
  &__wrapper-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__wrapper-item-title {
    color: color(mine-shaft);
    font-size: 16px;
    line-height: 24px;
  }

  &__wrapper-item-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
}

.#{$block}--theme--366 {
  margin: 16px;

  @include tablet {
    margin: 40px 0 0 0;
  }

  .#{$block} {
    &__title {
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
      margin-bottom: 16px;

      @include small-desktop {
        color: color(mine-shaft);
        font-size: 28px;
        line-height: 36px;
        margin-bottom: 24px;
      }
    }

    &__wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    &__wrapper-item-title {
      font-weight: 700;
    }
  }
}

.#{$block}--theme--gz {
  margin: 28px 0 0 16px;

  @include tablet {
    margin: 40px 0 0 0;
  }

  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 24px;
      font-weight: 500;
      line-height: 36px;
      margin-bottom: 12px;

      @include small-desktop {
        margin-bottom: 16px;
        font-size: 22px;
        font-weight: 500;
        line-height: 30px;
      }
    }

    &__wrapper {
      display: flex;
      flex-direction: column;
      gap: 12px;

      @include tablet {
        gap: 16px;
      }
    }

    &__wrapper-item-title {
      font-weight: 500;
    }
  }
}
</style>
