<template>
  <div :class="b()">
    <UiContainer>
      <FaqBlock
        :name="'Вопросы и ответы'"
        :class="b('faq-block-anti-margin')"
      />

      <AnyQuestions />

      <ProductsBlock
        v-if="isMounted"
        :id="5"
        :name="adPlacementsKeys.wineStreetRecommendations"
        :products="
          addPlacementInfo[adPlacementsKeys.wineStreetRecommendations] ?? []
        "
        :options="options"
        :button-text="watchAllProducts"
      />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiContainer } from '~/shared/ui/blocks/container';
import { useStyle } from '~/shared/lib/style';
import { AnyQuestions } from '~/features/any-questions';
import { FaqBlock } from '~/features/faq-block';
import { adPlacementsKeys } from '~/pages/product-catalog-category/models.ts';
import { options } from '~/pages/home/model.ts';
import { ProductsBlock } from '~/features//products-block';
import { type ProductSearchDto } from '~/entities/product/model/server-model.ts';
import { type PlacementTabFromServer } from '~/entities/ad-placement/model';
import { adPlacementApi } from '~/entities/ad-placement';
import { productApi } from '~/entities/product';

const isMounted = ref(false);
const addPlacementInfo = ref<Record<string, ProductSearchDto[] | null>>({});
const watchAllProducts = 'Смотреть все товары';

await useAsyncData('fillAdds', async () => {
  const tabList: PlacementTabFromServer[] | null =
    await adPlacementApi.getTabs();

  if (tabList) {
    const promises = tabList.map(async (i) => {
      if (i.title !== adPlacementsKeys.wineStreetRecommendations)
        return { title: '', items: null };
      const items = await productApi.getProductsByIds(i.productIds);
      return {
        title: i.title,
        items,
      };
    });
    const results = await Promise.all(promises);

    results.forEach(({ title, items }) => {
      addPlacementInfo.value[title] = items;
    });
  }
  isMounted.value = true;

  // возвращаются только товары в наличии
});

const { b } = useStyle('faq');
</script>

<style scoped lang="scss">
$block: 'faq';

.#{$block} {
  font-family: Manrope, serif;

  &__faq-block-anti-margin {
    @include tablet {
      margin-top: -58px;
    }
  }
}
</style>
