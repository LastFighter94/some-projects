<template>
  <div :class="b(true)">
    <h2 :class="b('title')">Полезная информация</h2>
    <div :class="b('wrapper')">
      <div :class="b('wrapper-item')">
        -
        <p>
          {{ productPrice }}
        </p>
      </div>
      <div v-if="data?.releaseForm.total" :class="b('wrapper-item')">
        -
        <p>
          Найдено
          <NuxtLink :to="releaseForm.link" :class="b('custom-link')">
            {{ releaseForm.total.value }}
          </NuxtLink>
          {{ releaseForm.price.value }}
        </p>
      </div>
      <div
        v-if="activeIngredient && activeIngredient.url && activeIngredient.name"
        :class="b('wrapper-item')"
      >
        -
        <p>
          Действующее вещество МНН препарата {{ shortTitle }}:
          <NuxtLink :to="activeSubstance.link" :class="b('custom-link')">
            {{ activeIngredient.name }}
</NuxtLink>.
          <template v-if="data?.activeIngredient.total">
            {{ activeSubstance.total.value }}
            <NuxtLink :to="activeSubstance.link" :class="b('custom-link')">
              действующим веществом {{ activeIngredient.name }}
            </NuxtLink>
            {{ activeSubstance.price.value }}
          </template>
        </p>
      </div>
      <div v-if="productTitle" :class="b('wrapper-item')">
        -
        <p>
          Купить {{ productTitle }} можно, оформив заказ на сайте. Забрать и
          оплатить заказ можно в любой удобной аптеке. Доставляем на дом только
          разрешенные товары согласно законодательству РФ.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useI18n } from 'vue-i18n';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city/store.ts';
import {
  BreadcrumbFromServer,
  ProductActiveIngredientLink,
  ProductPriceDto,
  UsefulInfoForProduct,
  UsefulInfoSectionProduct,
} from '@/entities/product';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { formatCurrency } from '@/shared/lib/formatter';
import { routerPath } from '@/router';

const props = defineProps({
  productTitle: {
    type: String,
    default: '',
  },
  shortTitle: {
    type: String,
    default: '',
  },
  data: {
    type: Object as PropType<UsefulInfoSectionProduct | null>,
    default: () => null,
  },
  activeIngredient: {
    type: Object as PropType<ProductActiveIngredientLink | null>,
    default: () => null,
  },
  selectedPrice: {
    type: Object as PropType<ProductPriceDto | null>,
    default: () => null,
  },
  ospBreadcrumb: {
    type: Object as PropType<BreadcrumbFromServer | null>,
    default: () => null,
  },
});

const { tm } = useI18n();
const productPrice = computed(() =>
  cityStore.formTitleWithCity(
    `Цена на ${props.productTitle} ${formatCurrency(props.selectedPrice?.price || 0)}`,
    true,
  ),
);
const releaseForm = {
  total: computed(() => {
    const total = props.data?.releaseForm?.total || 0;
    const postfix = declensionOfNum(total, tm('declensionWords.releaseForm'));

    // return `${total} ${postfix} 123 ${props.activeIngredient?.name}`;
    return `${total} ${postfix} ${props.ospBreadcrumb?.name}`;
  }),
  price: computed(() => getPriceText(props.data?.releaseForm)),
  link: props.ospBreadcrumb?.url
    ? routerPath.ospId(props.ospBreadcrumb.url)
    : '',
};
const activeSubstance = {
  total: computed(() => {
    const total = props.data?.activeIngredient?.total || 0;
    const prefix = declensionOfNum(total, tm('declensionWords.found'));
    const postfix = declensionOfNum(total, tm('declensionWords.analog'));
    const ospName = props.ospBreadcrumb?.name || props.shortTitle;

    return `${prefix.charAt(0).toUpperCase() + prefix.slice(1)} ${total} ${postfix} ${ospName} с`;
  }),
  price: computed(() => getPriceText(props.data?.activeIngredient)),
  link: props.activeIngredient?.url
    ? routerPath.mnnCatalog({ id: props.activeIngredient.url })
    : '',
};

function getPriceText(data?: UsefulInfoForProduct) {
  let text = '';
  if (data) {
    text += 'по цене';

    if (data.min) {
      text += ` от ${formatCurrency(data.min)}`;
    }
    if (data.max) {
      text += ` до ${formatCurrency(data.max)}`;
    }
  }

  return text;
}

const { b } = useStyle('product-description-helpful-information');

const cityStore = useCityStore();
</script>

<style scoped lang="scss">
$block: product-description-helpful-information;

.#{$block} {
  margin: 32px 16px 0 16px;

  @include tablet {
    margin: 32px 0 0 0;
  }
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
  }

  &__wrapper-item {
    display: flex;
    column-gap: 8px;
    color: color(mine-shaft);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
  }

  &__custom-link {
    color: color(primary);
    font-weight: 700;
    text-decoration: underline;
    transition: color 0.3s ease;

    &:hover {
      color: color(secondary);
    }
  }
}
</style>
