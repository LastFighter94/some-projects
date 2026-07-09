<template>
  <div :class="b(true)">
    <h4 :class="b('title')">{{ $t('bonusProgram.importantProduct') }}</h4>
    <p :class="b('description')">
      {{ $t('bonusProgram.importantProductDescription') }}
    </p>

    <NuxtLink
      v-if="product && product.url && product.shortName"
      :to="routerPath.productId(product.url)"
      :class="b('link')"
    >
      {{ product.shortName }}
    </NuxtLink>

    <p :class="b('change-date')">
      {{ $t('bonusProgram.changeImportantProductDate') }}
      {{ changeDate }}
    </p>

    <NuxtLink :to="routerPath.pravilaProgrammy()" :class="b('link')">
      {{ $t('bonusProgram.aboutImportantProduct') }}
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { productApi, ProductSearchDto } from '@/entities/product';
import { routerPath } from '@/router';
import { serverLog } from '@/shared/lib/server-log';

const props = defineProps({
  productId: {
    type: String,
    default: '',
  },
  dateNewProduct: {
    type: String,
    default: '',
  },
});

const product = ref<ProductSearchDto | null>(null);

onMounted(async () => {
  try {
    const productsArr = await productApi.getProductByExtIds([props.productId]);

    [product.value] = productsArr ? productsArr.items : [];
  } catch (error) {
    serverLog(error, true);
  }
});

const changeDate = computed(() => {
  const date = new Date(props.dateNewProduct);
  date.setDate(date.getDate() + 1);

  return date.toLocaleDateString();
});

const { b } = useStyle('loyalty-card-important-product');
</script>

<style scoped lang="scss">
$block: loyalty-card-important-product;

.#{$block} {
  &__title {
    margin-bottom: 8px;
  }

  &__description {
    margin-bottom: 16px;
  }

  &__change-date {
    margin-bottom: 16px;
    color: color(grey-dim);
  }

  &__link {
    @include fontBoldRegular;
    line-height: 24px;
    display: block;
    width: fit-content;
    margin-bottom: 16px;
    color: color(primary);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }

    &:last-child {
      margin-bottom: 50px;
    }
  }
}
</style>
