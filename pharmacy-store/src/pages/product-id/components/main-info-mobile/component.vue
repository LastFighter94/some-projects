<template>
  <div v-if="data && data.groups.main.length" :class="b(true)">
    <UiAccordion>
      <template #header>Коротко о товаре</template>
      <div :class="b('content')">
        <div :class="b('content-text')">
          <span>
            Артикул:
            <div v-if="isDefaultTheme" :class="b('line')" />
          </span>
          <span :class="b('content-text-strong')">
            {{ productArticle }}
          </span>
        </div>

        <div
          v-for="(attribute, i) in data.groups.main"
          :key="attribute.label + i"
          :class="b('content-text')"
        >
          <span :class="b('content-text')">
            {{ attribute.label }}:
            <div v-if="isDefaultTheme" :class="b('line')" />
          </span>
          <NuxtLink
            v-if="attribute.link"
            :to="attribute.link"
            :class="b('content-text-primary', { active: true })"
          >
            {{ attribute.value }}
          </NuxtLink>
          <span v-else :class="b('content-text-strong')">
            {{
              attribute.code === ProductAttributeId.ON_PRESCRIPTION
                ? attribute.value === prescriptions.YES
                  ? $t('product.attrs.onPrescription')
                  : $t('product.attrs.withoutPrescription')
                : attribute.value
            }}
          </span>
        </div>
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { ProductIdPageAttribute } from '@/entities/product';
import {
  ProductAttributeId,
  prescriptions,
} from '@/entities/product/model/constants/constants';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

defineProps({
  data: {
    type: Object as PropType<ProductIdPageAttribute | null>,
    default: () => null,
  },
  productArticle: {
    type: String,
    default: '',
  },
});
const { b } = useStyle('product-main-info-mobile');
</script>

<style scoped lang="scss">
$block: product-main-info-mobile;

.#{$block} {
  display: flex;
  flex-direction: column;
  border-top: 1px solid color(grey-whisper);
  width: 100%;

  @include small-tablet {
    display: none;
  }

  &__content {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__content-text {
    color: color(mine-shaft);
    font-size: 14px;
    line-height: 20px;
  }
  &__content-text-strong {
    color: color(mine-shaft);
    font-weight: 700;
  }
  &__content-text-primary {
    font-size: 14px;
    line-height: 20px;
    font-weight: 700;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content-text-primary {
      color: color(primary);
      text-decoration: none;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__content-text-primary {
      color: color(primary);
      text-decoration: none;
    }
  }
}
</style>
